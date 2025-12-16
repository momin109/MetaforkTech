import React from "react";
import Image from "../../assets/about_11.jpg";
import { Link } from "react-scroll";

export default function WhoWeAre() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left Image */}
          <div className="md:w-1/2 w-full">
            <img
              src={Image}
              alt="Who We Are"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>

          {/* Right Text */}
          <div className="md:w-1/2 w-full text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
              Who We Are
            </h2>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-600 dark:text-gray-300 mb-6">
              We Can Take Your Business To The Next Level.
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              MetaforkTech হচ্ছে এমন একটি টেক-ড্রিভেন সফটওয়্যার কোম্পানি,
              যেখানে আইডিয়া শুধু কোডে রূপ নেয় না— রূপ নেয় একটি বাস্তব,
              কার্যকর এবং ব্যবসায়িকভাবে লাভজনক সমাধানে। আমরা বিশ্বাস করি
              প্রতিটি সফল ডিজিটাল সল্যুশনের পেছনে থাকে স্ট্র্যাটেজি, নিখুঁত
              এক্সিকিউশন ও দীর্ঘমেয়াদি সাপোর্ট।
              <br />
              আমাদের টিমে রয়েছে অভিজ্ঞ ডেভেলপার, ডিজাইনার, টেক স্ট্র্যাটেজিস্ট
              এবং সিস্টেম আর্কিটেক্ট— যারা প্রযুক্তি, সৃজনশীলতা ও প্রফেশনাল
              এক্সিকিউশন এর সমন্বয়ে প্রতিটি প্রোজেক্টে ভ্যালু তৈরি করে।
            </p>
            <ul className="text-gray-600 dark:text-gray-300 mb-6 space-y-2 list-disc list-inside">
              <li>We always ensure to give our best for our customers.</li>
              <li>We give professional support by our professionals.</li>
              <li>Our mission is to provide quality product design.</li>
            </ul>
            <Link
              to="contact"
              smooth={true}
              duration={800}
              offset={-80}
              className="mt-4 px-8 py-3 bg-gradient-to-r from-[#01DBE5] to-[#7307FD] 
                        text-white font-semibold rounded-full 
                        transition-all duration-300 ease-in-out 
                        hover:bg-gradient-to-l hover:scale-105 hover:shadow-lg"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
