import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { COLLECTIONS } from "../data/collections";

export default function Collections() {
  return (
  <section
  id="collections"
  className="px-6 md:px-10 py-14 md:py-20 max-w-[1400px] mx-auto bg-sand rounded-[32px]"
>
  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9 px-2 pt-2">
        <SectionHeading
          eyebrow="Shop by Category"
          title="Featured Collections"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 px-2 pb-2">
        {COLLECTIONS.map((c, i) => (
          <motion.a
            href="#"
            key={c.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group relative overflow-hidden rounded-2xl aspect-[3/4]"
          >
            <img
              src={c.img}
              alt={c.name}
              className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/10 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-5">
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="font-display font-bold text-paper text-xl md:text-2xl lowercase">
                    {c.name}
                  </h3>
                  <p className="text-clayLight text-xs mt-1.5 uppercase tracking-[0.14em] font-medium flex items-center gap-1.5 opacity-0 -translate-y-1 transition-all duration-300 ease-editorial group-hover:opacity-100 group-hover:translate-y-0">
                    Explore <ArrowUpRight size={12} />
                  </p>
                </div>
                <span className="h-9 w-9 shrink-0 rounded-full bg-paper/15 backdrop-blur flex items-center justify-center transition-all duration-300 group-hover:bg-clay group-hover:text-ink text-paper">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
