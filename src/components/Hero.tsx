import Container from "./Container";

export default function Hero() {
  return (
    <section className="pt-32 pb-24 text-center">
      <Container>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight fade-in">
          WiFi That Actually <span className="text-[var(--color-accent)]">Works Everywhere</span>
        </h1>

        <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto fade-in">
          RangeNet optimizes your network for speed, stability, and full coverage —
          no more dead zones or slow connections.
        </p>

        <div className="mt-8 flex justify-center gap-4 fade-in">
          <a className="bg-[var(--color-primary)] px-6 py-3 rounded-lg hover:opacity-90">
            Get Started
          </a>

          <a className="border border-white/20 px-6 py-3 rounded-lg hover:bg-white/10">
            Learn More
          </a>
        </div>
      </Container>
    </section>
  );
}