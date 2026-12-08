import { HashRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import LiveTraffic from './pages/LiveTraffic';
import SignalControl from './pages/SignalControl';
import Analytics from './pages/Analytics';
import Prediction from './pages/Prediction';
import Emergency from './pages/Emergency';
import PedestrianPage from './pages/Pedestrian';
import Hardware from './pages/Hardware';
import Settings from './pages/Settings';
import useTrafficController from './hooks/useTrafficController';
import './styles.css';

export default function App() {
  const controller = useTrafficController();

  return (
    <HashRouter>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard controller={controller} />} />
            <Route path="/live" element={<LiveTraffic controller={controller} />} />
            <Route path="/signals" element={<SignalControl controller={controller} />} />
            <Route path="/emergency" element={<Emergency controller={controller} />} />
            <Route path="/pedestrian" element={<PedestrianPage controller={controller} />} />
            <Route path="/analytics" element={<Analytics controller={controller} />} />
            <Route path="/prediction" element={<Prediction controller={controller} />} />
            <Route path="/hardware" element={<Hardware />} />
            <Route path="/settings" element={<Settings controller={controller} />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}
