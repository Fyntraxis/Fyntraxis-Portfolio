import React, { useRef, useEffect, useState } from "react";
import ServiceImgBg from "../image/ServiceImgBg.png";
import ServiceImg5 from "../image/ServiceImg5.png";
import { Link } from "react-router-dom";

const socialMediaFeatures = [
  { title: "Content Planning", description: "Strategic scheduling of posts to maximize engagement." },
  { title: "Creative Design", description: "Visually compelling graphics, videos, and reels for your brand." },
  { title: "Community Management", description: "Engaging with followers and managing brand reputation." },
  { title: "Analytics & Insights", description: "Track performance to optimize campaigns effectively." },
  { title: "Paid Campaigns", description: "Targeted advertising to reach the right audience and grow ROI." },
];

const Service4 = () => {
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
    <section className="relative bg-gradient-to-r from-[#EEF5FF] to-[#D3E0F3] py-24 px-4 md:px-24 rounded-xl">
      <div className="flex flex-col md:flex-row md:gap-16 items-start">
        {/* Left Image Column */}
        <div className="md:w-1/2 relative">
          <div className="rounded-xl overflow-hidden h-64 sm:h-80 md:h-96 lg:h-[500px] shadow-lg">
            <img
              src={ServiceImgBg}
              alt="Social Media Handling Main"
              className="w-full h-full object-cover rounded-xl transform hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Overlay Secondary Image */}
          <div className="absolute top-1/4 md:top-1/3 left-1/2 transform -translate-x-1/2 w-32 sm:w-40 md:w-56 lg:w-64 h-32 sm:h-40 md:h-56 lg:h-64 rounded-xl overflow-hidden border-4 border-[#AABFE2] shadow-xl hover:scale-110 transition-transform duration-500">
            <img
              src={ServiceImg5}
              alt="Social Media Secondary"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Right Content Column */}
        <div className="md:w-1/2 mt-12 md:mt-0" ref={textRef}>
          <h3 className="text-xl md:text-2xl font-semibold underline text-[#043678] mb-6">
            Social Media Handling
          </h3>
          <p className="text-base md:text-lg text-[#0B1D4D] mb-8">
            End-to-end social media management to grow your online presence, engage your audience, and strengthen your brand image across all platforms.
          </p>

          {/* Feature List */}
          <div className="space-y-6">
            {socialMediaFeatures.map((item, index) => (
              <div key={index} className="border-b border-[#5F858E] pb-2">
                <h4 className="text-sm font-medium text-[#575555]">{item.title}</h4>
                <p className="text-xs text-[#5F5F5F] mt-1">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Explore More */}
          <Link to="/project">
            <button className="mt-6 text-blue-600 underline text-sm font-medium hover:text-blue-800 transition">
              Explore more
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Service4;
