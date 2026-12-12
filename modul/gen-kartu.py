#!/usr/bin/env python3
"""Buat kartu A6 semua tema Basic Elementary + pratinjau.

Contoh pakai:
  python3 gen-kartu.py            # semua tema yang punya kartu
  python3 gen-kartu.py B06 B07    # tema tertentu saja
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from reportlab.lib.colors import HexColor, white
from reportlab.pdfgen import canvas

from kartu_data import ORDER, THEMES

HERE = Path(__file__).parent
IMG = HERE / "gambar"

A4W, A4H = 595.276, 841.890
CW, CH = A4W / 2, A4H / 2  # A6

GREEN = HexColor("#3E8E5A")
DARK = HexColor("#3A2A1E")
GREY = HexColor("#8A8A8A")
CREAM = HexColor("#F6FBF7")


def wrap(text, font, size, max_w, pdf):
    words, lines, line = text.split(), [], ""
    for w in words:
        test = (line + " " + w).strip()
        if pdf.stringWidth(test, font, size) <= max_w or not line:
            line = test
        else:
            lines.append(line)
            line = w
    if line:
        lines.append(line)
    return lines


def fit_size(text, font, max_w, pdf, start, floor=18):
    size = start
    while size > floor and pdf.stringWidth(text, font, size) > max_w:
        size -= 1
    return size


def card_rect(slot):
    col, row = slot % 2, slot // 2
    x0 = col * CW
    y0 = A4H - (row + 1) * CH
    return x0, y0


def draw_front(pdf, card, i, slot):
    x0, y0 = card_rect(slot)
    word, _sent, _ques, _move, _meet, art = card

    pdf.setFillColor(white)
    pdf.rect(x0, y0, CW, CH, stroke=0, fill=1)

    side = CW - 44
    ix = x0 + (CW - side) / 2
    iy = y0 + CH - side - 26

    if isinstance(art, str) and art.startswith(("body/", "family/", "food/", "toys/",
                                               "clothes/", "house/", "wild/",
                                               "weather/", "animals/")):
        pdf.drawImage(str(IMG / art), ix, iy, side, side,
                      preserveAspectRatio=True, anchor="c", mask=None)
    elif isinstance(art, tuple) and art[0] == "number":
        pdf.setFillColor(DARK)
        size = 300
        pdf.setFont("Helvetica-Bold", size)
        pdf.drawCentredString(x0 + CW / 2, y0 + CH / 2 - 55, art[1])
        # titik penghitung, satu baris
        n = int(art[1])
        r = 5
        gap = 16
        total = n * (2 * r) + (n - 1) * (gap - 2 * r)
        cx = x0 + CW / 2 - total / 2 + r
        for k in range(n):
            pdf.setFillColor(GREEN)
            pdf.circle(cx, y0 + 92, r, stroke=0, fill=1)
            cx += gap
    elif isinstance(art, tuple) and art[0] == "color":
        hexc = art[1]
        w_, h_ = 190, 150
        pdf.setFillColor(HexColor(hexc))
        pdf.setStrokeColor(DARK)
        pdf.setLineWidth(3)
        pdf.roundRect(x0 + (CW - w_) / 2, iy + 20, w_, h_, 18, stroke=1, fill=1)

    # kata
    pdf.setFillColor(DARK)
    size = fit_size(word, "Helvetica-Bold", CW - 40, pdf, 40, 20)
    pdf.setFont("Helvetica-Bold", size)
    pdf.drawCentredString(x0 + CW / 2, y0 + 34, word)

    pdf.setFillColor(GREY)
    pdf.setFont("Helvetica-Bold", 9)
    pdf.drawString(x0 + 12, y0 + CH - 16, f"{i + 1:02d}")

    pdf.setStrokeColor(GREEN)
    pdf.setLineWidth(1.6)
    pdf.rect(x0 + 7, y0 + 7, CW - 14, CH - 14, stroke=1, fill=0)


def draw_back(pdf, card, i, slot, kode, nama, total):
    x0, y0 = card_rect(slot)
    word, sent, ques, move, meet, _art = card

    pdf.setFillColor(CREAM)
    pdf.rect(x0, y0, CW, CH, stroke=0, fill=1)
    pdf.setStrokeColor(GREEN)
    pdf.setLineWidth(1.6)
    pdf.rect(x0 + 7, y0 + 7, CW - 14, CH - 14, stroke=1, fill=0)

    left = x0 + 22
    maxw = CW - 44
    y = y0 + CH - 52

    pdf.setFillColor(DARK)
    size = fit_size(word, "Helvetica-Bold", maxw, pdf, 34, 18)
    pdf.setFont("Helvetica-Bold", size)
    pdf.drawString(left, y, word)
    y -= 14
    pdf.setStrokeColor(GREEN)
    pdf.setLineWidth(2)
    pdf.line(left, y, left + 60, y)
    y -= 30

    pdf.setFillColor(DARK)
    pdf.setFont("Helvetica-Bold", 15)
    for line in wrap(sent, "Helvetica-Bold", 15, maxw, pdf):
        pdf.drawString(left, y, line)
        y -= 19

    y -= 12
    pdf.setFillColor(HexColor("#2D6A43"))
    pdf.setFont("Helvetica-Oblique", 12)
    for line in wrap("Ask: " + ques, "Helvetica-Oblique", 12, maxw, pdf):
        pdf.drawString(left, y, line)
        y -= 16

    y -= 10
    pdf.setFillColor(HexColor("#7A5A22"))
    pdf.setFont("Helvetica", 12)
    for line in wrap("Move: " + move, "Helvetica", 12, maxw, pdf):
        pdf.drawString(left, y, line)
        y -= 16

    pdf.setFillColor(GREY)
    pdf.setFont("Helvetica", 7)
    pdf.drawString(left, y0 + 22,
                   f"{kode} {nama} - Basic Elementary - kartu {i + 1:02d}/{total} - Pertemuan {meet}")


def cut_marks(pdf):
    pdf.setStrokeColor(HexColor("#C9C9C9"))
    pdf.setLineWidth(0.4)
    pdf.setDash(3, 4)
    pdf.line(CW, 0, CW, A4H)
    pdf.line(0, CH, A4W, CH)
    pdf.setDash()


def strip_name(kode, nama):
    return f"{kode}-{nama.lower().replace(' & ', '-').replace(' ', '-')}"


def build_pdf(kode, tema):
    kartu = tema["kartu"]
    total = len(kartu)
    sheets = (total + 3) // 4
    out = HERE / f"kartu-{strip_name(kode, tema['nama'])}-a6.pdf"
    pdf = canvas.Canvas(str(out), pagesize=(A4W, A4H))
    for sheet in range(sheets):
        for slot in range(4):
            i = sheet * 4 + slot
            if i < total:
                draw_front(pdf, kartu[i], i, slot)
        cut_marks(pdf)
        pdf.showPage()
    # belakang: posisi dicerminkan supaya pas dengan duplex "flip on long edge"
    mirror = [1, 0, 3, 2]
    for sheet in range(sheets):
        base = sheet * 4
        for slot in range(4):
            k = mirror[slot]
            i = base + k
            if i < total:
                draw_back(pdf, kartu[i], i, slot, kode, tema["nama"], total)
        cut_marks(pdf)
        pdf.showPage()
    pdf.save()
    return out


def load_font(size):
    for p in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "/usr/share/fonts/TTF/DejaVuSans-Bold.ttf",
    ):
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def contact_sheet(kode, tema):
    kartu = tema["kartu"]
    cell, gap, pad = 250, 8, 14
    cols = 4
    rows = (len(kartu) + cols - 1) // cols
    w = pad * 2 + cell * cols + gap * (cols - 1)
    h = pad * 2 + (cell + 26) * rows + gap * (rows - 1)
    sheet = Image.new("RGB", (w, h), "white")
    d = ImageDraw.Draw(sheet)
    font = load_font(17)
    for i, card in enumerate(kartu):
        c, r = i % cols, i // cols
        x = pad + c * (cell + gap)
        y = pad + r * (cell + 26 + gap)
        art = card[5]
        if isinstance(art, str) and "/" in art:
            im = Image.open(IMG / art).convert("RGB").resize((cell, cell), Image.LANCZOS)
            sheet.paste(im, (x, y))
        else:
            d.rectangle([x, y, x + cell - 1, y + cell - 1], fill="#F4F4F4")
            if art[0] == "number":
                d.text((x + 10, y + 6), art[1], fill="#3A2A1E", font=load_font(90))
            else:
                d.rectangle([x + 40, y + 40, x + cell - 40, y + cell - 40],
                            fill=art[1], outline="#3A2A1E", width=4)
        label = card[0]
        tw = d.textlength(label, font=font)
        d.text((x + (cell - tw) / 2, y + cell + 4), label, fill="#3A2A1E", font=font)
    out = HERE / f"pratinjau-{strip_name(kode, tema['nama'])}.png"
    sheet.save(out, optimize=True)
    return out


def main(argv):
    pilih = argv[1:] or [k for k in ORDER if THEMES[k]["kartu"]]
    for kode in pilih:
        tema = THEMES[kode]
        if not tema["kartu"]:
            print(f"{kode} {tema['nama']}: tanpa kartu, dilewati")
            continue
        pdf = build_pdf(kode, tema)
        png = contact_sheet(kode, tema)
        print(f"{kode} {tema['nama']}: {pdf.name} + {png.name}")


if __name__ == "__main__":
    main(sys.argv)
