import React from "react";

const AwsMasteryPass = () => {
  return (
    <section className="bg-[#f3f4f6] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              AWS Mastery Pass
            </h1>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Master the AWS Platform with Unlimited Access to AWS Courses from
              the Basics to Expert Level Certification
            </p>

            <p className="text-gray-600 mb-6 leading-relaxed">
              The AWS Mastery Pass is your one-way ticket to master the most
              popular cloud platform in the easiest and most economical manner.
              Get unlimited access to 35+ online AWS training courses crafted by
              certified cloud training experts for a whole year!
            </p>

            <p className="text-gray-700 font-medium leading-relaxed">
              The pricing shown is based on the IST time zone. For international
              pricing, time zone information, or any other queries, please reach
              out to us at +1 855 558 8830 or email us at sales@cloudthat.com
            </p>
          </div>

          {/* RIGHT IMAGE SECTION */}
          <div className="relative w-full">

            <img
              src="https://i.ibb.co/s9ZfChfD/awspath.png"
              alt="AWS Mastery"
              className="w-full h-[300px] sm:h-[380px] md:h-[450px] lg:h-[500px] object-cover rounded-lg"
            />

            {/* Bottom Pricing Strip */}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-r from-blue-700 to-teal-500 text-white p-4 md:p-6 rounded-b-lg">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 text-sm sm:text-base md:text-lg font-medium">

                <div>
                  One Pass Access to 35+ AWS Courses
                </div>

                <div>
                  INR 114900/- Only
                </div>

                <div>
                  *No Cost EMI starts at INR 4,999
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AwsMasteryPass;
