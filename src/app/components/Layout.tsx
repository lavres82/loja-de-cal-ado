import { Outlet } from 'react-router';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main className="pt-[120px] md:pt-[140px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}