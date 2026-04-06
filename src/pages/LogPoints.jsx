import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';

export default function LogPoints() {
  const [kidId, setKidId] = useState('');
  const [taskId, setTaskId] = useState('');
  const kids = useLiveQuery(() => db.kids.toArray()) || [];
  const tasks = useLiveQuery(() => db.tasks.toArray()) || [];
  const rewards = useLiveQuery(() => db.rewards.toArray()) || [];
  const completions = useLiveQuery(() => db.completions.toArray()) || [];
  const redemptions = useLiveQuery(() => db.redemptions.toArray()) || [];
  const [rewardId, setRewardId] = useState('');

  const availablePoints = (kid) => {
    const earned = completions.filter(c => c.kidId === kid).reduce((s, c) => s + c.points, 0);
    const spent = redemptions.filter(r => r.kidId === kid && r.approved !== 'no').reduce((s, r) => s + r.pointsCost, 0);
    return earned - spent;
  };

  const logTask = async (e) => {
    e.preventDefault();
    if (!kidId || !taskId) return;
    const task = tasks.find(t => t.id === Number(taskId));
    await db.completions.add({
      kidId: Number(kidId),
      taskId: Number(taskId),
      points: task.points,
      date: new Date().toISOString(),
    });
    setTaskId('');
  };

  const requestReward = async (e) => {
    e.preventDefault();
    if (!kidId || !rewardId) return;
    const reward = rewards.find(r => r.id === Number(rewardId));
    const avail = availablePoints(Number(kidId));
    if (avail < reward.pointsCost) {
      alert(`Not enough points! ${kids.find(k => k.id === Number(kidId))?.name} has ${avail} points but needs ${reward.pointsCost}.`);
      return;
    }
    await db.redemptions.add({
      kidId: Number(kidId),
      rewardId: Number(rewardId),
      pointsCost: reward.pointsCost,
      date: new Date().toISOString(),
      approved: 'pending',
    });
    setRewardId('');
  };

  const selectedKidPoints = kidId ? availablePoints(Number(kidId)) : null;

  return (
    <div>
      <h1 className="page-title">✅ Log Points & Claim Rewards</h1>

      {kids.length === 0 || tasks.length === 0 ? (
        <div className="card empty">Please add kids and tasks first.</div>
      ) : (
        <>
          <div className="card">
            <div className="form-row">
              <div className="form-group">
                <label>Select Kid</label>
                <select value={kidId} onChange={e => setKidId(e.target.value)}>
                  <option value="">Choose a kid...</option>
                  {kids.map(k => <option key={k.id} value={k.id}>{k.name}</option>)}
                </select>
              </div>
              {selectedKidPoints !== null && (
                <div style={{ padding: '10px 0', fontSize: 14 }}>
                  Available: <strong style={{ color: 'var(--primary)' }}>{selectedKidPoints} pts</strong>
                </div>
              )}
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Log a Completed Task</h3>
            <form onSubmit={logTask} className="form-row">
              <div className="form-group">
                <label>Task</label>
                <select value={taskId} onChange={e => setTaskId(e.target.value)}>
                  <option value="">Choose a task...</option>
                  {tasks.map(t => <option key={t.id} value={t.id}>{t.name} ({t.points} pts)</option>)}
                </select>
              </div>
              <button type="submit" className="btn-success" disabled={!kidId}>Log Points</button>
            </form>
          </div>

          {rewards.length > 0 && (
            <div className="card">
              <h3 style={{ marginBottom: 12 }}>Claim a Reward</h3>
              <form onSubmit={requestReward} className="form-row">
                <div className="form-group">
                  <label>Reward</label>
                  <select value={rewardId} onChange={e => setRewardId(e.target.value)}>
                    <option value="">Choose a reward...</option>
                    {rewards.map(r => <option key={r.id} value={r.id}>{r.name} ({r.pointsCost} pts)</option>)}
                  </select>
                </div>
                <button type="submit" className="btn-primary" disabled={!kidId}>Request Reward</button>
              </form>
              <p style={{ fontSize: 13, color: 'var(--text-light)', marginTop: 8 }}>
                Reward requests need parent approval before points are deducted.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
