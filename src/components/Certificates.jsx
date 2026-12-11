import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { certificates } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** Card that tilts in 3D following the pointer. */
function TiltCard({ cert, index, onOpen }) {
  const ref = useRef(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 18 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <Reveal delay={index * 0.08}>
      <motion.div
        ref={ref}
        className={`card cert${cert.image ? " cert-clickable" : ""}`}
        style={{ rotateX, rotateY, transformPerspective: 800 }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={() => cert.image && onOpen(cert)}
        onKeyDown={(event) => {
          if (cert.image && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            onOpen(cert);
          }
        }}
        role={cert.image ? "button" : undefined}
        tabIndex={cert.image ? 0 : undefined}
        aria-label={cert.image ? `View ${cert.title} certificate` : undefined}
      >
        <span className="cert-icon">🎓</span>
        <h3>{cert.title}</h3>
        <p className="muted">
          {cert.issuer}
          {cert.year && ` · ${cert.year}`}
        </p>
        {cert.image && <span className="cert-view">View certificate →</span>}
      </motion.div>
    </Reveal>
  );
}

export default function Certificates() {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setPreview(null);
    };

    if (preview) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [preview]);

  return (
    <section id="certificates" className="section container">
      <SectionHeading eyebrow="04 — Certificates" title="Learning & Credentials" />
      <div className="cert-grid">
        {certificates.map((c, i) => (
          <TiltCard key={c.title} cert={c} index={i} onOpen={setPreview} />
        ))}
      </div>
      {preview && (
        <div
          className="cert-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${preview.title} certificate`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPreview(null);
          }}
        >
          <div className="cert-modal-content">
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setPreview(null)}
              aria-label="Close certificate preview"
            >
              ×
            </button>
            {preview.documentType === "pdf" ? (
              <iframe src={preview.image} title={preview.title} />
            ) : (
              <img src={preview.image} alt={preview.title} />
            )}
            <div className="cert-modal-footer">
              <div>
                <strong>{preview.title}</strong>
                <span>{preview.issuer}</span>
              </div>
              <a href={preview.image} target="_blank" rel="noreferrer">
                Open original
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
