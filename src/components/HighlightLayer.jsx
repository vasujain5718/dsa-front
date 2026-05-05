import { useMemo } from 'react';

/**
 * HighlightLayer — Renders document text with colored highlight spans
 * for matched segments (exact, lcs, near-match).
 */
export default function HighlightLayer({ text, segments, side }) {
  const rendered = useMemo(() => {
    if (!text || !segments || segments.length === 0) return text || '';

    // Build a list of highlight ranges (character-level)
    const ranges = [];
    for (const seg of segments) {
      const s = side === 'A' ? seg.docA : seg.docB;
      if (!s || s.startChar === undefined) continue;
      ranges.push({
        start: s.startChar,
        end: s.endChar,
        type: seg.type,
      });
    }

    // Sort by start position
    ranges.sort((a, b) => a.start - b.start);

    // Merge overlapping ranges
    const merged = [];
    for (const r of ranges) {
      if (merged.length > 0 && r.start <= merged[merged.length - 1].end) {
        const last = merged[merged.length - 1];
        last.end = Math.max(last.end, r.end);
        // Keep the highest-priority type (exact > lcs > near)
        if (typePriority(r.type) > typePriority(last.type)) {
          last.type = r.type;
        }
      } else {
        merged.push({ ...r });
      }
    }

    // Build JSX fragments
    const parts = [];
    let cursor = 0;

    for (const range of merged) {
      const start = Math.max(range.start, 0);
      const end = Math.min(range.end, text.length);

      if (start > cursor) {
        parts.push(<span key={`t-${cursor}`}>{text.slice(cursor, start)}</span>);
      }

      if (start < end) {
        parts.push(
          <span
            key={`h-${start}`}
            className={`highlight-${range.type}`}
            title={`${range.type} match`}
          >
            {text.slice(start, end)}
          </span>
        );
      }

      cursor = end;
    }

    if (cursor < text.length) {
      parts.push(<span key={`t-${cursor}`}>{text.slice(cursor)}</span>);
    }

    return parts;
  }, [text, segments, side]);

  return <>{rendered}</>;
}

function typePriority(type) {
  if (type === 'exact') return 3;
  if (type === 'lcs') return 2;
  return 1;
}
