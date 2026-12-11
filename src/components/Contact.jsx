import { motion } from "framer-motion";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const items = [
  { icon: "✉️", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: "📞", label: "Phone", value: profile.phone, href: "tel:+919677961121" },
  { icon: "💼", label: "LinkedIn", value: profile.linkedin, href: profile.linkedinUrl },
  { icon: "📍", label: "Location", value: profile.location },
];

export default function Contact() {
  return (
    <section id="contact" className="section container">
      <SectionHeading eyebrow="06 — Contact" title="Let's Connect" />
      <Reveal>
        <p className="contact-lead">
          I'm looking for an internship where I can grow my technical skills and contribute to
          innovative projects. Say hello!
        </p>
      </Reveal>
      <div className="contact-grid">
        {items.map((c, i) => {
          const Tag = c.href ? motion.a : motion.div;
          return (
            <Reveal key={c.label} delay={i * 0.08}>
              <Tag
                className="card contact-card"
                href={c.href}
                target={c.href?.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                whileHover={{ y: -6 }}
              >
                <span className="contact-icon">{c.icon}</span>
                <span className="muted">{c.label}</span>
                <strong>{c.value}</strong>
              </Tag>
            </Reveal>
          );
        })}
      </div>
      <Reveal delay={0.2}>
        <div className="center">
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            Send me an email
          </a>
        </div>
      </Reveal>
    </section>
  );
}
