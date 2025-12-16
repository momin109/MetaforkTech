import React from "react";
// import Image from "../../assets/about_11.jpg";
import Image from "../../assets/about2.webp";
import { Link } from "react-scroll";

export default function WhoWeAre() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <h2 className="text-3xl text-center md:text-4xl font-bold text-gray-800 mb-12">
        About
      </h2>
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
            {/* <h3 className="text-2xl md:text-4xl pb-2 text-gray-700 dark:text-gray-300 font-bold">
              We Can Take Your Business To The{" "}
              <span className="text-[#1142FD]">Next Level</span>.
            </h3> */}

            <p className="text-gray-600 dark:text-gray-300 mb-4  justify-start text-start">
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
            <ul className="text-gray-600 dark:text-gray-300 mb-6 space-y-2 list-disc list-outside text-left pl-6">
              <li>ইনোভেশন-চালিত সমাধান</li>
              <li>ক্লায়েন্ট-কেন্দ্রিক দৃষ্টিভঙ্গি</li>
              <li>গুণমান ও নির্ভরযোগ্যতা</li>
              <li>সহযোগিতামূলক টিমওয়ার্ক</li>
            </ul>
            {/* <Link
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
            </Link> */}
          </div>
        </div>
      </div>
    </section>
  );
}
