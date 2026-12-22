# 30 días a -50 °C

Serie animada vertical. Episodio 1: `episodio-01/dia-1.mp4`.

- `episodio-01/planos.json`: guion por planos.
- `animacion/`: personaje (`base.js`), escenarios, escenas, voz, sonidos y render.
- `serie.json` y `scripts/`: versión alternativa hiperrealista con IA de pago. Sin probar.

## Volver a generar el episodio

Necesita Python con `piper-tts numpy scipy soundfile`, ffmpeg, Playwright, la fuente Inter y la voz
`es_ES-davefx-medium` de rhasspy/piper-voices (CC0).

    python animacion/voz.py es_ES-davefx-medium.onnx work/ep01
    python animacion/sonido.py work/ep01
    node animacion/render.mjs work/ep01 episodio-01/dia-1.mp4
