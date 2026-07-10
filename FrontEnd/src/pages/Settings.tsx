import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Settings() {
  const navigate = useNavigate();
  const [biometric, setBiometric] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);

  const show = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 1200);
  };

  return (
    <div className="text-on-surface min-h-screen">
      <main className="pt-10 pb-32 px-margin-mobile max-w-[720px] mx-auto space-y-8">
        <header className="mb-2">
          <div className="flex items-center gap-4 mb-2">
            <button onClick={() => navigate('/')}
              className="p-2 -ml-2 rounded-full hover:bg-surface-container-high active:scale-90 transition-all flex items-center justify-center text-on-surface">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h1 className="text-headline-lg-mobile text-on-surface">Settings</h1>
          </div>
          <p className="text-on-surface-variant text-body-md">Configure your protection and interface</p>
        </header>

        <Section icon="security" title="Core Protection">
          <SettingRow icon="pin" iconBg="bg-primary/5" iconColor="text-primary" label="PIN Management" sub="Update or reset your security PIN"
            onClick={() => navigate('/pin-management')} />
          <SettingRow icon="fingerprint" iconBg="bg-primary/5" iconColor="text-primary" label="Biometric Unlock" sub="Use FaceID or Fingerprint"
            toggle checked={biometric} onChange={() => setBiometric(!biometric)} />
          <SettingRow icon="delete_sweep" iconBg="bg-error/10" iconColor="text-error" label="Clear Local Data" danger
            onClick={() => show('Local data cleared')} />
        </Section>

        <Section icon="info" title="Information">
          <div className="w-full flex items-center justify-between p-5 text-left border-b border-outline-variant/20">
            <span className="text-on-surface font-medium text-sm">Version</span>
            <span className="text-on-surface-variant font-semibold text-xs bg-surface-container-high px-2 py-1 rounded">v2.4.12-pro</span>
          </div>
          <button onClick={() => navigate('/terms')}
            className="w-full flex items-center justify-between p-5 hover:bg-surface-container-high transition-colors text-left border-b border-outline-variant/20 text-on-surface font-medium text-sm">
            Terms of Service
            <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
          </button>
          <button onClick={() => navigate('/privacy')}
            className="w-full flex items-center justify-between p-5 hover:bg-surface-container-high transition-colors text-left text-on-surface font-medium text-sm">
            Privacy Policy
            <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
          </button>
        </Section>
      </main>

      {feedback && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-inverse-surface text-inverse-on-surface px-6 py-3 rounded-2xl text-sm font-medium shadow-lg transition-all duration-300"
          style={{ animation: 'fade-up 0.3s ease-out' }}>
          {feedback}
        </div>
      )}
      <style>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function Section({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="flex items-center gap-2 px-1 mb-3">
        <span className="material-symbols-outlined text-primary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
        <h3 className="text-label-lg text-on-surface uppercase tracking-wider font-bold">{title}</h3>
      </div>
      <div className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/30">
        {children}
      </div>
    </section>
  );
}

interface SettingRowProps {
  icon: string;
  iconBg: string;
  iconColor: string;
  label: string;
  sub?: string;
  toggle?: boolean;
  checked?: boolean;
  onChange?: () => void;
  onClick?: () => void;
  external?: boolean;
  expand?: boolean;
  danger?: boolean;
  children?: React.ReactNode;
}

function SettingRow({ icon, iconBg, iconColor, label, sub, toggle, checked, onChange, onClick, external, expand, danger, children }: SettingRowProps) {
  const content = (
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
        <span className={`material-symbols-outlined ${iconColor}`}>{icon}</span>
      </div>
      <div className="flex flex-col">
        <span className={`text-sm font-medium ${danger ? 'text-error font-bold' : 'text-on-surface'}`}>{label}</span>
        {sub && <span className="text-xs text-on-surface-variant">{sub}</span>}
      </div>
    </div>
  );

  if (toggle) {
    return (
      <div className="w-full flex items-center justify-between p-5 text-left border-b border-outline-variant/20 last:border-b-0">
        {content}
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" className="sr-only peer" checked={checked} onChange={onChange} />
          <div className="w-12 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
        </label>
      </div>
    );
  }

  return (
    <button onClick={onClick}
      className={`w-full flex items-center justify-between p-5 hover:bg-surface-container-high transition-colors text-left border-b border-outline-variant/20 last:border-b-0 ${danger ? 'hover:bg-error/5 group' : ''}`}>
      {content}
      {children || (
        <span className={`material-symbols-outlined ${danger ? 'text-error/40 text-[20px]' : 'text-outline-variant'}`}>
          {external ? 'open_in_new' : expand ? 'expand_more' : 'chevron_right'}
        </span>
      )}
    </button>
  );
}
