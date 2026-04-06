import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';

export default function Approvals() {
  const kids = useLiveQuery(() => db.kids.toArray()) || [];
  const rewards = useLiveQuery(() => db.rewards.toArray()) || [];
  const redemptions = useLiveQuery(() => db.redemptions.toArray()) || [];

  const pending = redemptions.filter(r => r.approved === 'pending');

  const approve = async (id) => {
    await db.redemptions.update(id, { approved: 'yes' });
  };

  const deny = async (id) => {
    await db.redemptions.update(id, { approved: 'no' });
  };

  return (
    <div>
      <h1 className="page-title">👍 Parent Approvals</h1>
      {pending.length === 0 ? (
        <div className="card empty">No pending reward requests. 🎉</div>
      ) : (
        <div className="card">
          <table>
            <thead>
              <tr><th>Kid</th><th>Reward</th><th>Cost</th><th>Date</th><th>Action</th></tr>
            </thead>
            <tbody>
              {pending.map(r => (
                <tr key={r.id}>
                  <td>{kids.find(k => k.id === r.kidId)?.name || '—'}</td>
                  <td>{rewards.find(rw => rw.id === r.rewardId)?.name || '—'}</td>
                  <td><span className="badge badge-points">{r.pointsCost} pts</span></td>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>
                    <div className="actions">
                      <button className="btn-success btn-small" onClick={() => approve(r.id)}>✓ Approve</button>
                      <button className="btn-danger btn-small" onClick={() => deny(r.id)}>✗ Deny</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {redemptions.filter(r => r.approved !== 'pending').length > 0 && (
        <div className="log-section">
          <h3>Past Decisions</h3>
          <div className="card">
            <table>
              <thead>
                <tr><th>Kid</th><th>Reward</th><th>Cost</th><th>Status</th><th>Date</th></tr>
              </thead>
              <tbody>
                {redemptions.filter(r => r.approved !== 'pending').sort((a, b) => new Date(b.date) - new Date(a.date)).map(r => (
                  <tr key={r.id}>
                    <td>{kids.find(k => k.id === r.kidId)?.name || '—'}</td>
                    <td>{rewards.find(rw => rw.id === r.rewardId)?.name || '—'}</td>
                    <td>{r.pointsCost} pts</td>
                    <td>
                      <span className={`badge ${r.approved === 'yes' ? 'badge-approved' : 'badge-denied'}`}>
                        {r.approved === 'yes' ? 'Approved' : 'Denied'}
                      </span>
                    </td>
                    <td>{new Date(r.date).toLocaleDateString()}</td>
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
