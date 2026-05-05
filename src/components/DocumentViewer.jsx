import HighlightLayer from './HighlightLayer';
import HeatmapOverlay from './HeatmapOverlay';

/**
 * DocumentViewer — Side-by-side document comparison with highlights and heatmaps
 */
export default function DocumentViewer({ pair, result, onBack }) {
  if (!pair || !result) return null;

  const docA = result.documents.find((d) => d.id === pair.docA);
  const docB = result.documents.find((d) => d.id === pair.docB);

  if (!docA || !docB) return null;

  const segments = pair.matchedSegments || [];
  const getScoreClass = (pct) => {
    if (pct < 25) return 'score-low';
    if (pct < 60) return 'score-medium';
    return 'score-high';
  };

  return (
    <div className="viewer animate-in">
      <div className="viewer-header">
        <button className="viewer-back" onClick={onBack}>← Back to Dashboard</button>
        <div className="viewer-score">
          <span className={`pair-score ${getScoreClass(pair.plagiarismPercentage)}`} style={{ fontSize: '1.5rem' }}>
            {pair.plagiarismPercentage}% match
          </span>
          <span className={`confidence-badge confidence-${pair.confidenceScore}`}>
            {pair.confidenceScore}
          </span>
        </div>
        <div className="legend">
          <div className="legend-item">
            <div className="legend-dot legend-exact" />
            <span>Exact</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot legend-lcs" />
            <span>LCS</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot legend-near" />
            <span>Near</span>
          </div>
        </div>
      </div>

      <div className="viewer-panels">
        {/* Heatmap A */}
        <HeatmapOverlay textLength={docA.content.length} segments={segments} side="A" />

        {/* Document A */}
        <div className="doc-panel">
          <div className="doc-panel-header">
            <span>{docA.title || docA.id}</span>
            <span className="word-count">{docA.wordCount} words</span>
          </div>
          <div className="doc-panel-body" id="doc-panel-a">
            <HighlightLayer text={docA.content} segments={segments} side="A" />
          </div>
        </div>

        {/* Divider */}
        <div className="viewer-divider">
          <div className="divider-line" />
        </div>

        {/* Document B */}
        <div className="doc-panel">
          <div className="doc-panel-header">
            <span>{docB.title || docB.id}</span>
            <span className="word-count">{docB.wordCount} words</span>
          </div>
          <div className="doc-panel-body" id="doc-panel-b">
            <HighlightLayer text={docB.content} segments={segments} side="B" />
          </div>
        </div>

        {/* Heatmap B */}
        <HeatmapOverlay textLength={docB.content.length} segments={segments} side="B" />
      </div>

      {/* Performance metrics */}
      {pair.performanceMetrics && (
        <div className="glass-card" style={{ padding: 20, marginTop: 8 }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 10, color: 'var(--text-secondary)' }}>
            Algorithm Performance Comparison
          </div>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            <span>Full Jaccard: {pair.performanceMetrics.fullJaccard}%</span>
            <span>Winnowed Jaccard: {pair.performanceMetrics.winnowedJaccard}%</span>
            <span>Shingles A: {pair.performanceMetrics.shinglesA}</span>
            <span>Fingerprints A: {pair.performanceMetrics.fingerprintsA} ({Math.round((pair.performanceMetrics.fingerprintsA / Math.max(pair.performanceMetrics.shinglesA, 1)) * 100)}% reduction)</span>
          </div>
        </div>
      )}
    </div>
  );
}
