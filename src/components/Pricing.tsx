import Container from "./Container";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <Container>
        <h2 className="text-3xl font-bold text-center mb-12">
          Pricing Plans
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Basic */}
          <div className="p-6 border border-white/10 rounded-xl">
            <h3 className="text-xl font-bold mb-2">Basic</h3>
            <p className="text-gray-400 mb-4">$99</p>
            <ul className="space-y-2 text-sm">
              <li>✔ Network diagnostics</li>
              <li>✔ Router optimization</li>
              <li>✔ Coverage advice</li>
            </ul>
          </div>

          {/* Standard */}
          <div className="p-6 border-2 border-[var(--color-primary)] rounded-xl scale-105 bg-white/5">
            <h3 className="text-xl font-bold mb-2">Standard</h3>
            <p className="text-gray-400 mb-4">$199</p>
            <ul className="space-y-2 text-sm">
              <li>✔ Everything in Basic</li>
              <li>✔ Advanced configuration</li>
              <li>✔ Device prioritization</li>
            </ul>
          </div>

          {/* Pro */}
          <div className="p-6 border border-white/10 rounded-xl">
            <h3 className="text-xl font-bold mb-2">Pro</h3>
            <p className="text-gray-400 mb-4">$399+</p>
            <ul className="space-y-2 text-sm">
              <li>✔ Full network redesign</li>
              <li>✔ Mesh system setup</li>
              <li>✔ Business-grade performance</li>
            </ul>
          </div>

        </div>
      </Container>
    </section>
  );
}