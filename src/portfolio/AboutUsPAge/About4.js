import React from "react";
import { FaClipboardQuestion } from "react-icons/fa6";

const About4 = () => {
  const stats = [
    { title: "Fresh Perspectives", subtitle: "Young minds bringing modern ideas" },
    { title: "Learning by Doing", subtitle: "Every project helps us grow stronger" },
    { title: "Future-Ready Skills", subtitle: "Exploring Web, Design, Cloud, and beyond" },
    { title: "10+", subtitle: "Happy Customers" },
    { title: "100%", subtitle: "Commitment" },
    { title: "Innovative Solutions", subtitle: "Tailored strategies for every client" },
  ];

  return (
    <section className="relative w-full py-20 sm:py-24 bg-blue-50">
      {/* Section Header */}
      <div className="relative max-w-3xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 mb-16  text-center">
        {/* Header with Icon */}
        <div className="inline-flex items-center justify-center gap-3 mb-6">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-blue-700 relative after:absolute after:bottom-0 after:left-0 after:w-20 after:h-1 after:bg-blue-400 after:rounded-full after:mt-1">
            Why Choose Us ..
          </h2>
          <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-700 rounded-full shadow-sm">
            <FaClipboardQuestion className="w-5 h-5" />
          </div>
        </div>

        {/* Description */}
        {/* <div className="text-left max-w-3xl mx-auto text-gray-700 text-sm sm:text-base md:text-base leading-relaxed space-y-3">
          <p>
            <span className="text-blue-700 font-semibold underline">Creative Excellence</span>: Designs that speak louder than words.
          </p>
          <p>
            <span className="text-blue-700 font-semibold underline">Tech-Driven</span>: Seamless solutions powered by modern technologies.
          </p>
          <p>
            <span className="text-blue-700 font-semibold underline">Client-Centric</span>: Every idea begins and ends with your success.
          </p>
          <p>
            <span className="text-blue-700 font-semibold underline">Real-World Impact</span>: Building digital products that matter.
          </p>
        </div> */}
      </div>

      {/* Stats Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-8">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-blue-700 text-white rounded-2xl p-6 flex flex-col items-center justify-center text-center h-44 sm:h-48 transition-transform transform hover:-translate-y-2 hover:shadow-xl"
          >
            <h3 className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-3">{item.title}</h3>
            <p className="text-sm sm:text-base text-gray-200">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About4;
