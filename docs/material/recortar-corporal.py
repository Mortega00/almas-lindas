"""Recorta las fotos del tratamiento corporal y de axilas (24/12/2026). Sin IA, filtros ni retoques:
sólo recorte, promedio de fotogramas idénticos del video (baja el ruido de compresión) y ampliación Lanczos x3.
Uso: python recortar-corporal.py <mediana-del-video.png> <collage.jpeg> <carpeta de salida>
La mediana sale de los fotogramas del video (es una imagen fija: 15 s sin movimiento)."""
import sys
from PIL import Image
video, collage, sal = sys.argv[1:4]
def guardar(im, caja, nombre):
    r = im.crop(caja); r = r.resize((r.width * 3, r.height * 3), Image.LANCZOS)
    r.save(f'{sal}/{nombre}.jpg', quality=90, subsampling=0, optimize=True)  # PIL no copia metadatos
    print(nombre, caja, r.size)
v = Image.open(video).convert('RGB'); c = Image.open(collage).convert('RGB')
# Mismo tamaño y la zona tratada en el mismo lugar del cuadro; afuera quedan rótulos, firma, adhesivos y bordes
guardar(v, (55, 176, 252, 295), 'axilas-antes')
guardar(v, (104, 330, 301, 449), 'axilas-despues')
# Mismo recorte (237 x 317) para las tres sesiones, a la escala original del collage
guardar(c, (51, 626, 288, 943), 'corporal-sesion-1')
guardar(c, (322, 622, 559, 939), 'corporal-sesion-2')
guardar(c, (605, 623, 842, 940), 'corporal-sesion-3')
