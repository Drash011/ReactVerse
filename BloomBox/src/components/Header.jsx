import { useState } from "react";

function Header({ cartCount, wishlistCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="site-header">

      <div className="header-inner">

        <a href="#home" className="brand">
          <span className="brand-icon">❀</span>

          <div>
            <h2>BloomBox</h2>
            <small>FLOWERS · GIFTS · HAPPINESS</small>
          </div>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>

          <a href="#home">Home</a>
          <a href="#occasions">Collections</a>
          <a href="#gifts">Gifts</a>
          <a href="#occasions">Occasions</a>
          <a href="#experience">About</a>
          <a href="#contact">Contact</a>

        </nav>

        <div className="header-actions">

          <button onClick={() => setSearchOpen(!searchOpen)}>
            ⌕
          </button>

          <button>♙</button>

          <a href="#products">
            ♡
            <sup>{wishlistCount}</sup>
          </a>

          <a href="#products">
            🛒
            <sup>{cartCount}</sup>
          </a>

        </div>

      </div>

      {searchOpen && (
        <div className="search-panel">

          <input
            type="text"
            placeholder="Search flowers and gifts..."
          />

          <button onClick={() => setSearchOpen(false)}>
            ✕
          </button>

        </div>
      )}

    </header>
  );
}

export default Header;