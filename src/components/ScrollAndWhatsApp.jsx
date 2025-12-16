// src/components/ScrollAndWhatsApp.jsx
import { useEffect, useState } from "react";
import { ChevronUp, MessageCircle } from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";

export default function ScrollAndWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 150);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openWhatsApp = () => {
    const phoneNumber = "880 1533-123028";
    window.open(`https://wa.me/${phoneNumber}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-center gap-3 z-50">
      {/* WhatsApp Button */}
      <button
        onClick={openWhatsApp}
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center p-3 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition-all duration-300"
      >
        <BsWhatsapp className="w-6 h-6" />
      </button>

      {/* Scroll to Top Button */}
      <button
        onClick={goTop}
        aria-label="Scroll to top"
        className={`
          flex items-center justify-center p-3 rounded-full shadow-lg
          bg-white text-gray-800 hover:bg-gray-100
          transition-all duration-300
          ${
            visible
              ? "opacity-100 scale-100"
              : "opacity-0 scale-90 pointer-events-none"
          }
        `}
      >
        <ChevronUp className="w-6 h-6" />
      </button>
    </div>
  );
}
