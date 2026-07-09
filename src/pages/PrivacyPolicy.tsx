import { useNavigate } from 'react-router-dom';

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <main className="pt-10 pb-16 px-margin-mobile max-w-[720px] mx-auto">
        <button onClick={() => navigate('/settings')}
          className="p-2 -ml-2 rounded-full hover:bg-surface-container-high active:scale-90 transition-all flex items-center justify-center text-on-surface mb-4">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>

        <h1 className="text-headline-md text-primary mb-2">Privacy Policy</h1>
        <p className="text-xs text-outline mb-8">Last updated: July 2026</p>

        <div className="space-y-6 text-body-md text-on-surface-variant leading-relaxed">
          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">Our Commitment</h2>
            <p>DoNotTouch was built with privacy as its foundation. We believe your family's digital safety should not come at the cost of your privacy.</p>
          </section>

          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">Data Collection</h2>
            <p><strong>We collect absolutely nothing.</strong> DoNotTouch does not:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Collect or transmit personal information</li>
              <li>Track usage patterns or analytics</li>
              <li>Store touch or interaction data</li>
              <li>Communicate with external servers</li>
              <li>Display advertisements</li>
              <li>Use third-party analytics or SDKs</li>
            </ul>
          </section>

          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">Local Storage</h2>
            <p>The only data stored on your device are your preferences (e.g., toggle states, sensitivity settings) and a flag indicating onboarding completion. This data never leaves your device and can be cleared at any time via <strong>Settings → Clear Local Data</strong>.</p>
          </section>

          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">Children's Privacy</h2>
            <p>DoNotTouch is designed for use by parents and legal guardians. It does not knowingly collect any information from children. All protection logic runs locally and no identifiable information is ever processed or stored.</p>
          </section>

          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">Changes to This Policy</h2>
            <p>Any updates to this policy will be reflected here. Since we collect no data, there is little to change — but we will notify users of any material updates through the app.</p>
          </section>

          <section>
            <h2 className="text-on-surface font-semibold text-base mb-2">Contact</h2>
            <p>If you have questions about this policy, please reach out through our support channels. We're committed to transparency and your peace of mind.</p>
          </section>
        </div>
      </main>
    </div>
  );
}
