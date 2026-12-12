"""Gambar ulang kartu 'finger': satu jari telunjuk dari belakang, tanpa tangan.
Gaya kartu lain: isi merah muda bergradasi, garis coklat tebal, latar putih.
Bentuk luar dicat coklat, bentuk dalam dicat gradasi, jadi garis tepi rata.
"""
from PIL import Image, ImageDraw

S = 1024
K = 3                      # gambar 3x lalu perkecil, supaya garis halus
W = S * K

OUT = (74, 42, 29)
SKIN_TOP = (255, 182, 194)
SKIN_BOT = (243, 126, 146)
NAIL = (255, 219, 225)

cx = W // 2
lw = 15 * K                # tebal garis
half_top, half_bot = 100 * K, 84 * K
cap_cy = 300 * K
bot_y = 790 * K
bot_r = 42 * K


def shape(half_t, half_b, cap_center, bottom, bottom_r):
    m = Image.new("L", (W, W), 0)
    d = ImageDraw.Draw(m)
    d.polygon([(cx - half_t, cap_center), (cx + half_t, cap_center),
               (cx + half_b, bottom), (cx - half_b, bottom)], fill=255)
    d.ellipse([cx - half_t, cap_center - half_t, cx + half_t, cap_center + half_t], fill=255)
    d.ellipse([cx - half_b, bottom - bottom_r, cx + half_b, bottom + bottom_r], fill=255)
    return m


outer = shape(half_top, half_bot, cap_cy, bot_y, bot_r)
inset = lw // 2
inner = shape(half_top - inset, half_bot - inset, cap_cy, bot_y - inset, bot_r - inset)

img = Image.new("RGB", (W, W), "white")
img.paste(Image.new("RGB", (W, W), OUT), (0, 0), outer)

grad = Image.new("RGB", (W, W))
gd = ImageDraw.Draw(grad)
y0, y1 = cap_cy - half_top, bot_y
for y in range(W):
    t = min(1.0, max(0.0, (y - y0) / (y1 - y0)))
    gd.line([(0, y), (W, y)],
            fill=tuple(int(SKIN_TOP[i] + (SKIN_BOT[i] - SKIN_TOP[i]) * t) for i in range(3)))
img.paste(grad, (0, 0), inner)

d = ImageDraw.Draw(img)

# kuku
d.rounded_rectangle([cx - 56 * K, 236 * K, cx + 56 * K, 368 * K], radius=42 * K,
                    fill=NAIL, outline=OUT, width=8 * K)

# dua lipatan buku jari
for cy_ in (500, 636):
    d.arc([cx - 68 * K, (cy_ - 26) * K, cx + 68 * K, (cy_ + 26) * K],
          start=202, end=338, fill=OUT, width=10 * K)

img = img.resize((S, S), Image.LANCZOS)
img.save("/tmp/new/finger4.jpg", quality=93)
print("ok")
