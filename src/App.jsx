import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AvailabilityModal from './components/AvailabilityModal';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Stories from './pages/Stories';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [availabilityOpen, setAvailabilityOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="demo-banner">
        <span>This website is a demonstration created by CATANE.</span>
        <a
          href="https://catane.catane-labs.workers.dev/"
          target="_blank"
          rel="noopener noreferrer"
          className="demo-banner__link"
        >
          Visit CATANE ↗
        </a>
      </div>
      <Navbar onOpenAvailability={() => setAvailabilityOpen(true)} />
      <main>
        <Routes>
          <Route path="/" element={<Home onOpenAvailability={() => setAvailabilityOpen(true)} />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/services" element={<Services onOpenAvailability={() => setAvailabilityOpen(true)} />} />
          <Route path="/about" element={<About onOpenAvailability={() => setAvailabilityOpen(true)} />} />
          <Route path="/contact" element={<Contact onOpenAvailability={() => setAvailabilityOpen(true)} />} />
        </Routes>
      </main>
      <Footer onOpenAvailability={() => setAvailabilityOpen(true)} />
      <AvailabilityModal
        isOpen={availabilityOpen}
        onClose={() => setAvailabilityOpen(false)}
      />
      <WhatsAppButton />
    </BrowserRouter>
  );
}
