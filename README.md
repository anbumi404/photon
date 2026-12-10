# PHOTON

**Cada descubrimiento comienza con la luz.** Una experiencia educativa para explorar el espectro electromagnético y descubrir cómo la luz transporta información.

Incluye una intro espacial original de 4,6 segundos en la página de inicio, una vez por sesión, con opción de omitir, soporte de teclado y movimiento reducido. Su estética está inspirada en la exploración espacial; el proyecto no está afiliado a la NASA.
Proyecto académico de Física — Universidad Autónoma de Manizales.

## Ejecutar
Extraer todo el ZIP. Para compartir estado entre páginas, abrir una terminal en la carpeta y ejecutar `python -m http.server 8000` (en Windows también `py -m http.server 8000`). Abrir http://localhost:8000/index.html. No necesita internet ni dependencias externas. También se puede abrir index.html directamente, pero el almacenamiento entre páginas file:// depende del navegador.

## Validación
`node tests/physics.test.js` verifica diez condiciones numéricas y de codificación. `node --check js/physics.js`, `node --check js/lab.js`, `node --check js/site.js` verifican sintaxis. Se verificaron referencias locales de HTML. No se pudo ejecutar una prueba gráfica en navegador en el entorno de entrega.

## Alcance y pendientes
16 páginas, cuatro instrumentos, navegación guiada, galería expansible y CSV. Las escenas usan proyección de coordenadas 3D con Canvas 2D, no Three.js/WebGL. Las imágenes son esquemas SVG locales, no fotografías NASA: la red del entorno no permite descargar los originales. Se incluyen enlaces a fuentes para consulta. Las cifras y publicaciones contemporáneas no se verificaron externamente. No se incluyen analizador espectral de LED, fórmulas interactivas variable por variable ni todos los controles y gráficos del diseño ideal. El modelo óptico es educativo, no calibrado experimentalmente.

## Guion (5 minutos)
0:00 pregunta inicial; 0:30 campos E/B y c=λf; 1:20 espectro; 2:00 OOK; 2:40 laboratorio (1 m a 2 m, obstáculo y ruido); 4:30 aplicaciones y conclusión.
