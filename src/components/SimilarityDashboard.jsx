export default function SimilarityDashboard({ result, onSelectPair }) {
  if (!result) return null;

  const { pairs, documents, analysisTimeMs, config } = result;

  const getScoreClass = (pct) => {
    if (pct < 25) return 'score-low';
    if (pct < 60) return 'score-medium';
    return 'score-high';
  };

  const getConfClass = (c) => `confidence-${c}`;

  const getBarColor = (type) => {
    if (type === 'exactMatch') return 'var(--accent-magenta)';
    if (type === 'lcsScore') return 'var(--accent-cyan)';
    return 'var(--accent-amber)';
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header animate-in">
        <h2>Analysis Results</h2>
        <div className="dashboard-meta">
          <span>📄 {documents.length} documents</span>
          <span>🔗 {pairs.length} pairs analyzed</span>
          <span>⚡ {analysisTimeMs}ms</span>
          <span>🔧 k={config.shingleK} w={config.winnowW}</span>
        </div>
      </div>

      <div className="pairs-grid">
        {pairs.map((pair, i) => {
          const docA = documents.find((d) => d.id === pair.docA);
          const docB = documents.find((d) => d.id === pair.docB);
          return (
            <div
              key={`${pair.docA}-${pair.docB}`}
              className={`glass-card pair-card animate-in animate-in-delay-${Math.min(i + 1, 3)}`}
              onClick={() => onSelectPair(pair)}
              id={`pair-card-${i}`}
            >
              <div className="pair-docs">
                <span>{docA?.title || pair.docA}</span>
                <span className="vs">vs</span>
                <span>{docB?.title || pair.docB}</span>
              </div>

              <div className={`pair-score ${getScoreClass(pair.plagiarismPercentage)}`}>
                {pair.plagiarismPercentage}%
              </div>

              <span className={`confidence-badge ${getConfClass(pair.confidenceScore)}`}>
                {pair.confidenceScore} confidence
              </span>

              <div className="breakdown-bars">
                {Object.entries(pair.breakdown).map(([key, val]) => (
                  <div className="breakdown-row" key={key}>
                    <span className="breakdown-label">
                      {key === 'exactMatch' ? 'Exact' : key === 'lcsScore' ? 'LCS' : 'Shingle'}
                    </span>
                    <div className="breakdown-bar-bg">
                      <div
                        className="breakdown-bar-fill"
                        style={{
                          width: `${Math.min(val, 100)}%`,
                          background: getBarColor(key),
                        }}
                      />
                    </div>
                    <span className="breakdown-value">{val}%</span>
                  </div>
                ))}
              </div>

              {pair.matchedSegments && (
                <div style={{ marginTop: 12, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {pair.matchedSegments.length} matched segments
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
