import React, { useState } from "react";
import bgImage from "../../assets/background/bg1.jpg";
import slider1 from "../../assets/background/slider1.jpg";
import { Link } from "react-scroll";

const skills = [
  { title: "eCommerce Web & App Development", percent: 99 },
  { title: "Web Design & Development", percent: 99 },
  { title: "Mobile Apps Development", percent: 98 },

  { title: "Cloud & DevOps", percent: 90 },
  { title: "UI/UX & Creative Design", percent: 95 },
  { title: "Graphics Design", percent: 99 },
  { title: "SEO", percent: 99 },
  { title: "IT Consultancy", percent: 95 },
];

const SkillSection = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    // simple email regex check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value === "") {
      setError("Email is required");
    } else if (!emailPattern.test(value)) {
      setError("Please enter a valid email address");
    } else {
      setError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!error && email) {
      alert("Email submitted successfully!");
      setEmail("");
    }
  };

  return (
    <section
      className="relative bg-cover bg-center text-white px-0 pb-0 overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        minHeight: "100vh",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* ====== Skills + Subscribe Section ====== */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center justify-center h-full py-24 space-y-20 px-4">
        {/* Skills Circles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {skills.map((skill, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="relative w-44 h-44">
                <svg className="w-full h-full -rotate-90">
                  <defs>
                    <linearGradient
                      id="gradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#01DBE5" />
                      <stop offset="50%" stopColor="#7307FD" />
                      <stop offset="100%" stopColor="#02AEFA" />
                    </linearGradient>
                  </defs>

                  <circle
                    className="text-gray-700"
                    strokeWidth="14"
                    stroke="currentColor"
                    fill="transparent"
                    r="70"
                    cx="88"
                    cy="88"
                  />

                  <circle
                    className="transition-all duration-700 ease-in-out"
                    strokeWidth="14"
                    strokeDasharray="440"
                    strokeDashoffset={440 - (440 * skill.percent) / 100}
                    strokeLinecap="round"
                    stroke="url(#gradient)"
                    fill="transparent"
                    r="70"
                    cx="88"
                    cy="88"
                  />
                </svg>

                <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-teal-400">
                  {skill.percent}%
                </div>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{skill.title}</h3>
            </div>
          ))}
        </div>

        {/* Subscribe */}
      </div>

      {/* ====== Working With Us Section ====== */}
      {/* <div className="relative mt-20 w-full h-[350px]">
        
        <img
          src={slider1}
          alt="Working With Us"
          className="absolute left-0 bottom-0 w-full lg:w-1/2 h-full object-cover m-0 p-0 opacity-100 rounded-none"
        />

        
        <div className="relative z-10 flex flex-col items-center  justify-center h-full lg:ml-[55%] px-6 text-center ">
          <p className="text-3xl font-bold uppercase tracking-widest text-white">
            WORKING WITH US
          </p>
          <p className="text-xl text-gray-100 mt-4 leading-relaxed  font-semibold">
            WEB DESIGN & DEVELOPMENT, MOBILE APPS DEVELOPMENT, SEO, GRAPHICS
            DESIGN
          </p>
          <button className="mt-8 px-12 py-3 text-lg font-bold rounded-full text-white bg-gradient-to-r from-[#01DBE5]  to-[#7307FD] transition-all duration-300 hover:opacity-90">
            <Link to="contact" smooth={true} duration={800} offset={-80}>
              Contact us
            </Link>
          </button>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
          <p className="text-xl font-bold uppercase tracking-widest text-white">
            WORKING WITH US
          </p>
          <p className="text-lg text-gray-100 mt-4 leading-relaxed max-w-md font-semibold">
            Web Design & Development, Mobile Apps Development, SEO, Graphics
            Design
          </p>
          <button className="mt-8 border border-white px-10 py-4 text-lg font-bold rounded-full hover:bg-teal-500 hover:text-black transition-all duration-300">
            Contact Us
          </button>
        </div>
      </div> */}
    </section>
  );
};

export default SkillSection;
