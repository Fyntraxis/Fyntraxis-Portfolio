import React from "react";
import { FaQuoteLeft } from "react-icons/fa";
// import { BsThreeDots } from "react-icons/bs";
import SocialMedia1 from "../image/SocialMedia1.jpeg"
import Image13 from "../image/Image13.png";
import Image18 from "../image/Image18.png";

const images = [Image18];

export default function Homepage5() {
  return (
    <section className="bg-white py-20 px-4 md:px-16 lg:px-32 text-center relative">
      {/* Header */}
      <div className="inline-block bg-blue-100 border-b-2 border-blue-300 rounded-md px-6 py-2 mb-6">
        <h2 className="text-blue-700 font-medium text-sm md:text-base">
          Our Testimonials
        </h2>
      </div>

      <p className="text-xl sm:text-2xl font-medium max-w-2xl mx-auto text-gray-800 mb-16">
        Feedback from the clients we’ve helped grow through design, development,
        and branding
      </p>

      {/* Testimonial Content */}
      <div className="flex flex-col md:flex-row gap-10 justify-center items-start">
        {/* Left Card */}
        <div className="bg-blue-50 rounded-md p-6 sm:p-10 flex flex-col justify-between shadow-sm relative w-full md:w-1/2">
          <FaQuoteLeft className="text-blue-600 text-4xl sm:text-5xl mb-4 sm:mb-6 mx-auto" />
          <p className="text-base sm:text-lg font-normal text-gray-900 leading-relaxed mb-6 sm:mb-10 line-clamp-6">
            “Working with Fyntraxis was seamless—they turned our vision into a
            stunning digital experience.”
          </p>

          <div className="flex flex-col items-center space-y-2">
            <img
              src={SocialMedia1}
              className="w-11 h-19 rounded-full object-cover border-2 border-white"
            />
            <p className="text-base font-medium text-black">Global Care Surgicals</p>
            <p className="text-sm text-gray-500">Team GLOBALCARESURGICALS</p>

            {/* <BsThreeDots className="text-blue-600 text-xl mt-2" /> */}
          </div>
        </div>

        {/* Right Card with background image and avatars */}
        <div className="relative w-full md:w-1/2 h-[300px] sm:h-[350px] md:h-[400px] rounded-md overflow-hidden">
          <img
            src={Image13}
            alt="Testimonials Background"
            className="w-full h-full object-cover rounded-md"
          />

          {/* Blue overlay box */}
          <div className="absolute bottom-0 right-0 bg-blue-700 w-[180px] sm:w-[200px] h-[180px] sm:h-[200px] p-4 sm:p-6 flex flex-col justify-center items-center rounded-tl-3xl">
            <p className="text-white font-medium text-center text-base sm:text-lg mb-2 sm:mb-4">
              Your Trust
            </p>
            {/* Horizontal scrollable avatars without scrollbar */}
            <div className="flex gap-2 overflow-x-auto w-full  justify-center scrollbar-hide">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="Client Logo"
                  className="w-15 h-15 sm:w-18 sm:h-18 rounded-full border-2 border-white object-cover flex-shrink-0"
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
