import React from "react";
import Gimg1 from "../image/Gimg1.jpg";
import Gimg2 from "../image/Gimg2.png";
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

          {/* Blog 2 */}
          <div className="flex flex-col items-center rounded-lg p-6 shadow-sm hover:shadow-md transition">
            <img
              src={Gimg2}
              alt="Daily Go Launch"
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
            <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
              <p>22/08/2025</p>
            </div>
            <h3 className="text-lg font-semibold text-center mb-2">
              Daily Go Live — is all set to launch
            </h3>
            <p className="text-gray-600 text-sm text-center mb-3">
              Daily Go, a B2B wholesale platform, is preparing for its grand launch, connecting bulk buyers with suppliers across India.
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
