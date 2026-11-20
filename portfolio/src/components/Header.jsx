import { useState } from "react";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="header">

      <div className="header-container">

        <a href="#home" className="header-logo" onClick={closeMenu}>
          Drashti<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "header-nav active" : "header-nav"}>

          <a href="#home" onClick={closeMenu}>Home</a>

          <a href="#about" onClick={closeMenu}>About</a>

          <a href="#skills" onClick={closeMenu}>Skills</a>

          <a href="#work" onClick={closeMenu}>Work</a>

          <a href="#contact" onClick={closeMenu}>Contact</a>

        </nav>

        <a href="#contact" className="hire-button">
          Hire Me <span>↗</span>
        </a>

      </div>

    </header>
  );
}

export default Header;
