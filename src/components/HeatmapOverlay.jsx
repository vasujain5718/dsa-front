import { useMemo } from 'react';

/**
 * HeatmapOverlay — Vertical bar showing plagiarism density
 * Green (clean) → Yellow → Red (heavy plagiarism)
 */
export default function HeatmapOverlay({ textLength, segments, side }) {
  const heatSegments = useMemo(() => {
    if (!textLength || !segments || segments.length === 0) return [];

    const BUCKETS = 40;
    const bucketSize = Math.ceil(textLength / BUCKETS);
    const density = new Float32Array(BUCKETS);

    for (const seg of segments) {
      const s = side === 'A' ? seg.docA : seg.docB;
      if (!s || s.startChar === undefined) continue;

      const startBucket = Math.floor(s.startChar / bucketSize);
      const endBucket = Math.min(Math.floor(s.endChar / bucketSize), BUCKETS - 1);

      for (let b = startBucket; b <= endBucket; b++) {
        density[b] += 1;
      }
    }

    // Normalize
    let max = 0;
    for (let i = 0; i < BUCKETS; i++) {
      if (density[i] > max) max = density[i];
    }

    const result = [];
    for (let i = 0; i < BUCKETS; i++) {
      const norm = max > 0 ? density[i] / max : 0;
      result.push({
        top: `${(i / BUCKETS) * 100}%`,
        height: `${(1 / BUCKETS) * 100}%`,
        color: densityColor(norm),
        opacity: Math.max(norm, 0.08),
      });
    }

    return result;
  }, [textLength, segments, side]);

  if (heatSegments.length === 0) return <div className="heatmap" style={{ background: 'var(--bg-secondary)' }} />;

  return (
    <div className="heatmap" title="Plagiarism density">
      {heatSegments.map((seg, i) => (
        <div
          key={i}
          className="heatmap-segment"
          style={{
            top: seg.top,
            height: seg.height,
            background: seg.color,
            opacity: seg.opacity,
          }}
        />
      ))}
    </div>
  );
}

function densityColor(norm) {
  if (norm < 0.1) return '#1a2332';
  if (norm < 0.3) return 'var(--accent-green)';
  if (norm < 0.6) return 'var(--accent-amber)';
  return 'var(--accent-magenta)';
}
