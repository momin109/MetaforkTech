import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import slider1 from "../../assets/slider/slider1.jpg";
import slider2 from "../../assets/slider/slider2.jpg";
import slider3 from "../../assets/slider/slider3.jpg";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: slider1,
    title: "The Best Software Solution",
    subtitle: "Innovating Secure Solutions for Your Success.",
  },
  {
    image: slider2,
    title: "The Best Software Solution",
    subtitle: "Empowering Businesses with Smart Technology.",
  },
  {
    image: slider3,
    title: "The Best Software Solution",
    subtitle: "Driven by Innovation. Trusted by Clients.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => nextSlide(), 5000);
    return () => clearInterval(timer);
  }, [current]);

  const prevSlide = () =>
    setCurrent((current - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((current + 1) % slides.length);

  return (
    <section className="relative h-[60vh] sm:h-[75vh] md:h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-center bg-cover transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${slide.image})`,
          }}
        ></div>
      ))}

      {/* Animated Text */}
      <div className="relative z-20 text-center text-white px-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          >
            <motion.h2
              className="text-sm sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            >
              {slides[current].title}
            </motion.h2>

            <motion.h1
              className="text-xl sm:text-3xl md:text-5xl font-bold mb-6 sm:mb-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
            >
              {slides[current].subtitle}
            </motion.h1>

            <div className="flex justify-center space-x-2 sm:space-x-4 flex-wrap">
              <button className="bg-gradient-to-r from-[#01DBE5] to-[#7307FD] px-3 py-1 sm:px-5 sm:py-2 md:px-6 md:py-3 rounded-full font-semibold text-xs sm:text-sm md:text-lg text-white transition duration-300 hover:opacity-90">
                <Link
                  to="services"
                  smooth={true}
                  duration={1200}
                  offset={-80}
                  className="inherit text-inherit"
                >
                  SEE SERVICES
                </Link>
              </button>
              <button className="border border-white px-3 py-1 sm:px-5 sm:py-2 md:px-6 md:py-3 rounded-full font-semibold text-xs sm:text-sm md:text-lg hover:bg-white hover:text-black transition">
                <Link
                  to="contact"
                  smooth={true}
                  duration={1200}
                  offset={-80}
                  className="inherit text-inherit"
                >
                  Contact Us
                </Link>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 text-white border border-white rounded-full p-1 sm:p-2 hover:bg-white hover:text-black transition z-30"
      >
        <ChevronLeft size={20} sm={28} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-white border border-white rounded-full p-1 sm:p-2 hover:bg-white hover:text-black transition z-30"
      >
        <ChevronRight size={20} sm={28} />
      </button>
    </section>
  );
}

// import { useState, useEffect } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import slider1 from "../../assets/slider/slider1.jpg";
// import slider2 from "../../assets/slider/slider2.jpg";
// import slider3 from "../../assets/slider/slider3.jpg";
// import { Link } from "react-scroll";
// import { motion, AnimatePresence } from "framer-motion";

// const slides = [
//   {
//     image: slider1,
//     title: "The Best Software Solution",
//     subtitle: "Innovating Secure Solutions for Your Success.",
//   },
//   {
//     image: slider2,
//     title: "The Best Software Solution",
//     subtitle: "Empowering Businesses with Smart Technology.",
//   },
//   {
//     image: slider3,
//     title: "The Best Software Solution",
//     subtitle: "Driven by Innovation. Trusted by Clients.",
//   },
// ];

// export default function HeroSlider() {
//   const [current, setCurrent] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       nextSlide();
//     }, 5000);
//     return () => clearInterval(timer);
//   }, [current]);

//   const prevSlide = () => {
//     setCurrent((current - 1 + slides.length) % slides.length);
//   };

//   const nextSlide = () => {
//     setCurrent((current + 1) % slides.length);
//   };

//   return (
//     <section className="relative h-screen flex items-center justify-center overflow-hidden">
//       {/* Background Images */}
//       {slides.map((slide, index) => (
//         <div
//           key={index}
//           className={`absolute inset-0 bg-center bg-cover transition-opacity duration-1000 ${
//             index === current ? "opacity-100 z-10" : "opacity-0 z-0"
//           }`}
//           style={{
//             backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${slide.image})`,
//           }}
//         ></div>
//       ))}

//       {/* Animated Text */}
//       <div className="relative z-20 text-center text-white px-6">
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={current}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 1.5 }}
//           >
//             {/* Title (Top → Down) */}
//             <motion.h2
//               className="text-xl md:text-3xl font-semibold mb-4"
//               initial={{ opacity: 0, y: -50 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: 50 }}
//               transition={{ duration: 1.5, ease: "easeInOut" }}
//             >
//               {slides[current].title}
//             </motion.h2>

//             {/* Subtitle (Bottom → Up) */}
//             <motion.h1
//               className="text-2xl md:text-5xl font-bold mb-8"
//               initial={{ opacity: 0, y: 50 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -50 }}
//               transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
//             >
//               {slides[current].subtitle}
//             </motion.h1>

//             <div className="flex justify-center space-x-4">
//               <button className="bg-gradient-to-r from-[#01DBE5] to-[#7307FD] px-4 py-2 md:px-6 md:py-3 rounded-full font-semibold text-xs md:text-lg text-white transition duration-300 hover:opacity-90">
//                 <Link
//                   to="services"
//                   smooth={true}
//                   duration={1200}
//                   offset={-80}
//                   className="inherit text-inherit"
//                 >
//                   SEE SERVICES
//                 </Link>
//               </button>
//               <button className="border border-white px-4 py-2 md:px-6 md:py-3 rounded-full font-semibold text-xs md:text-lg hover:bg-white hover:text-black transition">
//                 LEARN MORE
//               </button>
//             </div>
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       {/* Navigation Arrows */}
//       <button
//         onClick={prevSlide}
//         className="absolute left-6 top-1/2 -translate-y-1/2 text-white border border-white rounded-full p-2 hover:bg-white hover:text-black transition z-30"
//       >
//         <ChevronLeft size={28} />
//       </button>
//       <button
//         onClick={nextSlide}
//         className="absolute right-6 top-1/2 -translate-y-1/2 text-white border border-white rounded-full p-2 hover:bg-white hover:text-black transition z-30"
//       >
//         <ChevronRight size={28} />
//       </button>
//     </section>
//   );
// }
