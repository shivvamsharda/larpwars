import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Toaster } from '@/components/ui/sonner';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-deep-space retro-grid">
      <div className="crt-overlay min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 relative z-10">
          <Outlet />
        </main>
        <Footer />
      </div>
      <Toaster />
    </div>
  );
}
