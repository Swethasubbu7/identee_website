import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { PRODUCTS } from "../data/products";

export default function BestSellers() {
  return (
    <section className="px-6 md:px-10 py-14 md:py-20 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9">
        <SectionHeading
          eyebrow="Best Sellers"
          title="What everyone keeps reordering."
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {PRODUCTS.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.6,
              delay: i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-bone shadow-soft">
              <img
                src={p.img}
                alt={p.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <button
                aria-label={`Add ${p.name} to cart`}
                className="absolute bottom-4 right-4 h-11 w-11 rounded-full bg-paper text-ink flex items-center justify-center shadow-lg translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-clay hover:text-ink"
              >
                <ShoppingBag size={17} strokeWidth={1.7} />
              </button>
            </div>
            <div className="mt-4">
              <h3 className="font-semibold text-ink text-[14.5px] leading-snug">
                {p.name}
              </h3>
              <p className="text-muted text-xs mt-1 uppercase tracking-[0.05em]">
                {p.category}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
