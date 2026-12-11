import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/portfolio";
import useActiveSection from "../hooks/useActiveSection";

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <button className="logo" onClick={() => go("home")} aria-label="Go to top">
        L<span>.</span>
      </button>

      <nav className="nav-desktop">
        {navLinks.map((l) => (
          <button key={l.id} onClick={() => go(l.id)} className={active === l.id ? "active" : ""}>
            {active === l.id && <motion.span layoutId="nav-pill" className="nav-pill" />}
            <span className="nav-label">{l.label}</span>
          </button>
        ))}
      </nav>

      <button
        className={`burger ${open ? "open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        <span /><span /><span />
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="nav-mobile"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {navLinks.map((l, i) => (
              <motion.button
                key={l.id}
                onClick={() => go(l.id)}
                className={active === l.id ? "active" : ""}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                {l.label}
              </motion.button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
