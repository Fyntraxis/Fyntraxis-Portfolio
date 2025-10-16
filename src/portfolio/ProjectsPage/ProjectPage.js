import React, { useState } from "react";
import Project1 from "./Project1";
import Project2 from "./Project2";
import Project3 from "./Project3";
import Project4 from "./Project4";
import Project5 from "./Project5";
import { Link } from "react-router-dom";

const ProjectsPage = () => {
  const [activeTab, setActiveTab] = useState("web");

  const tabs = [
    { key: "web", label: "Web Applications" },
    { key: "ui", label: "UI/UX Design" },
    { key: "posters", label: "Posters" },
    { key: "social", label: "Social Media" },
  ];

  return (
    <div className="w-full min-h-screen bg-[#F1F6FE]">
      {/* Hero Section */}
      <Project1 />

      {/* Projects Section */}
      <section className="w-full flex flex-col items-center py-16 px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="w-full max-w-[1600px]"> {/* increased max width */}
          {/* Header */}
          <div className="text-center mb-10">
            <p className="text-[#767373] text-base sm:text-lg md:text-xl">
              Here are a few projects that show what we can do
            </p>

            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-5 sm:px-6 py-2.5 sm:py-3 border border-gray-100 rounded-full text-sm sm:text-base font-medium transition-all duration-300 ${
                    activeTab === tab.key
                      ? "bg-[#F1F6FE] text-[#0156D5] shadow-md"
                      : "bg-[#F1F6FE] text-black hover:bg-[#E3EDFF]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Project Content */}
          <div className="w-full transition-all duration-500 ease-in-out">
            {activeTab === "web" && <Project2 />}
            {activeTab === "ui" && <Project3 />}
            {activeTab === "posters" && <Project4 />}
            {activeTab === "social" && <Project5 />}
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
        
      </section>
    </div>
  );
};

export default ProjectsPage;
