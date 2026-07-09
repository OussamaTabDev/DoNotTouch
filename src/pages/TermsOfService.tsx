import { useNavigate } from 'react-router-dom';

export default function TermsOfService() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <main className="pt-10 pb-16 px-margin-mobile max-w-[720px] mx-auto">
        <button onClick={() => navigate('/settings')}
          className="p-2 -ml-2 rounded-full hover:bg-surface-container-high active:scale-90 transition-all flex items-center justify-center text-on-surface mb-4">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>

        <h1 className="text-headline-md text-primary mb-2">Terms of Service</h1>
        <p className="text-xs text-outline mb-8">Last updated: July 2026</p>

        <div className="space-y-6 text-body-md text-on-surface-variant leading-relaxed">
          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">1. Acceptance of Terms</h2>
            <p>By downloading, installing, or using DoNotTouch ("the App"), you agree to be bound by these Terms of Service. If you do not agree, do not use the App.</p>
          </section>

          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">2. License</h2>
            <p>DoNotTouch is provided under the <strong>MIT License</strong>. Permission is hereby granted, free of charge, to any person obtaining a copy of this software to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, subject to the following conditions:</p>
            <p className="mt-2 italic">The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.</p>
          </section>

          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">3. No Data Collection</h2>
            <p>DoNotTouch operates entirely on-device. <strong>No personal data, usage statistics, or any other information is collected, stored, or transmitted</strong> to external servers. All detection logic, configuration, and preferences remain locally on your device.</p>
          </section>

          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">4. Limitation of Liability</h2>
            <p>THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES, OR OTHER LIABILITY ARISING FROM THE USE OF THE SOFTWARE.</p>
          </section>

          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">5. Changes to Terms</h2>
            <p>We reserve the right to update these terms at any time. Continued use of the App after changes constitutes acceptance of the new terms.</p>
          </section>
        </div>
      </main>
    </div>
  );
}
