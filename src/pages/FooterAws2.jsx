import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Footer = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // 👈 Goes back to previous page
  };

  return (
    <footer className="bg-[#0b2239] text-gray-300 pt-10 sm:pt-12 md:pt-14 pb-6 sm:pb-8 px-4 sm:px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10">

          {/* Company Info */}
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">
              Macky's Tech
            </h3>
            <p className="text-gray-400 leading-6 text-sm sm:text-base">
              Empowering careers with cutting-edge technology education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
              <li className="hover:text-white transition cursor-pointer">
                Home
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Contact
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4">
              Contact Info
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
              <li>Email: info@mackystech.in</li>
              <li>Phone: +91 8235910315</li>
              <li>Bhopal, India</li>
            </ul>
          </div>

        </div>

        {/* Back Button Center */}
        <div className="flex justify-center my-8 sm:my-10 md:my-12">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 bg-gray-600 hover:bg-gray-500 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition duration-300 text-sm sm:text-base"
          >
            <ArrowLeft size={16} className="sm:w-4 sm:h-4" />
            Back to Aws
          </button>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mb-4 sm:mb-6"></div>

        {/* Bottom */}
        <div className="text-center text-xs sm:text-sm text-gray-500">
          © 2024 Macky's Tech Ltd. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
