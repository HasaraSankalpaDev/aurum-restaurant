import RevealObserver from "@/components/Revealobserver";
// in your layout or page

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}
