"""Imagen para compartir (Open Graph, 1200x630): logo circular original centrado sobre el ciruela del hero.
El logo solo se reduce (620 -> 540 px): entra completo en el recorte cuadrado central de 630 px que usa WhatsApp,
incluso si la miniatura es circular. Uso, desde la raiz del repo: python docs/marca/imagen-compartir.py
Si se cambia la imagen, cambiar tambien el nombre (WhatsApp y Facebook guardan la anterior)."""
import numpy as np
from PIL import Image

W, H, D = 1200, 630, 540
SALIDA = 'public/og/almas-lindas-logo.jpg'
y, x = np.mgrid[0:H, 0:W]
halo = np.clip(1 - np.hypot(x - W / 2, y - H / 2) / 620, 0, 1)[..., None] ** 1.4
fondo = np.array([36, 20, 28.0]) + halo * np.array([44, 22, 34.0])
fondo += np.random.default_rng(7).uniform(-.5, .5, fondo.shape)  # evita bandas en el degrade
img = Image.fromarray(np.clip(fondo.round(), 0, 255).astype('uint8'), 'RGB')
logo = Image.open('src/assets/marca/logo-almas-lindas.png').convert('RGBa').resize((D, D), Image.LANCZOS).convert('RGBA')
img.paste(logo, ((W - D) // 2, (H - D) // 2), logo)
img.save(SALIDA, quality=93, subsampling=0, optimize=True)
