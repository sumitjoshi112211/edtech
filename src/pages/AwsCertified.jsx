import React, { useState } from "react";

const CertificateSection = () => {
  const [zoom, setZoom] = useState(false);

  return (
    <section className="relative overflow-hidden">
      
      {/* Background Split */}
      <div className="absolute inset-0">
        {/* Left Grey */}
        <div className="absolute inset-0 bg-gray-200"></div>

        {/* Right Blue Diagonal */}
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-br from-cyan-600 to-blue-700 clip-diagonal"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto py-12 sm:py-16 px-4 sm:px-6 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center">

        {/* Left Content */}
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6 sm:mb-8">
            AWS Certified Solutions Architect Certification
          </h2>

          <ul className="space-y-4 sm:space-y-6 text-gray-700 text-sm sm:text-base md:text-lg">
            <li className="flex items-start gap-3">
              <span className="text-yellow-500 text-lg sm:text-xl">✔</span>
              By earning AWS Certified Solutions Architect - Associate, you will show your future or current employer that you have knowledge of AWS Cloud concepts.
            </li>

            <li className="flex items-start gap-3">
              <span className="text-yellow-500 text-lg sm:text-xl">✔</span>
              AWS Certified Solutions Architect - Associate certification can be used to learn skills of solving architectural challenges using scenarios.
            </li>

            <li className="flex items-start gap-3">
              <span className="text-yellow-500 text-lg sm:text-xl">✔</span>
              On successful completion of Architecting on AWS training aspirants receive a Course Completion certificate from us.
            </li>

            <li className="flex items-start gap-3">
              <span className="text-yellow-500 text-lg sm:text-xl">✔</span>
              By successfully clearing the AWS Certified Solutions Architect - Associate exam, aspirants earn AWS certification.
            </li>
          </ul>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center">
          <img
            src="https://i.ibb.co/WNf6376C/internship-Certificate1.png"
            alt="Certificate"
            onClick={() => setZoom(true)}
            className="rounded-lg shadow-2xl cursor-pointer transition-transform duration-300 hover:scale-105 bg-white p-2 sm:p-3 w-full max-w-xs sm:max-w-sm md:max-w-md"
          />
        </div>

      </div>

      {/* Zoom Modal */}
      {zoom && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4 sm:p-6"
          onClick={() => setZoom(false)}
        >
          <img
            src="https://i.ibb.co/WNf6376C/internship-Certificate1.png"
            alt="Zoomed Certificate"
            className="max-h-[90vh] max-w-[95vw] rounded-lg shadow-2xl"
          />
        </div>
      )}

      {/* Custom CSS */}
      <style>
        {`
          .clip-diagonal {
            clip-path: polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%);
          }

          @media (max-width: 768px) {
            .clip-diagonal {
              display: none;
            }
          }
        `}
      </style>

    </section>
  );
};

export default CertificateSection;
