import WhatsAppButton from '@/components/WhatsAppButton';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Menu from '@/components/Menu';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import ReservationForm from '@/components/ReservationForm';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu when viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      <Navbar isMenuOpen={menuOpen} setIsMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        <ReservationForm />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
