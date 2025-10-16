import React, { useRef, useEffect, useState } from "react";
import ServiceImgBg from "../image/ServiceImgBg.png"; // main image
import ServiceImg6 from "../image/ServiceImg6.png"; // secondary overlay
import { Link } from "react-router-dom";

const hostingFeatures = [
  {
    title: "Secure Hosting",
    description: "Safe and stable environment for your website.",
  },
  {
    title: "Regular Updates",
    description: "Keeping software, plugins, and content up to date.",
  },
  {
    title: "Bug Fixing & Support",
    description: "Quick solutions to keep things running.",
  },
];

const Service6 = () => {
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
    <section className="relative py-24 px-4 md:px-24 bg-gradient-to-r from-[#EEF5FF] to-[#D3E0F3]">
      <div className="flex flex-col md:flex-row md:gap-12 items-start">
        {/* Left Image Column */}
        <div className="md:w-1/2 relative">
          <div className="rounded-xl overflow-hidden h-64 sm:h-80 md:h-96 lg:h-[500px] shadow-lg">
            <img
              src={ServiceImgBg}
              alt="Hosting Main"
              className="w-full h-full object-cover rounded-xl transform hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Overlay Secondary Image */}
          <div className="absolute top-1/4 md:top-1/3 left-1/4 w-32 sm:w-40 md:w-56 lg:w-64 h-32 sm:h-40 md:h-56 lg:h-64 rounded-xl overflow-hidden border-4 border-[#AABFE2] shadow-xl transform hover:scale-110 transition-transform duration-500">
            <img
              src={ServiceImg6}
              alt="Hosting Secondary"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Right Text Column */}
        <div className="md:w-1/2 mt-12 md:mt-0" ref={textRef}>
          <h3 className="text-xl md:text-2xl font-semibold underline mb-6">
            Hosting & Maintenance
          </h3>
          <p className="text-base md:text-lg text-black mb-8">
            Reliable hosting, updates, and support to keep your digital presence running smoothly.
          </p>

          <div className="space-y-6">
            {hostingFeatures.map((item, index) => (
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

export default Service6;
