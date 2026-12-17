"""Makes the ad-friendly tile picture for a game on The Coin +.

  python tools/gen_tile.py the-marble-hunter

Needs: pip install pillow. The key is read at run time from outside the repo (see keys.py).
It asks for ONE image (this spends credits), shrinks it to 1280x720 and saves it as
assets/plus/<game id>/tile.jpg. If that file exists it stops, so re-running costs nothing.
Delete the file first if you want a new one. There is no automatic retry.

Add a prompt for each new game in PROMPTS below. Say what is in the picture, not
words to print: the model is told to leave out text.
"""
import argparse
import base64
import io
import json
import urllib.error
import urllib.request
from pathlib import Path

from PIL import Image

from keys import get_key

ROOT = Path(__file__).resolve().parents[1]

PROMPTS = {
    "the-marble-hunter": (
        "A glass marble with a swirl of color inside, rolling down a dark suburban street at night, "
        "street lights glowing, while a gigantic faceless toddler with no eyes looms over the rooftops "
        "behind it, one huge hand reaching down, houses crumbling and glass shards flying. "
        "Low camera angle near the marble, dramatic depth, eerie blue and violet night light with a few "
        "warm window lights."
    ),
}

STYLE = (
    "Key art for a game store tile, wide 16:9 composition, cinematic, painterly 3D look, "
    "strong focal point in the center, clean negative space at the edges. "
    "No text, no letters, no logos, no border, no watermark. Scene: "
)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("game", help="game id from assets/downloads.js")
    ap.add_argument("--model", default="gpt-image-2.6-sunburst")
    ap.add_argument("--quality", default="medium", choices=["low", "medium", "high"])
    args = ap.parse_args()

    if args.game not in PROMPTS:
        raise SystemExit(f"No prompt for '{args.game}'. Add one to PROMPTS in this file.")
    out = ROOT / "assets" / "plus" / args.game / "tile.jpg"
    if out.exists():
        raise SystemExit(f"{out} already exists. Delete it first if you want a new one.")

    body = json.dumps({
        "model": args.model,
        "prompt": STYLE + PROMPTS[args.game],
        "size": "1536x1024",
        "quality": args.quality,
        "n": 1,
    }).encode()
    req = urllib.request.Request(
        "https://api.openai.com/v1/images/generations",
        data=body,
        headers={"Authorization": "Bearer " + get_key(), "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=240) as resp:
            data = json.load(resp)
    except urllib.error.HTTPError as e:
        # Only print the status and error code. Full messages can echo part of a key.
        code = json.loads(e.read().decode()).get("error", {}).get("code")
        raise SystemExit(f"FAIL HTTP {e.code} {code}")
    except Exception as e:  # timeouts, no network
        raise SystemExit(f"FAIL {type(e).__name__}")

    img = Image.open(io.BytesIO(base64.b64decode(data["data"][0]["b64_json"]))).convert("RGB")
    # 3:2 to 16:9: trim equal strips from the top and bottom, then shrink.
    w, h = img.size
    new_h = round(w * 9 / 16)
    top = (h - new_h) // 2
    img = img.crop((0, top, w, top + new_h)).resize((1280, 720), Image.LANCZOS)
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, "JPEG", quality=86, optimize=True)
    print(f"ok  {out}  {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
