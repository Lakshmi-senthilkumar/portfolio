import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { education } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  return (
    <section id="education" className="section container">
      <SectionHeading eyebrow="02 — Education" title="Academic Journey" />
      <div className="timeline" ref={ref}>
        <span className="timeline-track" />
        <motion.span className="timeline-fill" style={{ scaleY }} />
        {education.map((e, i) => (
          <Reveal key={e.degree + e.period} delay={0.05} x={i % 2 ? 30 : -30} y={0}>
            <div className="timeline-item">
              <span className={`node ${e.current ? "current" : ""}`} />
              <div className="card">
                <div className="card-top">
                  <h3>{e.degree}</h3>
                  <span className="badge">{e.period}</span>
                </div>
                <p className="muted">{e.school}</p>
                <p className="score">{e.score}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
