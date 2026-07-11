import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import InstagramIcon from "./InstagramIcon";

const WHATSAPP_NUMBER = "918870008311";
const WHATSAPP_MESSAGE = "Hi Identee! I'd like to know more.";
const INSTAGRAM_URL = "https://instagram.com/identee.co.in";

export default function FloatingSocial() {
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  function openWhatsApp() {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      "_blank",
    );
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3">
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-paper rounded-2xl shadow-softLg px-4 py-3 max-w-[220px] cursor-pointer"
            onClick={openWhatsApp}
          >
            <button
              aria-label="Dismiss"
              onClick={(e) => {
                e.stopPropagation();
                setShowBubble(false);
              }}
              className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-ink text-paper flex items-center justify-center"
            >
              <X size={11} />
            </button>
            <p className="text-[13px] text-ink font-medium leading-snug">
              👋 Need help? Chat with us on WhatsApp!
            </p>
            <div className="absolute -bottom-1.5 left-6 h-3 w-3 bg-paper rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={openWhatsApp}
        aria-label="Chat on WhatsApp"
        className="h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-softLg hover:scale-105 transition-transform duration-300"
      >
        <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor">
          <path d="M16.004 3C9.376 3 4 8.373 4 15c0 2.31.638 4.474 1.746 6.32L4 29l7.86-1.706A11.93 11.93 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3zm0 21.8c-1.94 0-3.75-.53-5.303-1.45l-.38-.226-4.665 1.013 1.04-4.55-.247-.396A9.74 9.74 0 0 1 5.2 15c0-5.96 4.844-10.8 10.804-10.8S26.8 9.04 26.8 15 21.964 24.8 16.004 24.8zm5.94-8.14c-.325-.163-1.922-.95-2.22-1.06-.298-.11-.515-.163-.732.163-.217.326-.84 1.06-1.03 1.278-.19.217-.38.244-.706.081-.325-.163-1.373-.505-2.615-1.61-.967-.862-1.62-1.927-1.81-2.253-.19-.326-.02-.502.143-.664.147-.146.325-.38.488-.57.163-.19.217-.326.325-.543.108-.217.054-.407-.027-.57-.081-.163-.732-1.765-1.003-2.42-.264-.634-.532-.548-.732-.558l-.624-.01c-.217 0-.57.081-.868.407s-1.14 1.113-1.14 2.715 1.167 3.15 1.33 3.367c.163.217 2.297 3.51 5.567 4.92.778.336 1.385.537 1.858.687.78.248 1.49.213 2.05.13.626-.094 1.922-.786 2.194-1.545.271-.76.271-1.41.19-1.546-.081-.135-.298-.217-.623-.38z" />
        </svg>
      </button>

      <button
        onClick={() => window.open(INSTAGRAM_URL, "_blank")}
        aria-label="Instagram"
        className="h-12 w-12 rounded-full bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-softLg hover:scale-105 transition-transform duration-300"
      >
        <InstagramIcon size={20} color="#fff" />
      </button>
    </div>
  );
}
