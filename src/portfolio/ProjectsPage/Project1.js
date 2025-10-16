import React from "react";
import ProjectImg1 from "../image/ProjectImg1.png";
import ProjectImg2 from "../image/ProjectImg2.png";
import HeroImage from "../image/HeroImage.png";
import { Link } from "react-router-dom";

const Project1 = () => {
  return (
    <section className="relative bg-gradient-to-r from-[#D3E0F3] to-[#C6D4F5] py-16 md:py-24 px-4 md:px-24 rounded-b-[60px]">
      <div className="flex flex-col md:flex-row md:gap-12 items-center pt-8 md:items-start">
        {/* Left Column */}
        <div className="md:w-1/2 space-y-6 text-center md:text-left px-4 md:px-0 mt-8">
          <p className="text-sm md:text-base font-medium text-gray-500">Projects</p>
          <h2 className="text-3xl md:text-5xl font-semibold text-[#0156D5] leading-snug">
            Transforming <span className="text-gray-500">Concepts</span> into Digital Realities
          </h2>
          <p className="text-sm md:text-base text-[#726B6B]">
            From web apps to branding, Fyntraxis turns ideas into engaging digital experiences.
            Explore how we blend design and technology to bring visions to life.
          </p>
          <button className="mt-4 bg-[#0056D3] text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300">
            <Link to="/contact">Contact Us</Link>
          </button>
        </div>

        {/* Right Column */}
        <div className="md:w-1/2 relative mt-8 md:mt-0 flex flex-col gap-4 justify-end w-full">
          {/* Top rectangle */}
          <div className="w-full aspect-[16/9] rounded-t-3xl overflow-hidden">
            <img
              src={HeroImage}
              alt="Hero Project"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom images */}
          <div className="flex gap-4 w-full">
            <div
              className="w-1/2 aspect-[4/3] rounded-bl-3xl bg-cover bg-center"
              style={{ backgroundImage: `url(${ProjectImg1})` }}
            ></div>
            <div
              className="w-1/2 aspect-[4/3] rounded-br-3xl bg-cover bg-center border border-b-gray-500"
              style={{ backgroundImage: `url(${ProjectImg2})` }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project1;
