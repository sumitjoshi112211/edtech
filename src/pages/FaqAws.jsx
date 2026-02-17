import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function AwsFaqSection() {
  const [activeIndex, setActiveIndex] = useState(2); // third one open by default

  const faqs = [
    {
      question:
        "Who should enroll for this AWS Solution Architect Associate certification training?",
      answer:
        "This certification is ideal for solution architects, cloud engineers, developers, and IT professionals who want to design distributed systems on AWS. It is also suitable for individuals preparing for AWS Associate-level certification."
    },
    {
      question: "What is the passing score for SAA-C03?",
      answer:
        "The AWS Certified Solutions Architect – Associate (SAA-C03) exam is scored on a scale of 100–1000. A minimum score of 720 is required to pass."
    },
    {
      question: "Is SAA-C03 exam difficult?",
      answer:
        "SAA-C03 exams are not too complex. However, you need strong conceptual clarity and hands-on practice. With structured preparation and practical exposure to AWS services, you can confidently clear the exam."
    },
    {
      question:
        "How long does it take to prepare for the AWS Certified Solution Architect Associate certification?",
      answer:
        "Preparation time depends on your experience level. On average, candidates take 6–8 weeks with consistent study and hands-on AWS practice."
    },
    {
      question:
        "What is the difference between SAA-C02 and SAA-C03?",
      answer:
        "SAA-C03 focuses more on modern AWS services, security, cost optimization, and updated architectural best practices compared to SAA-C02."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-gray-100 py-12 sm:py-16 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800 mb-8 sm:mb-10">
          FAQs on AWS Certified Solutions Architect – Associate
        </h2>

        {/* FAQ Container */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

          {faqs.map((faq, index) => (
            <div key={index} className="border-b last:border-none">

              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between text-left px-4 sm:px-6 py-4 sm:py-6 hover:bg-gray-50 transition"
              >
                <span className="text-base sm:text-lg md:text-xl font-medium text-gray-800">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition-transform duration-300 w-4 h-4 sm:w-5 sm:h-5 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Answer */}
              <div
                className={`px-4 sm:px-6 overflow-hidden transition-all duration-300 ${
                  activeIndex === index
                    ? "max-h-96 pb-4 sm:pb-6 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {faq.answer}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
