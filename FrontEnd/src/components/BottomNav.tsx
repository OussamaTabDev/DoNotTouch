import { useLocation, useNavigate } from 'react-router-dom';

const tabs = [
  { label: 'Home', icon: 'home', path: '/' },
  { label: 'Settings', icon: 'settings', path: '/settings' },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-surface-container-lowest flex justify-around items-center px-4 py-3 pb-6 z-50 rounded-t-xl shadow-sm">
      {tabs.map((tab) => {
        const active = location.pathname === tab.path || (tab.path === '/' && location.pathname === '/');
        return (
          <button
            key={tab.label}
            onClick={() => navigate(tab.path)}
            className={`flex flex-col items-center justify-center p-2 rounded-full transition-colors active:scale-90 duration-200 ${
              active
                ? 'bg-secondary-container text-on-secondary-container px-5 py-1'
                : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            <span className="material-symbols-outlined" style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}>
              {tab.icon}
            </span>
            <span className="text-label-lg mt-1">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
