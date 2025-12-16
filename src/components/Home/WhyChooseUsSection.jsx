import React from "react";
import Image from "../../assets/saas-value-proposition.webp";

export default function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Mobile → flex-col, PC → flex-row */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left Image */}
          <div className="md:w-1/2 w-full order-2 md:order-1">
            <img
              src={Image}
              alt="MetaforkTech"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>

          {/* Right Text */}
          <div className="md:w-1/2 w-full text-center md:text-left order-1 md:order-2">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4">
              কেন MetaforkTech-কে বেছে নেবেন
            </h2>

            <ul className="text-gray-600 dark:text-gray-300 mb-6 space-y-2   text-left pl-6">
              <li className="mt-2">👨‍💻 অভিজ্ঞ ডেভেলপার টিম</li>
              <li>💡 গুণমান ও মূল্যের ভারসাম্য</li>
              <li>⚙️ বিশ্বস্ত ও স্বচ্ছ প্রক্রিয়া</li>
              <li>🌐 সম্পূর্ণ সমাধান এক ছাদের নিচে</li>
              <li>🤝 ক্লায়েন্ট স্যাটিসফ্যাকশন আগে</li>
              <li>🕒 সময়মতো প্রজেক্ট ডেলিভারি গ্যারান্টি</li>
              <li>📢 ২৪/৭ টেকনিক্যাল সাপোর্ট ও মেইনটেন্যান্স টিম</li>
              <li>🚀 ইনোভেটিভ ও স্কেলেবল সফটওয়্যার আর্কিটেকচার</li>
              <li>🔄 দীর্ঘমেয়াদি পার্টনারশিপ ও ক্লায়েন্ট কেয়ার ফোকাস</li>
              <li>🌍 গ্লোবাল ক্লায়েন্টদের সাথে কাজের অভিজ্ঞতা</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
