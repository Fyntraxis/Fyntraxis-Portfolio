import React from "react";
import { Link } from "react-router-dom";
import ServiceImg1 from "../image/ServiceImg1.png";

const Service1 = () => {
  return (
    <section
      className="relative w-full md:min-h-[741px] min-h-[600px] bg-cover bg-center flex flex-col justify-center items-center text-white overflow-hidden"
      style={{ backgroundImage: `url(${ServiceImg1})` }}>
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Text */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-2xl md:text-3xl font-normal mb-4">
          Solutions That Drive Growth
        </h1>

        <p className="max-w-xl mx-lg text-base md:text-sm mb-6 leading-relaxed">
          We deliver creative and technology-driven solutions to help businesses
          stand out. From design to development, we provide everything you need
          to build a strong digital presence.
        </p>

        <Link to="/project">
          <button className="bg-[#0056D3] hover:bg-[#0040a3] text-white font-medium text-sm px-6 py-3 rounded-lg transition">
            Explore Our Projects
          </button>
        </Link>
      </div>

      {/* MovingLabels */}
      <div className="absolute bottom-8 w-full overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[
            "Web Application",
            "Web Hosting",
            "Graphic Designing",
            "Social Media Handling",
            "Creative Branding Solutions",
          ].map((service, idx) => (
            <span key={idx} className="mx-6 text-base md:text-lg font-normal">
              {service}
            </span>
          ))}

          {/* Duplicate of it */}
          {[
            "Web Application",
            "Web Hosting",
            "Graphic Designing",
            "Social Media Handling",
            "Creative Branding Solutions",
          ].map((service, idx) => (
            <span key={`dup-${idx}`} className="mx-6 text-base md:text-lg font-normal">
              {service}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service1;
