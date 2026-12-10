/* the analyzer, off the main thread */
import { analyze, type Options } from './analyze';
self.onmessage = (e: MessageEvent<{ id: string; pcm: Float32Array; opts?: Options }>) => {
  const { id, pcm, opts } = e.data;
  try {
    const a = analyze(pcm, { ...(opts || {}), onProgress: f => (self as unknown as Worker).postMessage({ id, progress: f }) });
    (self as unknown as Worker).postMessage({ id, analysis: a }, [a.wave.low.buffer, a.wave.mid.buffer, a.wave.high.buffer]);
  } catch (err) { (self as unknown as Worker).postMessage({ id, error: String(err) }); }
};
