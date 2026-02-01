import React from "react";
import Heroimg1 from "../image/Heroimg1.png";
import Heroimg2 from "../image/Heroimg2.png";
import Heroimg3 from "../image/Heroimg3.png";
import Heroimg4 from "../image/Heroimg4.png";
import Heroimg5 from "../image/Heroimg5.png";
import Vedio1 from "../image/Vedio1.mp4";
import { Link } from "react-router-dom";

const Hero1 = () => {
  return (
    <section
      className="relative w-full min-h-[90vh] flex flex-col items-center justify-center text-white overflow-hidden px-4 sm:px-8 md:px-16 lg:px-32 py-16 md:py-32"
      style={{
        background:
          "radial-gradient(69.62% 52.71% at 54.22% 122.72%, #215DB9 39.9%, #1b4e9d 82.7%, #090909 100%)",
      }}
    >
      {/* Title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[80px] font-medium text-center leading-tight max-w-[800px] mt-20 md:mt-10 lg:mt-16">
        Your Vision <br /> Our Innovation
      </h1>

      {/* Subtitle & Button */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mt-6 md:mt-10 text-center md:text-left">
        <p className="text-xs sm:text-sm md:text-base max-w-[400px]">
          A student-led creative studio crafting websites, designs, and digital
          identities with passion.
        </p>
        <Link to="/project">
          <button
            aria-label="Explore our projects"
            className="bg-[#0056D3] hover:bg-[#0040a5] px-5 sm:px-6 py-2 sm:py-3 rounded-lg font-medium text-sm sm:text-base transition"
          >
            Explore Our Projects
          </button>
        </Link>
      </div>

      {/* Bottom Content */}
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-[1600px] xl:max-w-[1800px] 2xl:max-w-[2000px] mt-12 md:mt-16 gap-6 md:gap-12 px-4">
        {/* Left Card */}
        <div className="border border-white/60 rounded-md p-4 sm:p-6 w-[220px] sm:w-[260px] md:w-[300px] text-center flex flex-col items-center">
          <h3 className="text-sm sm:text-base font-medium mb-4">
            Build, Design, Aspire
          </h3>

          {/* Overlapping Profile Images */}
          <div className="flex item-center justify-center gap-3">
            {[Heroimg1,Heroimg2,Heroimg3,Heroimg4,Heroimg5].map((img, i) => (
              <img
                key={i}
                src={img}
                alt={'team-${i}'}
                className="w-8 sm:w-10 h-8 sm:h-10 rounded-full object-cover block "
              />
            ))}
          </div>
        </div>

        {/* Video */}
        <div className="w-[180px] sm:w-[240px] md:w-[300px] lg:w-[340px] xl:w-[380px] aspect-video bg-black rounded-lg overflow-hidden flex items-center justify-center">
          <video
            src={Vedio1}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero1;
