import React from "react";
import About1Img from "../image/About1Img.png";

const About1 = () => {
  return (
    <div className="relative w-full">
      {/* Headeing */}
      <div className="flex flex-col items-center justify-center text-center px-4 pt-16 sm:pt-20">
        <h1 className="text-2xl sm:text-3xl font-medium text-blue-700 mb-3 mt-8">
          About Fyntraxis
        </h1>
        <p className="text-black text-sm sm:text-base md:text-lg font-normal max-w-2xl">
          Turning Ideas into Impactful Digital Realities
        </p>
      </div>

      {/* BgImage */}
      <div
        className="relative w-full mt-10 sm:mt-12 rounded-lg bg-cover bg-center"
        style={{ backgroundImage: `url(${About1Img})`, minHeight: "350px" }}
      >
        {/* text on img */}
        <div className="absolute inset-0 bg-black/30 rounded-lg flex flex-col justify-center items-center px-4 py-8">
          <div className="inline-block border-b border-gray-600 text-white rounded-md px-6 py-2 mb-4">
            <h2 className="text-base sm:text-lg font-medium">Who We Are</h2>
          </div>
          <p className="text-gray-200 font-light text-center max-w-3xl text-xs sm:text-sm">
            We combine strategy, design, and technology to create solutions<br />
            tailored to your brand’s vision.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About1;
