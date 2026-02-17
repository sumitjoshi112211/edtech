import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const modules = [
  {
    title: "Module 1 - Architecting Fundamentals",
    content: [
      "Introduction of Amazon Web Services",
      "AWS Global Infrastructure",
      "AWS Well-Architected Framework",
      "Lab 1: Explore and interact with the AWS Management Console and AWS CLI",
    ],
  },
  { title: "Module 2 - Account Security", content: ["IAM Overview", "Roles & Policies", "Security Best Practices"] },
  { title: "Module 3 - Networking in AWS Part-1", content: ["VPC Basics", "Subnets", "Route Tables"] },
  { title: "Module 4 - Compute Service", content: ["EC2", "Auto Scaling", "Load Balancer"] },
  { title: "Module 5 - Storage Service", content: ["S3", "EBS", "EFS"] },
  { title: "Module 6 - Database Service", content: ["RDS", "DynamoDB", "Aurora"] },
  { title: "Module 7 - Monitoring and Scaling", content: ["CloudWatch", "Scaling Policies"] },
  { title: "Module 8 - Automation", content: ["CloudFormation", "Elastic Beanstalk"] },
  { title: "Module 9 - Containers", content: ["ECS", "EKS"] },
  { title: "Module 10 - Networking in AWS – Part 2", content: ["Advanced Networking", "Hybrid Architecture"] },
  { title: "Module 11 - Serverless", content: ["Lambda", "API Gateway"] },
  { title: "Module 12 - Edge Services", content: ["CloudFront", "Global Accelerator"] },
  { title: "Module 13 - Backup and Recovery", content: ["Backup Strategies", "AWS Backup"] },
  { title: "Module 14 - Course review and summary", content: ["Revision", "Final Q&A"] },
];

const CourseOutline = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleModule = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-100 py-12 sm:py-16 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-8 sm:mb-10">
          AWS Certified Solutions Architect Course Outline
        </h2>

        {/* Accordion */}
        <div className="space-y-3 sm:space-y-4">
          {modules.map((module, index) => (
            <div key={index} className="rounded-lg overflow-hidden shadow-md">

              {/* Header */}
              <button
                onClick={() => toggleModule(index)}
                className="w-full flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 text-left bg-gradient-to-r from-blue-600 to-sky-400 text-white"
              >
                <span className="font-semibold text-sm sm:text-base md:text-lg">
                  {module.title}
                </span>

                {activeIndex === index ? (
                  <Minus className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </button>

              {/* Content */}
              {activeIndex === index && (
                <div className="bg-white px-4 sm:px-6 py-3 sm:py-4 space-y-2 sm:space-y-3">
                  {module.content.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 sm:gap-3 border-b pb-2 last:border-b-0">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-yellow-500 rounded-full mt-2"></div>
                      <p className="text-gray-700 text-sm sm:text-base">{item}</p>
                    </div>
                  ))}
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CourseOutline;
