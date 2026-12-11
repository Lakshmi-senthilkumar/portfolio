import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { achievement } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Achievements() {
  const [previewImage, setPreviewImage] = useState(null);
  const images = [
    { src: achievement.image, alt: "Certificate of Achievement for Second Rank", label: "View certificate" },
    { src: achievement.photo, alt: "Second Rank award presentation", label: "View award photo" },
  ];

  useEffect(() => {
    if (!previewImage) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setPreviewImage(null);
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [previewImage]);

  return (
    <section id="achievements" className="section container">
      <SectionHeading eyebrow="05 — Achievements" title="Recognition" />
      <Reveal>
        <div className="card achievement">
          <motion.div
            className="trophy"
            animate={{ rotate: [0, -8, 8, -4, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 1.5 }}
          >
            🏆
          </motion.div>
          <div>
            <span className="badge">{achievement.period}</span>
            <h3>{achievement.title}</h3>
            <p className="muted org">{achievement.org}</p>
            <p>{achievement.text}</p>
          </div>
          <div className="achievement-images">
            {images.map((image) => (
              <button
                key={image.src}
                type="button"
                className="achievement-image-button"
                onClick={() => setPreviewImage(image)}
                aria-label={image.label}
              >
                <img src={image.src} alt={image.alt} />
                <span>{image.label}</span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
      {previewImage && (
        <div
          className="cert-modal"
          role="dialog"
          aria-modal="true"
          aria-label={previewImage.alt}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPreviewImage(null);
          }}
        >
          <div className="cert-modal-content">
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setPreviewImage(null)}
              aria-label="Close certificate preview"
            >
              ×
            </button>
            <img src={previewImage.src} alt={previewImage.alt} />
            <div className="cert-modal-footer">
              <div>
                <strong>{achievement.title}</strong>
                <span>{achievement.org}</span>
              </div>
              <a href={previewImage.src} target="_blank" rel="noreferrer">
                Open original
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
