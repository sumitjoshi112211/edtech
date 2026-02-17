import React from "react";

const points = [
  {
    title: "Expert Instructors:",
    text: "CloudThat’s AWS Certified Solutions Architect – Associate training is led by expert instructors with extensive experience architecting solutions on the AWS platform. Our instructors are AWS-certified professionals who bring real-world insights and best practices to the training sessions.",
  },
  {
    title: "Comprehensive Curriculum:",
    text: "Our training program covers the topics required to pass the AWS Certified Solutions Architect – Associate exam. From foundational AWS services to advanced architectural principles, we comprehensively cover all exam objectives to ensure your success.",
  },
  {
    title: "Hands-on Learning:",
    text: "CloudThat emphasizes hands-on learning to reinforce theoretical concepts and build practical skills. Through lab exercises, case studies, and real-world scenarios, you'll gain practical experience in architecting solutions on AWS, preparing you for real-world challenges.",
  },
  {
    title: "Exam Preparation:",
    text: "Our training program is specifically designed to prepare you for success in the AWS Certified Solutions Architect – Associate exam. We provide exam-focused study materials, practice tests, and exam strategies to help you confidently approach the exam and achieve a passing score.",
  },
  {
    title: "Flexibility:",
    text: "CloudThat offers flexible training options to accommodate your schedule and learning preferences. Whether you prefer instructor-led classroom training, virtual instructor-led training, or self-paced online courses, we have options to suit your needs.",
  },
  {
    title: "Career Support:",
    text: "Upon completing our AWS Certified Solutions Architect – Associate training, you'll receive guidance and support to advance your career. We offer resume assistance, interview preparation, and job placement assistance to help you secure rewarding roles in cloud architecture.",
  },
  {
    title: "Success Stories:",
    text: "CloudThat has a proven track record of helping individuals succeed in AWS certifications. With a high pass rate and numerous success stories from our alumni, you can trust CloudThat to provide the training and support you need to excel in your certification journey.",
  },
];

const WhyChooseSection = () => {
  return (
    <section className="bg-gray-50 py-12 sm:py-16 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-8 sm:mb-10 md:mb-12">
          Why Choose CloudThat?
        </h2>

        {/* Points */}
        <div className="space-y-6 sm:space-y-8">
          {points.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 sm:gap-4 border-b border-gray-300 pb-4 sm:pb-6"
            >
              {/* Yellow Dot */}
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>

              {/* Content */}
              <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                <span className="font-semibold text-gray-900">
                  {item.title}
                </span>{" "}
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseSection;
