import { motion } from "framer-motion";
import { Shirt, Palette, Upload, Eye } from "lucide-react";
import Button from "../components/Button";
import customizerVideo from "../assets/videos/customize-video.mp4";

const STEPS = [
  {
    icon: Shirt,
    label: "Choose T-shirt",
    desc: "Oversized, boxy or regular — pick your base.",
  },
  {
    icon: Palette,
    label: "Choose Color",
    desc: "A curated palette that prints true to swatch.",
  },
  {
    icon: Upload,
    label: "Upload Design",
    desc: "Drop artwork, a photo, or type your own line.",
  },
  {
    icon: Eye,
    label: "Preview Before Print",
    desc: "See front, back and sleeve before you order.",
  },
];

const CUSTOMISER_VIDEO_SRC = customizerVideo;
const CUSTOMISER_POSTER =
  "https://picsum.photos/seed/identee-customize-warm/900/1150";

export default function Customize() {
  return (
    <section
      id="customise"
      className="px-6 md:px-10 py-12 md:py-16 max-w-[1400px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-bone rounded-[32px] p-6 md:p-10 overflow-hidden relative">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-clayDeep mb-5 flex items-center"
          >
            <span className="eyebrow-mark" />
            The Customiser
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-[clamp(28px,4vw,44px)] leading-[1.05] text-ink"
          >
            Create Something
            <br />
            That's Yours.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 text-muted text-[15px] leading-relaxed max-w-md"
          >
            From base tee to finished print, every choice is yours — and you'll
            see the exact garment before it's made.
          </motion.p>

          <div className="mt-7 space-y-4">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-4"
              >
                <div className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-clay to-clayLight text-ink flex items-center justify-center shadow-soft">
                  <step.icon size={18} strokeWidth={1.6} />
                </div>
                <div>
                  <p className="font-semibold text-ink text-[15px]">
                    {step.label}
                  </p>
                  <p className="text-muted text-sm mt-0.5">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8"
          >
            <Button variant="solid">Start Customising</Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-[16/11] shadow-softLg max-h-[440px] lg:max-h-none">
            {CUSTOMISER_VIDEO_SRC ? (
              <video
                className="h-full w-full object-cover"
                src={CUSTOMISER_VIDEO_SRC}
                poster={CUSTOMISER_POSTER}
                autoPlay
                loop
                muted
                playsInline
              />
            ) : (
              <img
                src={CUSTOMISER_POSTER}
                alt="Live customiser preview"
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute top-5 left-5 rounded-full bg-paper/90 backdrop-blur px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-clay animate-pulse" />
              Live Preview
            </div>
            <div className="absolute bottom-5 right-5 rounded-xl bg-paper/95 backdrop-blur px-4 py-3 shadow-lg">
              <p className="text-[10px] uppercase tracking-[0.1em] text-muted">
                Placement
              </p>
              <p className="text-sm font-semibold text-ink mt-0.5">
                Front — Center Chest
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}