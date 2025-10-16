import React, { useRef, useEffect, useState } from "react";
import ServiceImgBg from "../image/ServiceImgBg.png";
import ServiceImg3 from "../image/ServiceImg3.png";
import { Link } from "react-router-dom";

const uxDesignFeatures = [
  { title: "User-Centered Design", description: "Layouts designed with usability in mind." },
  { title: "Creative Graphics", description: "Posters, banners, and digital assets that pop." },
  { title: "Mobile-First UI", description: "Designs that adapt perfectly across devices." },
  { title: "Brand Consistency", description: "Cohesive design across all platforms." },
  { title: "Prototype & Wireframes", description: "Early visualization before development." },
];

const Service3 = () => {
  const textRef = useRef(null);
  const [textHeight, setTextHeight] = useState(0);

  useEffect(() => {
    if (textRef.current) setTextHeight(textRef.current.clientHeight);

    const handleResize = () => {
      if (textRef.current) setTextHeight(textRef.current.clientHeight);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="relative py-24 px-4 md:px-24 bg-gradient-to-r from-[#F9FAFB] to-[#EEF5FF] rounded-xl">
      <div className="flex flex-col-reverse md:flex-row md:gap-12 items-start">
        {/* Left Column - Text */}
        <div className="md:w-1/2 mt-6 md:mt-0" ref={textRef}>
          <h2 className="text-xl md:text-2xl font-semibold underline text-[#043678] mb-4">
            UI/UX & Graphic Design
          </h2>
          <p className="text-base md:text-lg text-[#0B1D4D] mb-6 max-w-lg">
            Intuitive interfaces and engaging visuals that enhance user experience and brand identity.
          </p>

          <div className="space-y-6">
            {uxDesignFeatures.map((item, index) => (
              <div key={index} className="border-b border-[#5F858E] pb-2">
                <h4 className="text-sm font-medium text-[#575555]">{item.title}</h4>
                <p className="text-xs text-[#5F5F5F] mt-1">{item.description}</p>
              </div>
            ))}
          </div>

          <Link to="/project">
            <button className="mt-6 text-blue-600 underline text-sm font-medium hover:text-blue-800 transition">
              Explore more
            </button>
          </Link>
        </div>

        {/* Right Column - Images */}
        <div className="md:w-1/2 relative">
          <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-xl overflow-hidden shadow-lg">
            {/* Main Image */}
            <img
              src={ServiceImgBg}
              alt="Main UX Design"
              className="w-full h-full object-cover rounded-xl transform hover:scale-105 transition-transform duration-500"
            />

            {/* Secondary Image - overlay */}
            <div className="absolute top-1/4 md:top-1/3 left-1/2 transform -translate-x-1/2 w-32 sm:w-40 md:w-56 lg:w-64 h-32 sm:h-40 md:h-56 lg:h-64 rounded-xl overflow-hidden border-4 border-[#AABFE2] shadow-xl hover:scale-110 transition-transform duration-500">
              <img
                src={ServiceImg3}
                alt="Secondary UX Design"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Service3;
