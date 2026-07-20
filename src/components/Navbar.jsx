import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className={scrolled ? "navbar navbar-scrolled" : "navbar"}>
      <a className="navbar-logo" href="#hero" onClick={closeMenu}>
        Sakthishvaran <span>&</span> Kavi
      </a>

      <button
        className={menuOpen ? "menu-button active" : "menu-button"}
        type="button"
        aria-label="Open navigation menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul className={menuOpen ? "navbar-links open" : "navbar-links"}>
        <li>
          <a href="#hero" onClick={closeMenu}>
            Home
          </a>
        </li>

        <li>
          <a href="#couple" onClick={closeMenu}>
            Couple
          </a>
        </li>

        <li>
          <a href="#details" onClick={closeMenu}>
            Details
          </a>
        </li>

        <li>
          <a href="#timeline" onClick={closeMenu}>
            Timeline
          </a>
        </li>

        <li>
          <a href="#gallery" onClick={closeMenu}>
            Gallery
          </a>
        </li>

        <li>
          <a href="#rsvp" onClick={closeMenu}>
            RSVP
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;