import React, { useRef } from "react";
import GlobalCare from "../image/GlobalCare.png";
import DailyGo from "../image/DailyGo.png";
import Fruits from "../image/Fruits.png";
import HanishPortfolio from "../image/HanishPortfolio.png";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const projects = [
  {
    img: GlobalCare,
    title: "Global Care Surgicals - Corporate Website",
    desc: "A professional corporate website crafted for a healthcare solutions provider, highlighting their expertise in surgical equipment and turnkey projects.",
    link: "https://globalcaresurgical.in",
  },
  {
    img: DailyGo,
    title: "Daily Go Live - Marketplace Website",
    desc: "A smart bulk deals marketplace that connects customers with daily essentials at wholesale prices through a user-friendly platform.",
    link: "https://dailygolive.in",
  },
  {
    img: Fruits,
    title: "366 Days Fruits - E-commerce Website",
    desc: "A vibrant e-commerce platform built for a fresh fruit brand, offering a seamless online shopping experience with a modern, clean design.",
    link: "https://366daysfruit.com",
  },
  {
    img: HanishPortfolio,
    title: "Portfolio - Personal Portfolio Website",
    desc: "A personal portfolio website designed to reflect individuality and professionalism, with a minimal yet impactful layout.",
    link: "https://hanishprofile.in",
  },
];

const Homepage4 = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-gradient-to-b from-[#031738] via-[#11376c] to-[#090909] rounded-t-[60px] py-16 px-4 sm:px-10 md:px-16 lg:px-24 xl:px-32">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="text-sm text-gray-400 mb-2">A Glimpse Into Our Latest Work</p>
        <h2 className="text-sm sm:text-lg md:text-xl font-normal text-white leading-snug">
          Take a peek at how we transform ideas into digital experiences.
          From creative designs to robust web applications, here’s what we’ve been up to recently:
        </h2>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-white rounded-md shadow hover:shadow-lg transition flex flex-col p-4"
          >
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-40 sm:h-48 md:h-44 lg:h-48 object-cover rounded"
            />
            <h3 className="text-sm sm:text-base font-bold text-center mt-4">{p.title}</h3>
            <p className="text-gray-600 text-xs sm:text-sm mt-2 flex-grow line-clamp-4">
              {p.desc}
            </p>
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="text-blue-500 underline text-xs mt-4 text-center truncate"
              title={p.link}
            >
              {p.link.replace("https://", "")}
            </a>
          </div>
        ))}
      </div>

      {/* View All */}
      <div className="text-center mt-10">
        <button className="px-6 py-2  text-blue-300 hover:bg-blue-400 hover:text-white transition">
          <Link to="/project">View All</Link>
        </button>
      </div>
    </section>

  );
};

export default Homepage4;
