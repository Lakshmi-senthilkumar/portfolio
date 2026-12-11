import { profile, stats } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Counter from "./Counter";

export default function About() {
  return (
    <section id="about" className="section container">
      <SectionHeading eyebrow="01 — About" title="Profile" />
      <div className="about-grid">
        <Reveal x={-30} y={0}>
          <p className="about-text">{profile.summary}</p>
          <p className="about-meta">
            <span>📍 {profile.location}</span>
            <span>🗣 Tamil · English</span>
          </p>
        </Reveal>
        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <div className="card stat">
                <strong>
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </strong>
                <span>{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
