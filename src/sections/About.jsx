import { motion } from "framer-motion";
import logo from "../assets/videos/identee-logo.jpeg";

const STATS = [
  "Premium Fabric",
  "Made in Tirupur",
  "Pan India",
  "Custom Orders",
];

export default function About() {
  return (
    <section id="about" className="bg-espresso text-paper py-16 md:py-20 grain">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-2 lg:order-1 max-w-md mx-auto lg:mx-0"
        >
          {/* soft gold glow behind the logo */}
          <div className="absolute -inset-6 bg-gradient-to-br from-clay/20 via-clayLight/10 to-transparent rounded-[32px] blur-2xl" />

          <div className="relative rounded-2xl overflow-hidden aspect-square shadow-softLg ring-1 ring-clayLight/25">
            <img
              src={logo}
              alt="Identee logo"
              className="h-full w-full object-cover"
            />
            {/* subtle corner accents for a premium framed feel */}
            <div className="absolute top-4 left-4 h-6 w-6 border-t-2 border-l-2 border-clayLight/50 rounded-tl-md" />
            <div className="absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-clayLight/50 rounded-br-md" />
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-clayLight mb-4 flex items-center"
          >
            <span className="eyebrow-mark" />
            About Identee
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-[clamp(24px,3.2vw,36px)] leading-[1.08]"
          >
            Built in Tirupur, worn everywhere.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 space-y-4 text-bone/75 text-sm leading-relaxed max-w-lg"
          >
            <p>
              Identee started as a single cutting table and a stubborn idea:
              streetwear shouldn't need a minimum order to feel considered.
              Every piece is still cut, printed and finished in-house, one order
              at a time.
            </p>
            <p>
              We work in heavyweight cotton, oversized blocks, and a customiser
              that shows you the exact garment you're about to own, not a
              mockup. What you preview is what ships.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-5 max-w-xl border-t border-clayLight/20 pt-6"
          >
            {STATS.map((label) => (
              <div key={label}>
                <span className="block h-[3px] w-8 rounded-full bg-gradient-to-r from-clay to-clayLight mb-2.5" />
                <p className="text-[12.5px] uppercase tracking-[0.06em] text-bone/85 leading-snug font-medium">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
