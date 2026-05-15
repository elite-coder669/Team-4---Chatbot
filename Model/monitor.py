# """
# monitor.py — Real-time training monitor for MLX training.

# Run in a SECOND terminal while train_mlx.sh is running:
#     python monitor.py

# Shows live:
#   - Loss curve
#   - Validation loss
#   - Tokens/sec
#   - Estimated time remaining (correctly accounts for resumed runs)
#   - Last N log lines

# RESUME HANDLING:
#   When MLX resumes from a checkpoint, the log iter counter resets to 1.
#   This monitor detects the highest numbered adapter file in ./adapters/
#   (e.g. 0000500_adapters.safetensors → offset 500) and adds it to the
#   logged iter numbers so progress % and ETA are always correct.
# """

# import time
# import re
# import os
# import sys
# from pathlib import Path

# LOG_FILE      = "./logs/training.log"
# ADAPTER_PATH  = "./adapters"
# SUMMARY_FILE  = "./data/data_summary.txt"
# REFRESH_HZ    = 2
# TAIL_LINES    = 8
# FALLBACK_ITERS = 6000   # used only if data_summary.txt is missing


# # ──────────────────────────────────────────────────────────────────────────────
# # READ TOTAL ITERS FROM data_summary.txt
# # ──────────────────────────────────────────────────────────────────────────────

# def read_total_iters():
#     if not Path(SUMMARY_FILE).exists():
#         return FALLBACK_ITERS
#     with open(SUMMARY_FILE) as f:
#         for line in f:
#             m = re.search(r"Recommended --iters.*?:\s*(\d+)", line)
#             if m:
#                 return int(m.group(1))
#     return FALLBACK_ITERS


# # ──────────────────────────────────────────────────────────────────────────────
# # DETECT RESUME OFFSET FROM NUMBERED ADAPTER FILES
# #
# # MLX saves numbered checkpoints like:
# #   0000500_adapters.safetensors
# #   0001000_adapters.safetensors
# #
# # When training resumes, the log iter counter resets to 1.
# # The highest numbered file tells us how many iters were already done.
# # We add this offset to all logged iter numbers for correct display.
# # ──────────────────────────────────────────────────────────────────────────────

# def detect_resume_offset():
#     adapter_dir = Path(ADAPTER_PATH)
#     if not adapter_dir.exists():
#         return 0
#     numbered = []
#     for f in adapter_dir.iterdir():
#         m = re.match(r"(\d+)_adapters\.safetensors", f.name)
#         if m:
#             numbered.append(int(m.group(1)))
#     return max(numbered) if numbered else 0


# # ──────────────────────────────────────────────────────────────────────────────
# # PARSE LOG
# # ──────────────────────────────────────────────────────────────────────────────

# def clear():
#     os.system("clear" if os.name == "posix" else "cls")


# def parse_log(path, resume_offset):
#     train_steps  = []
#     val_steps    = []
#     tokens_rates = []
#     raw_lines    = []

#     if not Path(path).exists():
#         return train_steps, val_steps, tokens_rates, raw_lines

#     with open(path, "r") as f:
#         lines = f.readlines()

#     raw_lines = lines[-TAIL_LINES:]

#     for line in lines:
#         m = re.search(
#             r"Iter\s+(\d+).*Train loss\s+([\d.]+).*Tokens/sec\s+([\d.]+)", line
#         )
#         if m:
#             it   = int(m.group(1)) + resume_offset
#             loss = float(m.group(2))
#             tps  = float(m.group(3))
#             train_steps.append((it, loss))
#             tokens_rates.append(tps)

#         m = re.search(r"Iter\s+(\d+).*Val loss\s+([\d.]+)", line)
#         if m:
#             it       = int(m.group(1)) + resume_offset
#             val_loss = float(m.group(2))
#             val_steps.append((it, val_loss))

#     return train_steps, val_steps, tokens_rates, raw_lines


# # ──────────────────────────────────────────────────────────────────────────────
# # SPARKLINE
# # ──────────────────────────────────────────────────────────────────────────────

# def sparkline(values, width=40):
#     if len(values) < 2:
#         return "  (waiting for data...)"
#     bars = " ▁▂▃▄▅▆▇█"
#     mn, mx = min(values), max(values)
#     rng    = mx - mn if mx != mn else 1
#     recent = values[-width:]
#     return "".join(bars[int((v - mn) / rng * (len(bars) - 1))] for v in recent)


