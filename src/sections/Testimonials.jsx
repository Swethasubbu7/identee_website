import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { TESTIMONIALS } from "../data/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = useCallback((dir) => {
    setDirection(dir);
    setIndex(
      (prev) => (prev + dir + TESTIMONIALS.length) % TESTIMONIALS.length,
    );
  }, []);

  useEffect(() => {
    const t = setInterval(() => go(1), 5500);
    return () => clearInterval(t);
  }, [go]);

  const current = TESTIMONIALS[index];

  return (
    <section className="bg-espresso text-paper px-6 md:px-10 py-24 md:py-32 grain">
      <div className="max-w-[900px] mx-auto text-center">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted on and off the racks."
          align="center"
          light
        />

        <div className="relative mt-16 min-h-[280px] md:min-h-[220px] flex items-center justify-center">
          <Quote
            className="absolute -top-6 left-1/2 -translate-x-1/2 text-clayLight/40"
            size={40}
            strokeWidth={1.4}
          />
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 40 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <p className="font-display text-[clamp(19px,2.6vw,28px)] leading-snug max-w-2xl text-bone/95">
                "{current.quote}"
              </p>
              <div className="mt-8 flex items-center gap-3">
                <img
                  src={current.img}
                  alt={current.name}
                  className="h-12 w-12 rounded-full object-cover border border-clayLight/40"
                />
                <div className="text-left">
                  <p className="font-semibold text-sm">{current.name}</p>
                  <p className="text-bone/55 text-xs">{current.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-12">
          <button
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="h-10 w-10 rounded-full border border-clayLight/30 flex items-center justify-center hover:bg-clay hover:text-ink hover:border-clay transition-colors duration-300"
          >
            <ChevronLeft size={17} />
          </button>
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-clay" : "w-1.5 bg-paper/25"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="h-10 w-10 rounded-full border border-clayLight/30 flex items-center justify-center hover:bg-clay hover:text-ink hover:border-clay transition-colors duration-300"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
