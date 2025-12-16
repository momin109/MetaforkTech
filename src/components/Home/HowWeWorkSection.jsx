import React from "react";
import Image from "../../assets/howWeWork.webp";

export default function HowWeWorkSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* flex-col → mobile এ vertical layout, md:flex-row → medium+ screen এ horizontal */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left Text */}
          <div className="md:w-1/2 w-full text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">
              How We Work
            </h2>

            <p className="text-gray-600 dark:text-gray-300 mb-4 text-left">
              MetaforkTech-এ আমরা প্রোজেক্ট শুরু করার আগে প্রথমে আপনার ব্যবসা,
              লক্ষ্য এবং টার্গেট ইউজারদের গভীরভাবে বুঝে নেই। এরপর একটি
              স্ট্র্যাটেজিক রোডম্যাপ তৈরি করা হয়, যেখানে থাকে ডিজাইন,
              ডেভেলপমেন্ট, সিকিউরিটি এবং ভবিষ্যতে স্কেল করার সম্পূর্ণ পরিকল্পনা।
              প্রতিটি স্টেপে আমরা ক্লায়েন্টের সাথে স্বচ্ছ যোগাযোগ বজায় রাখি,
              যাতে কাজের অগ্রগতি সম্পর্কে আপনি সবসময় আপডেট থাকেন। শুধু প্রোজেক্ট
              ডেলিভারি নয়, বরং লঞ্চের পরও আমাদের সাপোর্ট টিম ২৪/৭ প্রস্তুত থাকে
              সিস্টেম মেইনটেন্যান্স, আপগ্রেড এবং পারফরম্যান্স অপটিমাইজেশন
              নিশ্চিত করতে।
            </p>

            <ul className="text-gray-600 dark:text-gray-300 mb-6 space-y-2 list-disc list-outside text-left pl-6">
              <li>বিজনেস অ্যানালাইসিস</li>
              <li>UI/UX স্ট্রাকচার প্ল্যানিং</li>
              <li>হাই-পারফরম্যান্স কোড ডেভেলপমেন্ট</li>
              <li>সিকিউরিটি & টেস্টিং</li>
              <li>রিলিজ & স্কেলিং</li>
            </ul>
          </div>

          {/* Right Image */}
          <div className="md:w-1/2 w-full">
            <img
              src={Image}
              alt="How We Work"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