# # ──────────────────────────────────────────────────────────────────────────────
# # ETA
# # ──────────────────────────────────────────────────────────────────────────────

# def eta(current_iter, total_iters, tokens_rates):
#     if not tokens_rates or current_iter == 0:
#         return "calculating..."
#     recent_tps = sum(tokens_rates[-20:]) / len(tokens_rates[-20:])
#     if recent_tps <= 0:
#         return "calculating..."
#     remaining_iters  = max(total_iters - current_iter, 0)
#     remaining_tokens = remaining_iters * 200
#     remaining_secs   = remaining_tokens / recent_tps
#     h = int(remaining_secs // 3600)
#     m = int((remaining_secs % 3600) // 60)
#     s = int(remaining_secs % 60)
#     return f"{h:02d}:{m:02d}:{s:02d}"


# # ──────────────────────────────────────────────────────────────────────────────
# # RENDER
# # ──────────────────────────────────────────────────────────────────────────────

# def render(train_steps, val_steps, tokens_rates, raw_lines, total_iters, resume_offset):
#     current_iter = train_steps[-1][0] if train_steps else resume_offset
#     current_loss = train_steps[-1][1] if train_steps else None
#     current_val  = val_steps[-1][1]   if val_steps   else None
#     best_val     = min(v for _, v in val_steps) if val_steps else None
#     avg_tps      = sum(tokens_rates[-20:]) / len(tokens_rates[-20:]) if tokens_rates else 0
#     progress_pct = min(current_iter / total_iters * 100, 100.0)

#     bar_filled = int(progress_pct / 2)
#     bar        = "█" * bar_filled + "░" * (50 - bar_filled)

#     resume_note = f" (resumed +{resume_offset})" if resume_offset > 0 else ""

#     print("╔══════════════════════════════════════════════════════════╗")
#     print("║       Emotion-Aware Empathetic Chat — MLX Training       ║")
#     print("╠══════════════════════════════════════════════════════════╣")
#     print(f"║  Progress : [{bar}] {progress_pct:5.1f}%  ║")
#     print(f"║  Step     : {current_iter:>6} / {total_iters}{resume_note:<20}        ║")
#     print(f"║  ETA      : {eta(current_iter, total_iters, tokens_rates):<20}                     ║")
#     print("╠══════════════════════════════════════════════════════════╣")
#     print(f"║  Train Loss : {f'{current_loss:.4f}' if current_loss else 'N/A':<10}                              ║")
#     print(f"║  Val Loss   : {f'{current_val:.4f}'  if current_val  else 'N/A':<10}  Best: {f'{best_val:.4f}' if best_val else 'N/A':<10}      ║")
#     print(f"║  Tokens/sec : {avg_tps:<8.1f}                                 ║")
#     print("╠══════════════════════════════════════════════════════════╣")

#     if train_steps:
#         losses = [l for _, l in train_steps]
#         print(f"║  Train loss curve (recent):                              ║")
#         spark  = sparkline(losses)
#         print(f"║  {spark:<56}  ║")

#     if val_steps:
#         vlosses = [l for _, l in val_steps]
#         print(f"║  Val loss curve:                                         ║")
#         spark   = sparkline(vlosses)
#         print(f"║  {spark:<56}  ║")

#     print("╠══════════════════════════════════════════════════════════╣")
#     print("║  Recent log:                                             ║")
#     for line in raw_lines:
#         line = line.strip()
#         if line:
#             display = line[:56].ljust(56)
#             print(f"║  {display}  ║")
#     print("╚══════════════════════════════════════════════════════════╝")
#     print(f"\n  Log: {LOG_FILE}  |  Refresh: {REFRESH_HZ}s  |  Ctrl+C to exit")


# # ──────────────────────────────────────────────────────────────────────────────
# # MAIN
# # ──────────────────────────────────────────────────────────────────────────────

# def main():
#     total_iters   = read_total_iters()
#     resume_offset = detect_resume_offset()

#     print(f"Watching {LOG_FILE}...")
#     print(f"Total iters:   {total_iters}  (from {SUMMARY_FILE})")
#     print(f"Resume offset: {resume_offset}  (from numbered adapter files)")
#     print("(Make sure train_mlx.sh is running in another terminal)\n")
#     time.sleep(2)

