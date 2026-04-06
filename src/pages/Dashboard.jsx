import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';

function getWeekRange() {
  const now = new Date();
  const day = now.getDay();
  const start = new Date(now);
  start.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

export default function Dashboard() {
  const kids = useLiveQuery(() => db.kids.toArray()) || [];
  const completions = useLiveQuery(() => db.completions.toArray()) || [];
  const redemptions = useLiveQuery(() => db.redemptions.toArray()) || [];
  const tasks = useLiveQuery(() => db.tasks.toArray()) || [];
  const rewards = useLiveQuery(() => db.rewards.toArray()) || [];

  const { start, end } = getWeekRange();

  const weeklyPoints = (kidId) =>
    completions
      .filter(c => c.kidId === kidId && new Date(c.date) >= start && new Date(c.date) <= end)
      .reduce((sum, c) => sum + c.points, 0);

  const totalPoints = (kidId) =>
    completions.filter(c => c.kidId === kidId).reduce((sum, c) => sum + c.points, 0);

  const approvedSpent = (kidId) =>
    redemptions.filter(r => r.kidId === kidId && r.approved === 'yes').reduce((sum, r) => sum + r.pointsCost, 0);

  const pendingCount = redemptions.filter(r => r.approved === 'pending').length;

  const recentCompletions = [...completions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      <div className="stat-cards">
        <div className="card stat-card">
          <div className="stat-value">{kids.length}</div>
          <div className="stat-label">Kids</div>
        </div>
        <div className="card stat-card">
          <div className="stat-value">{tasks.length}</div>
          <div className="stat-label">Tasks</div>
        </div>
        <div className="card stat-card">
          <div className="stat-value">{rewards.length}</div>
          <div className="stat-label">Rewards</div>
        </div>
        <div className="card stat-card">
          <div className="stat-value">{pendingCount}</div>
          <div className="stat-label">Pending Approvals</div>
        </div>
      </div>

      <h2 style={{ fontSize: 18, marginBottom: 12 }}>This Week's Scores</h2>
      {kids.length === 0 ? (
        <div className="card empty">Add some kids to get started! Go to 👧 Kids page.</div>
      ) : (
        <div className="grid">
          {kids.map(kid => (
            <div key={kid.id} className="card kid-card">
              <div className="avatar">{kid.name[0]}</div>
              <div className="name">{kid.name}</div>
              <div className="points">{weeklyPoints(kid.id)}</div>
              <div className="points-label">points this week</div>
              <div style={{ marginTop: 8, fontSize: 13, color: 'var(--text-light)' }}>
                All-time: {totalPoints(kid.id)} earned · {approvedSpent(kid.id)} spent
              </div>
            </div>
          ))}
        </div>
      )}

      {recentCompletions.length > 0 && (
        <div className="log-section">
          <h2 style={{ fontSize: 18, marginBottom: 12 }}>Recent Activity</h2>
          <div className="card">
            <table>
              <thead>
                <tr><th>Kid</th><th>Task</th><th>Points</th><th>Date</th></tr>
              </thead>
              <tbody>
                {recentCompletions.map(c => (
                  <tr key={c.id}>
                    <td>{kids.find(k => k.id === c.kidId)?.name || '—'}</td>
                    <td>{tasks.find(t => t.id === c.taskId)?.name || '—'}</td>
                    <td><span className="badge badge-points">+{c.points}</span></td>
                    <td>{new Date(c.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
