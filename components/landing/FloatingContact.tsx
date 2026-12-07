import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

// Hover label expands with CSS (was framer-motion AnimatePresence).
export function FloatingContact() {
  return (
    <a
      href={`${site.whatsapp}?text=Hi%20ClickMasters%2C%20I%27d%20like%20to%20talk%20about%20a%20project`}
      target="_blank"
      rel={site.whatsappRel}
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center rounded-full bg-whatsapp text-white pl-4 pr-4 py-3 shadow-[0_18px_40px_-12px_rgba(37,211,102,0.6)] hover:scale-105 transition-transform"
    >
      <MessageCircle className="size-5" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-[8rem] group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}
