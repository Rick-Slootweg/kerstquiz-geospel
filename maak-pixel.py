"""Maakt de foto's en pixel-fotos.js voor de pixelate-ronde.

Zet de foto's in de map pixel-bron/ en noem ze naar het antwoord, bijvoorbeeld
    01 - Eiffeltoren.jpg
    02 - Mona Lisa.jpg
Het getal en streepje vooraan bepaalt de volgorde en komt niet in het antwoord.
Draai daarna:  python maak-pixel.py

De foto's worden verkleind (langste zijde 1600 px) en genummerd in pixel/ gezet, zodat de
bestandsnaam het antwoord niet verklapt. De antwoorden komen onleesbaar in pixel-fotos.js,
op dezelfde manier als de plekken van het geospel.
"""
import base64, json, os, re, sys
from PIL import Image, ImageOps

HIER = os.path.dirname(os.path.abspath(__file__))
BRON = os.path.join(HIER, "pixel-bron")
UIT = os.path.join(HIER, "pixel")
TOEGESTAAN = (".jpg", ".jpeg", ".png", ".webp")
LANGSTE_ZIJDE = 1600


def natuurlijk(s):
    return [int(d) if d.isdigit() else d.lower() for d in re.split(r"(\d+)", s)]


def antwoord_uit_naam(bestand):
    naam = os.path.splitext(bestand)[0]
    naam = re.sub(r"^\d{1,3}\s*-\s+", "", naam).strip()
    return naam


if not os.path.isdir(BRON):
    sys.exit("Map pixel-bron/ bestaat niet. Maak hem aan en zet de foto's erin.")

bestanden = sorted((f for f in os.listdir(BRON) if f.lower().endswith(TOEGESTAAN)), key=natuurlijk)
if not bestanden:
    sys.exit("Geen foto's gevonden in pixel-bron/.")

os.makedirs(UIT, exist_ok=True)
for oud in os.listdir(UIT):
    if oud.lower().endswith(".jpg"):
        os.remove(os.path.join(UIT, oud))

fotos = []
for i, bestand in enumerate(bestanden, start=1):
    img = Image.open(os.path.join(BRON, bestand))
    img = ImageOps.exif_transpose(img)
    if img.mode in ("RGBA", "LA", "P"):
        achtergrond = Image.new("RGB", img.size, (255, 255, 255))
        rgba = img.convert("RGBA")
        achtergrond.paste(rgba, mask=rgba.split()[-1])
        img = achtergrond
    else:
        img = img.convert("RGB")
    breed, hoog = img.size
    img.thumbnail((LANGSTE_ZIJDE, LANGSTE_ZIJDE), Image.LANCZOS)
    doel = "pixel/%02d.jpg" % i
    img.save(os.path.join(HIER, doel), "JPEG", quality=85, optimize=True)
    grootte = os.path.getsize(os.path.join(HIER, doel)) // 1024
    antwoord = antwoord_uit_naam(bestand)
    fotos.append({"src": doel, "antwoord": antwoord})
    kleiner = "  (let op: bron is klein, wordt wazig op de beamer)" if max(breed, hoog) < 900 else ""
    print("%02d  %-40s %dx%d -> %d KB%s" % (i, antwoord, breed, hoog, grootte, kleiner))

versleuteld = base64.b64encode(json.dumps(fotos, ensure_ascii=False).encode("utf-8")).decode("ascii")[::-1]
with open(os.path.join(HIER, "pixel-fotos.js"), "w", encoding="utf-8", newline="\n") as f:
    f.write("// Gemaakt door maak-pixel.py uit pixel-bron/. Niet met de hand bewerken.\n")
    f.write(
        "window.PIXEL_FOTOS = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(%s.split('').reverse().join('')), (c) => c.charCodeAt(0))));\n"
        % json.dumps(versleuteld)
    )
print("pixel-fotos.js gemaakt met %d foto's." % len(fotos))
