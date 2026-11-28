import { useCallback, useEffect, useRef, useState } from 'react';
import About from './components/About';
import ArticleModal from './components/ArticleModal';
import Blog from './components/Blog';
import BookingContact from './components/BookingContact';
import Faq from './components/Faq';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Specialties from './components/Specialties';
import { BOOKING_OPTIONS, NAV_ITEMS } from './data/clinicData';

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [activeSpec, setActiveSpec] = useState(0);
  const [selectedSpecialty, setSelectedSpecialty] = useState(BOOKING_OPTIONS[0]);
  const [activeArticle, setActiveArticle] = useState(null);

  const nameInputRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('dr-adham-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setIsScrolled(y > 16);
      setShowBackToTop(y > 480);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleBookSpecialty = useCallback((specTitle) => {
    setSelectedSpecialty(specTitle);
    const bookSection = document.getElementById('book');
    bookSection?.scrollIntoView({ behavior: 'smooth' });
    nameInputRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        isScrolled={isScrolled}
        activeSection={activeSection}
        drawerOpen={drawerOpen}
        onToggleDrawer={() => setDrawerOpen((prev) => !prev)}
        onCloseDrawer={() => setDrawerOpen(false)}
      />

      <main>
        <Hero />
        <About />
        <Specialties
          activeSpec={activeSpec}
          onSelectSpec={setActiveSpec}
          onBookSpecialty={handleBookSpecialty}
        />
        <Journey />
        <Blog onOpenArticle={setActiveArticle} />
        <Faq />
        <BookingContact
          selectedSpecialty={selectedSpecialty}
          onSelectSpecialty={setSelectedSpecialty}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer onJumpSpecialty={setActiveSpec} />

      <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />

      <FloatingActions showBackToTop={showBackToTop} />
    </>
  );
}
