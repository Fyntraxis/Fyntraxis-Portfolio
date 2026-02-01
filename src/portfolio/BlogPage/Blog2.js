import React from "react";
import Gimg1 from "../image/Gimg1.jpg";
// import Gimg2 from "../image/Gimg2.png";
import Gimg6 from "../image/Gimg6.JPEG";
import FlowoLogo from "../image/FlowoLogo.jpg";
import { Link } from "react-router-dom";

const Blog2 = () => {
  return (
    <div className="relative bg-white  rounded-t-[60px] py-[3rem] px-6 md:px-16 lg:px-32">
      {/* Section Heading */}
      <h2 className="text-xl md:text-2xl font-medium text-[#0156D5] text-center mb-[2rem]">
        Behind the Scenes
      </h2>

      {/* Blog Cards Container */}
      <div className=" rounded-xl  ">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Blog 2 */}
          {/* Blog – Daily Go Admin Portal Launch */}
          <div className="flex flex-col items-center rounded-lg p-6 shadow-sm hover:shadow-md transition">
            <img
              src={Gimg6}
              alt="Daily Go Admin Payment Portal Launch"
              className="w-full h-64 object-cover rounded-lg mb-4"
            />

            <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
              <p>01/10/2025</p>
            </div>

            <h3 className="text-lg font-semibold text-center mb-2">
              Daily Go Admin Payment Portal is Live
            </h3>

            <p className="text-gray-600 text-sm text-center mb-3">
              We successfully launched the Admin Payment & Management Portal for Daily Go, designed to simplify payment tracking, partner management, and operational workflows with improved efficiency and transparency.
            </p>

            {/*
            <Link to="/gallery" className="text-[#0D6BE8] font-medium hover:underline">
              View more →
            </Link>
            */}
          </div>

          {/* Blog – Flowo Website Launch */}
          <div className="flex flex-col items-center rounded-lg p-6 shadow-sm hover:shadow-md transition">
            <img
              src={FlowoLogo}
              alt="Flowo Website Launch"
              className="w-full h-64 object-cover rounded-lg mb-4"
            />

            <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
              <p>01/01/2025</p>
            </div>

            <h3 className="text-lg font-semibold text-center mb-2">
              Flowo.in Officially Launching
            </h3>

            <p className="text-gray-600 text-sm text-center mb-3">
              We are excited to announce that we are launching soon , the website of Flowo, a lifestyle clothing brand focused on comfort, calm aesthetics, and effortless everyday wear. We promise that the website delivers a smooth shopping experience with a clean design that reflects the brand’s minimal and modern identity.
            </p>

            {/*
            <Link to="/blogs/flowo-launch" className="text-[#0D6BE8] font-medium hover:underline">
              View more →
            </Link>
            */}
          </div>

          {/* Blog 1 */}
          <div className="flex flex-col items-center rounded-lg p-6 shadow-sm hover:shadow-md transition">
            <img
              src={Gimg1}
              alt="Visit to Global Care Surgicals"
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
            <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
              <p>22/08/2025</p>
            </div>
            <h3 className="text-lg font-semibold text-center mb-2">
              We visited Global Care Surgicals Recently
            </h3>
            <p className="text-gray-600 text-sm text-center mb-3">
              Had a meeting with their team discussing new strategies and upcoming collaboration opportunities.
            </p>
            {/* <Link to="/gallery" className="text-[#0D6BE8] font-medium hover:underline">
              View more →
            </Link> */}
          </div>

          

        </div>
      </div>

      {/* Call-to-Action */}
      <div className="flex justify-center my-20 px-6">
        <div className="rounded-xl max-w-6xl w-full py-8 px-8 text-center">
          <h2 className="text-xl md:text-2xl font-medium text-blue-600 mb-8 tracking-wide">
            Ready to take your ideas to the next level?
          </h2>
          <Link to="/contact">
            <button className="bg-gradient-to-r from-blue-600 to-blue-900 text-white font-semibold py-3 px-8 rounded-md hover:opacity-90 transition">
              Contact Us
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Blog2;
