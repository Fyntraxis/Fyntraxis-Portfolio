import React, { useRef, useEffect, useState } from "react";
import ServiceImgBg from "../image/ServiceImgBg.png";
import ServiceImg5 from "../image/ServiceImg5.png"; // secondary image
import { Link } from "react-router-dom";

const brandingFeatures = [
  { title: "Logo Design", description: "Memorable and timeless brand marks." },
  { title: "Color Palette & Typography", description: "Defining your visual identity." },
  { title: "Brand Guidelines", description: "Consistent usage across all mediums." },
  { title: "Rebranding", description: "Fresh look for evolving businesses." },
];

const Service5 = () => {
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
    <section className="relative py-24 px-4 md:px-24 bg-gradient-to-r from-[#F9FAFB] to-[#EEF5FF]">
      <div className="flex flex-col-reverse md:flex-row md:gap-12 items-start">
        {/* Left Column - Text */}
        <div className="md:w-1/2 mt-6 md:mt-0" ref={textRef}>
          <h2 className="text-xl md:text-2xl font-semibold underline text-black mb-4">
            Creative Branding
          </h2>
          <p className="text-base md:text-lg text-black mb-6 max-w-lg">
            From logos to complete brand identities, we design brands that inspire and leave a lasting impression.
          </p>

          <div className="space-y-6">
            {brandingFeatures.map((item, index) => (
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

        {/* Right Column - Images */}
        <div className="md:w-1/2 relative">
          <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-xl overflow-hidden shadow-lg">
            {/* Main Image */}
            <img
              src={ServiceImgBg}
              alt="Branding Main"
              className="w-full h-full object-cover rounded-xl transform hover:scale-105 transition-transform duration-500"
            />

            {/* Secondary Image - small overlay */}
            <div className="absolute top-1/4 md:top-1/3 left-1/4 w-32 sm:w-40 md:w-56 lg:w-64 h-32 sm:h-40 md:h-56 lg:h-64 rounded-xl overflow-hidden border-4 border-[#AABFE2] shadow-xl transform hover:scale-110 transition-transform duration-500">
              <img
                src={ServiceImg5}
                alt="Branding Overlay"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Service5;
