import { useState, useEffect } from "react";

import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Occasions from "./components/Occasions";
import BestSellers from "./components/BestSellers";
import GiftBanner from "./components/GiftBanner";
import Personalization from "./components/Personalization";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState("");

  const addToCart = (product, quantity = 1) => {
    setCartCount((count) => count + quantity);

    setToast(`${quantity} × ${product} added to your bag`);

    setTimeout(() => {
      setToast("");
    }, 2400);
  };

  const toggleWishlist = (product) => {
    if (wishlist.includes(product)) {
      setWishlist(wishlist.filter((item) => item !== product));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  useEffect(() => {
    document.title = "BloomBox | Flowers & Gifts";
  }, []);

  return (
    <div className="min-h-screen bg-[#fffaf3] text-[#102d22]">
      <TopBar />

      <Header cartCount={cartCount} wishlistCount={wishlist.length} />

      <main>
        <Hero />
        <Benefits />
        <Occasions />

        <BestSellers
          addToCart={addToCart}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
        />

        <GiftBanner />

        <Personalization addToCart={addToCart} />

        <Experience />
        <Contact />
      </main>

      <Footer />

      {toast && <div className="toast-message">✦ {toast}</div>}
    </div>
  );
}

export default App;
