import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  align = "left",
  light = false,
  children,
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`eyebrow mb-4 flex items-center ${
            align === "center" ? "justify-center" : ""
          } ${light ? "text-bone/80" : "text-clayDeep"}`}
        >
          <span className="eyebrow-mark" />
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
        className={`font-display font-bold leading-[1.05] tracking-tight text-[clamp(28px,4.2vw,48px)] ${
          light ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </motion.h2>
      {children && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
          className={`mt-5 text-[15px] leading-relaxed ${
            light ? "text-bone/80" : "text-muted"
          }`}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
