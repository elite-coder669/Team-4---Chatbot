#!/bin/bash
# A quick helper script to setup a persistent Cloudflare tunnel

echo "=========================================================="
echo " Cloudflare Persistent Tunnel Setup for Your Mac Model API"
echo "=========================================================="
echo ""
echo "If you haven't installed cloudflared, we will install it."
if ! command -v cloudflared &> /dev/null
then
    echo "cloudflared not found. Installing via brew..."
    brew install cloudflared
fi

echo ""
echo "Step 1: Login to Cloudflare. This will open your browser."
echo "        You must have a free Cloudflare account and a Domain name added."
echo ""
read -p "Press Enter to run 'cloudflared tunnel login'..."
cloudflared tunnel login

echo ""
read -p "Enter a name for your new tunnel (e.g., mac-api-tunnel): " TUNNEL_NAME
cloudflared tunnel create "$TUNNEL_NAME"

echo ""
read -p "Enter the hostname you want to route this to (e.g., api.yourdomain.com): " HOSTNAME
cloudflared tunnel route dns "$TUNNEL_NAME" "$HOSTNAME"

echo ""
echo "Creating a simple config file (tunnel-config.yml)..."
cat <<EOF > tunnel-config.yml
url: http://localhost:8000
tunnel: $TUNNEL_NAME
credentials-file: /Users/YOUR_USERNAME/.cloudflared/YOUR_TUNNEL_UUID.json
EOF

echo "Done! To run the tunnel permanently:"
echo "cloudflared tunnel run $TUNNEL_NAME"
echo "----------------------------------------------------------"
