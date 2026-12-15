import { useState, useCallback } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeSwitcher from "./components/ThemeSwitcher";
import "./Header.css";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <header>
      {/* Fixed Solid/Blurred Top Navbar Bar so content underneath never shows through */}
      <div className="fixed top-0 left-0 right-0 h-16 md:h-20 bg-background/90 backdrop-blur-md border-b border-text/10 z-[9910] flex items-center justify-between px-5 md:px-8">
        <div
          className="transition-opacity duration-300"
          style={{ opacity: isOpen ? 0 : 1, pointerEvents: isOpen ? "none" : "auto" }}
        >
          <Link
            to="home"
            smooth={true}
            className="text-2xl font-bold font-display tracking-wider text-text cursor-pointer"
          >
            SG<span className="text-primary">.</span>
          </Link>
        </div>

        {/* Mobile Theme Switcher in top navbar (left of hamburger button) */}
        <div
          className="mr-11 md:hidden transition-opacity duration-300"
          style={{ opacity: isOpen ? 0 : 1, pointerEvents: isOpen ? "none" : "auto" }}
        >
          <ThemeSwitcher variant="navbar" />
        </div>
      </div>

      <button
        onClick={toggleMenu}
        className="nv_menu-btn"
        aria-label="Toggle Navigation"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      <div className={`nv_wrapper ${isOpen ? "active" : ""}`}>
        <ul>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.to}
                smooth={true}
                duration={700}
                onClick={closeMenu}
                className="cursor-pointer"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Header;
