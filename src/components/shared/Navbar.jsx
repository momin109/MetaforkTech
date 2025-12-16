import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import logo2 from "../../assets/mft.webp";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { label: "Home", path: "home" },
    { label: "About", path: "about" },
    { label: "Services", path: "services" },
    { label: "Portfolio", path: "portfolio" },
    { label: "Contact", path: "contact" },
  ];

  // prevent background scroll when sidebar open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4">
        {/* Logo */}
        <div className="text-3xl font-bold">
          <img src={logo2} alt="Logo" className="h-8 sm:h-10" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {menuItems.map(({ label, path }) => (
            <Link
              key={label}
              to={path}
              spy={true}
              smooth={true}
              offset={-70}
              duration={600}
              className="text-gray-700 dark:text-gray-200 font-semibold cursor-pointer hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#01DBE5] hover:to-[#7307FD]"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none text-3xl text-gray-800 dark:text-gray-200"
        >
          ☰
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white z-50 transform transition-transform duration-300 ease-in-out 
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button
            onClick={() => setMenuOpen(false)}
            className="text-2xl focus:outline-none"
          >
            ×
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col mt-6 space-y-6 px-6 text-lg overflow-y-auto max-h-[calc(100vh-100px)]">
          {menuItems.map(({ label, path }) => (
            <Link
              key={label}
              to={path}
              spy={true}
              smooth={true}
              offset={-70}
              duration={600}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-white cursor-pointer hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#01DBE5] hover:to-[#7307FD]"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Dark Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-[1px]"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </nav>
  );
}

// import { useState } from "react";
// import { Link } from "react-scroll";
// import logo2 from "../../assets/mft.webp";

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const menuItems = [
//     { label: "Home", path: "home" },
//     { label: "About", path: "about" },
//     { label: "Services", path: "services" },
//     { label: "Portfolio", path: "portfolio" },
//     { label: "Contact", path: "contact" },
//   ];

//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-md">
//       <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
//         {/* Logo */}
//         <div className="text-3xl font-bold">
//           <img src={logo2} alt="Logo" className="h-10" />
//         </div>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex space-x-8">
//           {menuItems.map(({ label, path }) => (
//             <Link
//               key={label}
//               to={path}
//               spy={true}
//               smooth={true}
//               offset={-70}
//               duration={600}
//               className="text-gray-700 dark:text-gray-200 font-semibold
// hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#01DBE5] hover:to-[#7307FD]"
//             >
//               {label}
//             </Link>
//           ))}
//         </div>

//         {/* Mobile Hamburger */}
//         <button
//           onClick={() => setMenuOpen(!menuOpen)}
//           className="md:hidden focus:outline-none text-3xl"
//         >
//           ☰
//         </button>
//       </div>

//       {/* Mobile Left Sidebar */}
//       <div
//         className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white z-50 transform transition-transform duration-300 ease-in-out
//         ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         {/* Close Button */}
//         <div className="flex justify-end p-4">
//           <button
//             onClick={() => setMenuOpen(false)}
//             className="text-2xl focus:outline-none"
//           >
//             ×
//           </button>
//         </div>

//         {/* Menu Items */}
//         <div className="flex flex-col mt-10 space-y-6 px-6 text-lg">
//           {menuItems.map(({ label, path }) => (
//             <Link
//               key={label}
//               to={path}
//               spy={true}
//               smooth={true}
//               offset={-70}
//               duration={600}
//               onClick={() => setMenuOpen(false)}
//               className="text-white dark:text-gray-200 font-semibold
// hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-[#01DBE5] hover:to-[#7307FD]"
//             >
//               {label}
//             </Link>
//           ))}
//         </div>
//       </div>

//       {/* Overlay */}
//       {menuOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 z-40"
//           onClick={() => setMenuOpen(false)}
//         ></div>
//       )}
//     </nav>
//   );
// }
