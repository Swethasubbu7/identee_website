import { motion } from "framer-motion";
import InstagramIcon from "../components/InstagramIcon";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import { INSTAGRAM_POSTS } from "../data/instagram";

export default function InstagramGallery() {
  return (
   <section className="px-6 md:px-10 py-14 md:py-20 max-w-[1400px] mx-auto">
  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9">
        <SectionHeading
          eyebrow="@IDENTEE.IN"
          title="WORN ON THE STREET, NOT JUST THE SITE."
        />
        <Button variant="outline">Follow Us</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {INSTAGRAM_POSTS.map((post, i) => (
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.55,
              delay: (i % 3) * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group relative block overflow-hidden rounded-xl aspect-square"
          >
            <img
              src={post.img}
              alt="Identee on Instagram"
              className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-clayDeep/0 via-clayDeep/0 to-clayDeep/0 group-hover:from-espresso/80 group-hover:via-clayDeep/25 group-hover:to-transparent transition-all duration-400 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
              <InstagramIcon size={22} color="#F8F5EE" />
              <span className="rounded-full bg-paper/95 text-ink text-[11px] font-semibold uppercase tracking-[0.08em] px-4 py-1.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-350 ease-editorial">
                Follow
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
