import React from "react";
import { Store, Users, School, Briefcase } from "lucide-react";

const cards = [
  {
    iconName: Store,
    title: "ছোট ও মাঝারি ব্যবসা",
    desc: "নিজস্ব পণ্য বিক্রি বা সেবা প্রদানে সহজ ও স্মার্ট প্লাটফর্ম।",
  },
  {
    iconName: Briefcase,
    title: "স্টার্টআপ ও প্রযুক্তি প্রতিষ্ঠান",
    desc: "নতুন আইডিয়া বাস্তবায়নের জন্য কাস্টম অ্যাপ ডেভেলপমেন্ট।",
  },
  {
    iconName: School,
    title: "শিক্ষা প্রতিষ্ঠান",
    desc: "শিক্ষার্থীদের জন্য ই-লার্নিং ও ম্যানেজমেন্ট সিস্টেম অ্যাপ।",
  },
  {
    iconName: Users,
    title: "কনসালটেন্সি ও সার্ভিস প্রদানকারী",
    desc: "ক্লায়েন্টের জন্য পেপারলেস অ্যাপ ও সমাধান।",
  },
];

export default function ServicesCards() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
          যাদের জন্য Metaforktech
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((c, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-20 h-20  mx-auto flex items-center justify-center mb-6">
                <div className="w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-r from-[#01DBE5]  to-[#7307FD] text-white mb-6 transition-all duration-700 ease-out group-hover:bg-white group-hover:text-white">
                  <c.iconName className="w-10 h-10" />
                </div>
              </div>

              <h3 className="text-lg font-medium mb-3 text-gray-800">
                {c.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">{c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
