// Une los planos de work/ep01, mezcla voz y ambiente, incrusta subtítulos y añade el cierre.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const { planos, final } = JSON.parse(fs.readFileSync('episodio-01/planos.json'));
const W = process.env.DIR ?? 'work/ep01', OUT = process.argv[2] ?? 'episodio-01/dia-1.mp4', FIN = 3.5;
const ff = a => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: ['ignore', 'inherit', 'inherit'] });
const probe = (f, ...a) => execFileSync('ffprobe', ['-v', 'error', ...a, '-of', 'csv=p=0', f]).toString().trim();
const dur = f => +probe(f, '-show_entries', 'format=duration');
const t = s => { const c = Math.round(s * 100); return `${Math.floor(c / 360000)}:${String(Math.floor(c / 6000) % 60).padStart(2, 0)}:${String(Math.floor(c / 100) % 60).padStart(2, 0)}.${String(c % 100).padStart(2, 0)}`; };
const trozos = s => { const r = ['']; for (const w of s.split(' ')) {
  const u = r.at(-1); if (u && ((u + ' ' + w).length > 26 || /[.:,]$/.test(u) && u.length > 12)) r.push(w); else r[r.length - 1] = (u + ' ' + w).trim(); } return r; };
let T = 0; const ev = [], partes = [];
const di = (a, b, est, x) => ev.push(`Dialogue: 0,${t(a)},${t(b)},${est},,0,0,0,,${x}`);
planos.forEach((p, i) => {
  const v = `${W}/${p.id}.mp4`, a = `${W}/${p.id}.mp3`, voz = !!p.texto, ultimo = i === planos.length - 1;
  const d = Math.min(voz ? dur(a) + 0.35 + (p.cola ?? 0) : p.seg, dur(v)), total = d + (ultimo ? FIN : 0);
  const amb = probe(v, '-select_streams', 'a', '-show_entries', 'stream=index') !== '';
  const inp = ['-i', v, ...(voz ? ['-i', a] : [])];
  // En los planos hablados el clip ya trae la voz sincronizada; si no, se añade la voz en off sobre el ambiente.
  const base = amb ? '[0:a]' : 'anullsrc=r=48000:cl=stereo,';
  let af = `${base}aresample=48000,aformat=channel_layouts=stereo,volume=${voz && !p.habla ? 0.35 : 1},apad[b];`;
  af += voz && !p.habla ? '[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=100|100,apad[n];[b][n]amix=inputs=2:normalize=0:duration=longest[m];[m]' : '[b]';
  af += `atrim=0:${total},afade=t=in:d=0.04,afade=t=out:st=${total - (ultimo ? 1.5 : 0.06)}:d=${ultimo ? 1.5 : 0.06}[a]`;
  const vf = `[0:v]trim=0:${d},setpts=PTS-STARTPTS,scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,fps=30${ultimo ? `,tpad=stop_mode=clone:stop_duration=${FIN},eq=brightness='-0.45*clip((t-${d})/0.6,0,1)':eval=frame` : ''}[v];`;
  const o = `${W}/_${p.id}.mov`;
  ff([...inp, '-filter_complex', vf + af, '-map', '[v]', '-map', '[a]', '-t', `${total}`, '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'pcm_s16le', o]);
  partes.push(o);
  if (p.rotulo) di(T + 0.6, T + d, 'Temp', `{\\fad(300,150)}${p.rotulo}`);
  if (voz) { const tr = trozos(p.texto), n = tr.join('').length, dv = dur(a); let s = T + 0.05;
    for (const x of tr) { const e = s + dv * x.length / n; di(s, e, 'Sub', x); s = e; } }
  T += d; if (ultimo) final.forEach((x, k) => di(T + 0.5 + k * 0.7, T + FIN, k ? 'Fin2' : 'Fin1', `{\\fad(300,0)}${x}`));
  T += total - d;
});
fs.writeFileSync(`${W}/lista.txt`, partes.map(f => `file '${process.cwd()}/${f}'`.replace(`${process.cwd()}//`, '/')).join('\n'));
const st = (n, fs_, col, al, mv, bord) => `Style: ${n},Inter,${fs_},${col},&H00000000,&H80000000,-1,0,1,${bord},2,${al},70,70,${mv}`;
fs.writeFileSync(`${W}/subs.ass`, `[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 0\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, BackColour, Bold, Italic, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV\n${[
  st('Sub', 74, '&H00FFFFFF', 2, 480, 6), st('Temp', 200, '&H00FFFFFF', 8, 300, 5), st('Fin1', 92, '&H00FFFFFF', 8, 760, 5), st('Fin2', 80, '&H00FFE0B0', 8, 900, 5)].join('\n')}\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n${ev.join('\n')}\n`);
ff(['-f', 'concat', '-safe', '0', '-i', `${W}/lista.txt`, '-vf', `ass=${W}/subs.ass`, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000',
  '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT]);
console.log(OUT, T.toFixed(1) + 's');
if (T < 60 || T > 90) console.warn('AVISO: fuera del rango de 60-90 s');
