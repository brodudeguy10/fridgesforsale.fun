from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, random
F = '/usr/share/fonts/truetype/google-fonts/ofl/'
ANTON = F + 'anton/Anton-Regular.ttf'; DM = F + 'dmsans/DMSans[opsz,wght].ttf'; MONO = F + 'anonymouspro/AnonymousPro-Bold.ttf'
OUT = '/home/claude/club/public/house/'
S = 400
def base(c1, c2, seed):
    random.seed(seed); im = Image.new('RGB', (S, S)); d = ImageDraw.Draw(im)
    for y in range(S):
        t = y / S; d.line([(0, y), (S, y)], fill=tuple(int(c1[i] * (1 - t) + c2[i] * t) for i in range(3)))
    # frost crystals from the edges
    fr = Image.new('RGBA', (S, S), (0, 0, 0, 0)); g = ImageDraw.Draw(fr)
    def grow(x, y, a, L, dpt):
        if dpt <= 0 or L < 2: return
        x1, y1 = x + math.cos(a) * L, y + math.sin(a) * L; g.line([(x, y), (x1, y1)], fill=(225, 245, 255, 30 + dpt * 12), width=max(1, dpt // 3))
        grow(x1, y1, a + random.uniform(-0.25, 0.25), L * 0.78, dpt - 1)
        if random.random() < 0.6: grow(x1, y1, a + 0.7, L * 0.5, dpt - 2)
        if random.random() < 0.6: grow(x1, y1, a - 0.7, L * 0.5, dpt - 2)
    for i in range(70):
        side = i % 4; u = random.random() * S
        x, y, a = [(u, 0, math.pi / 2), (u, S, -math.pi / 2), (0, u, 0), (S, u, math.pi)][side]
        grow(x, y, a + random.uniform(-0.6, 0.6), random.uniform(8, 22), 6)
    im.paste(fr, (0, 0), fr); return im
def text(im, title, artist, meta, accent):
    d = ImageDraw.Draw(im)
    lines = title.upper().split('\n'); size = 62 if max(len(l) for l in lines) < 12 else 46
    f = ImageFont.truetype(ANTON, size); y = S - 62 - len(lines) * (size + 4)
    for l in lines:
        d.text((24, y + 2), l, font=f, fill=(0, 0, 0)); d.text((22, y), l, font=f, fill=(242, 251, 255)); y += size + 4
    d.text((24, S - 52), artist, font=ImageFont.truetype(DM, 17), fill=accent)
    d.text((24, S - 28), meta, font=ImageFont.truetype(MONO, 15), fill=(138, 230, 255))
    d.text((S - 118, 18), 'CLUB FREEZE', font=ImageFont.truetype(ANTON, 18), fill=(233, 247, 255))
    d.text((S - 118, 40), 'HOUSE CRATE', font=ImageFont.truetype(MONO, 11), fill=(111, 138, 163))
def glow(im, xy, r, col, a=150):
    gl = Image.new('RGBA', (S, S), (0, 0, 0, 0)); g = ImageDraw.Draw(gl); x, y = xy
    g.ellipse([x - r, y - r, x + r, y + r], fill=col + (a,)); gl = gl.filter(ImageFilter.GaussianBlur(r * 0.45)); im.paste(gl, (0, 0), gl)

# 1. precinct 9: the light bar over the interrogation table
im = base((10, 12, 26), (4, 5, 10), 9)
glow(im, (120, 70), 90, (40, 90, 255)); glow(im, (280, 70), 90, (255, 40, 70))
d = ImageDraw.Draw(im); d.rounded_rectangle([90, 58, 310, 82], 8, fill=(20, 22, 30), outline=(80, 90, 110))
d.rectangle([96, 62, 196, 78], fill=(70, 130, 255)); d.rectangle([204, 62, 304, 78], fill=(255, 70, 90))
d.ellipse([170, 150, 230, 210], outline=(233, 247, 255), width=4); d.text((182, 158), '9', font=ImageFont.truetype(ANTON, 38), fill=(233, 247, 255))
text(im, 'Precinct 9\n(Interrogation Dub)', 'Precinct 9 Soundsystem', '122 BPM · 7A · Dm', (255, 120, 140)); im.save(OUT + 'precinct-9-interrogation-dub.png')

# 2. main room: the snowflake
im = base((14, 34, 56), (4, 7, 14), 8); glow(im, (200, 125), 110, (90, 200, 255), 120); d = ImageDraw.Draw(im)
for k in range(6):
    a = k * math.pi / 3; x1, y1 = 200 + math.cos(a) * 76, 125 + math.sin(a) * 76; d.line([(200, 125), (x1, y1)], fill=(233, 247, 255), width=6)
    for s in (0.45, 0.7):
        xm, ym = 200 + math.cos(a) * 76 * s, 125 + math.sin(a) * 76 * s
        for side in (-1, 1): d.line([(xm, ym), (xm + math.cos(a + side * 0.8) * 24, ym + math.sin(a + side * 0.8) * 24)], fill=(233, 247, 255), width=4)
text(im, 'CLUB FREEZE\n(Main Room)', 'the house feat. brody', '126 BPM · 8A · Am', (138, 230, 255)); im.save(OUT + 'club-freeze-main-room.png')

# 3. three cup shuffle: which one is it under
im = base((26, 16, 40), (6, 4, 10), 3); d = ImageDraw.Draw(im)
for i, x in enumerate((90, 200, 310)):
    glow(im, (x, 150), 46, [(255, 92, 138), (138, 230, 255), (93, 255, 157)][i], 90); d = ImageDraw.Draw(im)
    d.polygon([(x - 38, 190), (x + 38, 190), (x + 26, 110), (x - 26, 110)], fill=(200, 60, 70), outline=(255, 160, 160))
    d.rectangle([x - 40, 186, x + 40, 196], fill=(150, 40, 50))
d.ellipse([190, 202, 210, 222], fill=(242, 251, 255)); d.text((188, 60), '?', font=ImageFont.truetype(ANTON, 34), fill=(233, 247, 255))
text(im, 'Three Cup\nShuffle', 'The Shell Game', '132 BPM · 9A · Em', (255, 180, 64)); im.save(OUT + 'three-cup-shuffle.png')

# 4. hall of the mountain fridge: the mountain, and the fridge inside it
im = base((18, 22, 40), (6, 6, 12), 4); glow(im, (200, 120), 110, (160, 120, 255), 90); d = ImageDraw.Draw(im)
d.polygon([(10, 250), (130, 80), (200, 150), (260, 60), (390, 250)], fill=(26, 30, 48), outline=(120, 140, 190))
d.polygon([(130, 80), (110, 110), (150, 108)], fill=(233, 247, 255)); d.polygon([(260, 60), (238, 96), (280, 92)], fill=(233, 247, 255))
d.rounded_rectangle([176, 150, 224, 240], 6, fill=(220, 232, 240), outline=(255, 255, 255)); d.line([(176, 182), (224, 182)], fill=(140, 150, 160), width=2)
d.rectangle([214, 160, 218, 176], fill=(120, 130, 140)); d.rectangle([214, 190, 218, 214], fill=(120, 130, 140))
glow(im, (200, 196), 22, (255, 220, 140), 70)
text(im, 'Hall of the\nMountain Fridge', 'Grieg vs. The Fridge', '140 BPM · 10A · Bm', (190, 160, 255)); im.save(OUT + 'hall-of-the-mountain-fridge.png')
print('covers ok')
