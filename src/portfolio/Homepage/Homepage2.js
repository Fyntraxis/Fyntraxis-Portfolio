import React from "react";
import { BsArrowUpRight } from "react-icons/bs";
import Vision from "../image/Vision.jpg";
import { Link } from "react-router-dom";

const Homepage2 = () => {
  const services = [
    { title: "Web Application Development", action: "View Projects" },
    { title: "Poster & Graphic Design", action: "See Designs" },
    { title: "Social Media Management", action: "Grow Online" },
    { title: "Creative Branding Solutions", action: "Build Identity" },
  ];

  return (
    <div className="bg-[#EEF5FF] rounded-t-[60px] w-full max-w-[1287px] mx-auto p-4 sm:p-8 md:p-16">
      {/* Specialization Badge */}
      <div className="flex justify-center mb-4">
        <span className="border-b border-[#1769D7] text-[#1769D7] px-3 py-1 rounded-lg text-xs sm:text-sm font-medium">
          Specialization
        </span>
      </div>

      {/* Heading */}
      <h2 className="text-center text-xl sm:text-2xl md:text-3xl font-medium max-w-3xl mx-auto mb-12 px-2 sm:px-0">
        We turn visions into reality through design, development, branding, and digital innovation.
      </h2>

      {/* Image + Text */}
      <div className="bg-white border-2 border-gray-300 rounded-lg flex flex-col md:flex-row gap-4 md:gap-6 p-4 sm:p-6 mb-12">
        <img
          src={Vision}
          alt="Vision"
          className="w-full md:w-1/3 h-40 sm:h-48 md:h-52 object-cover rounded-md"
        />
        <div className="flex-1">
          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-600 mb-2">
            Vision
          </h3>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
            Our goal is to empower brands and creators to shine online, connect meaningfully with their audience, and leave a lasting impression.
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="space-y-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-400/70 pb-6 gap-4"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <button className="border-2 border-gray-600 rounded-lg px-3 py-1 text-[.65rem] sm:text-xs font-medium">
                <Link to="/project">{service.action}</Link>
              </button>
              <h4 className="text-lg sm:text-xl md:text-2xl font-medium">
                {service.title}
              </h4>
            </div>
            <Link to="/project" className="self-end sm:self-auto">
              <BsArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 hover:text-blue-600 transition" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Homepage2;
