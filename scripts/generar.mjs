// Uso: node scripts/generar.mjs <actor|fotogramas|voz|video> [id de plano...]
// Cada fase guarda en work/ y salta lo ya hecho, para no pagar dos veces. Borra un archivo para repetirlo.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { generateImage, generateSpeech, experimental_generateVideo as generateVideo } from 'ai';

const serie = JSON.parse(fs.readFileSync('serie.json'));
const { planos } = JSON.parse(fs.readFileSync('episodio-01/planos.json'));
const [fase, ...ids] = process.argv.slice(2);
const W = 'work/ep01', ACTOR = 'actor.png';
fs.mkdirSync(W, { recursive: true });
const lista = planos.filter(p => !ids.length || ids.includes(p.id));
const falta = f => !fs.existsSync(f) || (console.log('ya existe', f), false);
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);

async function imagen(prompt, refs, out) {
  const r = await generateImage({ model: serie.imagen, size: '1024x1536', maxRetries: 0,
    prompt: refs.length ? { text: prompt, images: refs.map(f => fs.readFileSync(f)) } : prompt });
  fs.writeFileSync(out, r.image.uint8Array); console.log('ok', out);
}

if (fase === 'actor' && falta(ACTOR))
  await imagen(`Casting reference photo, waist up, facing camera, neutral grey daylight: ${serie.protagonista}. ${serie.estilo}`, [], ACTOR);

if (fase === 'fotogramas') for (const p of lista) {
  const out = `${W}/${p.id}.png`;
  if (falta(out)) await imagen(p.actor === false ? `${p.imagen}. ${serie.estilo}`
    : `${p.imagen}. The man is exactly the person in the reference photo, same face, hair, beard and clothes: ${serie.protagonista}. ${serie.estilo}`,
    p.actor === false ? [] : [ACTOR], out);
}

if (fase === 'voz') {
  if (!serie.voz.id) throw new Error('Elige la voz en serie.json (voz.id)');
  for (const p of lista.filter(p => p.texto)) {
    const out = `${W}/${p.id}.mp3`;
    if (!falta(out)) continue;
    const r = await generateSpeech({ model: serie.voz.modelo, voice: serie.voz.id, language: serie.voz.idioma,
      instructions: serie.voz.instrucciones, text: p.texto, outputFormat: 'mp3', maxRetries: 0 });
    fs.writeFileSync(out, r.audio.uint8Array); console.log('ok', out);
  }
}

if (fase === 'video') for (const p of lista) {
  const out = `${W}/${p.id}.mp4`, voz = `${W}/${p.id}.mp3`;
  if (!falta(out)) continue;
  // El modelo solo lee el audio por URL: AUDIO_BASE_URL es donde estén publicados los mp3.
  if (p.habla && !process.env.AUDIO_BASE_URL) throw new Error('Falta AUDIO_BASE_URL para la sincronía labial');
  const seg = Math.max(3, Math.ceil((p.texto ? dur(voz) + 0.4 : p.seg) + (p.cola ?? 0)));
  const r = await generateVideo({ model: serie.video, resolution: '1080x1920', aspectRatio: '9:16', duration: seg,
    generateAudio: true, maxRetries: 0, prompt: `${p.accion} ${serie.estilo}`,
    frameImages: [{ image: fs.readFileSync(`${W}/${p.id}.png`), frameType: 'first_frame' }],
    providerOptions: { alibaba: { negativePrompt: serie.negativo, pollTimeoutMs: 1200000,
      ...(p.habla && { audioUrl: `${process.env.AUDIO_BASE_URL}/${p.id}.mp3` }) } } });
  if (r.warnings?.length) console.log(p.id, r.warnings);
  fs.writeFileSync(out, r.videos[0].uint8Array); console.log('ok', out, seg + 's');
}
