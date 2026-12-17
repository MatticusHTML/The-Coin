"""Loads the image service key at run time from OUTSIDE the repo.

Nothing in this file is secret. The key is looked up in this order:
  1. the OPENAI_API_KEY environment variable
  2. the first non-empty "The Coin - OpenAI*.txt" file in the key folder
     (override the folder with the COIN_KEY_DIR environment variable)
"""
import glob
import os
from pathlib import Path

DEFAULT_KEY_DIR = (
    Path.home() / "Proton Drive" / "matticus.headquarters" / "My files" / "openai - API Keys" / "The Coin"
)


def get_key() -> str:
    value = os.environ.get("OPENAI_API_KEY", "").strip()
    if value:
        return value

    folder = Path(os.environ.get("COIN_KEY_DIR", DEFAULT_KEY_DIR))
    # Sync apps can leave an empty file next to a "(# Name clash #)" copy,
    # so take the first file that actually has something in it.
    for path in sorted(glob.glob(str(folder / "The Coin - OpenAI*.txt"))):
        value = Path(path).read_text(encoding="utf-8-sig").strip()
        if value:
            return value

    raise SystemExit("No image key found. Set OPENAI_API_KEY or check the key folder.")
