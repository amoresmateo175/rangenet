import "./globals.css";

export const metadata = {
  title: "RangeNet | WiFi Optimization Services",
  description: "Improve your WiFi speed, coverage and reliability with RangeNet.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}