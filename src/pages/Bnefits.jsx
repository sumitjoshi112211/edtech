import React from "react";
import { CheckCircle } from "lucide-react";

const benefits = [
  {
    title: "Enhanced Skill Set:",
    text: "Achieving the AWS Certified Solutions Architect – Associate demonstrates proficiency in architecting scalable, secure, and reliable applications on the AWS platform. It signifies expertise in designing cloud-based solutions that meet business requirements and industry best practices.",
  },
  {
    title: "Career Advancement:",
    text: "The certification can significantly advance your career by showcasing your expertise in cloud architecture and AWS services. With the increasing adoption of cloud technologies, certified solutions architects are in high demand, and holding this certification can open doors to exciting career opportunities and higher-paying roles.",
  },
  {
    title: "Industry Recognition:",
    text: "AWS certifications are globally recognized and respected in the industry. The AWS Certified Solutions Architect – Associate training aligns with the growing demand for professionals skilled in architecting solutions on AWS. It validates your proficiency in cloud architecture and enhances your credibility among peers and employers.",
  },
  {
    title: "Employability:",
    text: "This training enhances employability by demonstrating practical skills directly applicable to real-world cloud projects. Organizations leveraging AWS cloud services often prioritize hiring certified solutions architects for their projects, making you a valuable asset to potential employers.",
  },
  {
    title: "Access to Exclusive Resources:",
    text: "AWS offers certified professionals access to a wealth of exclusive resources, including updates, webinars, training materials, and networking opportunities. Connecting with the AWS community and leveraging these resources can further enhance your knowledge, skills, and professional network.",
  },
  {
    title: "Validation of Practical Experience:",
    text: "The AWS Certified Solutions Architect – Associate training validates your practical experience in architecting solutions on AWS. By passing the certification exam, you demonstrate your ability to design and deploy scalable, secure, and high-performing architectures using AWS services, providing tangible evidence of your expertise to employers.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="bg-white py-12 sm:py-16 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-8 sm:mb-10 md:mb-12 text-center md:text-left">
          Benefits of AWS Certified Solutions Architect – Associate Certification Training
        </h2>

        {/* Benefits List */}
        <div className="space-y-6 sm:space-y-8">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 sm:gap-4 border-b pb-4 sm:pb-6"
            >
              {/* Icon */}
              <CheckCircle className="text-yellow-500 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 mt-1 flex-shrink-0" />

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

export default BenefitsSection;
