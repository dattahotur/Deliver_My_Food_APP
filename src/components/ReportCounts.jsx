import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../api';

export default function ReportCounts({ riderId }) {
  const [counts, setCounts] = useState(null);
  const [stale, setStale] = useState(false);
  useEffect(() => {
    if (!riderId) return;
    const controller = new AbortController();
    const refresh = async () => {
      try {
        const { data } = await axios.get(API_URL + '/api/riders/' + riderId + '/report-counts',
          { signal: controller.signal, timeout: 10000 });
        setCounts(data);
        setStale(false);
      } catch {
        if (!controller.signal.aborted) setStale(true);
      }
    };
    refresh();
    const timer = setInterval(refresh, 15000);
    return () => { clearInterval(timer); controller.abort(); };
  }, [riderId]);

  return (
    <section className="glass-card" style={{ padding: '1.25rem' }}>
      <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Reports</h3>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
        {['Active', 'Resolved', 'Total'].map(label => (
          <div key={label}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</div>
            <strong style={{ fontSize: '1.35rem', color: label === 'Active' && counts?.active ? 'var(--danger)' : 'inherit' }}>
              {counts?.[label.toLowerCase()] ?? '–'}
            </strong>
          </div>
        ))}
      </div>
      {stale && <small>Could not refresh reports. Retrying shortly.</small>}
    </section>
  );
}
