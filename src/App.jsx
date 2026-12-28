import { useEffect, useState } from 'react';
import BackgroundAudio from './components/BackgroundAudio';
import DairyCatalog from './components/DairyCatalog';
import CheckoutPage from './components/CheckoutPage';
import Login from './components/Login';
import JaiShreeGanesh from './components/JaiShreeGanesh';
import { DAIRY_PRODUCTS } from './data/dairyProducts';
import { fetchProducts } from './services/productApi';
import {calculateTotalMilk} from './components/CowMilkCalculator';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import { WhatsAppQrCard } from "./components/WhatsappQRCard";

function App() {
  // Default view 'farm' rakha hai taaki main page Ayansh Dairy Farm khule
  const [activeView, setActiveView] = useState('farm');
  const [checkoutCart, setCheckoutCart] = useState({});
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState(DAIRY_PRODUCTS);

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

  const handleNavigateAuth = (mode) => {
    if (mode === 'login') {
      setActiveView('login');
    } else {
      setActiveView('game');
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '30px', fontFamily: 'Arial', color: 'goldenrod', padding: '0 16px' }}>
      <BackgroundAudio src="/Lagayi%20Dinhi%20Choliya%20Ke%20Hook_320(KoshalWorld.Com).mp3" />
      <WhatsAppFloatingButton />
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
      {/*Array.from({ length: 5 }).map((j, index) => (
        <h1 key={index}>Ayansh Dairy Farm</h1>
      ))*/}

      {/* Simple navigation buttons */}
      <div style={{ marginBottom: '20px' }}>
        <button
          type="button"
          onClick={() => setActiveView('farm')}
          style={{ padding: '8px 14px', marginRight: '8px', cursor: 'pointer' }}
        >
          Dairy Catalog
        </button>

        <button
          type="button"
          onClick={() => setActiveView('login')}
          style={{ padding: '8px 14px', marginRight: '8px', cursor: 'pointer' }}
        >
          Login
        </button>

        <button
          type="button"
          onClick={() => setActiveView('game')}
          style={{ padding: '8px 14px', cursor: 'pointer' }}
        >
          Puzzle Game
        </button>
      </div>

      <hr style={{ maxWidth: '600px', margin: '0 auto 20px auto' }} />

      {/* Active view ke hisaab se component dikhana */}
      {activeView === 'farm' && (
        <>
          <DairyCatalog
            user={user}
            products={products}
            onProceedToCheckout={(selectedCart) => {
              setCheckoutCart(selectedCart);
              setActiveView('checkout');
            }}
          />
          <div style={{ marginTop: '24px' }}>
            <WhatsAppQrCard />
          </div>
        </>
      )}

      {activeView === 'checkout' && (
        <CheckoutPage
          cart={checkoutCart}
          products={products}
          user={user}
          onBackToCatalog={() => setActiveView('farm')}
          onNavigateAuth={handleNavigateAuth}
        />
      )}

      {activeView === 'login' && (
        <Login
          onLoginSuccess={(loggedInUser) => {
            setUser(loggedInUser);
          }}
        />
      )}
      {activeView === 'game' && (
        <JaiShreeGanesh
          onRegisterSuccess={(registeredUser) => {
            setUser(registeredUser);
          }}
        />
      )}
    </div>
  );
  function trytest() {
    console.log("Test function called");
  }
}

export default App;