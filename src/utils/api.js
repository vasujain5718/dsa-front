const BASE = '/api';

export async function analyzeDocuments(documents) {
  const res = await fetch(`${BASE}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ documents }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(err.error || 'Analysis failed');
  }
  return res.json();
}

export async function getResult(id) {
  const res = await fetch(`${BASE}/result/${id}`);
  if (!res.ok) throw new Error('Result not found');
  return res.json();
}
