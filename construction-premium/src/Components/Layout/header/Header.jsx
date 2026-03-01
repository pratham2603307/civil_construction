import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isSticky ? styles.sticky : ""}`}>

      {/* Top Bar */}
      <div className={styles.topBar}>
        <div className={styles.topLeft}>
          <span>📞 +1 234 567 890</span>
          <span>📧 info@company.com</span>
          <span>📍 New York, USA</span>
        </div>

        <div className={styles.topRight}>
          <span className={styles.isoBadge}>ISO 9001 Certified</span>
        </div>
      </div>

      {/* Main Nav */}
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          <Link to="/">YOUR COMPANY</Link>
        </div>

        <nav className={`${styles.navLinks} ${mobileOpen ? styles.active : ""}`}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>

          <div
            className={`${styles.dropdown} ${mobileServicesOpen ? styles.open : ""}`}
            onClick={() => setMobileServicesOpen(prev => !prev)}
          >
            <span>Services</span>
            <div className={styles.dropdownMenu}>
              <Link to="/services/home">Home Construction</Link>
              <Link to="/services/remodeling">Remodeling</Link>
              <Link to="/services/interior">Interior Design</Link>
            </div>
          </div>

          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>

          <Link to="/quote" className={styles.quoteBtn}>
            GET A QUOTE
          </Link>
        </nav>

        <div
          className={`${styles.hamburger} ${mobileOpen ? styles.open : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}