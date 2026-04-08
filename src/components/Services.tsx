import Container from "./Container";

const services = [
  {
    title: "WiFi Diagnostics",
    desc: "We analyze your network and detect coverage issues and interference."
  },
  {
    title: "Full Optimization",
    desc: "We fine-tune your setup for maximum speed and stability."
  },
  {
    title: "Mesh Installation",
    desc: "Seamless WiFi coverage across your entire home or office."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24">
      <Container>
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div 
              key={i}
              className="p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-[var(--color-accent)]">
                {s.title}
              </h3>
              <p className="text-gray-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}