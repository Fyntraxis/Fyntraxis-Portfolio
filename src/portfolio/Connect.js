import React from "react";
import { Link } from "react-router-dom";

function Connect() {
  return (
    <div className="flex justify-center my-20 px-6">
      {/* The white box */}
      <div className="bg-white border border-blue-200 rounded-xl shadow-sm max-w-4xl w-full py-8 px-8 text-center">
        <h2 className="text-xl md:text-2xl font-medium text-blue-600 mb-8 tracking-wide">
          Ready to take your ideas to the next level?
        </h2>
        <a href="#">
          <button className="bg-gradient-to-r from-blue-600 to-blue-900 text-white font-semibold py-3 px-8 rounded-md hover:opacity-90 transition">
            Contact Us
          </button>
        </a>
      </div>
    </div>
  );
}

export default Connect;
