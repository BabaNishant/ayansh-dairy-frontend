import { useEffect, useState } from 'react';
import './App.css';

import BackgroundAudio from './components/BackgroundAudio';
import DairyCatalog from './components/DairyCatalog';
import Login from './components/Login';
import JaiShreeGanesh from './components/JaiShreeGanesh';

import { DAIRY_PRODUCTS } from './data/dairyProducts';
import { fetchProducts } from './services/productApi';
import { WhatsAppQrCard } from './components/WhatsappQRCard';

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
        console.warn(
          'Using local catalog fallback:',
          error.message
        );
      });

    return () => {
      isMounted = false;
    };
  }, []);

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
    <div
      style={{
        textAlign: 'center',
        marginTop: '30px',
        fontFamily: 'Arial',
        color: 'goldenrod',
        padding: '0 16px'
      }}
    >
      <BackgroundAudio
        src="/Lagayi%20Dinhi%20Choliya%20Ke%20Hook_320(KoshalWorld.Com).mp3"
      />

      {/* Farm Logo */}
      <img
        src="/FarmLogo.png"
        alt="Ayansh Dairy Farm Logo"
        style={{
          display: 'block',
          width: '150px',
          height: '150px',
          objectFit: 'contain',
          margin: '0 auto'
        }}
      />

      <h1>Ayansh Dairy Farm</h1>

      {/* Navigation */}
      <div style={{ marginBottom: '20px' }}>
        <button
          type="button"
          onClick={() => setActiveView('farm')}
          style={{
            padding: '8px 14px',
            marginRight: '8px',
            cursor: 'pointer'
          }}
        >
          Dairy Catalog
        </button>

        {/* <button
          type="button"
          onClick={() => setActiveView('login')}
          style={{
            padding: '8px 14px',
            marginRight: '8px',
            cursor: 'pointer'
          }}
        >
          Login
        </button> */}
        <button type="button" disabled>
  Login
</button>

        {/* <button
          type="button"
          onClick={() => setActiveView('game')}
          style={{
            padding: '8px 14px',
            cursor: 'pointer'
          }}
        >
          Puzzle Game
        </button> */}
        <button type="button" disabled>
  Puzzle Game
</button>
      </div>

      <hr
        style={{
          maxWidth: '600px',
          margin: '0 auto 20px auto'
        }}
      />

      {/* Dairy catalogue with direct WhatsApp ordering */}
      {activeView === 'farm' && (
        <>
          <DairyCatalog
            user={user}
            products={products}
          />

          <div style={{ marginTop: '24px' }}>
            <WhatsAppQrCard />
          </div>
        </>
      )}

      {/* Login */}
      {activeView === 'login' && (
        <Login
          onLoginSuccess={(loggedInUser) => {
            setUser(loggedInUser);
          }}
        />
      )}

      {/* Puzzle Game */}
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