// Uso: node build/videos/render.js [video...]            -> media/video-<nombre>.mp4
//      node build/videos/render.js --fotos DIR video t1 t2  -> fotogramas sueltos para revisar
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const FPS = 30, AQUI = __dirname, MEDIA = path.join(AQUI, '..', '..', 'media');
const TODOS = ['general', 'belleza', 'ropa', 'colmado', 'ferreteria', 'ferreteria-mujer', 'ferreteria-chatterbox-hombre', 'ferreteria-chatterbox-mujer', 'ferreteria-voz1', 'ferreteria-voz2',
  ...['comida', 'ropa', 'talleres', 'celulares', 'colmado', 'belleza', 'repuestos', 'mayorista'].map((n) => `serie-${n}`)];

async function abrir(nav, video) {
  const p = await nav.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => { throw e; });
  await p.goto(`file://${AQUI}/escena.html?v=${video}`);
  await p.evaluate(() => Promise.all([...[500, 600, 700, 800].map((w) => document.fonts.load(`${w} 20px Inter`)), ...[...document.images].map((i) => i.decode())]));
  return p;
}

async function producir(nav, video) {
  const p = await abrir(nav, video);
  const n = Math.round((await p.evaluate(() => DURACION)) * FPS);
  const wav = `/tmp/musica-${video}.wav`;
  execFileSync('python3', [path.join(AQUI, 'musica.py'), await p.evaluate(() => sonidos()), wav]);
  const salida = path.join(MEDIA, video.startsWith('serie-') ? `${video.replace('serie', 'reel')}.mp4` : `video-${video}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-i', wav,
    '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', n / FPS, '-movflags', '+faststart', salida], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) {
    await p.evaluate((t) => ver(t), i / FPS);
    const jpg = await p.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(jpg)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  const codigo = await new Promise((r) => ff.on('close', r));
  await p.close();
  if (codigo) throw new Error(`ffmpeg falló con ${video}`);
  console.log(salida);
}

(async () => {
  const args = process.argv.slice(2);
  const nav = await chromium.launch();
  if (args[0] === '--fotos') {
    const [, dir, video, ...ts] = args;
    fs.mkdirSync(dir, { recursive: true });
    const p = await abrir(nav, video);
    for (const t of ts) { await p.evaluate((x) => ver(x), +t); await p.screenshot({ path: `${dir}/${video}-${t.padStart(5, '0')}.jpg`, type: 'jpeg', quality: 85 }); }
  } else {
    await Promise.all((args.length ? args : TODOS).map((v) => producir(nav, v)));
  }
  await nav.close();
})();
