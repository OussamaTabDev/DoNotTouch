import { useState, useEffect, useRef } from 'react';

export default function FriendlyLockScreen() {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const maxPin = 4;

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      if (imgRef.current) {
        imgRef.current.style.transform = `translate(${(x - 0.5) * 15}px, ${(y - 0.5) * 15}px)`;
      }
    };
    document.addEventListener('mousemove', handleMouse);
    return () => document.removeEventListener('mousemove', handleMouse);
  }, []);

  const pressKey = (num: string) => {
    if (pin.length < maxPin) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === maxPin) {
        setTimeout(() => setUnlocked(true), 300);
      }
    }
  };

  const deleteKey = () => setPin(p => p.slice(0, -1));

  if (unlocked) {
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center bg-secondary transition-all duration-500">
        <div className="flex flex-col items-center">
          <span className="material-symbols-outlined text-white text-9xl scale-100 transition-transform duration-500">check_circle</span>
          <h2 className="text-white text-headline-lg mt-8">Welcome back!</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-background min-h-screen overflow-hidden selection:bg-primary-container selection:text-on-primary-container">
      <main className="fixed inset-0 z-0 p-margin-mobile">
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: 'video_library', color: 'text-primary', label: 'Videos' },
            { icon: 'games', color: 'text-secondary', label: 'Games' },
            { icon: 'palette', color: 'text-tertiary', label: 'Art Studio' },
            { icon: 'abc', color: 'text-on-surface-variant', label: 'Learning' },
          ].map(item => (
            <div key={item.label} className="h-40 bg-surface-container rounded-xl flex flex-col items-center justify-center gap-2">
              <span className={`material-symbols-outlined ${item.color} text-4xl`}>{item.icon}</span>
              <span className="text-label-lg text-on-surface-variant">{item.label}</span>
            </div>
          ))}
        </div>
      </main>

      <div className="fixed inset-0 pointer-events-none z-40 protection-glow opacity-20" />

      <section className="fixed inset-0 z-50 deep-glass flex flex-col items-center justify-between py-16 px-margin-desktop text-center transition-all duration-700 ease-in-out"
        style={{ background: 'radial-gradient(circle at center, rgba(36, 86, 199, 0.08) 0%, transparent 70%)' }}>
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="relative w-72 h-72 mb-8 flex items-center justify-center"
            style={{ animation: 'float-gentle 6s ease-in-out infinite' }}>
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-[80px]" />
          </div>
          <div className="max-w-xs mx-auto">
            <h1 className="text-headline-lg-mobile md:text-headline-lg text-primary mb-3">
              Shhh, it's rest time.
            </h1>
            <p className="text-body-lg text-on-surface-variant leading-relaxed opacity-90">
              Your screen is taking a cozy nap so you can feel refreshed!
            </p>
          </div>
        </div>

        <div className="w-full max-w-sm pb-8">
          <button onClick={() => setShowPin(true)}
            className="w-full py-5 px-6 rounded-2xl flex items-center justify-center gap-4 group transition-all duration-300 active:scale-[0.98] shadow-sm"
            style={{ background: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.6)' }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center transition-colors group-hover:bg-primary group-hover:text-white text-primary"
              style={{ background: 'rgba(0,66,175,0.1)' }}>
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'wght' 300" }}>lock_open</span>
            </div>
            <span className="text-label-lg text-on-surface font-semibold tracking-wide">PARENTS: TAP TO UNLOCK</span>
          </button>
          <p className="mt-4 text-[11px] text-outline uppercase tracking-[0.2em] font-bold opacity-40">Safe Mode Active</p>
        </div>
      </section>

      <section className={`fixed inset-0 z-[60] bg-surface/90 backdrop-blur-3xl flex flex-col items-center justify-center p-margin-desktop transition-transform duration-500 ease-out ${showPin ? 'translate-y-0' : 'translate-y-full'}`}>
        <button onClick={() => { setShowPin(false); setPin(''); }}
          className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-low hover:bg-surface-container-high transition-colors">
          <span className="material-symbols-outlined text-on-surface">close</span>
        </button>
        <div className="mb-12 flex flex-col items-center">
          <div className="w-16 h-16 rounded-3xl bg-primary-container/30 flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
          </div>
          <h2 className="text-headline-md text-on-surface mb-2">Parent Access</h2>
          <p className="text-body-md text-on-surface-variant">Enter your security PIN to continue</p>
        </div>

        <div className="flex gap-6 mb-16">
          {Array.from({ length: maxPin }).map((_, i) => (
            <div key={i} className={`pin-dot ${i < pin.length ? 'filled' : ''}`} />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-x-12 gap-y-6">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(n => (
            <button key={n} onClick={() => pressKey(n)}
              className="w-20 h-20 rounded-full flex items-center justify-center text-headline-md text-on-surface hover:bg-primary-container/10 active:bg-primary-container/20 transition-colors">
              {n}
            </button>
          ))}
          <div className="w-20 h-20" />
          <button onClick={() => pressKey('0')}
            className="w-20 h-20 rounded-full flex items-center justify-center text-headline-md text-on-surface hover:bg-primary-container/10 active:bg-primary-container/20 transition-colors">
            0
          </button>
          <button onClick={deleteKey}
            className="w-20 h-20 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high active:bg-surface-container-highest transition-colors">
            <span className="material-symbols-outlined text-3xl">backspace</span>
          </button>
        </div>
      </section>

      <style>{`
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.02); }
        }
      `}</style>
    </div>
  );
}
