import React from "react";
import { Clock, BarChart } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const CourseCard = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/aws-course-details");
  };

  return (
    <div className="flex justify-center px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        whileHover={{ y: -10 }}
        className="w-full max-w-sm sm:max-w-md lg:max-w-lg bg-white rounded-xl overflow-hidden border shadow-sm hover:shadow-xl transition-all duration-300"
      >
        {/* Featured Badge */}
        <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-3 py-1 rounded shadow-md">
          Featured
        </div>

        {/* Image */}
        <div className="overflow-hidden">
          <motion.img
            src="https://i.ibb.co/bMpq66CQ/coursebg.jpg"
            alt="AWS Course"
            className="w-full h-44 sm:h-52 lg:h-60 object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          <h2 className="text-base sm:text-lg lg:text-xl font-bold text-red-500 leading-snug">
            Architecting on AWS (AWS Certified Solutions Architect – Associate)
          </h2>

          <p className="text-gray-600 mt-3 text-sm sm:text-base">
            The Architecting on AWS (AWS Certified Solutions Architect - Associate)
            Course teaches candidates...
          </p>

          {/* Info */}
          <div className="flex items-center gap-6 mt-5 text-gray-700 text-sm sm:text-base">
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span>3 Days</span>
            </div>

            <div className="flex items-center gap-2">
              <BarChart size={18} />
              <span>Intermediate</span>
            </div>
          </div>

          <hr className="my-5" />

          {/* Reviews + Price */}
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-600">Reviews</p>
              <p className="text-red-500 font-medium text-sm">
                ★★★★☆ <span className="text-gray-700 ml-1">4 (2734)</span>
              </p>
            </div>

            <motion.p
              whileHover={{ scale: 1.1 }}
              className="text-xl sm:text-2xl font-bold text-black"
            >
              ₹29900
            </motion.p>
          </div>

          <hr className="my-5" />

          {/* Button */}
          <motion.button
            onClick={handleClick}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.03 }}
            className="w-full border border-red-400 text-red-500 py-2.5 rounded-full font-semibold text-sm sm:text-base hover:bg-red-50 transition-all duration-300"
          >
            View Course
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default CourseCard;
