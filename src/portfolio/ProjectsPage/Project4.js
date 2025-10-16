import React, { useRef, useState, useEffect } from "react";
import Poster1 from "../image/Posters/Poster1.png";
import Poster2 from "../image/Posters/Poster2.png";
import Poster3 from "../image/Posters/Poster3.png";
import Poster4 from "../image/Posters/Poster4.png";
import Poster5 from "../image/Posters/Poster5.png";
import Poster6 from "../image/Posters/Poster6.png";
import Poster7 from "../image/Posters/Poster7.png";
import Poster8 from "../image/Posters/Poster8.png";
import Poster9 from "../image/Posters/Poster9.png";
import Poster10 from "../image/Posters/Poster10.png";
import Poster11 from "../image/Posters/Poster11.png";
import Poster12 from "../image/Posters/Poster12.png";
import Poster13 from "../image/Posters/Poster13.png";
import Poster14 from "../image/Posters/Poster14.png";
import Poster15 from "../image/Posters/Poster15.png";
import Poster16 from "../image/Posters/Poster16.png";
import Poster17 from "../image/Posters/Poster17.png";
import Poster18 from "../image/Posters/Poster18.png";
import Poster19 from "../image/Posters/Poster19.png";
import Poster20 from "../image/Posters/Poster20.png";
import Poster21 from "../image/Posters/Poster21.png";
import Poster22 from "../image/Posters/Poster22.png";
import Poster23 from "../image/Posters/Poster23.png";
import Poster24 from "../image/Posters/Poster24.png";
import Poster25 from "../image/Posters/Poster25.png";
import Poster26 from "../image/Posters/Poster26.png";

const posters = [
  Poster1, Poster2, Poster3, Poster4, Poster5, Poster6, Poster7, Poster8, Poster9, Poster10,
  Poster11, Poster12, Poster13, Poster14, Poster15, Poster16, Poster17, Poster18, Poster19, Poster20,
  Poster21, Poster22, Poster23, Poster24, Poster25, Poster26
].map(img => ({ img }));


const Project4 = () => {
  const scrollRef = useRef(null);
  const [centerIndex, setCenterIndex] = useState(0);

  const handleScroll = () => {
    const container = scrollRef.current;
    const scrollLeft = container.scrollLeft;
    const containerWidth = container.offsetWidth;
    const children = Array.from(container.children);
    let closestIndex = 0;
    let closestDistance = Infinity;

    children.forEach((child, index) => {
      const childCenter =
        child.offsetLeft + child.offsetWidth / 2 - scrollLeft;
      const distance = Math.abs(containerWidth / 2 - childCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setCenterIndex(closestIndex);
  };

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = container.offsetWidth / 1.5;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const container = scrollRef.current;
    container.addEventListener("scroll", handleScroll);
    handleScroll(); // initial highlight
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="w-full py-12 px-4 md:px-12">
      <div className="relative">
        {/* Carousel Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth px-4 md:px-8"
        >
          {posters.map((poster, index) => {
            const isCenter = index === centerIndex;
            return (
              <div
                key={index}
                className={`flex-shrink-0 w-[80%] sm:w-[45%] md:w-[32%] lg:w-[28%] transform transition-all duration-500 ease-out rounded-2xl overflow-hidden ${
                  isCenter
                    ? "scale-105 shadow-2xl z-10"
                    : "scale-95 shadow-md z-0 opacity-90"
                } hover:scale-105 hover:shadow-2xl`}
              >
                <img
                  src={poster.img}
                  alt={`Poster ${index + 1}`}
                  className="w-full h-[400px] sm:h-[350px] md:h-[300px] lg:h-[350px] object-contain"
                />
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-6 mt-8">
          <button
            onClick={() => scroll("left")}
            className="px-4 py-2 bg-gradient-to-r from-blue-400 to-blue-800 text-white rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all"
          >
            &lt;
          </button>
          <button
            onClick={() => scroll("right")}
            className="px-4 py-2 bg-gradient-to-r from-blue-400 to-blue-800 text-white rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all"
          >
            &gt;
          </button>
        </div>
      </div>
    </section>
  );
};

export default Project4;

