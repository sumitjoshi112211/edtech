import React from "react";

const features = [
  {
    icon: "📘",
    text: "A leader in offering the best AWS training and certification all over India & across the globe.",
    color: "bg-red-500",
  },
  {
    icon: "💻",
    text: "Practical exposure to real-world challenges with hands-on labs through AWS cloud course.",
    color: "bg-yellow-400",
  },
  {
    icon: "🎓",
    text: "Interactive classroom-driven methodology with emphasis on one-on-one mentoring sessions.",
    color: "bg-red-500",
  },
  {
    icon: "🏅",
    text: "Delivered by AWS certified trainers with rich industry experience ensure exposure to real-world use-cases.",
    color: "bg-yellow-400",
  },
];

const AWSFeatures = () => {
  return (
    <section className="bg-gradient-to-r from-[#1f3b73] to-[#1fa2c1] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl p-8 text-center text-white shadow-xl hover:scale-105 transition duration-300"
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-white rounded-full text-2xl">
                  {item.icon}
                </div>
              </div>

              <p className="text-lg font-medium leading-relaxed">
                {item.text}
              </p>

              <div
                className={`w-16 h-1 ${item.color} mx-auto mt-6 rounded-full`}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AWSFeatures;
