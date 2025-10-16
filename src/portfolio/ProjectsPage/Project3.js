import React from "react";
import DailyGoUiUx from "../image/DailyGoUiUx.png";
import HeartBrUi from "../image/HeartBrUi.jpg";
import GlobalUi from "../image/GlobalUi.jpg";

const uiProjects = [
  {
    title: "Global Care UI Design",
    img: GlobalUi,
    desc: "Global Care Surgicals is a medical equipment supplier where we managed their digital presence and social media. The UI design focuses on building trust and professional identity through clean, healthcare-oriented visuals.",
    points: [
      "Created engaging poster layouts for social media marketing.",
      "Maintained brand consistency across all digital assets.",
      "Enhanced visual hierarchy for readability and clarity.",
      "Used soft tones and medical blue for professional branding.",
    ],
    link: "https://www.figma.com/proto/9CVcW2oCkXO6zUeOoF3z7Y/Global-Care-Surgicals?node-id=1-467&t=GwNwiwnmRhhJ5abt-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A467",
  },
  {
    title: "DailyGo UI Mockup",
    img: DailyGoUiUx,
    desc: "Daily Go Live is a B2B wholesale platform that connects businesses with trusted suppliers and dealers. The platform enables retailers, distributors, and organizations to explore a wide range of products and purchase them in bulk at competitive prices.",
    points: [
      "Designed in Figma with an intuitive and minimal layout.",
      "Created responsive designs for mobile, tablet, and desktop.",
      "Maintained consistent typography and brand colors.",
      "Focused on improving usability and navigation flow.",
    ],
    link: "https://www.figma.com/proto/35OoOcCrt0PUdmoY3JWP6l/Untitled?node-id=1-47&p=f&t=6wSb4PWnTg9ATmTe-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A47",
  },
  {
    title: "HeartBridge",
    img: HeartBrUi,
    desc: "HeartBridge is a MERN stack-based charity platform connecting donors with NGOs and trusts in need. The UI emphasizes simplicity, trust, and emotional engagement for better user connection.",
    points: [
      "Developed wireframes to outline donation flow.",
      "Prioritized accessibility and inclusive design elements.",
      "Integrated reusable components for scalable layouts.",
      "Ensured clear CTAs to improve conversion and engagement.",
    ],
    link: "https://www.figma.com/proto/Ju5icxZdF2grhSYcWEh8qJ/HeartBridge?node-id=2-2&p=f&t=31dsooq4XPcpDioK-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2",
  },
];

const Project3 = () => {
  return (
    <section className="w-full py-16 px-4 md:px-12 space-y-16">
      {uiProjects.map((project, index) => (
        <div
          key={index}
          className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16"
        >
          {/* Image Section */}
          <div className="w-full lg:w-1/2 h-[320px] sm:h-[400px] lg:h-[480px] overflow-hidden rounded-xl relative">
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
          </div>

          {/* Text Section */}
          <div className="w-full lg:w-1/2 p-4 sm:p-6 md:p-8 space-y-4">
            <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-blue-700">
              {project.title}
            </h3>
            <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
              {project.desc}
            </p>

            <ul className="list-disc list-inside space-y-1 text-gray-700 text-sm sm:text-base md:text-base">
              {project.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-blue-600 font-medium text-xs sm:text-sm md:text-base hover:underline hover:text-blue-800 transition-all"
            >
              🔗 View Prototype
            </a>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Project3;
