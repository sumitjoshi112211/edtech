import React from "react";

const AwsCertificationPage = () => {
  const advantages = [
    "Get validation of your technical skills and expertise in using AWS with an Amazon certification course and unlock the numerous benefits of AWS certifications.",
    "Increased career opportunities with Amazon training and certification.",
    "Access to exclusive AWS resources, events and AWS certification learning path.",
    "AWS certifications can lead to higher salaries and job promotions, highlighting the significant benefits of AWS certification.",
    "Amazon certificate courses build credibility and trust with clients or employers who are looking for certified professionals.",
    "Access to the AWS Certified community where you can learn and share knowledge with peers and industry experts."
  ];

  const benefits = [
    "Get Access to AWS Certification official curriculum to ace your exam.",
    "Get trained by Amazon Certified trainers and increase your chances of getting an AWS certification.",
    "Learn AWS online to get knowledge and understanding of AWS services.",
    "Stay current with the latest cloud technologies and trends by signing up with an AWS training center.",
    "With Amazon Web Services Training you can improve your ability to design, deploy, and manage AWS-based solutions for clients or organizations.",
    "AWS training can get you closer to all your career goals."
  ];

  return (
    <div className="bg-white min-h-screen">

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">

        {/* Section 1 */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-6 sm:mb-8">
          Advantages Of Taking Up an AWS Certification.
        </h2>

        <ul className="space-y-3 sm:space-y-4">
          {advantages.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-3 sm:gap-4 border-b pb-3 sm:pb-4 text-gray-700"
            >
              <span className="text-yellow-500 mt-1 text-sm sm:text-base md:text-lg">✔</span>
              <p className="leading-relaxed text-sm sm:text-base">{item}</p>
            </li>
          ))}
        </ul>

        {/* Section 2 */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mt-12 sm:mt-16 mb-6 sm:mb-8">
          Benefits Of Taking Up AWS Certification and Training with CloudThat
        </h2>

        <ul className="space-y-3 sm:space-y-4">
          {benefits.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-3 sm:gap-4 border-b pb-3 sm:pb-4 text-gray-700"
            >
              <span className="text-yellow-500 mt-1 text-sm sm:text-base md:text-lg">•</span>
              <p className="leading-relaxed text-sm sm:text-base">{item}</p>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default AwsCertificationPage;
