// src/components/ScrollToTop.jsx
import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollToTop() {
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

  return (
    <button
      aria-label="Scroll to top"
      onClick={goTop}
      className={`
        fixed bottom-6 right-6 z-50
        flex items-center justify-center p-3 rounded-full shadow-lg
        transition-all duration-300
        ${
          visible
            ? "opacity-100 scale-100"
            : "opacity-0 scale-90 pointer-events-none"
        }
        bg-white text-gray-800 hover:bg-gray-100
      `}
    >
      <ChevronUp className="w-6 h-6" />
    </button>
  );
}
