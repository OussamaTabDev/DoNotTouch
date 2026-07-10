import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const moveX = (e.clientX - window.innerWidth / 2) / 60;
      const moveY = (e.clientY - window.innerHeight / 2) / 60;
      if (imgRef.current) {
        imgRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
    };
    document.addEventListener('mousemove', handleMouse);
    return () => document.removeEventListener('mousemove', handleMouse);
  }, []);

  const handleGetStarted = () => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('donottouch_onboarding_done', 'true');
      navigate('/', { replace: true });
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center overflow-x-hidden selection:bg-primary/10 relative">
      <div className="gradient-mesh fixed inset-0 pointer-events-none" />
      <main className="w-full max-w-[1200px] flex flex-col items-center min-h-screen relative pt-8 md:pt-12">
        <div className="flex-1 w-full flex flex-col items-center justify-center py-8">
          <div className="relative w-full max-w-[800px] px-margin-mobile mb-12">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-2/3 aspect-square bg-secondary-container/20 rounded-full blur-[100px] animate-pulse" />
              <div className="absolute w-1/2 aspect-square bg-primary-container/15 rounded-full blur-[80px] -translate-x-1/3" />
            </div>
            <div className="relative z-10 w-full aspect-[4/3] md:aspect-video rounded-[3rem] overflow-hidden shadow-2xl animate-float">
              <img ref={imgRef}
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsQiPuH30-HfY5Kaa7plPx4vJjZB_B6LgNi4017Vlbdk6g2kWf8rJcD4gxTlN_6-fRK6wNjR6cxz2fWVCoTYLlNfSEX784GOvJCXJTJ3C18Fv3cwoVK7Byx0LcpaejFkMGpJQI44iUtv3D60TCOEF2Tf-duIEE3VzSwZ1PBHd5Lel8KDYMLK63NzCWBH_Y8zDNYNHiEndKUj2N2YArRl1WZsQS0XQrGEcUXnyJX1MFLAe2wfW8EfyjhZw8gA-rlVFZ5qzf5TS9lyk"
                alt="" />
              <div className="absolute bottom-8 left-8">
                <div className="glass-card flex items-center gap-2 px-5 py-3 rounded-2xl shadow-xl">
                  <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-fixed text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.1em] text-on-surface-variant font-semibold">Intelligent Mode</p>
                    <p className="text-on-surface font-bold text-sm">Active Protection</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center px-margin-mobile space-y-6 max-w-[700px]">
            <h2 className="text-headline-lg-mobile md:text-headline-lg text-on-surface leading-[1.1] tracking-tight">
              Digital freedom for them, <br />
              <span className="text-primary bg-primary/5 px-2 rounded-lg">true peace</span> for you.
            </h2>
            <p className="text-body-lg text-on-surface-variant max-w-[540px] mx-auto leading-relaxed">
              The invisible safety net for your family's digital exploration. Share your device with confidence while we handle the boundaries.
            </p>
          </div>

          <div className="w-full max-w-[320px] px-margin-mobile mt-10 space-y-4">
            <button
              onClick={handleGetStarted}
              disabled={loading}
              className="w-full h-14 bg-primary text-on-primary text-base font-semibold rounded-2xl shadow-xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 group disabled:opacity-90"
            >
              {loading ? (
                <span className="material-symbols-outlined animate-spin text-2xl">progress_activity</span>
              ) : (
                <>
                  Get Started
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </>
              )}
            </button>
            <button className="w-full h-12 text-label-lg text-outline hover:text-primary transition-colors flex items-center justify-center">
              Learn how it works
            </button>
          </div>
        </div>

        <footer className="w-full py-8 flex flex-col items-center gap-6 mt-auto">
          <div className="flex gap-2.5">
            <div className="h-1.5 w-10 rounded-full bg-primary transition-all duration-500" />
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
            <div className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
          </div>
          <p className="text-[11px] text-outline uppercase tracking-widest font-semibold">Trusted by 2M+ Families</p>
        </footer>
      </main>
      <div className="fixed top-[20%] right-[-10%] w-[40%] h-[40%] bg-tertiary-container/5 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}
