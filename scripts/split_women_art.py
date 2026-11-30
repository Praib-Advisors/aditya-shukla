"""Run from the project root:
  python -I scripts/split_women_art.py public/photos/women-empowerment-illustration.jpg public/photos

Cuts the flat women-empowerment artwork into three transparent pieces (title, group of women, marchers) so they can
be re-laid in a tall panel. The background is two flat beige tones; it is removed by flood fill from outside each piece,
so pale areas inside a figure are kept."""
import sys
from collections import deque
from PIL import Image, ImageFilter
src, outdir = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
W, H = im.size
px = im.load()
for pt in [(700, 60), (900, 330), (640, 330), (560, 560)]:
    print("sample", pt, px[pt])

def cut(box, tol, seeds_edges, name):
    c = im.crop(box); w, h = c.size; p = c.load()
    bg = [px[700, 60], px[560, 560]]
    def isbg(rgb):
        return any(max(abs(rgb[i] - b[i]) for i in range(3)) <= tol for b in bg)
    seen = bytearray(w * h); q = deque()
    def push(x, y):
        if 0 <= x < w and 0 <= y < h and not seen[y * w + x] and isbg(p[x, y]):
            seen[y * w + x] = 1; q.append((x, y))
    for x in range(w):
        if "t" in seeds_edges: push(x, 0)
        if "b" in seeds_edges: push(x, h - 1)
    for y in range(h):
        if "l" in seeds_edges: push(0, y)
        if "r" in seeds_edges: push(w - 1, y)
    while q:
        x, y = q.popleft()
        push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1)
    a = Image.new("L", (w, h), 255); ap = a.load()
    for y in range(h):
        for x in range(w):
            if seen[y * w + x]: ap[x, y] = 0
    return c, a

def save(c, a, name, key_all=False, tol=22):
    if key_all:   # the lettering: also clear the background enclosed inside letters such as "o" and "e"
        bgc = px[700, 60]; p = c.load(); ap = a.load()
        for y in range(c.height):
            for x in range(c.width):
                if max(abs(p[x, y][i] - bgc[i]) for i in range(3)) <= tol: ap[x, y] = 0
    if not key_all:   # drop the hair-thin slivers left along the edges of the two background tones
        opened = a.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5))
        from PIL import ImageChops
        a = ImageChops.darker(a, opened)
    a = a.filter(ImageFilter.GaussianBlur(0.6))
    out = c.convert("RGBA"); out.putalpha(a)
    bbox = a.point(lambda v: 255 if v > 40 else 0).getbbox()
    out = out.crop(bbox); out.save(f"{outdir}/{name}.png", optimize=True)
    print(name, out.size, "from bbox", bbox)

c, a = cut((480, 120, 1010, 310), 22, "tblr", "title"); save(c, a, "women-title", key_all=True)
c, a = cut((620, 345, 1012, H), 14, "tblr", "march"); save(c, a, "women-march")
c, a = cut((0, 0, 482, H), 9, "tlr", "group"); save(c, a, "women-group")
print("bg", px[700, 60], "cream", px[560, 560])
