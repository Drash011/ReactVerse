
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import styles from "./Header.module.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "Work", link: "#work" },
    { name: "Contact", link: "#contact" }
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>

        <a href="#home" className={styles.logo} onClick={closeMenu}>
          D<span>.</span>THUMMAR
        </a>

        <nav className={`${styles.navigation} ${menuOpen ? styles.active : ""}`}>
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={closeMenu}
              className={styles.navLink}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <a href="#contact" className={styles.contactButton}>
          Let's Talk
          <ArrowUpRight size={17} />
        </a>

        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </div>
    </header>
  );
}

export default Header;
