# 30 días a -50 °C

Serie animada vertical. Episodio 1: `episodio-01/dia-1.mp4`.

- `episodio-01/planos.json`: guion por planos.
- `animacion/`: personaje (`base.js`), escenarios, escenas, voz, sonidos y render.
- `serie.json` y `scripts/`: versión alternativa hiperrealista con IA de pago. Sin probar.

## Volver a generar el episodio

Necesita Python con `supertonic faster-whisper numpy scipy soundfile`, ffmpeg, Playwright, la fuente Inter y una
copia de Supertone/supertonic-3 (Hugging Face). La voz fija del protagonista es `M1`.

    python animacion/voz.py supertonic-3 work/ep01
    python animacion/sonido.py work/ep01
    node animacion/render.mjs work/ep01 episodio-01/dia-1.mp4

La licencia de la voz (OpenRAIL-M) permite usarla, pero pide indicar que está generada por ordenador: hay que
ponerlo en la descripción al publicar.
