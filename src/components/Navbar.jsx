import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useScrolled } from "../hooks/useScrolled";
import { NAV_LINKS } from "../data/navLinks";
import logo from "../assets/identee-logo.png";
import InstagramIcon from "./InstagramIcon";

export default function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-editorial ${
          scrolled ? "glass-nav py-3 shadow-soft" : "bg-transparent py-6"
        }`}
      >
        <nav className="mx-auto max-w-[1400px] px-6 md:px-10 flex items-center justify-between">
          <button
            onClick={() => (window.location.href = "#home")}
            className="flex items-center relative z-10 group"
          >
            {/* Contrast plate keeps the gold+black logo the visual hero at every scroll state */}
            <div
              className={`flex items-center justify-center rounded-xl transition-all duration-500 ease-editorial ${
                scrolled
                  ? "h-12 w-12 bg-paper ring-1 ring-clay/40 p-1.5 shadow-soft"
                  : "h-16 w-16 bg-ink/25 backdrop-blur-sm ring-1 ring-clay/50 p-2"
              }`}
            >
              <img
                src={logo}
                alt="Identee"
                className={`object-contain transition-all duration-500 ease-editorial ${
                  scrolled
                    ? "h-10 w-10"
                    : "h-13 w-13 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
                }`}
              />
            </div>
          </button>

          <ul className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => (window.location.href = link.href)}
                  className={`relative pb-1 text-[12.5px] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 after:absolute after:left-0 after:-bottom-0.5 after:h-[1.5px] after:w-0 after:bg-gradient-to-r after:from-clay after:to-clayLight after:transition-all after:duration-350 after:ease-editorial hover:after:w-full ${
                    scrolled
                      ? "text-ink/80 hover:text-ink"
                      : "text-paper/90 hover:text-paper"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-5">
            <button
              onClick={() => window.open("https://instagram.com", "_blank")}
              aria-label="Instagram"
              className={`flex items-center gap-2 text-[12px] uppercase tracking-[0.08em] transition-colors duration-300 ${
                scrolled
                  ? "text-ink/70 hover:text-clayDeep"
                  : "text-paper/85 hover:text-clayLight"
              }`}
            >
              <InstagramIcon size={16} /> Instagram
            </button>
          </div>

          <button
            className={`lg:hidden transition-colors duration-300 ${scrolled ? "text-ink" : "text-paper"}`}
            aria-label="Menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={24} strokeWidth={1.6} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-espresso grain"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col h-full px-8 py-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-paper text-lg tracking-wide">
                  IDENTEE
                </span>
                <button
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="text-paper hover:text-clayLight transition-colors"
                >
                  <X size={26} strokeWidth={1.6} />
                </button>
              </div>

              <ul className="flex flex-col gap-1 mt-16">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.08 * i,
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <button
                      onClick={() => {
                        setOpen(false);
                        window.location.href = link.href;
                      }}
                      className="block py-4 border-b border-paper/10 text-paper font-display text-3xl font-semibold hover:text-clayLight transition-colors w-full text-left"
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex items-center gap-6">
                <button
                  onClick={() => window.open("https://instagram.com", "_blank")}
                  className="text-paper flex items-center gap-2 text-sm hover:text-clayLight transition-colors"
                >
                  <InstagramIcon size={19} /> Instagram
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
