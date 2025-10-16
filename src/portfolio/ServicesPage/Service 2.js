import React from "react";
import ServiceImgBg from "../image/ServiceImgBg.png";
import ServiceImg2 from "../image/ServiceImg2.png";
import { Link } from "react-router-dom";

const solutions = [
  { title: "Custom Websites", description: "Unique, responsive websites built to match your brand" },
  { title: "E-commerce Solutions", description: "Secure online stores with seamless checkout." },
  { title: "Web Applications", description: "Interactive apps with strong backend functionality." },
  { title: "API Integration", description: "Smooth connection with third-party tools." },
  { title: "SEO-Friendly Development", description: "Optimized for performance and visibility." },
];

const Section2 = () => {
  return (
    <section className="relative bg-gradient-to-r from-[#EEF5FF] to-[#D3E0F3] py-24 px-4 md:px-24 rounded-xl">
      {/* Main Heading */}
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-4xl font-medium text-[#043678]">
          Solutions We Provide
        </h2>
      </div>

      {/* Image + Text Section */}
      <div className="flex flex-col md:flex-row md:gap-16 items-start">
        {/* Left Image */}
        <div className="md:w-1/2 relative flex justify-center md:justify-start">
          <div className="rounded-xl overflow-hidden w-full h-64 sm:h-96 md:h-[500px] lg:h-[550px] shadow-lg">
            <img
              src={ServiceImgBg}
              alt="Main web development"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <div className="absolute top-1/4 md:top-1/3 left-1/2 transform -translate-x-1/2 w-32 sm:w-44 md:w-64 h-32 sm:h-44 md:h-64 rounded-xl overflow-hidden shadow-xl transition-transform duration-500 hover:scale-105">
            <img
              src={ServiceImg2}
              alt="Secondary web development"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Right Text */}
        <div className="md:w-1/2 mt-12 md:mt-0" style={{ color: "#0B1D4D" }}>
          <h3 className="text-xl md:text-2xl font-semibold underline mb-6">
            Web Development
          </h3>
          <p className="text-base md:text-lg mb-8">
            Custom websites, e-commerce platforms, and web apps tailored to your goals with modern, scalable technologies.
          </p>

          <div className="space-y-6">
            {solutions.map((item, index) => (
              <div key={index} className="border-b border-[#5F858E] pb-2">
                <h4 className="text-sm font-medium text-[#575555]">{item.title}</h4>
                <p className="text-xs text-[#5F5F5F] mt-1">{item.description}</p>
              </div>
            ))}
          </div>

          <Link to="/project">
            <button className="mt-6 text-blue-600 underline text-sm font-medium hover:text-blue-800 transition-colors">
              Explore more
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Section2;
