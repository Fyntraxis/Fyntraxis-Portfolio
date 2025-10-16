import React from "react";
import { motion } from "framer-motion";
import Logo from "../image/Logo.png";
import Image1 from "../image/Image1.jpg";
import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import { HiLightBulb } from "react-icons/hi";
import { GiPalette } from "react-icons/gi";
import { MdOutlineDeveloperMode } from "react-icons/md";
import { FaRegHandshake } from "react-icons/fa6";
import { BsPersonFillCheck } from "react-icons/bs";

const Homepage1 = () => {
  // Left, center, right boxes with icons added
  const leftBoxes = [
    { text: "Innovate", icon: <HiLightBulb className="text-3xl mb-2 text-blue-700" />, rounded: "rounded-tl-lg" },
    { text: "Design", icon: <GiPalette className="text-3xl mb-2 text-blue-700" />, rounded: "rounded-bl-lg" },
  ];

  const centerBox = {
    text: "Develop",
    icon: <MdOutlineDeveloperMode className="text-4xl mb-3 text-blue-700" />,
    rounded: "rounded-lg",
  };

  const rightBoxes = [
    { text: "Connect", icon: <FaRegHandshake className="text-3xl mb-2 text-blue-700" />, rounded: "rounded-tr-lg" },
    { text: "Identity", icon: <BsPersonFillCheck className="text-3xl mb-2 text-blue-700" />, rounded: "rounded-br-lg" },
  ];

  return (
    <div className="rounded-t-[60px] w-full max-w-[1287px] mx-auto p-8 md:p-16">
      <p className="text-blue-700 text-xs font-medium text-center mb-9">What we doing</p>
      <h2 className="text-center font-semibold text-lg md:text-xl max-w-2xl mx-auto mt-2">
        From web development and graphic design to social media management and branding, we help ideas come to life.
      </h2>

      {/* Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {/* Left boxes */}
        <div className="space-y-4 text-blue-900">
          {leftBoxes.map((box, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className={`bg-[#EEF5FF] border border-blue-200 h-36 flex flex-col items-center justify-center font-semibold gap-1 ${box.rounded}`}
            >
              {box.icon}
              <motion.p
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.2 }}
              >
                {box.text}
              </motion.p>
            </motion.div>
          ))}
        </div>

        {/* Center box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className={`bg-[#EEF5FF] border border-blue-200 text-blue-900 h-72 flex flex-col items-center justify-center font-semibold ${centerBox.rounded}`}
        >
          {centerBox.icon}
          <motion.p
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {centerBox.text}
          </motion.p>
        </motion.div>

        {/* Right boxes */}
        <div className="space-y-4 text-blue-900">
          {rightBoxes.map((box, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className={`bg-[#EEF5FF] border border-blue-200 h-36 flex flex-col items-center justify-center font-semibold gap-1 ${box.rounded}`}
            >
              {box.icon}
              <motion.p
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.2 }}
              >
                {box.text}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* small connect section */}
      <div className="md:flex md:gap-8 items-center mt-16">
        <div className="flex-1 space-y-4 text-xs py-3 text-blue-900">
          <p>
            <Link to="/about">Learn more about us</Link>
          </p>
        </div>
        <div className="flex-1 space-y-4">
          <h3 className="font-semibold text-xl md:text-2xl">
            We build by blending creativity with technology — turning ideas into impactful designs and solutions.
          </h3>
          <p className="text-gray-500 text-sm">
            From the first idea to the final launch, we stay by your side. Let’s create something meaningful together.
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-blue-900 text-white font-semibold px-4 py-2 rounded-md">
            <Link to="/contact">Contact</Link>
          </button>
        </div>
      </div>

      {/* Image and blue box */}
      <section className="w-full bg-white py-10 flex justify-center">
        <div className="w-full max-w-[1287px] flex flex-col md:flex-row items-center md:items-stretch justify-center md:justify-start rounded-lg overflow-hidden shadow-md">
          {/* Blue Box */}
          <div className="relative bg-[#1671F6] w-full md:w-[40%] lg:w-[35%] flex flex-col justify-center items-center text-white p-8 md:p-6 rounded-t-lg md:rounded-l-lg md:rounded-tr-none">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <img
                src={Logo}
                alt="Logo2"
                className="w-[160px] h-[45px] object-contain"
              />
            </div>

            <div className="mt-6 text-lg sm:text-xl md:text-[24px] font-normal leading-5 text-center">
              <TypeAnimation
                sequence={[
                  "Connect", 1000,
                  "Collaborate", 1000,
                  "Create", 1000,
                ]}
                wrapper="span"
                cursor={true}
                repeat={Infinity}
                speed={6}
                deletionSpeed={6}
                className="block text-gray-200"
              />
            </div>
          </div>

          {/* Image Box */}
          <div className="relative w-full md:w-[60%] lg:w-[65%] h-[150px] sm:h-[250px] md:h-[350px] overflow-hidden rounded-b-lg md:rounded-r-lg md:rounded-bl-none">
            <img
              src={Image1}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage1;
