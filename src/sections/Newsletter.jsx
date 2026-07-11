import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, Send } from "lucide-react";

const CONTACT_EMAIL = "info@identee.co.in";
const WHATSAPP_NUMBER = "918870008311";

export default function Newsletter() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Message from ${form.name || "Identee website"}`,
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  function openWhatsApp() {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Identee! I have a question.")}`,
      "_blank",
    );
  }

  return (
    <section className="px-6 md:px-10 py-14 md:py-16">
      <div className="max-w-[1400px] mx-auto bg-bone rounded-[32px] px-8 py-10 md:px-16 md:py-14 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[3px] w-24 rounded-full bg-gradient-to-r from-clay via-clayLight to-clay" />

        <div className="text-center max-w-2xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-clayDeep mb-5 flex items-center justify-center"
          >
            <span className="eyebrow-mark" />
            Get in touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-[clamp(28px,4.4vw,48px)] text-ink leading-[1.05]"
          >
            Talk to Identee
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-muted text-[15px]"
          >
            Questions about an order, bulk pricing, or the customiser? Reach us
            directly — we reply fast.
          </motion.p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            onClick={openWhatsApp}
            className="flex items-center gap-4 rounded-2xl bg-card border border-line px-5 py-4 text-left hover:border-clay/60 hover:shadow-goldGlow transition-all duration-300"
          >
            <span className="h-11 w-11 shrink-0 rounded-full bg-[#25D366] text-white flex items-center justify-center">
              <MessageCircle size={19} />
            </span>
            <span>
              <span className="block text-[13px] uppercase tracking-[0.06em] text-muted">
                WhatsApp
              </span>
              <span className="block font-semibold text-ink text-sm mt-0.5">
                +91 8870008311
              </span>
            </span>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.22 }}
            onClick={() => (window.location.href = `mailto:${CONTACT_EMAIL}`)}
            className="flex items-center gap-4 rounded-2xl bg-card border border-line px-5 py-4 text-left hover:border-clay/60 hover:shadow-goldGlow transition-all duration-300"
          >
            <span className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-clay to-clayLight text-ink flex items-center justify-center">
              <Mail size={18} />
            </span>
            <span>
              <span className="block text-[13px] uppercase tracking-[0.06em] text-muted">
                Email
              </span>
              <span className="block font-semibold text-ink text-sm mt-0.5">
                {CONTACT_EMAIL}
              </span>
            </span>
          </motion.button>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.28 }}
          onSubmit={handleSubmit}
          className="mt-10 max-w-xl mx-auto space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              name="name"
              required
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-clay/25 bg-card px-5 py-3 text-sm text-ink placeholder:text-muted focus:border-clay outline-none transition-colors shadow-soft"
            />
            <input
              type="email"
              name="email"
              required
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-clay/25 bg-card px-5 py-3 text-sm text-ink placeholder:text-muted focus:border-clay outline-none transition-colors shadow-soft"
            />
          </div>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="What can we help with?"
            value={form.message}
            onChange={handleChange}
            className="w-full rounded-xl border border-clay/25 bg-card px-5 py-3 text-sm text-ink placeholder:text-muted focus:border-clay outline-none transition-colors shadow-soft resize-none"
          />
          <button
            type="submit"
            className="btn-ripple w-full inline-flex items-center justify-center gap-2 rounded-full bg-btn text-paper px-7 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 hover:bg-btnHover"
          >
            Send Message <Send size={15} />
          </button>
        </motion.form>
        <p className="text-muted text-xs mt-4 text-center">
          Opens your email app with this message ready to send.
        </p>
      </div>
    </section>
  );
}
