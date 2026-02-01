import React from "react";
import Hanish from "../image/Hanish.png";
// import Ankitha from "../image/Ankitha.png";
import Bhoomika from "../image/Bhoomika.jpeg";
// import Shreyas from "../image/Shreyas.png";
import Yashu from "../image/Yashu.jpg";
// import Anjali from "../image/Anjali.jpg";
import { Link } from "react-router-dom";

const About3 = () => {
  const team = [
    { name: "Hanish S S", role: "Founder", img: Hanish, quote: "Full Stack Web Developer" },
    { name: "Bhoomika H R", role: "", img: Bhoomika, quote: "UI/UX Designer" },
    // { name: "Ankitha", role: "Graphic Designer", img: Ankitha, quote: "Social Media Admin" },
    // { name: "Anjali D P", role: "UI/UX Designer", img: Anjali, quote: "Social Media Admin" },
    { name: "Yashaswini ", role: "", img: Yashu, quote: "Front-end Developer" },
  ];

  return (
    <section className="relative bg-[#F1F6FE] rounded-t-[40px] py-24 px-4 sm:px-8 md:px-12 lg:px-24">
      {/*Header */}
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <p className="text-sm sm:text-base text-gray-500 tracking-widest mb-2">
          A team of passionate students turning ideas into digital reality
        </p>
        <h2 className="text-blue-700 font-normal text-xl sm:text-2xl md:text-3xl">
          Young Minds Behind Fyntraxis
        </h2>
      </div>

     {/* Team Grid */}
      <div className="bg-[#DFEBFF] border border-blue-200 rounded-2xl 
      max-w-6xl mx-auto 
      grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 
      gap-8 p-8 place-items-center">

        {team.map((member, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center text-center 
            backdrop-blur-sm 
            rounded-xl p-6 w-full max-w-xs
            transition-all duration-300 
            hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-200"
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-28 h-28 rounded-full object-cover mb-4 
              ring-4 ring-blue-100"
            />

            <h3 className="font-semibold text-black text-lg mb-1">
              {member.name}
            </h3>

            <p className="text-sm text-blue-700 font-medium mb-1">
              {member.role}
            </p>

            <p className="text-xs text-gray-500">
              {member.quote}
            </p>
          </div>
        ))}
      </div>


      {/* Contact Section */}
      <div className="flex justify-center mt-20 px-4 sm:px-8">
        <div className="rounded-2xl max-w-5xl w-full py-10 px-6 sm:px-12 text-center">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-blue-600 mb-8 tracking-wide">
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
  );
};

export default About3;
