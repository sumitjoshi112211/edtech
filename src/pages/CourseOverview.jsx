import React from "react";

const CourseOverview = () => {
  return (
    <div className="bg-gray-50 py-8 sm:py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
        
        {/* LEFT CONTENT */}
        <div className="lg:col-span-2">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">
            AWS Certified Solutions Architect Certification Course Overview:
          </h2>

          <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
            The course teaches fundamentals of building IT infrastructure on AWS.
            Learn best practices, design patterns and scalable architecture.
          </p>

          <p className="text-gray-600 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
            Includes guided discussions, real-world exercises and hands-on labs.
          </p>

          <div className="bg-gray-100 rounded-xl p-4 sm:p-6 shadow-sm">
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
              After completing this course, students will be able to:
            </h3>

            <ul className="space-y-2 sm:space-y-3 text-gray-700 text-sm sm:text-base">
              <li>✔ Make architectural decisions based on AWS best practices</li>
              <li>✔ Design scalable and highly available infrastructure</li>
              <li>✔ Use AWS Managed Services effectively</li>
              <li>✔ Optimize cost and performance</li>
            </ul>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden h-fit">
          
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white text-center py-3 sm:py-4 font-semibold text-sm sm:text-base md:text-lg">
            Upcoming Batches
          </div>

          <div className="divide-y">
            {[
              ["2026-02-16", "2026-02-18"],
              ["2026-02-17", "2026-02-20"],
              ["2026-02-18", "2026-02-23"],
              ["2026-02-25", "2026-02-27"],
              ["2026-03-16", "2026-03-18"],
            ].map((batch, index) => (
              <div
                key={index}
                className="flex justify-between px-4 sm:px-6 py-2 sm:py-3 text-gray-700 text-xs sm:text-sm"
              >
                <span>{batch[0]}</span>
                <span className="text-gray-400">|</span>
                <span>{batch[1]}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default CourseOverview;