#     while True:
#         try:
#             # Re-check offset every cycle — new adapter files may have been saved
#             resume_offset = detect_resume_offset()
#             train_steps, val_steps, tokens_rates, raw_lines = parse_log(
#                 LOG_FILE, resume_offset
#             )
#             clear()
#             if not train_steps:
#                 print(f"  Waiting for training to start...")
#                 print(f"  Watching: {LOG_FILE}")
#                 print(f"  Resume offset: {resume_offset}")
#                 print(f"  Total iters: {total_iters}")
#                 print(f"  Time: {time.strftime('%H:%M:%S')}")
#             else:
#                 render(train_steps, val_steps, tokens_rates, raw_lines,
#                        total_iters, resume_offset)
#             time.sleep(1.0 / REFRESH_HZ)
#         except KeyboardInterrupt:
#             print("\nMonitor stopped.")
#             sys.exit(0)
#         except Exception as e:
#             print(f"Monitor error: {e}")
#             time.sleep(2)


# if __name__ == "__main__":
#     main()

"""
monitor.py — Real-time training monitor for MLX training.

Run in a SECOND terminal while train_mlx.sh is running:
    python monitor.py

RESUME HANDLING:
  Detects highest numbered adapter checkpoint (e.g. 0000500_adapters.safetensors)
  and adds that offset to logged iter numbers so progress % and ETA are correct
  even after a resume (MLX resets iter counter to 1 on resume).
"""

import time
import re
import os
import sys
from pathlib import Path

LOG_FILE       = "./logs/training.log"
ADAPTER_PATH   = "./adapters"
SUMMARY_FILE   = "./data/data_summary.txt"
REFRESH_HZ     = 2
TAIL_LINES     = 6
FALLBACK_ITERS = 2162

BOX_W = 68   # inner width between ║ and ║ (including spaces)


# ──────────────────────────────────────────────────────────────────────────────
# HELPERS
# ──────────────────────────────────────────────────────────────────────────────

def read_total_iters():
    if not Path(SUMMARY_FILE).exists():
        return FALLBACK_ITERS
    with open(SUMMARY_FILE) as f:
        for line in f:
            m = re.search(r"Recommended --iters.*?:\s*(\d+)", line)
            if m:
                return int(m.group(1))
    return FALLBACK_ITERS


def detect_resume_offset():
    adapter_dir = Path(ADAPTER_PATH)
    if not adapter_dir.exists():
        return 0
    numbered = []
    for f in adapter_dir.iterdir():
        m = re.match(r"(\d+)_adapters\.safetensors", f.name)
        if m:
            numbered.append(int(m.group(1)))
    return max(numbered) if numbered else 0


def clear():
    os.system("clear" if os.name == "posix" else "cls")


def parse_log(path, resume_offset):
    train_steps, val_steps, tokens_rates, raw_lines = [], [], [], []
    if not Path(path).exists():
        return train_steps, val_steps, tokens_rates, raw_lines

    with open(path) as f:
        lines = f.readlines()

    raw_lines = [l for l in lines[-TAIL_LINES:] if l.strip()]

    for line in lines:
        m = re.search(r"Iter\s+(\d+).*Train loss\s+([\d.]+).*Tokens/sec\s+([\d.]+)", line)
        if m:
            train_steps.append((int(m.group(1)) + resume_offset, float(m.group(2))))
            tokens_rates.append(float(m.group(3)))
        m = re.search(r"Iter\s+(\d+).*Val loss\s+([\d.]+)", line)
        if m:
            val_steps.append((int(m.group(1)) + resume_offset, float(m.group(2))))

    return train_steps, val_steps, tokens_rates, raw_lines


def sparkline(values, width=36):
    if len(values) < 2:
        return "(waiting...)"
    bars = " ▁▂▃▄▅▆▇█"
    mn, mx = min(values), max(values)
    rng = mx - mn if mx != mn else 1
    recent = values[-width:]
    return "".join(bars[int((v - mn) / rng * (len(bars) - 1))] for v in recent)


