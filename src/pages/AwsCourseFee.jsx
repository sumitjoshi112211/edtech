import { useState } from "react";

export default function AwsCourseSection() {
  const [selectedDate, setSelectedDate] = useState(null);

  const courseDates = [
    { start: "2026-02-16", end: "2026-02-18" },
    { start: "2026-02-17", end: "2026-02-20" },
    { start: "2026-02-17", end: "2026-02-19" },
    { start: "2026-02-18", end: "2026-02-20" },
    { start: "2026-02-19", end: "2026-02-23" },
    { start: "2026-02-23", end: "2026-02-25" },
    { start: "2026-02-25", end: "2026-02-27" },
    { start: "2026-02-26", end: "2026-03-02" },
    { start: "2026-03-16", end: "2026-03-18" },
  ];

  const handleEnroll = () => {
    if (!selectedDate && selectedDate !== 0) {
      alert("Please select a course date first.");
      return;
    }

    // ✅ Updated Razorpay Link
    window.open(
      "https://pages.razorpay.com/pl_SH8aHUKQHNDwtJ/view",
      "_blank"
    );
  };

  return (
    <div className="w-full px-4 sm:px-6 md:px-12 py-8 sm:py-10 bg-gray-50">
      
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6">
        AWS Solutions Architect Course Fee
      </h2>

      <div className="w-full max-w-6xl mx-auto rounded-2xl p-6 sm:p-8 md:p-10 bg-gradient-to-r from-teal-400 to-blue-500 shadow-lg text-white">

        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-10">

          <div className="flex-1 bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-xl border border-white/20">

            <button className="bg-white/20 text-white px-3 sm:px-4 py-2 rounded-md mb-4 sm:mb-6 text-sm sm:text-base">
              Select Course date
            </button>

            <div className="space-y-2 sm:space-y-3">
              {courseDates.map((date, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedDate(index)}
                  className={`flex items-center justify-between bg-white text-gray-700 px-3 sm:px-4 py-2 sm:py-3 rounded cursor-pointer transition text-sm sm:text-base
                  ${
                    selectedDate === index
                      ? "border-2 border-yellow-400"
                      : "hover:border hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <input
                      type="radio"
                      checked={selectedDate === index}
                      readOnly
                    />
                    <span>{date.start}</span>
                  </div>
                  <span>{date.end}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-72 sm:w-80 flex flex-col justify-center">
            <p className="text-xs sm:text-sm mb-1">Course ID: 19011</p>
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
              ₹29000 <span className="text-sm sm:text-base font-normal">+ 18% GST</span>
            </h3>

            <button
              onClick={handleEnroll}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:opacity-90 transition text-white font-semibold py-2.5 sm:py-3 rounded-full shadow-md text-sm sm:text-base"
            >
              Enroll Now
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-10 sm:mt-12 lg:mt-14">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 sm:mb-8">
          Reviews of SAA-C03 Certification
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-500 text-white flex items-center justify-center rounded-full font-bold text-sm sm:text-base">
                H
              </div>
              <div>
                <h4 className="font-semibold text-sm sm:text-base">Harmeet Kaur</h4>
                <p className="text-orange-500 text-xs sm:text-sm">★★★★★</p>
              </div>
            </div>
            <p className="text-gray-600 text-xs sm:text-sm">
              The biggest benefit is that you get to learn a lot. Along with fun.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-teal-500 text-white flex items-center justify-center rounded-full font-bold text-sm sm:text-base">
                R
              </div>
              <div>
                <h4 className="font-semibold text-sm sm:text-base">Rui Gaspar</h4>
                <p className="text-orange-500 text-xs sm:text-sm">★★★★★</p>
              </div>
            </div>
            <p className="text-gray-600 text-xs sm:text-sm">
              Had a custom 4 day training on DevOps. Harris AK was our trainer.
              More than a trainer he is a storyteller that builds the full picture.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-500 text-white flex items-center justify-center rounded-full font-bold text-sm sm:text-base">
                S
              </div>
              <div>
                <h4 className="font-semibold text-sm sm:text-base">Sagar Silswal</h4>
                <p className="text-orange-500 text-xs sm:text-sm">★★★★☆</p>
              </div>
            </div>
            <p className="text-gray-600 text-xs sm:text-sm">
              It was good to learn some important security topics. Thanks to cloudThat.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
