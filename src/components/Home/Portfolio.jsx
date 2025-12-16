import { useState } from "react";
import portfolio1 from "../../assets/kathbiraly_2.webp";
import portfolio2 from "../../assets/sticknations.webp";
import portfolio3 from "../../assets/portfolio/3.jpg";
import portfolio4 from "../../assets/portfolio/4.jpg";
import portfolio5 from "../../assets/portfolio/5.jpg";
import portfolio6 from "../../assets/portfolio/6.jpg";

const portfolioData = [
  {
    id: 1,
    category: "Development",
    title: "kathbiraly",
    link: "https://kathbiraly.com/",
    image: portfolio1,
  },
  {
    id: 2,
    category: "Development",
    title: "StickNations.shop",
    link: "https://sticknations.shop/",
    image: portfolio2,
  },
  { id: 3, category: "Design", title: "UI/UX Design 1", image: portfolio3 },
  { id: 4, category: "Design", title: "UI/UX Design 2", image: portfolio4 },
  { id: 5, category: "Development", title: "Photo Edit 1", image: portfolio5 },
  { id: 6, category: "Design", title: "Photo Edit 2", image: portfolio6 },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const filteredPortfolio =
    filter === "All"
      ? portfolioData
      : portfolioData.filter((item) => item.category === filter);

  const categories = ["All", "Development", "Design"];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* Title */}
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-8">
        Our Portfolio
      </h2>

      {/* Filter Buttons */}
      <div className="flex justify-center gap-2 flex-wrap mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-3 md:px-4 py-2 rounded-full border font-semibold transition-all duration-300 text-sm md:text-base ${
              filter === cat
                ? "bg-gradient-to-r from-[#01DBE5] to-[#7307FD] text-white border-transparent"
                : "bg-white text-gray-800 border-gray-300 hover:bg-gradient-to-r hover:from-[#01DBE5] hover:to-[#02AEFA] hover:text-white"
            }`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredPortfolio.map(({ id, image, title, category, link }) => (
          <div key={id} className="relative group overflow-hidden rounded-lg">
            <img
              src={image}
              alt={title}
              className="w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col justify-center items-center text-white transition-opacity duration-300 text-center px-2">
              <h3 className="text-base md:text-lg font-semibold">{title}</h3>
              <p className="text-xs md:text-sm">{category}</p>
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-sm md:text-lg hover:text-[#01DBE5]"
                >
                  Visit
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// import { useState } from "react";
// import portfolio1 from "../../assets/kathbiraly_2.webp";
// import portfolio2 from "../../assets/sticknations.webp";
// import portfolio3 from "../../assets/portfolio/3.jpg";
// import portfolio4 from "../../assets/portfolio/4.jpg";
// import portfolio5 from "../../assets/portfolio/5.jpg";
// import portfolio6 from "../../assets/portfolio/6.jpg";

// // 🔹 Sample portfolio data
// const portfolioData = [
//   {
//     id: 1,
//     category: "Development",
//     title: "kathbiraly",
//     link: "https://kathbiraly.com/",
//     image: portfolio1,
//   },
//   {
//     id: 2,
//     category: "Development",
//     title: "StickNations.shop",
//     link: "https://sticknations.shop/",
//     image: portfolio2,
//   },
//   {
//     id: 3,
//     category: "Design",
//     title: "UI/UX Design 1",
//     image: portfolio3,
//   },
//   {
//     id: 4,
//     category: "Design",
//     title: "UI/UX Design 2",
//     image: portfolio4,
//   },
//   {
//     id: 5,
//     category: "Development",
//     title: "Photo Edit 1",
//     image: portfolio5,
//   },
//   {
//     id: 6,
//     category: "Design",
//     title: "Photo Edit 2",
//     image: portfolio6,
//   },
// ];

// export default function Portfolio() {
//   const [filter, setFilter] = useState("All");

//   // 🔹 Filtered portfolio list
//   const filteredPortfolio =
//     filter === "All"
//       ? portfolioData
//       : portfolioData.filter((item) => item.category === filter);

//   const categories = ["All", "Development", "Design"];

//   return (
//     <section className="max-w-7xl mx-auto px-4 py-12">
//       {/* Title */}
//       <h2 className="text-center text-3xl md:text-4xl font-bold mb-8">
//         Our Portfolio
//       </h2>

//       {/* Filter Buttons */}
//       <div className="flex justify-center gap-4 mb-10">
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             className={`px-4 py-2 rounded-full border font-semibold transition-all duration-300 ${
//               filter === cat
//                 ? "bg-gradient-to-r from-[#01DBE5]  to-[#7307FD] text-white border-transparent"
//                 : "bg-white text-gray-800 border-gray-300 hover:bg-gradient-to-r hover:from-[#01DBE5] hover:to-[#02AEFA] hover:text-white"
//             }`}
//             onClick={() => setFilter(cat)}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* Portfolio Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {filteredPortfolio.map(({ id, image, title, category }) => (
//           <div key={id} className="relative group overflow-hidden rounded-lg">
//             <img
//               src={image}
//               alt={title}
//               className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
//             />
//             {/* Overlay */}
//             <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col justify-center items-center text-white transition-opacity duration-300">
//               <h3 className="text-lg font-semibold">{title}</h3>
//               <p className="text-sm">{category}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
