import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-cyber-dark">
      <div className="fixed inset-0 cyber-grid opacity-30 pointer-events-none" />
      <div className="fixed inset-0 bg-gradient-to-br from-primary-900/20 via-transparent to-accent-900/10 pointer-events-none" />
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20 relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
