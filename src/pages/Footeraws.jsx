import React from "react";
import { ArrowLeft } from "lucide-react";

const Footer = () => {

  const scrollToHero = () => {
    const heroSection = document.getElementById("hero");
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0b1a2e] text-gray-300 py-14 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">
              Macky's Tech
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Empowering careers with cutting-edge technology education.
            </p>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">
              Programs
            </h3>
            <ul className="space-y-2">
              <li>Artificial Intelligence</li>
              <li>Web Development</li>
              <li>Cloud Computing</li>
              <li>Machine Learning</li>
              <li>AWS</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>Home</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-4">
              Contact Info
            </h3>
            <ul className="space-y-2">
              <li>Email: info@mackystech.in</li>
              <li>Phone: +91 8235910315</li>
              <li>Bhopal, India</li>
            </ul>
          </div>

        </div>

        {/* Back To Home Button */}
        <div className="flex justify-center mt-12">
          <button
            onClick={scrollToHero}
            className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-full transition"
          >
            <ArrowLeft size={18} />
            Back to Aws
          </button>
        </div>

        <hr className="my-10 border-gray-700" />

        <p className="text-center text-gray-500 text-sm">
          © 2024 Macky's Tech Ltd. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
