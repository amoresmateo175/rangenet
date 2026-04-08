import Container from "./Container";

export default function Footer() {
  return (
    <footer id="contact" className="py-16 border-t border-white/10">
      <Container>
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">
            RangeNet
          </h3>

          <p className="text-gray-400 mb-6">
            Reliable WiFi. Everywhere.
          </p>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} RangeNet. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}