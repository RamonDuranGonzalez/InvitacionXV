# Invitación Digital de XV Años — Jocelyn Yaritzi Valdez Valdez (16/01/2027)

Invitación web interactiva hecha con **HTML, CSS y JavaScript Vanilla** en tonos **Fiusha**, rosa perla y berry profundo.

## Estructura del proyecto

```text
├── index.html                   # Estructura principal de la invitación de XV Años
├── css/
│   └── styles.css               # Paleta Fiusha, sobre 3D y diseño editorial
├── js/
│   ├── config.js                # Configuración editable (itinerario, música, WhatsApp, galería)
│   └── main.js                  # Sobre 3D con salto directo, contador, reproductor, .ics
└── assets/
    ├── img/
    │   ├── xv-hero-bg.jpg       # Portada floral y seda en tonos Fiusha
    │   └── xv-countdown-bg.jpg  # Fondo nocturno para cuenta regresiva y cierre
    └── audio/
        └── vals-xv-generico.mp3 # Melodía instrumental genérica de XV Años
```

## Cómo agregar la canción "Por Favor No Crezcas Más"

1. Copia tu archivo `.mp3` (por ejemplo `no-crezcas-mas.mp3`) dentro de `assets/audio/`.
2. Abre `js/config.js` y actualiza el bloque `music`:
   ```js
   music: {
     title: "No Crezcas Más",
     artist: "Tercer Cielo",
     src: "assets/audio/no-crezcas-mas.mp3",
     startTime: 0,
     volume: 0.65,
   },
   ```

## Cómo agregar fotos a la galería o actualizar el teléfono de WhatsApp

- **Galería:** Copia las fotos de Jocelyn en `assets/img/` y agrégalas al arreglo `gallery` en `js/config.js`. La sección **"Mis Momentos"** aparecerá automáticamente.
- **WhatsApp:** Coloca el número con lada (ej. `"527861078714"`) en `whatsapp.phone` dentro de `js/config.js`.
- **Itinerario y horarios:** Edita el arreglo `itinerary` en `js/config.js` para ajustar horas o agregar momentos.
