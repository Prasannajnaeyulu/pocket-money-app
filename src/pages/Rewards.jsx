import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';

export default function Rewards() {
  const [name, setName] = useState('');
  const [pointsCost, setPointsCost] = useState('');
  const rewards = useLiveQuery(() => db.rewards.toArray()) || [];

  const addReward = async (e) => {
    e.preventDefault();
    if (!name.trim() || !pointsCost) return;
    await db.rewards.add({ name: name.trim(), pointsCost: Number(pointsCost) });
    setName('');
    setPointsCost('');
  };

  const deleteReward = async (id) => {
    await db.rewards.delete(id);
  };

  return (
    <div>
      <h1 className="page-title">🎁 Manage Rewards</h1>
      <div className="card">
        <form onSubmit={addReward} className="form-row">
          <div className="form-group">
            <label>Reward Name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Movie ticket, Lego toy" />
          </div>
          <div className="form-group" style={{ maxWidth: 140 }}>
            <label>Points Cost</label>
            <input type="number" min="1" value={pointsCost} onChange={e => setPointsCost(e.target.value)} placeholder="50" />
          </div>
          <button type="submit" className="btn-primary">Add Reward</button>
        </form>
      </div>
      <div className="card">
        {rewards.length === 0 ? (
          <div className="empty">No rewards yet. Add some above!</div>
        ) : (
          rewards.map(reward => (
            <div key={reward.id} className="reward-item">
              <div className="item-info">
                <div className="item-name">{reward.name}</div>
              </div>
              <span className="badge badge-points">{reward.pointsCost} pts</span>
              <div className="actions" style={{ marginLeft: 10 }}>
                <button className="btn-danger btn-small" onClick={() => deleteReward(reward.id)}>Remove</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
