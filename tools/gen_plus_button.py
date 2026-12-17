"""Makes the generated picture for the big "The Coin +" button on the home page.

  python tools/gen_plus_button.py

Needs: pip install pillow. The key is read at run time from outside the repo (see keys.py).
It asks for ONE image (this spends credits), shrinks it to 256x256, saves it as
assets/plus/button.webp (a small file) and points PLUS_BUTTON_IMAGE in assets/config.js at it.
If that file exists it stops, so re-running costs nothing. Delete it first for a new one.
There is no automatic retry. If the model refuses a transparent background, run it again with
--opaque; the page crops the picture to a circle either way.

To go back to the coin drawn in code, set PLUS_BUTTON_IMAGE in assets/config.js to ''.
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
OUT = ROOT / "assets" / "plus" / "button.webp"
CONFIG = ROOT / "assets" / "config.js"

PROMPT = (
    "A single glowing gold arcade coin seen straight on, centered, with a bold embossed plus sign "
    "in the middle of a dark navy enamel center, a thick polished gold rim with tiny dotted edge "
    "detail, warm golden glow and a few sparkles around it. Shiny, playful, retro arcade feel. "
    "Square image, the coin fills most of the frame. No text, no letters, no logos, no border."
)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default="gpt-image-2.6-sunburst")
    ap.add_argument("--quality", default="medium", choices=["low", "medium", "high"])
    ap.add_argument("--opaque", action="store_true", help="do not ask for a transparent background")
    args = ap.parse_args()

    if OUT.exists():
        raise SystemExit(f"{OUT} already exists. Delete it first if you want a new one.")

    payload = {
        "model": args.model,
        "prompt": PROMPT,
        "size": "1024x1024",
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
        with urllib.request.urlopen(req, timeout=240) as resp:
            data = json.load(resp)
    except urllib.error.HTTPError as e:
        # Only print the status and error code. Full messages can echo part of a key.
        code = json.loads(e.read().decode()).get("error", {}).get("code")
        raise SystemExit(f"FAIL HTTP {e.code} {code}" + ("  (try again with --opaque)" if e.code == 400 else ""))
    except Exception as e:  # timeouts, no network
        raise SystemExit(f"FAIL {type(e).__name__}")

    img = Image.open(io.BytesIO(base64.b64decode(data["data"][0]["b64_json"]))).convert("RGBA")
    img = img.resize((256, 256), Image.LANCZOS)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "WEBP", quality=85, method=6)

    text = CONFIG.read_text(encoding="utf-8")
    text = re.sub(r"export const PLUS_BUTTON_IMAGE = '[^']*';",
                  "export const PLUS_BUTTON_IMAGE = 'assets/plus/button.webp';", text)
    CONFIG.write_text(text, encoding="utf-8", newline="")
    print(f"ok  {OUT}  {OUT.stat().st_size // 1024} KB  (config.js now points at it)")


if __name__ == "__main__":
    main()
