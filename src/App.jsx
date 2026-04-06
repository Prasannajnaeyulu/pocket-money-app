import { Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Kids from './pages/Kids';
import Tasks from './pages/Tasks';
import Rewards from './pages/Rewards';
import LogPoints from './pages/LogPoints';
import Approvals from './pages/Approvals';
import History from './pages/History';

export default function App() {
  return (
    <div className="app">
      <nav>
        <h2><span>⭐</span><br/>Pocket Money</h2>
        <NavLink to="/" end>🏠 Dashboard</NavLink>
        <NavLink to="/kids">👧 Kids</NavLink>
        <NavLink to="/tasks">📋 Tasks</NavLink>
        <NavLink to="/rewards">🎁 Rewards</NavLink>
        <NavLink to="/log">✅ Log Points</NavLink>
        <NavLink to="/approvals">👍 Approvals</NavLink>
        <NavLink to="/history">📊 History</NavLink>
      </nav>
      <div className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/log" element={<LogPoints />} />
          <Route path="/approvals" element={<Approvals />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </div>
  );
}
