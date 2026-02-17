import React from "react";

const KeyFeatures = () => {
  return (
    <section className="w-full bg-gray-100 py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 sm:mb-8 md:mb-10">
          Who Should Attend Architecting on AWS Training?
        </h2>

        {/* Blue Gradient Box */}
        <div className="relative rounded-xl overflow-hidden shadow-lg">

          {/* Background Layer */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(
                  to right,
                  rgba(37,99,235,0.95) 0%,
                  rgba(37,99,235,0.85) 40%,
                  rgba(37,99,235,0.6) 65%,
                  rgba(37,99,235,0.2) 85%
                ),
                url('https://i.ibb.co/RpWV6V4F/Screenshot-2026-02-16-at-12-58-28-PM.png')
              `,
              backgroundSize: "cover",
              backgroundPosition: "right center",
            }}
          ></div>

          {/* Content */}
          <div className="relative z-10 p-4 sm:p-6 md:p-8 lg:p-10 xl:p-14 text-white">
            <p className="text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-3xl">
              <span className="text-yellow-400 text-lg sm:text-xl mr-2 sm:mr-3">✔</span>
              This AWS Certified Solutions Architect training course is intended
              for solutions architects, solutions design engineers, and anyone
              who needs to understand the scope of cloud infrastructures.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default KeyFeatures;
