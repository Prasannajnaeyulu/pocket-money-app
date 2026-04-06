import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';

function getWeekRange(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay();
  const start = new Date(d);
  start.setDate(d.getDate() - (day === 0 ? 6 : day - 1));
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

function getMonthRange(date = new Date()) {
  const start = new Date(date.getFullYear(), date.getMonth(), 1);
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
  return { start, end };
}

export default function History() {
  const [view, setView] = useState('week');
  const [kidFilter, setKidFilter] = useState('');
  const kids = useLiveQuery(() => db.kids.toArray()) || [];
  const tasks = useLiveQuery(() => db.tasks.toArray()) || [];
  const completions = useLiveQuery(() => db.completions.toArray()) || [];
  const rewards = useLiveQuery(() => db.rewards.toArray()) || [];
  const redemptions = useLiveQuery(() => db.redemptions.toArray()) || [];

  const range = view === 'week' ? getWeekRange() : view === 'month' ? getMonthRange() : null;

  const filtered = completions
    .filter(c => !kidFilter || c.kidId === Number(kidFilter))
    .filter(c => !range || (new Date(c.date) >= range.start && new Date(c.date) <= range.end))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const filteredRedemptions = redemptions
    .filter(r => r.approved === 'yes')
    .filter(r => !kidFilter || r.kidId === Number(kidFilter))
    .filter(r => !range || (new Date(r.date) >= range.start && new Date(r.date) <= range.end))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const totalEarned = filtered.reduce((s, c) => s + c.points, 0);
  const totalSpent = filteredRedemptions.reduce((s, r) => s + r.pointsCost, 0);

  const kidSummary = kids
    .filter(k => !kidFilter || k.id === Number(kidFilter))
    .map(k => ({
      ...k,
      earned: filtered.filter(c => c.kidId === k.id).reduce((s, c) => s + c.points, 0),
      spent: filteredRedemptions.filter(r => r.kidId === k.id).reduce((s, r) => s + r.pointsCost, 0),
    }));

  const rangeLabel = range
    ? `${range.start.toLocaleDateString()} – ${range.end.toLocaleDateString()}`
    : 'All time';

  return (
    <div>
      <h1 className="page-title">📊 History & Tally</h1>

      <div className="filter-bar">
        <div className="tab-bar" style={{ flex: 'none', width: 300 }}>
          <button className={view === 'week' ? 'active' : ''} onClick={() => setView('week')}>This Week</button>
          <button className={view === 'month' ? 'active' : ''} onClick={() => setView('month')}>This Month</button>
          <button className={view === 'all' ? 'active' : ''} onClick={() => setView('all')}>All Time</button>
        </div>
        <select value={kidFilter} onChange={e => setKidFilter(e.target.value)} style={{ minWidth: 150 }}>
          <option value="">All Kids</option>
          {kids.map(k => <option key={k.id} value={k.id}>{k.name}</option>)}
        </select>
        <span style={{ fontSize: 13, color: 'var(--text-light)' }}>{rangeLabel}</span>
      </div>

      <div className="stat-cards">
        <div className="card stat-card">
          <div className="stat-value">{totalEarned}</div>
          <div className="stat-label">Points Earned</div>
        </div>
        <div className="card stat-card">
          <div className="stat-value">{totalSpent}</div>
          <div className="stat-label">Points Spent</div>
        </div>
        <div className="card stat-card">
          <div className="stat-value">{filtered.length}</div>
          <div className="stat-label">Tasks Completed</div>
        </div>
      </div>

      {kidSummary.length > 1 && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3 style={{ marginBottom: 10 }}>Per-Kid Summary</h3>
          <table>
            <thead><tr><th>Kid</th><th>Earned</th><th>Spent</th><th>Net</th></tr></thead>
            <tbody>
              {kidSummary.map(k => (
                <tr key={k.id}>
                  <td>{k.name}</td>
                  <td><span className="badge badge-points">+{k.earned}</span></td>
                  <td>{k.spent} pts</td>
                  <td><strong>{k.earned - k.spent}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="card">
        <h3 style={{ marginBottom: 10 }}>Task Completions</h3>
        {filtered.length === 0 ? (
          <div className="empty">No activity in this period.</div>
        ) : (
          <table>
            <thead><tr><th>Date</th><th>Kid</th><th>Task</th><th>Points</th></tr></thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td>{new Date(c.date).toLocaleDateString()}</td>
                  <td>{kids.find(k => k.id === c.kidId)?.name || '—'}</td>
                  <td>{tasks.find(t => t.id === c.taskId)?.name || '—'}</td>
                  <td><span className="badge badge-points">+{c.points}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {filteredRedemptions.length > 0 && (
        <div className="card" style={{ marginTop: 16 }}>
          <h3 style={{ marginBottom: 10 }}>Rewards Redeemed</h3>
          <table>
            <thead><tr><th>Date</th><th>Kid</th><th>Reward</th><th>Cost</th></tr></thead>
            <tbody>
              {filteredRedemptions.map(r => (
                <tr key={r.id}>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>{kids.find(k => k.id === r.kidId)?.name || '—'}</td>
                  <td>{rewards.find(rw => rw.id === r.rewardId)?.name || '—'}</td>
                  <td>{r.pointsCost} pts</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
