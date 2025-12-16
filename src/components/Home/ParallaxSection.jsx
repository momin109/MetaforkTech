import React from "react";
import { Quote } from "lucide-react";
import image from "../../assets/background/slider1.jpg";
import { Link } from "react-scroll";

const ParallaxQuote = () => {
  return (
    <>
      <div className="relative">
        {/* 🔹 Parallax Background */}
        <div
          className="bg-fixed bg-center bg-cover h-[70vh] flex flex-col justify-center items-center text-white text-center px-4"
          style={{
            backgroundImage: `url(${image})`,
          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* Content */}
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="w-14 h-14 border-2 border-gray-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <Quote className="w-8 h-8 text-cyan-300" />
            </div>

            <p className="text-xl md:text-2xl font-medium leading-relaxed mb-4">
              “Never give up. Today is hard, tomorrow will be worse, but the day
              after tomorrow will be sunshine.”
            </p>

            <h3 className="text-lg md:text-xl font-semibold text-cyan-100">
              Jack Ma, founder of Alibaba Group
            </h3>

            {/* Dots */}
            <div className="flex justify-center mt-6 space-x-2">
              <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
              <span className="w-3 h-3 rounded-full bg-gray-400"></span>
              <span className="w-3 h-3 rounded-full bg-gray-400"></span>
            </div>
          </div>
        </div>

        {/* 🔹 Bottom CTA Section */}
      </div>
      <div className="bg-gradient-to-r from-[#01DBE5]  to-[#7307FD] flex flex-col md:flex-row items-center justify-center gap-4 py-12 px-4">
        <h2 className="text-white text-2xl md:text-3xl font-semibold tracking-wide">
          WELCOME TO OUR META FORK TECH
        </h2>
        <button className="bg-white text-cyan-600 font-semibold px-6 py-3 rounded-full hover:bg-cyan-100 transition">
          <Link
            to="contact" // id or name of target section
            smooth={true} // smooth scrolling effect
            duration={800} // time in ms (800 = 0.8 sec)
            offset={-80} // optional: navbar height adjust
          >
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#01DBE5]  to-[#7307FD]">
              GET A QUATE
            </span>
          </Link>
        </button>
      </div>
    </>
  );
};

export default ParallaxQuote;
