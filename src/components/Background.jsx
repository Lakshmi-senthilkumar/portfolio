import { motion } from "framer-motion";

const blobs = [
  { cls: "blob-a", animate: { x: [0, 80, -40, 0], y: [0, 60, 120, 0] }, duration: 22 },
  { cls: "blob-b", animate: { x: [0, -90, 30, 0], y: [0, -50, 80, 0] }, duration: 26 },
  { cls: "blob-c", animate: { x: [0, 60, -60, 0], y: [0, -80, 40, 0] }, duration: 30 },
];

/** Fixed animated gradient blobs + faint grid behind the whole page. */
export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      {blobs.map((b) => (
        <motion.div
          key={b.cls}
          className={`blob ${b.cls}`}
          animate={b.animate}
          transition={{ duration: b.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="grid-overlay" />
    </div>
  );
}
