import { Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import Settings from './pages/Settings';
import FriendlyLockScreen from './pages/FriendlyLockScreen';
import PinManagement from './pages/PinManagement';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';

function EntryPoint() {
  const done = localStorage.getItem('donottouch_onboarding_done');
  if (done === 'true') return <Home />;
  return <Welcome />;
}

export default function App() {
  return (
    <div className="bg-background text-on-background min-h-screen">
      <Routes>
        <Route path="/" element={<EntryPoint />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/lock" element={<FriendlyLockScreen />} />
        <Route path="/pin-management" element={<PinManagement />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
