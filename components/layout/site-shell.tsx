import { Navbar } from './navbar';
import { Footer } from './footer';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative z-10 min-h-screen">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
