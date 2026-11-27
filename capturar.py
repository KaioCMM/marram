# Capturas de página inteira com o Chromium headless do Playwright; recorta o fundo sobrando no pé.
import subprocess, sys
from PIL import Image
C=r"C:\Users\kaiop\AppData\Local\ms-playwright\chromium_headless_shell-1243\chrome-headless-shell-win64\chrome-headless-shell.exe"
import os
BASE=os.environ.get("BASE","file:///D:/Projetos_dev/marram/")
def shot(page,nome,w,h,dark=False):
    out=f"D:/Projetos_dev/marram/capturas/{nome}.png"
    args=[C,"--headless","--disable-gpu","--hide-scrollbars","--virtual-time-budget=20000","--force-prefers-reduced-motion","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader",f"--window-size={w},{h}",f"--screenshot={out}"]
    if dark: args.append("--force-dark-mode"); args.append("--enable-features=WebContentsForceDark:inversion_method/cielab_based,image_behavior/none")
    args.append(BASE+page)
    subprocess.run(args,capture_output=True)
    im=Image.open(out).convert("RGB"); bg=im.getpixel((w//2,h-1)); px=im.load(); l=h-1
    while l>0 and all(px[x,l]==bg for x in range(0,w,16)): l-=1
    im.crop((0,0,w,min(h,l+2))).save(out); print(nome,w,'x',l+2)
jobs=sys.argv[1:] or ['all']
if 'all' in jobs or 'desk' in jobs:
    shot("index.html","home-desktop",1440,6400); shot("collection.html","collection-desktop",1440,4200); shot("product.html","product-desktop",1440,4600)
if 'all' in jobs or 'mob' in jobs:
    shot("index.html","home-mobile",390,9000); shot("collection.html","collection-mobile",390,7000); shot("product.html","product-mobile",390,7600)
if 'cine' in jobs:
    shot("cinema.html","cinema-desktop",1440,6200); shot("cinema.html","cinema-mobile",390,7400); shot("cinema.html?theme=dark","cinema-fold-dark",1440,900); shot("cinema.html","cinema-fold",1440,900)
if 'all' in jobs or 'dark' in jobs:
    shot("index.html?theme=dark","home-dark",1440,6400); shot("product.html?theme=dark","product-fold-dark",1440,900)
if 'all' in jobs or 'fold' in jobs:
    shot("index.html","home-fold",1440,900); shot("product.html","product-fold",1440,900); shot("index.html","home-fold-mobile",390,844)
