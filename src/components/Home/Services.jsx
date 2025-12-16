import React from "react";
import {
  Code2,
  Palette,
  Globe,
  Smartphone,
  BarChart2,
  Server,
  Settings,
  Shield,
  Cpu,
  ShoppingCart,
  BookOpen,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Code2,
      title: "Custom Software Development",
      description:
        "আমরা আপনার ব্যবসার প্রয়োজন অনুযায়ী নিরাপদ, স্কেলযোগ্য এবং উদ্ভাবনী সফটওয়্যার সমাধান তৈরি করি।",
    },
    {
      icon: Palette,
      title: "UI/UX & Creative Design",
      description:
        "আমরা আকর্ষণীয় ইউজার ইন্টারফেস, প্রোটোটাইপ, লোগো এবং সম্পূর্ণ ব্র্যান্ডিং সমাধান ডিজাইন করি।",
    },
    {
      icon: Globe,
      title: "Web Development",
      description:
        "আমরা কর্পোরেট-লেভেলের ওয়েব সমাধান প্রদান করি, যার মধ্যে রয়েছে ই-কমার্স, ফাইন্যান্স, শিক্ষা, এবং সার্ভিস ভিত্তিক প্ল্যাটফর্ম।",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "আমরা স্টার্টআপ, এন্টারপ্রাইজ এবং সরকারি প্রকল্পের জন্য আধুনিক ফিচারের সঙ্গে Android ও iOS অ্যাপ তৈরি করি।",
    },
    {
      icon: BarChart2,
      title: "SEO & Digital Marketing",
      description:
        "SEO, সোশ্যাল মিডিয়া মার্কেটিং, কনটেন্ট স্ট্র্যাটেজি এবং পেইড অ্যাডের মাধ্যমে আপনার ব্যবসাকে অনলাইনে বৃদ্ধি করুন।",
    },
    {
      icon: Globe,
      title: "Domain & Hosting",
      description:
        "আমরা নিরাপদ এবং বিশ্বাসযোগ্য ডোমেইন রেজিস্ট্রেশন এবং SSD-চালিত হোস্টিং প্রদান করি, ২৪/৭ সাপোর্ট সহ।",
    },
    {
      icon: Server,
      title: "Cloud & DevOps",
      description:
        "ক্লাউড ইনফ্রাস্ট্রাকচার, CI/CD এবং অটোমেশন টুল ব্যবহার করে আপনার অ্যাপ্লিকেশন ডিপ্লয় এবং স্কেল করুন।",
    },
    {
      icon: Settings,
      title: "IT Consultancy",
      description:
        "আমরা ব্যবসাগুলোকে সঠিক প্রযুক্তি গ্রহণ করতে এবং ডিজিটাল ট্রান্সফরমেশন কৌশল উন্নত করতে গাইড করি।",
    },
    {
      icon: Shield,
      title: "Cyber Security Solutions",
      description:
        "আমরা ব্যবসাগুলোর জন্য ডেটা সুরক্ষা, পেনিট্রেশন টেস্টিং এবং সাইবার সিকিউরিটি অডিট নিশ্চিত করি।",
    },
    {
      icon: Cpu,
      title: "AI & Machine Learning",
      description:
        "চ্যাটবট, রিকমেন্ডেশন সিস্টেম এবং অটোমেশন টুলের মাধ্যমে কৃত্রিম বুদ্ধিমত্তার শক্তি আনলক করুন।",
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Solutions",
      description:
        "আমরা নিরাপদ পেমেন্ট গেটওয়ে, ইনভেন্টরি সিস্টেম এবং কাস্টমার ম্যানেজমেন্ট টুলসহ সম্পূর্ণ অনলাইন স্টোর তৈরি করি।",
    },
    {
      icon: BookOpen,
      title: "Training & Support",
      description:
        "আমরা আপনার টিম নিশ্চিতভাবে আমাদের সমাধানগুলো সর্বোত্তমভাবে ব্যবহার করতে পারবে তা নিশ্চিত করার জন্য প্রযুক্তিগত প্রশিক্ষণ এবং চলমান সাপোর্ট প্রদান করি।",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12">
          Our Services
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="relative overflow-hidden group rounded-2xl shadow-md p-8 bg-white transition-all duration-700 ease-out hover:-translate-y-3"
              >
                {/* gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#01DBE5]  to-[#7307FD]  translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out"></div>

                {/* content */}
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-r from-[#01DBE5]  to-[#7307FD] text-white mb-6 transition-all duration-700 ease-out group-hover:bg-white group-hover:text-white">
                    <Icon className="w-10 h-10" />
                  </div>

                  <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-white transition-all duration-500">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 group-hover:text-white transition-all duration-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
