/* precompute the radio station's tempo + key for the table (display only: the browser still reads each record itself) */
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync } from 'node:fs';
import { analyze, SR } from '../src/analysis/analyze';
const root = process.argv[2], out = process.argv[3];
const j = JSON.parse(readFileSync(root + '/racing/music/tracks.json', 'utf8')) as { tracks: { id: string; file: string; title: string }[] };
const res: Record<string, unknown> = {};
for (const t of j.tracks) {
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', root + '/racing/' + t.file, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
  const a = analyze(new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength)));
  res[t.id] = { bpm: a.bpm, key: a.key, camelot: a.camelot, variable: a.variable, confidence: +a.confidence.toFixed(2) };
  console.log(t.id.padEnd(22), a.bpm.toFixed(2), a.camelot, a.key, a.variable ? 'VARIABLE' : '', a.confidence.toFixed(2));
}
writeFileSync(out, JSON.stringify(res));
