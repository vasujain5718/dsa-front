import { useState } from 'react';

const SAMPLE_DOCS = [
  {
    title: 'Document A — Original Essay',
    content: `The process of machine learning involves training algorithms on large datasets to identify patterns and make predictions. Neural networks, inspired by the biological structure of the human brain, consist of layers of interconnected nodes that process information. Deep learning, a subset of machine learning, uses multiple layers to progressively extract higher-level features from raw input. These techniques have revolutionized fields such as computer vision, natural language processing, and speech recognition. The ability of these systems to learn from experience without being explicitly programmed represents a fundamental shift in how we approach complex computational problems.`,
  },
  {
    title: 'Document B — Suspected Copy',
    content: `The process of machine learning involves training algorithms on large datasets to identify patterns and make predictions. Neural networks, which are inspired by the biological structure of the human brain, are composed of layers of interconnected nodes that process information. Deep learning is a subset of machine learning that uses multiple layers to progressively extract higher-level features from raw input. These methods have transformed fields including computer vision, natural language processing, and speech recognition. The capacity of these systems to learn from experience without explicit programming represents a major change in how we tackle complex computational challenges.`,
  },
];

export default function UploadPanel({ onAnalyze, isLoading }) {
  const [docs, setDocs] = useState([
    { id: 'doc-1', title: '', content: '' },
    { id: 'doc-2', title: '', content: '' },
  ]);

  const updateDoc = (index, field, value) => {
    setDocs((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const addDocument = () => {
    setDocs((prev) => [
      ...prev,
      { id: `doc-${prev.length + 1}`, title: '', content: '' },
    ]);
  };

  const removeDocument = (index) => {
    if (docs.length <= 2) return;
    setDocs((prev) => prev.filter((_, i) => i !== index));
  };

  const loadSample = () => {
    setDocs([
      { id: 'doc-1', title: SAMPLE_DOCS[0].title, content: SAMPLE_DOCS[0].content },
      { id: 'doc-2', title: SAMPLE_DOCS[1].title, content: SAMPLE_DOCS[1].content },
    ]);
  };

  const canSubmit = docs.filter((d) => d.content.trim().length > 0).length >= 2;

  const handleSubmit = () => {
    const validDocs = docs
      .filter((d) => d.content.trim().length > 0)
      .map((d, i) => ({
        id: d.id || `doc-${i + 1}`,
        title: d.title || `Document ${i + 1}`,
        content: d.content,
      }));
    onAnalyze(validDocs);
  };

  return (
    <div className="upload-panel">
      <div className="upload-header animate-in">
        <h1>Detect Plagiarism Instantly</h1>
        <p>
          Paste your documents below and let our engine analyze them using
          Rolling Hash, Suffix Arrays, LCP, and Winnowing algorithms.
        </p>
      </div>

      <div className="documents-grid">
        {docs.map((doc, i) => (
          <div key={doc.id} className={`glass-card doc-input-card animate-in animate-in-delay-${Math.min(i + 1, 3)}`}>
            <div className="doc-label">
              <span className="doc-number">{i + 1}</span>
              <span>Document {i + 1}</span>
              {docs.length > 2 && (
                <button
                  className="btn-icon"
                  style={{ marginLeft: 'auto', fontSize: '0.75rem', padding: '4px 10px' }}
                  onClick={() => removeDocument(i)}
                >✕</button>
              )}
            </div>
            <input
              className="doc-title-input"
              placeholder={`Title (optional)`}
              value={doc.title}
              onChange={(e) => updateDoc(i, 'title', e.target.value)}
            />
            <textarea
              id={`doc-textarea-${i}`}
              className="doc-textarea"
              placeholder="Paste document content here..."
              value={doc.content}
              onChange={(e) => updateDoc(i, 'content', e.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="upload-actions">
        <button className="btn-icon" onClick={addDocument}>+ Add Document</button>
        <button className="btn-secondary" onClick={loadSample}>Load Sample Pair</button>
        <button
          id="analyze-btn"
          className="btn-primary"
          disabled={!canSubmit || isLoading}
          onClick={handleSubmit}
        >
          {isLoading ? 'Analyzing…' : '🔍 Analyze for Plagiarism'}
        </button>
      </div>
    </div>
  );
}
