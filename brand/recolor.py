
import shutil, os
from PIL import Image
from collections import Counter

TARGET = (18, 188, 242)

def is_blue(p):
    r, g, b, a = p
    # qualquer croma azul (inclui halo ciano e sombras azuladas), nunca preto/branco/vermelho
    return a > 0 and (b - r) > 20 and b > 60

def recolor(path, backup):
    shutil.copy2(backup, path)          # parte do original
    im = Image.open(path).convert('RGBA')
    px = list(im.getdata())
    changed = 0
    for i, p in enumerate(px):
        if is_blue(p):
            px[i] = (TARGET[0], TARGET[1], TARGET[2], p[3])
            changed += 1
    out = Image.new('RGBA', im.size)
    out.putdata(px)
    out.save(path, 'PNG', optimize=True)
    print(f'{os.path.basename(path)}: {im.size[0]}x{im.size[1]} | pixels recoloridos {changed}')

recolor('public/img/logo-dark.png', 'brand/original/logo-dark.png')
recolor('public/img/logo-light.png', 'brand/original/logo-light.png')
