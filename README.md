# 30 días a -50 °C

Serie animada vertical. Episodio 1: `episodio-01/dia-1.mp4`.

- `episodio-01/planos.json`: guion por planos.
- `animacion/`: personaje (`base.js`), escenarios, escenas, voz, sonidos y render.
- `serie.json` y `scripts/`: versión alternativa hiperrealista con IA de pago. Sin probar.

## Volver a generar el episodio

Necesita Python con `voxcpm faster-whisper scipy soundfile`, ffmpeg, Playwright, la fuente Inter y una copia de
openbmb/VoxCPM2 (Hugging Face, licencia Apache 2.0). La voz fija del protagonista es `animacion/voz-protagonista.wav`:
está diseñada por IA a partir de una descripción y no imita a nadie. Hay que usarla en todos los episodios.

    python animacion/voz.py VoxCPM2 episodio-01/planos.json work/ep01
    python animacion/sonido.py work/ep01
    node animacion/render.mjs work/ep01 episodio-01/dia-1.mp4

Día 2 (guion en `episodio-02/planos.json`, dibujo en `animacion/escenas2.js`, sonido y música en `animacion/sonido2.py`):

    python animacion/voz.py VoxCPM2 episodio-02/planos.json work/ep02
    python animacion/sonido2.py work/ep02
    node animacion/render.mjs work/ep02 episodio-02/dia-2.mp4

Días 3 y 4 (`episodio-0N/planos.json`, `animacion/escenasN.js`, `animacion/sonidoN.py`): igual, cambiando el número. La música y
los efectos con eco que comparten desde el día 2 están en `animacion/suspense.py`.

Reparto fijo: los colores y rasgos de cada personaje están en `REPARTO` (`animacion/base.js`) y sus voces en
`animacion/voz-protagonista.wav`, `voz-vecino.wav`, `voz-anciano.wav` y `voz-vega.wav` (en el día 3, tras la puerta, `voz-sotano.wav`).

Al publicar, conviene indicar en la descripción que la voz está generada con IA.
