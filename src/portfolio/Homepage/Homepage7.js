import React from "react";
import Image17 from "../image/Image17.png";
import Image18 from "../image/Image18.png";
import Hanish from "../image/Hanish.png";
import Ankitha from "../image/Ankitha.png";
import Bhoomika from "../image/Bhoomika.png";
import Shreyas from "../image/Shreyas.png";
import Anjali from "../image/Anjali.jpg";
import { MdEmail } from "react-icons/md";
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const teamMembers = [
  { img: Hanish, name: "Hanish H S", role: "Team Lead ", des:" Full-Stack Developer" },
  { img: Bhoomika, name: "Bhoomika H R", role: "Junior Developer ", des:" Frontend Developer" },
  { img: Ankitha, name: "Ankitha", role: "Social MediaHandler ", des:" Graphic Designer" },
  { img: Anjali, name: "Anjali D P", role: "UI/UX Designer ", des:" Figma " },
  { img: Shreyas, name: "Shreyas", role: "Advisor ", des:" Document Management" },
];

const contactDetails = [
  { icon: <MdEmail className="w-5 h-5 text-white" />, text: "team@fyntraxis.in", href: "mailto:team@fyntraxis.in", hover: "hover:text-blue-500" },
  { icon: <FaWhatsapp className="w-5 h-5 text-white" />, text: "+91 63628 60907", href: "https://wa.me/916362860907?text=Hello%20Team%20Fyntraxis!", hover: "hover:text-green-400" },
  { icon: <FaInstagram className="w-5 h-5 text-white" />, text: "Fyntraxis", href: "https://www.instagram.com/fyntraxis/", hover: "hover:text-pink-500" },
  { icon: <FaLinkedinIn className="w-5 h-5 text-white" />, text: "Fyntraxis", href: "https://www.linkedin.com/company/fyntraxis/", hover: "hover:text-blue-400" },
];

const Homepage7 = () => {
  return (
    <section className="bg-white py-16 md:py-20 px-4 sm:px-8 lg:px-16">
      <div className=" max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* LEFT: Our Team */}
        <div className="relative flex flex-col items-center">
          {/* Background Image */}
          <div className="rounded-md overflow-hidden shadow-lg w-full relative">
            <img
              src={Image17}
              alt="Team Background"
              className="w-full h-[400px] sm:h-[420px] md:h-[450px] lg:h-[500px] object-cover rounded-md"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 rounded-md flex flex-col justify-start items-center p-4 sm:p-6">
              <h3 className="text-blue-600 font-semibold underline mb-4 text-center text-sm sm:text-base md:text-lg">
                Our Team
              </h3>

              {/* Custom Grid */}
              <div className="flex flex-col items-center justify-center gap-4 w-full">
                {/* Top Row - 3 Members */}
                <div className="grid grid-cols-3 gap-4 justify-items-center">
                  {teamMembers.slice(0, 3).map((member, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center text-center bg-black/30 rounded-lg p-2 sm:p-3 w-[110px] sm:w-[120px] md:w-[130px]"
                    >
                      <img
                        src={member.img}
                        alt={member.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border-2 border-white object-cover mb-1"
                      />
                      <p className="font-normal text-[10px] sm:text-xs md:text-sm text-white">
                        {member.name}
                      </p>
                      <p className="text-[8px] sm:text-[9px] md:text-[10px] text-gray-300 leading-tight font-medium">
                        {member.role}
                      </p>
                      <p className="text-[7px] sm:text-[8px] md:text-[9px] text-gray-400 leading-tight italic">
                        {member.des}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Bottom Row - 2 Members (Centered under Top 3) */}
                <div className="grid grid-cols-2 gap-4 justify-items-center mt-2">
                  {teamMembers.slice(3).map((member, i) => (
                    <div
                      key={i}
                      className="flex flex-col items-center text-center bg-black/30 rounded-lg p-2 sm:p-3 w-[110px] sm:w-[120px] md:w-[130px]"
                    >
                      <img
                        src={member.img}
                        alt={member.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border-2 border-white object-cover mb-1"
                      />
                      <p className="font-normal text-[10px] sm:text-xs md:text-sm text-white">
                        {member.name}
                      </p>
                      <p className="text-[8px] sm:text-[9px] md:text-[10px] text-gray-300 leading-tight font-medium">
                        {member.role}
                      </p>
                      <p className="text-[7px] sm:text-[8px] md:text-[9px] text-gray-400 leading-tight italic">
                        {member.des}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Logo Box */}
          <div className="absolute bottom-4 right-4 bg-blue-600 p-2 sm:p-3 rounded-md shadow-md">
            <img
              src={Image18}
              alt="Logo"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-md object-cover"
            />
          </div>
        </div>

        {/* RIGHT: Get in Touch */}
        <div className="relative bg-[#0156D5] rounded-md text-white w-full flex flex-col justify-between p-6 sm:p-8 shadow-md min-h-[450px] sm:min-h-[500px]">
          <div>
            <h3 className="text-xl sm:text-2xl font-medium text-gray-200 mb-2">Get in touch</h3>
            <p className="text-[10px] sm:text-[11px] text-white/70 mb-3">
              Have a project in mind or just want to say hi? We’d love to hear from you.
            </p>

            <hr className="border border-white/50 mb-4" />

            <p className="text-[10px] sm:text-[11px] text-[#A7B9D1] leading-4 mb-4">
              Reach out to us through email, phone, or WhatsApp — we’d love to connect.
            </p>
          </div>

          <div className="space-y-3 text-[13px] sm:text-[15px]">
            {contactDetails.map((contact, i) => (
              <a
                key={i}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3 transition-colors ${contact.hover}`}
              >
                {contact.icon}
                <span>{contact.text}</span>
              </a>
            ))}
          </div>

          <hr className="border border-white/50 mt-6 mb-4" />

          <a
            href="https://wa.me/916362860907?text=Hello%20Team%20Fyntraxis!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-[#0156D5] rounded-lg px-6 py-2 font-semibold text-sm hover:bg-gray-100 transition w-fit mx-auto sm:mx-0 text-center"
          >
            Get Connected
          </a>
        </div>
      </div>
    </section>
  );
};

export default Homepage7;
