import { motion } from "framer-motion";
import { technicalSkills, softSkills, languages } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const pop = {
  hidden: { opacity: 0, scale: 0.6, y: 20 },
  show: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: i * 0.07, type: "spring", stiffness: 260, damping: 18 },
  }),
};

function Chips({ items, variant }) {
  return (
    <div className="chips">
      {items.map((label, i) => (
        <motion.span
          key={label}
          className={`skill-chip ${variant}`}
          custom={i}
          variants={pop}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          whileHover={{ y: -6, scale: 1.06 }}
        >
          {label}
        </motion.span>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <SectionHeading eyebrow="03 — Skills" title="What I Work With" />
      <div className="skills-grid">
        <Reveal>
          <div className="card skill-card">
            <h3>Technical</h3>
            <Chips items={technicalSkills.map((s) => s.name)} variant="tech" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="card skill-card">
            <h3>Soft Skills</h3>
            <Chips items={softSkills} variant="soft" />
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="card skill-card">
            <h3>Languages</h3>
            <ul className="lang-list">
              {languages.map((l) => (
                <li key={l.name}>
                  <strong>{l.name}</strong>
                  <span>{l.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
