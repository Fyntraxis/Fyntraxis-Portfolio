import React from "react";
import About2Img from "../image/About2Img.png";

function About2() {
  return (
    <section
      className="relative w-full bg-cover bg-center rounded-t-3xl py-20 px-4 sm:py-24 sm:px-8 md:px-12 lg:px-20 xl:px-24"
      style={{ backgroundImage: `url(${About2Img})` }} >
      {/* bg img*/}
      <div className="absolute inset-0 bg-black/40 rounded-t-3xl"></div>

      {/* cards */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-6xl mx-auto">
        {/* approach Card */}
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 sm:p-8 md:p-10 text-gray-200 shadow-lg hover:shadow-xl transition-all">
          <h3 className="font-semibold text-lg sm:text-xl md:text-2xl mb-3 underline">Our Approach</h3>
          <p className="text-sm sm:text-base md:text-base leading-relaxed">
            We don’t just work on projects—we build partnerships. Every solution is
            designed with strategy, innovation, and precision, ensuring long-term
            success for our clients.
          </p>
        </div>

        {/* mission Card */}
        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 sm:p-8 md:p-10 text-gray-200 shadow-lg hover:shadow-xl transition-all">
          <h3 className="font-semibold text-lg sm:text-xl md:text-2xl mb-3 underline">Our Mission</h3>
          <p className="text-sm sm:text-base md:text-base leading-relaxed">
            To empower businesses with creative digital solutions that connect,
            inspire, and grow.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About2;
