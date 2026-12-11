import { motion } from "framer-motion";
import { profile } from "../data/portfolio";
import useTyping from "../hooks/useTyping";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const typed = useTyping(profile.roles);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="hero container">
      <motion.div className="hero-text" variants={container} initial="hidden" animate="show">
        <motion.span variants={item} className="pill">
          <i className="dot" /> Open to internships
        </motion.span>
        <motion.h1 variants={item}>
          Hi, I'm <span className="gradient-text">{profile.name}</span>
        </motion.h1>
        <motion.p variants={item} className="typed">
          {typed}
          <span className="caret" />
        </motion.p>
        <motion.p variants={item} className="lead">
          Computer Science student building a strong base in programming and front-end
          technologies, with a keen interest in Artificial Intelligence and Machine Learning.
        </motion.p>
        <motion.div variants={item} className="hero-actions">
          <button className="btn btn-primary" onClick={() => go("contact")}>
            Get in touch
          </button>
          <button className="btn btn-ghost" onClick={() => go("education")}>
            View my journey
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-photo"
        initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.4, type: "spring", bounce: 0.35 }}
      >
        <div className="ring ring-1" />
        <div className="ring ring-2" />
        <div className="photo-frame">
          <motion.div
            className="photo-wrap"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <img src={profile.photo} alt="Portrait of Lakshmi S" />
          </motion.div>
        </div>
        <motion.span
          className="chip chip-a"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          Python
        </motion.span>
        <motion.span
          className="chip chip-b"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          AI / ML
        </motion.span>
        <motion.span
          className="chip chip-c"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          HTML · CSS
        </motion.span>
      </motion.div>

      <motion.div
        className="scroll-hint"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-hidden="true"
      >
        <span />
      </motion.div>
    </section>
  );
}
