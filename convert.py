"""
Wandelt HEIC- und PNG-Fotos aus dem Ordner "originals" in kleine JPGs im Ordner "images" um.
Browser (außer Safari) können kein HEIC anzeigen, deshalb ist die Umwandlung nötig.

Benenne deine Originale vorher so (Endung egal: .heic, .HEIC, .png):
  start, dickerchen, nickerchen, sad, cute, sexy, best-buddies

Installation:  pip install pillow pillow-heif
Start:         python convert_images.py
"""
from pathlib import Path
from PIL import Image, ImageOps
from pillow_heif import register_heif_opener

register_heif_opener()

SRC = Path("originals")
DST = Path("images")
DST.mkdir(exist_ok=True)
MAX_SIZE = 1600  # längste Seite in Pixeln

for f in sorted(SRC.iterdir()):
    if f.suffix.lower() not in {".heic", ".heif", ".png", ".jpg", ".jpeg"}:
        continue
    img = ImageOps.exif_transpose(Image.open(f)).convert("RGB")  # korrekte Drehung
    img.thumbnail((MAX_SIZE, MAX_SIZE))
    out = DST / (f.stem.lower() + ".jpg")
    img.save(out, "JPEG", quality=85, optimize=True)
    print(f"{f.name} -> {out}")