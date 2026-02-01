import React from "react";
import GlobalCare from "../image/GlobalCare.png";
import DailyGo from "../image/DailyGo.png";
import HeartBridge from "../image/HeartBridge.png";
import Fruits from "../image/Fruits.png";
import HanishPortfolio from "../image/HanishPortfolio.png";
import Swani from "../image/Swani.png";
import Gimg6 from "../image/Gimg6.JPEG";

const projects = [
  {
    title: "Global Care Surgical – Corporate Website",
    img: GlobalCare,
    desc: "Global Care Surgicals, India's leading provider of surgical products and modular OT solutions. Empowering safer surgeries through precision instruments and modern OT systems. Developed a modern, responsive web application to showcase their products and services digitally.",
    link: "globalcaresurgical.in",
    time: "3 months 2025",
  },
  {
  title: "Daily Go – Admin Payment & Management Portal",
  img: Gimg6, // add relevant project image
  desc: "Admin Payment Daily Go is a secure and scalable management portal developed to handle partner payments, transaction tracking, and operational workflows for Daily Go. The platform ensures transparency, efficiency, and smooth financial operations through a centralized admin dashboard.",
  link: "adminpaymentdailygo.co.in",
  time: "2 months · 2025",
  },

  {
    title: "Daily Go Live - Marketplace Website",
    img: DailyGo,
    desc: "Daily Go Live is a B2B wholesale platform connecting businesses with trusted suppliers. Retailers, distributors, and organizations can explore products and purchase them in bulk at competitive prices. Focused on usability, speed, and smooth transactions.",
    link: "dailygolive.in",
    time: "3 months 2025",
  },
  {
    title: "HeartBridge - A Charity Page",
    img: HeartBridge,
    desc: "HeartBridge is a MERN stack charity platform connecting users with trusts and NGOs. Users can explore causes and contribute directly, making giving simple and transparent. Features include donation tracking and project updates.",
    link: "heartbridge.in",
    time: "3 months 2025",
  },
  {
    title: "366 Days Fruits - E-commerce Website",
    img: Fruits,
    desc: "366DaysFruit connects fruit suppliers with retailers through a B2B web platform built on MERN stack. Streamlines buying and selling fresh produce, ensuring quality, timely deliveries, and smooth payment processing.",
    link: "366daysfruit.com",
    time: "3 months 2025",
  },
  {
    title: "Hanish Portfolio – Personal Portfolio",
    img: HanishPortfolio,
    desc: "Hanish Portfolio showcases his skills, projects, and expertise in full-stack development. The site is fully responsive, clean, and interactive, highlighting real-world projects and professional experiences.",
    link: "hanishprofile.in",
    time: "2 months 2025",
  },
  {
    title: "Swini AI – Responsive AI Chatbot",
    img: Swani,
    desc: "Swini AI is an AI chatbot built with the Gemini Flash model. It provides real-time, intelligent conversations and demonstrates AI integration into web applications. Fully responsive and interactive for user engagement.",
    link: "https://hanish0310.github.io/Gemini-AI-ChatBot/",
    time: "2 months 2025",
  },
];

const Project2 = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-10 px-4 sm:px-8 lg:px-16">
      {projects.map((proj, index) => (
        <div
          key={index}
          className="flex flex-col bg-white rounded-xl shadow-lg overflow-hidden"
        >
          {/* Image */}
          <div className="w-full">
            <img
              src={proj.img}
              alt={proj.title}
              className="w-full h-48 sm:h-64 object-cover"
            />
          </div>

          {/* Text */}
          <div className="p-4 md:p-6">
            <h2 className="text-base sm:text-lg text-blue-800 font-medium mb-2">
              {proj.title}
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed text-sm sm:text-base">
              {proj.desc}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`https://${proj.link}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline text-sm font-medium"
              >
                Visit Website
              </a>
              <span className="text-gray-500 text-xs">{proj.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Project2;
