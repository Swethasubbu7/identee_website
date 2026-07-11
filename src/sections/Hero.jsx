import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Button from "../components/Button";
import heroVideo from "../assets/videos/homebanner-video.mp4";

const HERO_VIDEO_SRC = heroVideo;
const HERO_POSTER = "https://picsum.photos/seed/identee-hero-warm/1800/2200";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-espresso"
    >
      <motion.div
        style={{ y: imgY }}
        className="absolute inset-0 -top-[10%] h-[120%]"
      >
        {HERO_VIDEO_SRC ? (
          <video
            className="h-full w-full object-cover"
            src={HERO_VIDEO_SRC}
            poster={HERO_POSTER}
            autoPlay
            loop
            muted
            playsInline
          />
        ) : (
          <img
            src={HERO_POSTER}
            alt="IDENTEE oversized streetwear editorial"
            className="h-full w-full object-cover"
          />
        )}
      </motion.div>

      {/* lightened overlay so the footage reads through, still enough contrast for the headline */}
      <div className="absolute inset-0 bg-[rgba(20,20,20,0.25)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/35 via-transparent to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col justify-end px-6 pt-32 pb-24 md:px-10 md:pt-36 md:pb-28 max-w-[1400px] mx-auto"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold text-paper leading-[0.95] text-[clamp(48px,9vw,120px)] max-w-4xl"
        >
          Your Style,
          <br />
          Your Story,
          <br />
          <span className="swoosh-underline in-view">Your Identity.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-md text-[15px] leading-relaxed text-bone/85"
        >
          Oversized fits, premium fabric, and a customiser built for pieces that
          don't exist anywhere else. Single-piece orders, delivered pan India.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button variant="gold">Shop Collection</Button>
          <Button variant="ghost">Customize Tee</Button>
        </motion.div>
      </motion.div>

      {/* signature scrolling wordmark strip, echoes the logo's swoosh */}
      <div className="absolute bottom-0 inset-x-0 z-10 border-t border-clayLight/20 bg-espresso/50 backdrop-blur-sm overflow-hidden py-3">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center shrink-0">
              {[
                "Oversized Fits",
                "360° Customiser",
                "Single-Piece Orders",
                "Pan India Delivery",
                "Custom Printing",
              ].map((word) => (
                <span
                  key={word}
                  className="mx-6 text-bone/70 text-xs font-medium uppercase tracking-[0.2em] flex items-center gap-6"
                >
                  {word}
                  <span className="text-clay">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
