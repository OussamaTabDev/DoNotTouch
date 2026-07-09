import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const allActivities = [
  { icon: 'lock_open', color: 'text-primary', bg: 'bg-primary/5', label: 'Device Unlocked', time: '10:45 AM' },
  { icon: 'analytics', color: 'text-secondary', bg: 'bg-secondary/5', label: 'Pattern Match', time: '09:12 AM' },
  { icon: 'touch_app', color: 'text-tertiary', bg: 'bg-tertiary/5', label: 'Touch Detected', time: '08:30 AM' },
  { icon: 'block', color: 'text-error', bg: 'bg-error/5', label: 'Suspicious Touch Blocked', time: '07:55 AM' },
  { icon: 'visibility', color: 'text-primary', bg: 'bg-primary/5', label: 'Background Monitor Scan', time: '07:00 AM' },
  { icon: 'system_update', color: 'text-secondary', bg: 'bg-secondary/5', label: 'Safety Rules Updated', time: '06:00 AM' },
];

const DEFAULT_PIN = '1234';

export default function Home() {
  const navigate = useNavigate();
  const barRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);
  const [protected_, setProtected_] = useState(true);
  const [showPin, setShowPin] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');

  useEffect(() => {
    setTimeout(() => {
      if (barRef.current) barRef.current.style.width = '12%';
    }, 300);
  }, []);

  const handleProtectionClick = () => {
    if (protected_) {
      setShowPin(true);
      setPin('');
      setPinError('');
    } else {
      setProtected_(true);
    }
  };

  const pressKey = (num: string) => {
    if (pin.length < 4) {
      const next = pin + num;
      setPin(next);
      if (next.length === 4) {
        setTimeout(() => {
          if (next === DEFAULT_PIN) {
            setShowPin(false);
            setPin('');
            setProtected_(false);
          } else {
            setPinError('Incorrect PIN');
            setPin('');
          }
        }, 200);
      }
    }
  };

  const deleteKey = () => {
    setPin(p => p.slice(0, -1));
    setPinError('');
  };

  return (
    <div className="bg-background text-on-surface min-h-screen pb-24"
      style={{ boxShadow: `inset 0 0 15px rgba(0, 107, 94, ${protected_ ? 0.05 : 0})` }}>
      <main className="pt-8 px-margin-mobile max-w-[720px] mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            <h1 className="text-lg font-bold text-on-surface">DoNotTouch</h1>
          </div>
          <button onClick={() => navigate('/settings')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>

        <section className="grid grid-cols-1 gap-4">
          <button onClick={handleProtectionClick}
            className={`relative overflow-hidden rounded-[2rem] p-6 flex flex-col items-center justify-center text-center w-full transition-all duration-500 active:scale-[0.97] ${
              protected_ ? 'bg-secondary-container' : 'bg-surface-container-high'
            }`}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #006b5e 1px, transparent 0)', backgroundSize: '20px 20px' }} />
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className={`w-14 h-14 flex items-center justify-center rounded-full mb-3 transition-all duration-500 ${
                protected_ ? 'bg-secondary' : 'bg-outline'
              }`}
                style={{ animation: protected_ ? 'teal-glow 3s infinite ease-in-out' : 'none' }}>
                <span className={`material-symbols-outlined text-white text-[28px] transition-all duration-500 ${
                  protected_ ? '' : 'rotate-12'
                }`} style={{ fontVariationSettings: "'FILL' 1" }}>
                  {protected_ ? 'verified_user' : 'gpp_maybe'}
                </span>
              </div>
              <h2 className={`text-2xl font-bold transition-colors duration-500 ${
                protected_ ? 'text-on-secondary-fixed-variant' : 'text-on-surface-variant'
              }`}>
                {protected_ ? 'Protection Active' : 'Protection Off'}
              </h2>
              <p className={`text-body-md transition-colors duration-500 ${
                protected_ ? 'text-on-secondary-fixed-variant/70' : 'text-on-surface-variant/50'
              }`}>
                {protected_ ? 'Tap to disable protection' : 'Tap to re-enable protection'}
              </p>
            </div>
          </button>

          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-outline-variant/30">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-label-lg text-on-surface-variant uppercase tracking-widest text-[11px]">Identity Confidence</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  <span className="text-xl font-semibold text-on-surface">High Trust</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-secondary font-bold text-3xl">12%</span>
                <span className="text-[10px] text-on-surface-variant font-medium">CHILD RISK</span>
              </div>
            </div>
            <div className="relative h-2.5 w-full bg-surface-container rounded-full overflow-hidden">
              <div ref={barRef} className="absolute top-0 left-0 h-full bg-secondary transition-all duration-1000 ease-out"
                style={{ width: '0%' }} />
            </div>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-surface-container-low rounded-[1.5rem] p-4 flex flex-col items-center text-center border border-outline-variant/10">
            <div className="text-[10px] text-on-surface-variant uppercase font-semibold">Uptime</div>
            <div className="text-lg font-semibold text-on-surface mt-0.5">14h 22m</div>
          </div>
          <div className="bg-surface-container-low rounded-[1.5rem] p-4 flex flex-col items-center text-center border border-outline-variant/10">
            <div className="text-[10px] text-on-surface-variant uppercase font-semibold">Blocked</div>
            <div className="text-lg font-semibold text-on-surface mt-0.5">0 Events</div>
          </div>
        </div>

        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-base font-bold">Activity</h3>
            <button onClick={() => setShowAll(!showAll)}
              className="text-primary text-[11px] font-bold uppercase transition-opacity hover:opacity-70">
              {showAll ? 'Show Less' : 'View History'}
            </button>
          </div>
          <div className="space-y-2 overflow-hidden">
            {allActivities.slice(0, showAll ? allActivities.length : 2).map((a, i) => (
              <div key={i}
                className="flex items-center p-3 bg-white rounded-2xl shadow-sm border border-outline-variant/10 transition-all duration-500"
                style={{
                  opacity: showAll ? 1 : i < 2 ? 1 : 0,
                  transform: showAll ? 'translateY(0)' : i < 2 ? 'translateY(0)' : 'translateY(-10px)',
                  animation: !showAll && i >= 2 ? 'none' : undefined,
                }}>
                <div className={`w-10 h-10 rounded-xl ${a.bg} flex items-center justify-center mr-3`}>
                  <span className={`material-symbols-outlined ${a.color} text-[20px]`}>{a.icon}</span>
                </div>
                <div className="flex-1">
                  <div className="font-bold text-on-surface text-sm">{a.label}</div>
                  <div className="text-xs text-on-surface-variant">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-2">
          <div className="relative w-full h-32 rounded-[2rem] overflow-hidden group">
            <img className="w-full h-full object-cover"
              style={{ filter: 'grayscale(0.2)' }}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx-8_CZBrWdu11RuIhKpEO_7VusZoueEf3_3PgzcLK0IUDFvj1nQlIoblDSLRw0Ul1HgfdvijSsLmoE31CefOow7ScT98LDhXaIUYnhAoEaVU8A2Wbn5HJmJBK6mM8kaBes9TKl4kOKdwqLI0vLBQ_tjN7bTAj-PBzEeG7zTpUJEm2DT5kIjmgk1xfrYt-8o-YfmGIkydT2-753pBOLNTCZdMcs1MdRPbiWH-9l7u_qut9bCzCPUVKtxeDTVtvSsM18gvLKEdMWsc"
              alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-5">
              <span className="text-[9px] text-secondary-fixed font-bold uppercase tracking-[0.2em]">Next</span>
              <h4 className="text-base text-white font-bold leading-tight">Environment Scanning</h4>
            </div>
          </div>
        </section>
      </main>

      {showPin && (
        <div className="fixed inset-0 z-[60] bg-surface/90 backdrop-blur-3xl flex flex-col items-center justify-center p-margin-desktop transition-all duration-300">
          <button onClick={() => { setShowPin(false); setPin(''); setPinError(''); }}
            className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-low hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined text-on-surface">close</span>
          </button>
          <div className="mb-12 flex flex-col items-center">
            <div className="w-16 h-16 rounded-3xl bg-error/10 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-error text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>gpp_maybe</span>
            </div>
            <h2 className="text-headline-md text-on-surface mb-2">Disable Protection</h2>
            <p className="text-body-md text-on-surface-variant">Enter your PIN to turn off protection</p>
          </div>
          <div className="flex gap-6 mb-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i}
                className={`w-3 h-3 rounded-full border-2 transition-all duration-200 ${
                  i < pin.length ? 'bg-error border-error scale-125' : 'border-outline'
                }`}
              />
            ))}
          </div>
          {pinError && <p className="text-error text-sm mb-4">{pinError}</p>}
          <div className="grid grid-cols-3 gap-x-12 gap-y-6 mt-4">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(n => (
              <button key={n} onClick={() => pressKey(n)}
                className="w-20 h-20 rounded-full flex items-center justify-center text-headline-md text-on-surface hover:bg-error/5 active:bg-error/10 transition-colors">
                {n}
              </button>
            ))}
            <div className="w-20 h-20" />
            <button onClick={() => pressKey('0')}
              className="w-20 h-20 rounded-full flex items-center justify-center text-headline-md text-on-surface hover:bg-error/5 active:bg-error/10 transition-colors">
              0
            </button>
            <button onClick={deleteKey}
              className="w-20 h-20 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high active:bg-surface-container-highest transition-colors">
              <span className="material-symbols-outlined text-3xl">backspace</span>
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes teal-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(0, 107, 94, 0.2); }
          50% { box-shadow: 0 0 0 12px rgba(0, 107, 94, 0); }
        }
        @keyframes float {
          0% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-15px) scale(1.02); }
          100% { transform: translateY(0px) scale(1); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
