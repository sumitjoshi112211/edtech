import React from "react";
import CourseOverview from "./CourseOverview";
import KeyFeatures from "./KeyFeatures";
import PrerequisitesSection from "./PrerequisitesSection";
import Bnefits from "./Bnefits"; // ⚠ Ensure file name same ho
import WhyChoose from "./WhyChoose";
import AwsSolution from "./AwsSolution";
import AwsCertified from "./AwsCertified";
import AwsCourseFee from "./AwsCourseFee";
import FaqAws from "./FaqAws";
import FooterAws2 from "./FooterAws2";
const AwsCourseDetails = () => {
  return (
    <div className="w-full min-h-screen">

      {/* Hero Section */}
      <div
        className="relative w-full min-h-[85vh] flex items-center"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(30,58,138,0.9), rgba(30,58,138,0.6)), url('https://i.ibb.co/B2dpgBBS/awscertified.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 text-white py-12 sm:py-16 md:py-20">

          {/* Breadcrumb */}
          <p className="text-xs sm:text-sm md:text-base mb-3 sm:mb-4 text-gray-200">
            Home › Training › AWS › Architecting on AWS (AWS Certified Solutions Architect – Associate)
          </p>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 sm:mb-6">
            Architecting on AWS (AWS Certified Solutions Architect – Associate)
          </h1>

          {/* Rating */}
          <div className="flex items-center mb-4 sm:mb-6 space-x-2">
            <div className="text-yellow-400 text-lg sm:text-xl md:text-2xl">★★★★★</div>
            <span className="text-sm sm:text-base md:text-lg font-medium">4 (2734)</span>
          </div>

          {/* Description */}
          <p className="max-w-3xl text-sm sm:text-base md:text-lg text-gray-200 mb-6 sm:mb-8">
            CloudThat's AWS-authorized certification training is designed to help you build a
            strong foundation in cloud computing by mastering the fundamentals of designing
            and deploying IT infrastructure on the AWS platform.
          </p>

          {/* Level & Duration */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm sm:text-base md:text-lg font-medium">
            <span>📊 INTERMEDIATE</span>
            <span>⏱ 3 DAYS</span>
          </div>

        </div>
      </div>

      {/* Connected Sections */}
      <CourseOverview />
      <KeyFeatures />
      <PrerequisitesSection />
      <Bnefits />
      <WhyChoose />
      <AwsSolution />
      <AwsCertified />
      <AwsCourseFee />
      <FaqAws/>
      <FooterAws2/>

    </div>
  );
};

export default AwsCourseDetails;
