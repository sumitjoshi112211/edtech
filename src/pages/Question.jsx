import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqData = [
  {
    question: "Which certification is best in AWS?",
    answer:
      "AWS Certified Solutions Architect – Associate, AWS Certified SysOps Administrator – Associate, AWS Certified Developer – Associate, AWS Certified Solutions Architect – Professional, and AWS Certified DevOps Engineer – Professional are popular choices.",
  },
  {
    question: "What is the highest salary in AWS?",
    answer:
      "AWS Solutions Architect roles may earn around ₹22 LPA in India and up to $190,673 per year in the US.",
  },
  {
    question: "Which career is best in AWS?",
    answer:
      "Popular AWS careers include Solutions Architect, SysOps Administrator, Developer, DevOps Engineer, and AWS Consultant.",
  },
  {
    question: "Is AWS jobs in demand?",
    answer:
      "Yes — demand for AWS skills is growing as more businesses migrate workloads to the cloud.",
  },
  {
    question: "Can I learn AWS without background?",
    answer:
      "Yes — start with the basics, practice regularly, and use online communities for help.",
  },
  {
    question: "Can a fresher do AWS certification?",
    answer:
      "Yes — AWS Certified Cloud Practitioner certification is entry-level and suitable for beginners.",
  },
  {
    question: "Is AWS certification permanent?",
    answer:
      "No — AWS certifications are valid for three years and require recertification.",
  },
  {
    question: "Who is the best Authorized AWS Training Partner in Bangalore?",
    answer:
      "CloudThat is a long-standing authorized AWS training partner headquartered in Bangalore.",
  },
  {
    question: "What are the prerequisites for the AWS training at CloudThat?",
    answer:
      "Basic familiarity with AWS services is recommended; specific prerequisites vary by course.",
  },
  {
    question: "How will AWS certification help my career?",
    answer:
      "AWS certification boosts your cloud skills, opens new job opportunities, and enhances credibility in the industry.",
  },
  {
    question: "Will I receive a certificate after completing AWS training?",
    answer:
      "Yes — training and certification certificates are provided upon successful completion.",
  },
  {
    question: "What is the cost of AWS training and certification?",
    answer:
      "Costs vary by course — visit the CloudThat site or contact them for current pricing.",
  },
  {
    question: "Can I get job assistance after training?",
    answer:
      "Many training programs offer job assistance after completing AWS certification training.",
  },
  {
    question: "Are there any prerequisites for AWS certification exams?",
    answer:
      "Experience and preparation help, though specific requirements vary by certification exam.",
  },
  {
    question: "How can I enroll in AWS courses at CloudThat?",
    answer:
      "Visit the AWS training offerings on CloudThat’s website and follow the registration process there.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (i) => {
    setActiveIndex(activeIndex === i ? null : i);
  };

  return (
    <section className="bg-[#f3f4f6] py-16 px-4">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqData.map((item, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden border">

              <button
                onClick={() => toggleFAQ(i)}
                className="w-full flex justify-between items-center px-6 py-4 text-left text-base sm:text-lg font-medium text-gray-800"
              >
                {item.question}

                <motion.span
                  animate={{ rotate: activeIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={20} />
                </motion.span>
              </button>

              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="px-6 pb-4 text-gray-700 text-sm sm:text-base"
                  >
                    {item.answer}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;
