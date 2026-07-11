import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import logo from "../assets/identee-logo.png";
import InstagramIcon from "./InstagramIcon";

const LINK_COLUMNS = {
  "Quick Links": ["Home", "Shop", "Collections", "Customise"],
  "Customer Support": [
    "Contact Us",
    "Shipping Policy",
    "Return & Refunds",
    "Payment",
    "Terms & Conditions",
  ],
  "Work With Us": ["Bulk & Custom Orders", "Become A Partner"],
};

// Central place for contact details — update here if they ever change again
const CONTACT = {
  phone: "8870008311",
  phoneDisplay: "+91 8870008311",
  whatsapp: "918870008311", // country code + number, no spaces/symbols, for wa.me links
  email: "info@identee.co.in",
  instagramHandle: "identee.co.in",
  instagramUrl: "https://instagram.com/identee.co.in",
  address:
    "12/48, Lakshmi Nagar, 1st Street, Near Post Office, Tirupur - 641602",
  mapEmbedSrc:
    "https://www.google.com/maps?q=12%2F48%2C+Lakshmi+Nagar%2C+1st+Street%2C+Near+Post+Office%2C+Tirupur+-+641602&output=embed",
};

export default function Footer() {
  return (
    <footer id="footer" className="bg-espresso text-bone/85 grain">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-9 grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1fr_1fr] gap-8">
        <div>
          <button
            onClick={() => (window.location.href = "#home")}
            className="flex items-center gap-2.5"
          >
            <img
              src={logo}
              alt="Identee"
              className="h-10 w-10 rounded-md object-cover ring-1 ring-clayLight/40"
            />
            <span className="font-display font-bold text-lg text-paper tracking-wide">
              IDENTEE
            </span>
          </button>
          <p className="text-bone/60 text-sm mt-3 max-w-xs leading-relaxed">
            Your Style. Your Story. Your Identity. Premium oversized streetwear,
            cut and customised in-house.
          </p>
          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={() => window.open(CONTACT.instagramUrl, "_blank")}
              aria-label="Instagram"
              className="h-9 w-9 rounded-full border border-clayLight/25 flex items-center justify-center hover:bg-clay hover:text-ink hover:border-clay transition-colors duration-300"
            >
              <InstagramIcon size={15} />
            </button>
            <button
              onClick={() =>
                window.open(`https://wa.me/${CONTACT.whatsapp}`, "_blank")
              }
              aria-label="WhatsApp"
              className="h-9 w-9 rounded-full border border-clayLight/25 flex items-center justify-center hover:bg-clay hover:text-ink hover:border-clay transition-colors duration-300"
            >
              <MessageCircle size={15} />
            </button>
          </div>
        </div>

        {Object.entries(LINK_COLUMNS).map(([heading, links]) => (
          <div key={heading}>
            <p className="eyebrow text-clayLight/70 mb-3">{heading}</p>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => (window.location.href = "#")}
                    className="text-sm text-bone/70 hover:text-clayLight transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="eyebrow text-clayLight/70 mb-3">Contact</p>
          <ul className="space-y-2.5">
            <li>
              <button
                onClick={() =>
                  (window.location.href = `mailto:${CONTACT.email}`)
                }
                className="flex items-center gap-2.5 text-sm text-bone/70 hover:text-clayLight transition-colors"
              >
                <Mail size={14} /> {CONTACT.email}
              </button>
            </li>
            <li>
              <button
                onClick={() =>
                  (window.location.href = `tel:+${CONTACT.whatsapp}`)
                }
                className="flex items-center gap-2.5 text-sm text-bone/70 hover:text-clayLight transition-colors"
              >
                <Phone size={14} /> {CONTACT.phoneDisplay}
              </button>
            </li>
            <li>
              <button
                onClick={() =>
                  window.open(`https://wa.me/${CONTACT.whatsapp}`, "_blank")
                }
                className="flex items-center gap-2.5 text-sm text-bone/70 hover:text-clayLight transition-colors"
              >
                <MessageCircle size={14} /> {CONTACT.phoneDisplay}
              </button>
            </li>
            <li>
              <button
                onClick={() => window.open(CONTACT.instagramUrl, "_blank")}
                className="flex items-center gap-2.5 text-sm text-bone/70 hover:text-clayLight transition-colors"
              >
                <InstagramIcon size={14} /> @{CONTACT.instagramHandle}
              </button>
            </li>
            <li>
              <button
                onClick={() =>
                  window.open(
                    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      CONTACT.address,
                    )}`,
                    "_blank",
                  )
                }
                className="flex items-start gap-2.5 text-sm text-bone/70 hover:text-clayLight transition-colors text-left"
              >
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>{CONTACT.address}</span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Embedded Google Map */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-7">
        <div className="rounded-xl overflow-hidden border border-clayLight/20 h-36 w-full">
          <iframe
            title="Identee location map"
            src={CONTACT.mapEmbedSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="border-t border-clayLight/15 px-6 md:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 max-w-[1400px] mx-auto text-xs text-bone/45">
        <p>© {new Date().getFullYear()} Identee. All rights reserved.</p>
        <p>Made in Tirupur, shipped pan India.</p>
      </div>
    </footer>
  );
}
