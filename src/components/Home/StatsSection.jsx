import { Users, Briefcase, Smile, Award } from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      number: "10+",
      label: "Team Member",
      icon: <Users className="w-10 h-10 text-white" />,
    },
    {
      number: "100+",
      label: "Total Project",
      icon: <Briefcase className="w-10 h-10 text-white" />,
    },
    {
      number: "100+",
      label: "Happy Clients",
      icon: <Smile className="w-10 h-10 text-white" />,
    },
    {
      number: "5+",
      label: "Awards Won",
      icon: <Award className="w-10 h-10 text-white" />,
    },
  ];

  return (
    <section className="py-20 mb-20 bg-gradient-to-r from-[#01DBE5] to-[#7307FD] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Icon */}
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-white/20 mb-4">
                {stat.icon}
              </div>

              {/* Number */}
              <h3 className="text-3xl md:text-4xl font-bold">{stat.number}</h3>

              {/* Label */}
              <p className="mt-2 text-lg md:text-xl font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
