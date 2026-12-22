# 30 días a -50 °C

Serie animada vertical. Episodio 1: `episodio-01/dia-1.mp4`.

- `episodio-01/planos.json`: guion por planos.
- `animacion/`: personaje (`base.js`), escenarios, escenas, voz, sonidos y render.
- `serie.json` y `scripts/`: versión alternativa hiperrealista con IA de pago. Sin probar.

## Volver a generar el episodio

Necesita Python con `voxcpm faster-whisper scipy soundfile`, ffmpeg, Playwright, la fuente Inter y una copia de
openbmb/VoxCPM2 (Hugging Face, licencia Apache 2.0). La voz fija del protagonista es `animacion/voz-protagonista.wav`:
está diseñada por IA a partir de una descripción y no imita a nadie. Hay que usarla en todos los episodios.

    python animacion/voz.py VoxCPM2 work/ep01
    python animacion/sonido.py work/ep01
    node animacion/render.mjs work/ep01 episodio-01/dia-1.mp4

Al publicar, conviene indicar en la descripción que la voz está generada con IA.
