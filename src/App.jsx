import { useState } from 'react';
import Navbar from './components/Navbar';
import UploadPanel from './components/UploadPanel';
import SimilarityDashboard from './components/SimilarityDashboard';
import DocumentViewer from './components/DocumentViewer';
import { analyzeDocuments, getResult } from './utils/api';

export default function App() {
  const [view, setView] = useState('upload'); // 'upload' | 'loading' | 'dashboard' | 'viewer'
  const [result, setResult] = useState(null);
  const [selectedPair, setSelectedPair] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async (documents) => {
    setIsLoading(true);
    setError(null);
    setView('loading');

    try {
      const { resultId } = await analyzeDocuments(documents);
      const data = await getResult(resultId);
      setResult(data);
      setView('dashboard');
    } catch (err) {
      setError(err.message);
      setView('upload');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPair = (pair) => {
    setSelectedPair(pair);
    setView('viewer');
  };

  const handleNavigate = (target) => {
    if (target === 'upload') {
      setView('upload');
    } else if (target === 'dashboard' && result) {
      setView('dashboard');
      setSelectedPair(null);
    }
  };

  return (
    <>
      <Navbar view={view} onNavigate={handleNavigate} />
      <main className="main-content">
        {error && (
          <div className="glass-card" style={{ padding: 20, marginBottom: 20, borderColor: 'var(--accent-magenta)' }}>
            <span style={{ color: 'var(--accent-magenta)', fontWeight: 600 }}>Error: </span>
            <span style={{ color: 'var(--text-secondary)' }}>{error}</span>
          </div>
        )}

        {view === 'upload' && (
          <UploadPanel onAnalyze={handleAnalyze} isLoading={isLoading} />
        )}

        {view === 'loading' && (
          <div className="loading-overlay">
            <div className="spinner" />
            <div className="loading-text">Running Rabin-Karp, Suffix Array, LCP, and Winnowing analysis…</div>
          </div>
        )}

        {view === 'dashboard' && result && (
          <SimilarityDashboard result={result} onSelectPair={handleSelectPair} />
        )}

        {view === 'viewer' && selectedPair && result && (
          <DocumentViewer pair={selectedPair} result={result} onBack={() => setView('dashboard')} />
        )}
      </main>
    </>
  );
}
