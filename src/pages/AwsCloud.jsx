import React from "react";
import AwsCoursesSection from "../components/aws/AwsCoursesSection";
import AwsContact from "./AwsContact";
import CourseCard from "./CourseCard";
import AwsCertificationPage from "./AwsCertificationPage";
import AwsToolsSlider from "./AwsToolsSlider";
import AwsMasteryPass from "./AwsMasteryPass";
import Testimonialsaws from "./Testimonialsaws";
import Question from "./Question";
import Footeraws from "./Footeraws";

const AwsCloud = () => {
  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="w-full bg-gradient-to-r from-[#1f5f8b] via-[#1976a5] to-[#17a2b8] text-white">
        
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-6">
            
            <p className="text-sm opacity-80">
              Training › AWS
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              AWS Cloud Training Certification Course
            </h1>

            <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-xl">
              Master Amazon Web Services with industry-recognized training programs.
              Build scalable cloud applications and gain hands-on expertise to
              accelerate your cloud career with confidence.
            </p>

          </div>

          {/* RIGHT IMAGE SECTION */}
          <div className="relative flex justify-center md:justify-end">

            {/* Soft Glow Background */}
            <div className="absolute w-[340px] h-[260px] sm:w-[400px] sm:h-[300px] 
                            bg-white/20 rounded-[60px] blur-md">
            </div>

            {/* Image Container */}
            <div className="relative z-10 
                            w-[320px] h-[240px] 
                            sm:w-[380px] sm:h-[280px] 
                            md:w-[420px] md:h-[320px] 
                            rounded-[80px] overflow-hidden 
                            shadow-2xl border-4 border-white/20">

              <img
                src="https://i.ibb.co/pj7qGLSk/awsnav.jpg"
                alt="AWS Cloud Training"
                className="w-full h-full object-cover"
              />

            </div>

          </div>

        </div>
      </section>

      {/* Courses Section */}
      <AwsCoursesSection />
      
      {/* Contact Section */}
      <AwsContact />
      
      {/* Course Card Section */}
      <CourseCard />
      
      {/* Certification Page Section */}
      <AwsCertificationPage />
      
      {/* Tools Slider Section */}
      <AwsToolsSlider />
      
      {/* Mastery Pass Section */}
      <AwsMasteryPass />
      
      {/* Testimonials Section */}
      <Testimonialsaws />
      
      {/* Question Section */}
      <Question />
      
      {/* Footer Section */}
      <Footeraws />
      
      {/* Contact Anchor for Navigation */}
      <div id="contact" className="h-0"></div>
    </>
  );
};

export default AwsCloud;
