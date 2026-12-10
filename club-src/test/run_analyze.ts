/* node test: decode with ffmpeg to 22050 mono, run the analyzer, print what it found */
import { execFileSync } from 'node:child_process';
import { analyze, SR } from '../src/analysis/analyze';
const files = process.argv.slice(2);
const out: any[] = [];
for (const f of files) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
  const x = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
  const t = Date.now(); const a = analyze(new Float32Array(x));
  const ms = Date.now() - t;
  const name = f.split('/').pop()!.slice(0, 48);
  console.log(`${name.padEnd(50)} ${a.bpm.toFixed(2).padStart(7)} bpm  beat1 ${a.firstBeat.toFixed(3)}s  conf ${a.confidence.toFixed(2)}${a.variable ? ' VARIABLE' : ''}  ${a.key.padEnd(4)} ${a.camelot.padEnd(4)} gain ${a.gainDb.toFixed(1)}  ${ms}ms  phrases ${a.phrases.filter(p => p.kind !== 'phrase').map(p => p.kind[0] + p.bar).join(' ')}`);
  out.push({ file: f, bpm: a.bpm, firstBeat: a.firstBeat, conf: a.confidence, variable: a.variable, key: a.key, camelot: a.camelot, gainDb: a.gainDb, phrases: a.phrases, bars: a.bars.length, ms });
}
if (process.env.OUT) (await import('node:fs')).writeFileSync(process.env.OUT, JSON.stringify(out, null, 1));
