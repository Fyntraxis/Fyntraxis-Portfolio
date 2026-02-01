import React from "react";
import { CiClock2 } from "react-icons/ci";
import Gimg1 from "../image/Gimg1.jpg";
import Gimg5 from "../image/Gimg5.JPEG";
import Gimg3 from "../image/Gimg3.jpg";
import Gimg6 from "../image/Gimg6.JPEG";

const galleryCards = [
  {
    img: Gimg1,
    date: "15/07/2025",
    title: "We visited Global Care Surgical Recently",
    desc: "We had an insightful meeting at Global Surgicals to discuss the upcoming launch of our website and strategies for growth. It was a great opportunity to align on our vision, explore new ideas, and strengthen our collaboration as we take the next steps toward expanding our online presence.",
    link: "globalcaresurgical.in",
  },
  {
    img: Gimg5,
    date: "22/08/2025",
    title: "Daily Go Live - is all set to launch",
    desc: "We are thrilled to announce that Daily Go will be launching very soon! Get ready for daily bulk deals at wholesale prices — making shopping smarter, faster, and more convenient. Stay tuned for the big reveal!",
    link: "dailygolive.in",
  },
  {
  img: Gimg3,
  date: "01/10/2025",
  title: "Visited Global Care Surgicals Warehouse",
  desc: "We had an engaging visit to the Global Care Surgicals warehouse to get a firsthand look at their inventory management, logistics, and operational workflows. It was an insightful experience that allowed us to understand their processes better, explore efficiency improvements, and strengthen our collaboration for future projects.",
  link: "globalcaresurgical.in",
  },
  {
  img: Gimg6, // add the image for admin panel launch
  date: "04/01/2025",
  title: "Admin Payment Portal for Daily Go is Live",
  desc: "We are excited to announce the successful launch of the Admin Payment & Management Portal for Daily Go. This new platform streamlines partner payments, transaction tracking, and operational management, ensuring better transparency, efficiency, and control. The portal is designed to support Daily Go’s growing ecosystem with secure and scalable backend management.",
  link: "adminpaymentdailygo.co.in",
  },
];

const Gallery1 = () => {
  return (
    <div className="relative min-h-screen bg-[#050B14] text-white flex flex-col items-center py-20 px-4 sm:px-6 md:px-12 space-y-20">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl font-medium text-center mb-12 mt-4">
        Inside Fyntraxis
      </h2>

      {/* Gallery Cards */}
      <div className="w-full max-w-6xl flex flex-col space-y-16">
        {galleryCards.map((card, i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-12"
          >
            {/* Image */}
            <div className="flex-shrink-0 w-full md:w-1/2 rounded-xl overflow-hidden shadow-lg">
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-72 md:h-80 object-cover rounded-xl transform hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Text */}
            <div className="md:w-1/2 text-left space-y-3">
              <h3 className="text-lg sm:text-xl font-normal text-blue-500">
                {card.title}
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                {card.desc}
              </p>

              {/* Visit Website */}
              <a
                href={`https://${card.link}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 font-medium text-sm sm:text-base hover:underline inline-block"
              >
                Visit Website
              </a>

              {/* Date */}
              <div className="flex items-center text-gray-400 text-sm mt-1">
                <CiClock2 className="mr-2" /> {card.date}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="flex justify-center w-full mt-20">
        <div className="max-w-5xl w-full py-8 text-center">
          <h2 className="text-xl sm:text-2xl font-medium text-blue-600 mb-6 tracking-wide">
            Ready to take your ideas to the next level?
          </h2>
          <a
            href="/contact"
            className="bg-gradient-to-r from-blue-600 to-blue-900 text-white font-semibold py-3 px-10 rounded-md hover:opacity-90 transition inline-block"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Gallery1;
