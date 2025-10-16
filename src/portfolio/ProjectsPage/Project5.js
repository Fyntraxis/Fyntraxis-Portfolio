import React, { useState, useEffect } from "react";
import SocialMedia1 from "../image/SocialMedia1.jpeg";
import Gimg2 from "../image/Gimg2.png";

const socialProjects = [
  {
    img: SocialMedia1,
    title: "Global Care Surgicals",
    desc: `Managed official social media accounts to boost online presence. Created and scheduled posts highlighting products, services, and healthcare awareness. Designed engaging graphics and captions aligned with brand identity. Monitored insights to optimize content strategy.`,
    link: "https://www.instagram.com/globalcaresurgicals?igsh=NTUydDN0dDVzMjRv",
  },
  {
    img: Gimg2,
    title: "Daily Go Live",
    desc: `Managed Daily Go Live’s social media presence, creating posts, reels, and stories across Instagram. Optimized campaigns using analytics to increase engagement and strengthen the digital footprint.`,
    link: "https://www.instagram.com/fyntraxis?igsh=NXl3Nm14NHE4ZmFl",
  },
];

const Project5 = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextProject = () => {
    setActiveIndex((prev) => (prev === socialProjects.length - 1 ? 0 : prev + 1));
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev === 0 ? socialProjects.length - 1 : prev - 1));
  };

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextProject();
    }, 5000); // change time as needed (5000ms = 5s)

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <section className="w-full flex flex-col items-center py-12 px-4 md:px-12">
      <div className="relative w-full max-w-6xl flex flex-col md:flex-row items-center p-6 md:p-10 transition-all duration-300 gap-6">
        {/* Image */}
        <div className="flex-shrink-0 w-40 h-40 md:w-48 md:h-48 mx-auto md:mx-0 mb-4 md:mb-0 transform transition-transform duration-300 hover:scale-105">
          <img
            src={socialProjects[activeIndex].img}
            alt={socialProjects[activeIndex].title}
            className="w-full h-full object-cover rounded-full border-2 border-gray-300 shadow-md"
          />
        </div>

        {/* Text */}
        <div className="flex-1 md:pl-8 text-center md:text-left">
          <h3 className="text-lg md:text-xl font-medium text-blue-700 mb-3">
            {socialProjects[activeIndex].title}
          </h3>
          <p className="text-gray-700 mb-4 text-sm md:text-base leading-relaxed">
            {socialProjects[activeIndex].desc}
          </p>
          <a
            href={socialProjects[activeIndex].link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 font-normal text-sm hover:underline hover:text-blue-700 transition-colors"
          >
            Visit Social Media
          </a>
        </div>

        {/* Arrows */}
        <button
          onClick={prevProject}
          aria-label="Previous Project"
          className="absolute left-2 md:left-[-2rem] top-1/2 transform -translate-y-1/2 bg-blue-400 text-white p-3 rounded-full hover:bg-blue-600 transition shadow-md"
        >
          &lt;
        </button>

        <button
          onClick={nextProject}
          aria-label="Next Project"
          className="absolute right-2 md:right-[-2rem] top-1/2 transform -translate-y-1/2 bg-blue-400 text-white p-3 rounded-full hover:bg-blue-600 transition shadow-md"
        >
          &gt;
        </button>
      </div>
    </section>
  );
};

export default Project5;
