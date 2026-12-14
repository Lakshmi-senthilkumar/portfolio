import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "../data/portfolio";
import useActiveSection from "../hooks/useActiveSection";

const ids = navLinks.map((l) => l.id);

const navIcons = {
  home: (
    <>
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9v11h14V9M9 20v-6h6v6" />
    </>
  ),
  about: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21a7 7 0 0 1 14 0" />
    </>
  ),
  education: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" />
      <path d="M4 16a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8" />
    </>
  ),
  skills: (
    <>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />
    </>
  ),
  certificates: (
    <>
      <path d="M7 3h7l5 5v13H7zM14 3v6h6" />
      <path d="m10 15 2 2 4-4" />
    </>
  ),
  achievements: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0zM12 13v5M8 21h8M12 18v3" />
      <path d="M8 6H5v2a4 4 0 0 0 4 4M16 6h3v2a4 4 0 0 1-4 4" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
};

function NavIcon({ id }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {navIcons[id]}
    </svg>
  );
}

export default function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const closeOnDesktopResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktopResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktopResize);
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className={`navbar${open ? " menu-open" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="logo" onClick={() => go("home")} aria-label="Go to top">
          L<span>.</span>
        </button>

        <nav className="nav-desktop" aria-label="Main navigation">
          {navLinks.map((l) => (
            <button key={l.id} onClick={() => go(l.id)} className={active === l.id ? "active" : ""}>
              {active === l.id && <motion.span layoutId="nav-pill" className="nav-pill" />}
              <span className="nav-label">{l.label}</span>
            </button>
          ))}
        </nav>

        <button
          className={`burger ${open ? "open" : ""}`}
          type="button"
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <span /><span /><span />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              className="nav-backdrop"
              aria-label="Close mobile navigation"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              id="mobile-navigation"
              className="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <div className="drawer-top">
                <div className="drawer-brand">
                  <span className="drawer-mark">L<span>.</span></span>
                  <span>
                    <strong>Lakshmi S</strong>
                    <small>Portfolio navigation</small>
                  </span>
                </div>
                <button
                  type="button"
                  className="drawer-close"
                  onClick={() => setOpen(false)}
                  aria-label="Close mobile navigation"
                >
                  ×
                </button>
              </div>

              <div className="drawer-heading">
                <span>Explore</span>
                <h2>Find your way</h2>
              </div>

              <nav className="drawer-links" aria-label="Main navigation">
                {navLinks.map((l, i) => (
                  <motion.button
                    key={l.id}
                    type="button"
                    onClick={() => go(l.id)}
                    className={active === l.id ? "active" : ""}
                    aria-current={active === l.id ? "location" : undefined}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.035 }}
                  >
                    <span className="drawer-link-icon"><NavIcon id={l.id} /></span>
                    <span className="drawer-link-label">{l.label}</span>
                    <span className="drawer-link-number">{String(i + 1).padStart(2, "0")}</span>
                  </motion.button>
                ))}
              </nav>

              <div className="drawer-footer">
                <span className="drawer-status-dot" />
                Open to internship opportunities
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
