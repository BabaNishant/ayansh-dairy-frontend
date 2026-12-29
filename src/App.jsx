import { useEffect, useState } from 'react';
import './App.css';

import BackgroundAudio from './components/BackgroundAudio';
import DairyCatalog from './components/DairyCatalog';
import FarmCarousel from './components/FarmCarousel';
import JaiShreeGanesh from './components/JaiShreeGanesh';
import LaunchCountdownClock from './components/LaunchCountdownClock';
import Login from './components/Login';
import { WhatsAppQrCard } from './components/WhatsappQRCard';

import { DAIRY_PRODUCTS } from './data/dairyProducts';
import { fetchProducts } from './services/productApi';
import { buildWhatsAppUrl } from './utils/whatsapp';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeView, setActiveView] = useState('farm');
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState(DAIRY_PRODUCTS);

  // AV Brigade intro animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Fetch products in background
  useEffect(() => {
    let isMounted = true;

    fetchProducts({ inStock: true })
      .then((backendProducts) => {
        if (isMounted && backendProducts.length > 0) {
          setProducts(backendProducts);
        }
      })
      .catch((error) => {
        console.warn('Using local catalog fallback:', error.message);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveView('farm');
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  // AV Brigade intro screen
  if (showIntro) {
    return (
      <div className="intro-screen">
        <img
          src="/av-brigade-emblem.jpg"
          alt="AV Brigade"
          className="intro-emblem"
        />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <BackgroundAudio src="/Lagayi%20Dinhi%20Choliya%20Ke%20Hook_320(KoshalWorld.Com).mp3" />

      {/* Top Navigation */}
      <header className="top-nav">
        <div className="top-nav-brand">
          <img src="/FarmLogo.png" alt="Ayansh Dairy Farm Logo" className="top-nav-logo" />
          <span>Ayansh Dairy Farm</span>
        </div>

        <nav className="top-nav-links" aria-label="Primary navigation">
          <button type="button" onClick={() => scrollToSection('hero-section')}>
            Home
          </button>
          <button type="button" onClick={() => scrollToSection('farm-gallery')}>
            Farm Photos
          </button>
          <button type="button" onClick={() => scrollToSection('catalog-section')}>
            Products
          </button>
          <button type="button" onClick={() => scrollToSection('whatsapp-section')}>
            Contact
          </button>
        </nav>
      </header>

      {/* Main Landing Flow */}
      {activeView === 'farm' && (
        <main className="landing-main">
          {/* Hero Section */}
          <section id="hero-section" className="hero-card">
            <img
              src="/FarmLogo.png"
              alt="Ayansh Dairy Farm Logo"
              className="hero-logo"
            />
            <span className="hero-badge">Pre-Launch • Building From the Ground Up</span>
            <h1 className="hero-title">Ayansh Dairy Farm</h1>
            <p className="hero-subtitle">
              Pure Desi Sahiwal cow milk &amp; traditional dairy — crafted hygienically on our own farm.
              Explore our farm setup in progress and pre-book your interest ahead of launch.
            </p>

            <LaunchCountdownClock />

            <div className="hero-actions">
              <button
                type="button"
                className="hero-btn hero-btn-primary"
                onClick={() => scrollToSection('farm-gallery')}
              >
                See Farm Progress
              </button>
              <button
                type="button"
                className="hero-btn hero-btn-secondary"
                onClick={() => scrollToSection('catalog-section')}
              >
                Upcoming Products
              </button>
              <a
                href={buildWhatsAppUrl(
                  undefined,
                  'Hi Ayansh Dairy Farm, please notify me when you launch!'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn hero-btn-whatsapp"
              >
                Join Launch List
              </a>
            </div>
          </section>

          {/* Farm Construction Photos Carousel */}
          <FarmCarousel />

          {/* Value Highlights */}
          <section className="highlights-grid" aria-label="Farm promises">
            <div className="highlight-card">
              <h3>100% Farm-Direct</h3>
              <p>Single-origin Desi Sahiwal milk without middlemen or preservatives.</p>
            </div>
            <div className="highlight-card">
              <h3>Glass Bottle Care</h3>
              <p>Chilled &amp; packed cleanly in reusable glass bottles for pure taste.</p>
            </div>
            <div className="highlight-card">
              <h3>Pre-Launch Access</h3>
              <p>Select products below to inquire for launch pricing &amp; morning delivery slots.</p>
            </div>
          </section>

          {/* Upcoming Products & Pre-Launch Inquiry */}
          <section id="catalog-section" className="catalog-surface">
            <DairyCatalog user={user} products={products} />
          </section>

          {/* WhatsApp QR & Direct Connect */}
          <section id="whatsapp-section" className="whatsapp-section">
            <div className="section-heading">
              <span className="section-eyebrow">Direct Connect</span>
              <h2>Talk to Us Before Launch</h2>
              <p>Scan the QR code or tap Chat on WhatsApp to reserve your morning milk slot.</p>
            </div>
            <WhatsAppQrCard />
          </section>
        </main>
      )}

      {/* Login */}
      {activeView === 'login' && (
        <Login
          onLoginSuccess={(loggedInUser) => {
            setUser(loggedInUser);
          }}
        />
      )}

      {/* Register */}
      {activeView === 'game' && (
        <JaiShreeGanesh
          onRegisterSuccess={(registeredUser) => {
            setUser(registeredUser);
          }}
        />
      )}
    </div>
  );
}

export default App;
