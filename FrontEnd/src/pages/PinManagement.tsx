import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DEFAULT_PIN = '1234';

type Step = 'verify' | 'new' | 'confirm' | 'done';

export default function PinManagement() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('verify');
  const [pin, setPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [error, setError] = useState('');
  const maxPin = 4;

  const pressKey = (num: string) => {
    if (step === 'done') return;
    if (pin.length < maxPin) {
      const next = pin + num;
      setPin(next);
      if (next.length === maxPin) {
        setTimeout(() => handleSubmit(next), 200);
      }
    }
  };

  const deleteKey = () => {
    if (step === 'done') return;
    setPin(p => p.slice(0, -1));
    setError('');
  };

  const handleSubmit = (value: string) => {
    if (step === 'verify') {
      if (value === DEFAULT_PIN) {
        setPin('');
        setStep('new');
      } else {
        setError('Incorrect PIN. Try again.');
        setPin('');
      }
    } else if (step === 'new') {
      setNewPin(value);
      setPin('');
      setStep('confirm');
    } else if (step === 'confirm') {
      if (value === newPin) {
        setStep('done');
        setTimeout(() => navigate('/settings'), 1500);
      } else {
        setError('PINs do not match.');
        setPin('');
      }
    }
  };

  const stepConfig: Record<Step, { title: string; sub: string }> = {
    verify: { title: 'Current PIN', sub: 'Enter your current security PIN' },
    new: { title: 'New PIN', sub: 'Choose a new 4-digit PIN' },
    confirm: { title: 'Confirm PIN', sub: 'Re-enter your new PIN' },
    done: { title: 'PIN Updated', sub: 'Your security PIN has been changed successfully' },
  };

  const cfg = stepConfig[step];

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col items-center justify-center p-margin-desktop selection:bg-primary-container">
      <div className="w-full max-w-sm flex flex-col items-center">
        <button onClick={() => navigate('/settings')}
          className="absolute top-8 left-8 w-12 h-12 flex items-center justify-center rounded-full bg-surface-container-low hover:bg-surface-container-high transition-colors">
          <span className="material-symbols-outlined text-on-surface">arrow_back</span>
        </button>

        {step !== 'done' ? (
          <>
            <div className="mb-12 flex flex-col items-center">
              <div className="w-16 h-16 rounded-3xl bg-primary-container/30 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
              </div>
              <h2 className="text-headline-md text-on-surface mb-2">{cfg.title}</h2>
              <p className="text-body-md text-on-surface-variant">{cfg.sub}</p>
            </div>

            <div className="flex gap-6 mb-4">
              {Array.from({ length: maxPin }).map((_, i) => (
                <div key={i}
                  className={`w-3 h-3 rounded-full border-2 transition-all duration-200 ${
                    i < pin.length ? 'bg-primary border-primary scale-125' : 'border-outline'
                  }`}
                />
              ))}
            </div>

            {error && (
              <p className="text-error text-sm mb-4 transition-all duration-300">{error}</p>
            )}

            <div className="grid grid-cols-3 gap-x-12 gap-y-6 mt-8">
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
          </>
        ) : (
          <div className="flex flex-col items-center">
            <span className="material-symbols-outlined text-secondary text-9xl mb-6">check_circle</span>
            <h2 className="text-headline-md text-on-surface mb-2">{cfg.title}</h2>
            <p className="text-body-md text-on-surface-variant mb-8">{cfg.sub}</p>
            <div className="w-12 h-1 bg-secondary rounded-full animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
}
