import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';

export default function Tasks() {
  const [name, setName] = useState('');
  const [points, setPoints] = useState('');
  const tasks = useLiveQuery(() => db.tasks.toArray()) || [];

  const addTask = async (e) => {
    e.preventDefault();
    if (!name.trim() || !points) return;
    await db.tasks.add({ name: name.trim(), points: Number(points) });
    setName('');
    setPoints('');
  };

  const deleteTask = async (id) => {
    await db.tasks.delete(id);
  };

  return (
    <div>
      <h1 className="page-title">📋 Manage Tasks</h1>
      <div className="card">
        <form onSubmit={addTask} className="form-row">
          <div className="form-group">
            <label>Task Name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Reading, Tidy up" />
          </div>
          <div className="form-group" style={{ maxWidth: 120 }}>
            <label>Points</label>
            <input type="number" min="1" value={points} onChange={e => setPoints(e.target.value)} placeholder="10" />
          </div>
          <button type="submit" className="btn-primary">Add Task</button>
        </form>
      </div>
      <div className="card">
        {tasks.length === 0 ? (
          <div className="empty">No tasks yet. Add some above!</div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="task-item">
              <div className="item-info">
                <div className="item-name">{task.name}</div>
              </div>
              <span className="badge badge-points">{task.points} pts</span>
              <div className="actions" style={{ marginLeft: 10 }}>
                <button className="btn-danger btn-small" onClick={() => deleteTask(task.id)}>Remove</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