def eta_str(current, total, rates):
    if not rates or current == 0:
        return "calculating..."
    tps = sum(rates[-20:]) / len(rates[-20:])
    if tps <= 0:
        return "calculating..."
    secs = max(total - current, 0) * 200 / tps
    h, rem = divmod(int(secs), 3600)
    m, s   = divmod(rem, 60)
    return f"{h:02d}:{m:02d}:{s:02d}"


# ──────────────────────────────────────────────────────────────────────────────
# BOX DRAWING
# ──────────────────────────────────────────────────────────────────────────────

def row(text="", fill="═"):
    """Left-aligned content row, padded to BOX_W."""
    content = f"  {text}"
    return "║" + content.ljust(BOX_W) + "║"

def divider(left="╠", right="╣"):
    return left + "═" * BOX_W + right

def header_row(text):
    return "║" + text.center(BOX_W) + "║"


def render(train_steps, val_steps, tokens_rates, raw_lines, total_iters, resume_offset):
    current_iter = train_steps[-1][0] if train_steps else resume_offset
    current_loss = train_steps[-1][1] if train_steps else None
    current_val  = val_steps[-1][1]   if val_steps   else None
    best_val     = min(v for _, v in val_steps) if val_steps else None
    avg_tps      = sum(tokens_rates[-20:]) / len(tokens_rates[-20:]) if tokens_rates else 0
    pct          = min(current_iter / total_iters * 100, 100.0)

    bar_len    = 36
    filled     = int(pct / 100 * bar_len)
    bar        = "█" * filled + "░" * (bar_len - filled)
    resume_tag = f"  (+{resume_offset} resumed)" if resume_offset > 0 else ""

    print("╔" + "═" * BOX_W + "╗")
    print(header_row("Emotion-Aware Empathetic Chat — MLX Training"))
    print(divider())
    print(row(f"Progress : [{bar}] {pct:5.1f}%"))
    print(row(f"Step     : {current_iter} / {total_iters}{resume_tag}"))
    print(row(f"ETA      : {eta_str(current_iter, total_iters, tokens_rates)}"))
    print(divider())
    print(row(f"Train Loss : {f'{current_loss:.4f}' if current_loss is not None else 'N/A'}"))
    print(row(f"Val Loss   : {f'{current_val:.4f}' if current_val is not None else 'N/A'}"
              + (f"    Best: {best_val:.4f}" if best_val is not None else "")))
    print(row(f"Tokens/sec : {avg_tps:.1f}"))
    print(divider())

    if train_steps:
        losses = [l for _, l in train_steps]
        print(row("Train loss ▼"))
        print(row(sparkline(losses)))

    if val_steps:
        vlosses = [l for _, l in val_steps]
        print(row("Val loss ▼"))
        print(row(sparkline(vlosses)))

    print(divider())
    print(row("Recent log:"))
    for line in raw_lines:
        truncated = line.strip()[:BOX_W - 2]
        print(row(truncated))

    print("╚" + "═" * BOX_W + "╝")
    print(f"\n  Log: {LOG_FILE}   Refresh: {REFRESH_HZ}s   Ctrl+C to exit")


# ──────────────────────────────────────────────────────────────────────────────
# MAIN
# ──────────────────────────────────────────────────────────────────────────────

def main():
    total_iters   = read_total_iters()
    resume_offset = detect_resume_offset()

    print(f"Watching {LOG_FILE}...")
    print(f"Total iters  : {total_iters}")
    print(f"Resume offset: {resume_offset}")
    print("(start train_mlx.sh in another terminal if not running)\n")
    time.sleep(2)

    while True:
        try:
            resume_offset = detect_resume_offset()
            train_steps, val_steps, tokens_rates, raw_lines = parse_log(
                LOG_FILE, resume_offset
            )
            clear()
            if not train_steps:
                print(f"  Waiting for training to start...")
                print(f"  Watching : {LOG_FILE}")
                print(f"  Offset   : {resume_offset}")
                print(f"  Total    : {total_iters}")
                print(f"  Time     : {time.strftime('%H:%M:%S')}")
            else:
                render(train_steps, val_steps, tokens_rates, raw_lines,
                       total_iters, resume_offset)
            time.sleep(1.0 / REFRESH_HZ)
        except KeyboardInterrupt:
            print("\nMonitor stopped.")
            sys.exit(0)
        except Exception as e:
            print(f"Monitor error: {e}")
            time.sleep(2)


if __name__ == "__main__":
    main()