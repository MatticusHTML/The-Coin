"""Makes the generated banner picture at the top of The Coin + pages.

  python tools/gen_plus_banner.py

Needs: pip install pillow. The key is read at run time from outside the repo (see keys.py).
It asks for ONE wide image (this spends credits), trims it to a 4:1 strip, shrinks it to
1280x320, saves it as assets/plus/banner.webp and points PLUS_BANNER_IMAGE in assets/config.js
at it. If that file exists it stops, so re-running costs nothing. Delete it first for a new one.
There is no automatic retry. If the model refuses a transparent background, run it again
with --opaque.

The title words are drawn INTO the picture, so if the site is ever renamed (SITE_NAME in
assets/config.js), change TITLE below and make a new banner. Until then the pages fall back
to the coin and text drawn in code. To use that look on purpose, set PLUS_BANNER_IMAGE to ''.
"""
import argparse
import base64
import io
import json
import re
import urllib.error
import urllib.request
from pathlib import Path

from PIL import Image

from keys import get_key

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "plus" / "banner.webp"
CONFIG = ROOT / "assets" / "config.js"

TITLE = "The Coin +"

PROMPT = (
    "A wide website banner logo on a very dark navy-black background, everything arranged in one "
    "horizontal strip in the vertical middle of the picture with plain dark space above and below. "
    "On the left, a large glowing gold arcade coin with a bold embossed plus sign on a dark navy "
    "center and a few small sparkles. To the right of it, the title lettering \"" + TITLE + "\" in very "
    "large, bold, chunky monospace letters in soft white-lavender, with the plus sign in warm gold, "
    "a subtle gold and teal neon glow behind the letters. Retro arcade, polished, high contrast, "
    "clean and crisp, easy to read. The spelling must be exactly: " + TITLE + ". "
    "No other words, no tagline, no border, no watermark."
)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default="gpt-image-2.6-sunburst")
    ap.add_argument("--quality", default="high", choices=["low", "medium", "high"])
    ap.add_argument("--opaque", action="store_true", help="do not ask for a transparent background")
    args = ap.parse_args()

    if OUT.exists():
        raise SystemExit(f"{OUT} already exists. Delete it first if you want a new one.")

    payload = {
        "model": args.model,
        "prompt": PROMPT,
        "size": "1536x1024",
        "quality": args.quality,
        "n": 1,
    }
    if not args.opaque:
        payload.update({"background": "transparent", "output_format": "png"})
    req = urllib.request.Request(
        "https://api.openai.com/v1/images/generations",
        data=json.dumps(payload).encode(),
        headers={"Authorization": "Bearer " + get_key(), "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=300) as resp:
            data = json.load(resp)
    except urllib.error.HTTPError as e:
        # Only print the status and error code. Full messages can echo part of a key.
        code = json.loads(e.read().decode()).get("error", {}).get("code")
        raise SystemExit(f"FAIL HTTP {e.code} {code}" + ("  (try again with --opaque)" if e.code == 400 else ""))
    except Exception as e:  # timeouts, no network
        raise SystemExit(f"FAIL {type(e).__name__}")

    img = Image.open(io.BytesIO(base64.b64decode(data["data"][0]["b64_json"]))).convert("RGBA")
    # Keep the middle 4:1 strip, then shrink.
    w, h = img.size
    strip = w // 4
    top = (h - strip) // 2
    img = img.crop((0, top, w, top + strip)).resize((1280, 320), Image.LANCZOS)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "WEBP", quality=85, method=6)

    text = CONFIG.read_text(encoding="utf-8")
    text = re.sub(r"export const PLUS_BANNER_IMAGE = '[^']*';",
                  "export const PLUS_BANNER_IMAGE = 'assets/plus/banner.webp';", text)
    CONFIG.write_text(text, encoding="utf-8", newline="")
    print(f"ok  {OUT}  {OUT.stat().st_size // 1024} KB  (config.js now points at it)")


if __name__ == "__main__":
    main()
