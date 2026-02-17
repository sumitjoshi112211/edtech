import React from "react";

const logos = [
  "https://i.ibb.co/WvLnX1Ht/amazoncloud.png",
  "https://i.ibb.co/Mkdpxybz/awscode.png",
  "https://i.ibb.co/hxGtNqrW/aws.png",
  "https://i.ibb.co/Vh52N18/dynamo.png",
];

const AwsToolsSlider = () => {
  return (
    <section className="bg-[#f5f5f5] py-16 overflow-hidden">

      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-center text-gray-800 mb-12">
        Master AWS Tools and Technologies
      </h2>

      <div className="relative w-full overflow-hidden">

        <div className="flex animate-marquee whitespace-nowrap items-center">

          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center 
                         min-w-[180px] sm:min-w-[220px] md:min-w-[260px] 
                         mx-6 sm:mx-8 md:mx-10"
            >
              <img
                src={logo}
                alt="aws-logo"
                className="h-16 sm:h-20 md:h-24 object-contain"
              />
            </div>
          ))}

        </div>
      </div>

      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .animate-marquee {
            animation: marquee 18s linear infinite;
          }
        `}
      </style>

    </section>
  );
};

export default AwsToolsSlider;
