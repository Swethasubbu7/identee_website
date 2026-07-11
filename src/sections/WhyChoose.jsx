import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { WHY_CHOOSE } from "../data/whychoose";

export default function WhyChoose() {
  return (
  <section className="px-6 md:px-10 py-14 md:py-20 max-w-[1400px] mx-auto">
      <SectionHeading
        eyebrow="Why Identee"
        title="Details most brands skip."
        align="center"
      />

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {WHY_CHOOSE.map((item, i) => {
          const Icon = Icons[item.icon];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: (i % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-xl2 border border-line bg-card p-9 transition-all duration-400 ease-editorial hover:border-clay/60 hover:shadow-goldGlow hover:-translate-y-1.5"
            >
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-bone to-sand flex items-center justify-center text-clayDeep transition-all duration-350 ease-editorial group-hover:bg-gradient-to-br group-hover:from-clay group-hover:to-clayLight group-hover:text-ink group-hover:scale-105">
                <Icon size={22} strokeWidth={1.6} />
              </div>
              <h3 className="font-display font-bold text-ink text-lg mt-7">
                {item.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mt-2.5">
                {item.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
