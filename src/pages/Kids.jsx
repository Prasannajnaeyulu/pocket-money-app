import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';

export default function Kids() {
  const [name, setName] = useState('');
  const kids = useLiveQuery(() => db.kids.toArray()) || [];

  const addKid = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await db.kids.add({ name: name.trim() });
    setName('');
  };

  const deleteKid = async (id) => {
    if (!confirm('Delete this kid and all their history?')) return;
    await db.transaction('rw', [db.kids, db.completions, db.redemptions], async () => {
      await db.kids.delete(id);
      await db.completions.where('kidId').equals(id).delete();
      await db.redemptions.where('kidId').equals(id).delete();
    });
  };

  return (
    <div>
      <h1 className="page-title">👧 Manage Kids</h1>
      <div className="card">
        <form onSubmit={addKid} className="form-row">
          <div className="form-group">
            <label>Name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter kid's name" />
          </div>
          <button type="submit" className="btn-primary">Add Kid</button>
        </form>
      </div>
      {kids.length === 0 ? (
        <div className="card empty">No kids added yet.</div>
      ) : (
        <div className="grid">
          {kids.map(kid => (
            <div key={kid.id} className="card kid-card">
              <div className="avatar">{kid.name[0]}</div>
              <div className="name">{kid.name}</div>
              <div className="actions" style={{ justifyContent: 'center', marginTop: 10 }}>
                <button className="btn-danger btn-small" onClick={() => deleteKid(kid.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
