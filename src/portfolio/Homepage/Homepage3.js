import React from "react";
import { VscLightbulbSparkle } from "react-icons/vsc";
import { HiUsers } from "react-icons/hi2";
import { IoShieldCheckmark } from "react-icons/io5";
import { BsFillRocketTakeoffFill } from "react-icons/bs";
import Image2 from "../image/Image2.jpg";
import Image3 from "../image/Image3.png";
import Image4 from "../image/Image4.png";
import Image5 from "../image/Image5.png";
import Image6 from "../image/Image6.png";
import Image7 from "../image/Image7.png";
import Image8 from "../image/Image8.png";
import Image9 from "../image/Image9.png";
import Image10 from "../image/Image10.png";
import Image11 from "../image/Image11.png";
import Image12 from "../image/Image12.png";

const Homepage3 = () => {
  const logos = [Image3, Image4, Image5, Image6, Image7, Image8,Image9,Image10, Image11, Image12,];
  const features = [
    {
      title: "Tech + Creative Edge",
      desc: "Unique and impactful designs that stand out. Perfect balance of innovation and creativity",
      icon: <VscLightbulbSparkle className="w-6 h-6 text-blue-600" />,
    },
    {
      title: "Client-Centric",
      desc: "We listen, adapt, and deliver what you truly need. Every project starts with understanding your vision.",
      icon: <HiUsers className="w-6 h-6 text-blue-600" />,
    },
    {
      title: "Consistency",
      desc: "Quality and reliability in every project. We believe in delivering results you can count on every time.",
      icon: <IoShieldCheckmark className="w-6 h-6 text-blue-600" />,
    },
    {
      title: "Future-Ready",
      desc: "Modern, scalable, and trend-driven solutions. Technology and design evolve quickly, and so do we.",
      icon: <BsFillRocketTakeoffFill className="w-6 h-6 text-blue-600" />,
    },
  ];

  return (
    <div className="bg-white w-full max-w-[1287px] mx-auto p-4 sm:p-8 md:p-16">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row gap-8 items-center mb-16">
        <div className="flex-1 text-center md:text-left">
          <span className="text-xs font-semibold text-blue-600">What Sets Us Apart</span>
          <h2 className="text-xl sm:text-2xl font-medium mt-2 mb-4">
            Why Choose Fyntraxis – Crafting Experiences, Not Just Projects
          </h2>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
            Every solution we build is tailored to reflect your vision, connect
            with your audience, and create real value.
          </p>
        </div>
        <img
          src={Image2}
          alt="Teamwork"
          className="w-full md:w-1/2 h-64 sm:h-72 md:h-80 object-cover rounded-md"
        />
      </div>

      {/* Feature Cards */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-6 md:gap-4 mb-16 min-w-max">
          {features.map((f, i) => (
            <div
              key={i}
              className="cursor-pointer group bg-slate-100 rounded-md p-6 flex-shrink-0 w-64 sm:w-72 md:w-60 lg:w-64 flex flex-col items-center text-center 
                         transition-colors duration-300 hover:bg-blue-600"
            >
              <div className="bg-blue-100 w-12 h-12 flex items-center justify-center rounded-md mb-4 transition-colors duration-300 group-hover:bg-white">
                <div className="text-blue-600 group-hover:text-blue-600">{f.icon}</div>
              </div>

              <h3 className="font-semibold text-sm sm:text-base mb-2 text-gray-800 transition-colors duration-300 group-hover:text-white">
                {f.title}
              </h3>

              <p className="text-xs sm:text-sm leading-relaxed text-gray-600 transition-colors duration-300 group-hover:text-white">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Integration Section */}
      <div className="text-center max-w-5xl mx-auto">
        <span className="text-xs font-semibold text-blue-600">Integration</span>
        <h2 className="text-2xl sm:text-3xl font-medium mt-2 mb-4">
          Integrating Diverse Technologies for Smarter Solutions
        </h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
          We bring together the best of modern tools and platforms to build
          solutions that are efficient, scalable, and future-ready.
        </p>

        {/* Logos grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 justify-items-center items-center">
          {logos.map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt={`logo ${i + 1}`}
              className="w-24 sm:w-28 h-14 sm:h-18 object-contain"
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default Homepage3;
