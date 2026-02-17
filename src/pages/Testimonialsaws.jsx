import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Prarthit Mehta",
    text: "Had a good learning experience with CloudThat.",
  },
  {
    name: "Mayank Bharawa",
    text: "CloudThat offers great mix of instructor-led and self-learning content.",
  },
  {
    name: "Rohan",
    text: "CloudThat trainers are superb. They helped me learn many things about the technology which I wasn't aware of till now.",
  },
  {
    name: "Srinidhi Gowda",
    text: "Great set up for certification training.",
  },
];

const TestimonialSection = () => {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) =>
      prev + 3 >= testimonials.length ? 0 : prev + 3
    );
  };

  const prevSlide = () => {
    setIndex((prev) =>
      prev - 3 < 0 ? testimonials.length - 3 : prev - 3
    );
  };

  const visibleCards = testimonials.slice(index, index + 3);

  return (
    <section className="bg-[#f3f4f6] py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <p className="text-center text-gray-700 text-lg md:text-xl mb-12 max-w-4xl mx-auto">
          “We all need people who will give us feedback,” We at CloudThat relentlessly work
          to offer best-in-class teaching-learning model. Our Student reviews are a reflection
          of the same...
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500">
          {visibleCards.map((item, i) => (
            <div
              key={i}
              className={`p-8 rounded-2xl shadow-md ${
                i === 0
                  ? "bg-gradient-to-br from-blue-700 to-teal-500 text-white"
                  : "bg-white text-gray-700"
              }`}
            >
              <h3 className="text-xl font-semibold mb-3">
                {item.name}
              </h3>

              <div className="flex mb-4 text-red-500">
                ★★★★★
              </div>

              <p className="leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Arrows - Thoda Niche */}
        <div className="flex justify-end gap-4 mt-12">
          <button
            onClick={prevSlide}
            className="p-3 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={nextSlide}
            className="p-3 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default TestimonialSection;
