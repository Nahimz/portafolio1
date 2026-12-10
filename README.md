# Portafolio NCS-01 · Nahim Chavez

Reproductor 3D interactivo hecho con HTML, CSS y JavaScript puro.

## Estructura
```
portafolio-nahim/
├── index.html
├── css/style.css            estilos
├── js/data.js               contenido: enlaces, temas, proyectos, CV, canciones
├── js/app.js                funcionamiento: navegación, 3D, audio
└── assets/
    ├── cv/Nahim_Chavez_CV.pdf
    ├── covers/projects/     portadas de proyectos (.jpg)
    ├── covers/music/        portadas de canciones (.jpg)
    └── music/               canciones (.mp3)
```

## Cómo abrirlo
Abre la carpeta en VS Code y usa **Live Server** (clic derecho en `index.html` → Open with Live Server).

## Nombres de archivos
Portadas: JPG cuadrado de 1024 × 1024 px.

| Qué | Carpeta | Nombre |
|---|---|---|
| MasterGame | assets/covers/projects/ | mastergame.jpg |
| Spinosaurus | assets/covers/projects/ | spinosaurus.jpg |
| Tolbrín Web | assets/covers/projects/ | tolbrin.jpg |
| Viddown | assets/covers/projects/ | viddown.jpg |
| CRUD de reservas | assets/covers/projects/ | crud-reservas.jpg |
| Entombed (portada) | assets/covers/music/ | entombed.jpg |
| Don't Be Dumb / Trip Baby (portada) | assets/covers/music/ | dont-be-dumb-trip-baby.jpg |
| Trife Life (portada) | assets/covers/music/ | trife-life.jpg |
| Entombed (audio) | assets/music/ | entombed.mp3 |
| Don't Be Dumb / Trip Baby (audio) | assets/music/ | dont-be-dumb-trip-baby.mp3 |
| Trife Life (audio) | assets/music/ | trife-life.mp3 |

## Editar
- Enlaces de LinkedIn y GitHub: inicio de `js/data.js`.
- Si cambias CSS o JS y el navegador muestra lo viejo, sube el `?v=11` en `index.html` o usa Ctrl + Shift + R.
