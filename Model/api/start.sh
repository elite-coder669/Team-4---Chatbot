#!/bin/bash
# Start script for the FastAPI + Celery backend + Quick Tunnel

# Kill all background processes (uvicorn, celery) when you press Ctrl+C
trap "kill 0" EXIT

# Ensure Redis is running
if ! pgrep -x "redis-server" > /dev/null
then
    echo "Starting Redis server..."
    # If not installed, you'd run: brew install redis
    redis-server --daemonize yes
fi

# Ensure we are in the correct directory (the Model directory)
cd "$(dirname "$0")/.."

# Activate the virtual environment if it exists
if [ -d ".venv" ]; then
    echo "Activating virtual environment..."
    source .venv/bin/activate
else
    echo "WARNING: No .venv found in Model directory."
fi

# We ignore pip errors to keep moving in case you haven't fixed Python 3.14 yet
pip3 install -r api/requirements.txt 2>/dev/null

echo "Starting Celery worker (background)..."
# Using --pool=solo is critical on Mac Apple Silicon because standard multiprocessing 'fork'
# causes Segmentation Faults (SIGSEGV) when loading PyTorch or MLX Metal libraries!
celery --app api.celery_app worker --pool=solo --loglevel=error &

echo "Starting FastAPI Server (background)..."
uvicorn api.main:app --reload --host 0.0.0.0 --port 8000 > /dev/null 2>&1 &

# Brief pause to let it boot
sleep 2

echo ""
echo "======================================================"
echo " 🌐 CLOUDFLARE QUICK TUNNEL STARTED"
echo " Look below for the URL ending in .trycloudflare.com"
echo " Copy it into your Next.js .env.local file!"
echo " Press Ctrl+C to stop the server."
echo "======================================================"
echo ""

# Run cloudflare tunnel in the foreground
cloudflared tunnel --url http://127.0.0.1:8000

