export default function Footer() {
  return (
    <footer className="bg-gray-200 text-gray-400 py-6 text-center">
      <p className="text-sm sm:text-base md:text-lg px-4">
        © Copyright{" "}
        <span className="text-black font-semibold">Meta Fork Tech</span>. All
        Rights Reserved
      </p>
      <p className="text-sm sm:text-base md:text-lg mt-1 px-4">
        Designed by{" "}
        <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#01DBE5] to-[#7307FD]">
          Meta Fork Tech
        </span>
      </p>
    </footer>
  );
}
