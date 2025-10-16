import React from "react";
import { CiClock2 } from "react-icons/ci";
import Gimg1 from "../image/Gimg1.jpg";
import Image14 from "../image/Image14.png";
import Image15 from "../image/Image15.png";
import Image16 from "../image/Image16.png";
import { Link } from "react-router-dom";

export default function Homepage6() {
  const faqs = [
    {
      img: Image15,
      question: "Why should I choose Fyntraxis for my project?",
      answer:
        "Because we blend creativity with technology to deliver designs and solutions that truly stand out.",
    },
    {
      img: Image14,
      question: "How do you approach design work?",
      answer:
        "At Fyntraxis, we blend creativity with strategy, turning ideas into visually impactful designs that resonate with your audience.",
    },
    {
      img: Image16,
      question: "Can you help grow my brand online?",
      answer:
        "Absolutely! At Fyntraxis, we help grow your brand online through creative design, engaging social media, and smart digital strategies that reach the right audience.",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-20 px-4 md:px-16 lg:px-32">
      <div className="flex flex-col md:flex-row gap-16">
        {/* Left Section - Latest Insights */}
        <div className="flex-1">
          <h2 className="text-blue-600 font-medium text-xl mb-8 text-center md:text-left">
            Latest Insights & Stories
          </h2>

          <div className="bg-white shadow-md rounded-md overflow-hidden">
            <img
              src={Gimg1}
              alt="Global Care Visit"
              className="w-full h-64 md:h-80 object-cover"
            />

            <div className="p-4 md:p-6">
              <p className="flex items-center text-gray-500 text-xs md:text-sm mb-2">
                <CiClock2 className="mr-2 text-gray-400" /> 22/08/2025
              </p>
              <h3 className="text-base md:text-lg font-medium text-gray-900 mb-2">
                We visited Global Care Surgicals Recently
              </h3>
              <p className="text-sm md:text-base text-gray-600 mb-4 line-clamp-5">
                We had an insightful meeting at Global Surgicals to discuss the upcoming launch of our website and strategies for growth. It was a great opportunity to align on our vision, explore new ideas, and strengthen our collaboration as we take the next steps toward expanding our online presence.
              </p>
              <button className="text-blue-600 font-base hover:underline">
                <Link to="/gallery">View more →</Link>
              </button>
            </div>
          </div>
        </div>

        {/* Right Section - FAQs */}
        <div className="flex-1 flex flex-col gap-6">
          <h2 className="text-blue-600 font-medium text-xl mb-6 text-center md:text-left">
            We Got You an Answer
          </h2>

          {faqs.map((faq, index) => (
            <div key={index} className="flex flex-col sm:flex-row gap-4 bg-gray-50 p-4 rounded-md shadow-sm">
              <img
                src={faq.img}
                alt="FAQ Image"
                className="w-full sm:w-28 h-40 sm:h-24 rounded-md object-cover flex-shrink-0"
              />
              <div>
                <h3 className="text-black font-medium text-base mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed line-clamp-4 md:line-clamp-5">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
