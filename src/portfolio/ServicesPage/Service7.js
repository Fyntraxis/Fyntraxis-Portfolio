import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SocialMedia1 from "../image/SocialMedia1.jpeg";
import Gimg2 from "../image/Gimg2.png";
import Gimg4 from "../image/Gimg4.jpeg";

const testimonials = [
  {
    name: "Global Care Surgicals",
    role: "Team GlobalCareSurgicals",
    message:
      "Working with Fyntraxis was an outstanding experience from start to finish. Their team took the time to fully understand our vision, our target audience, and our goals. They translated this understanding into a sleek, modern website that perfectly represents our brand. Throughout the project, communication was seamless, and they were always proactive in suggesting improvements. The final delivery exceeded our expectations, both in design and functionality, and it was completed on time with flawless execution. We highly recommend their expertise for anyone looking to elevate their digital presence.",
    img: SocialMedia1,
  },
  {
    name: "Daily Go Live",
    role: "B2B Website",
    message:
      "Collaborating with Fyntraxis was a pleasure. Their team brought creativity, professionalism, and technical skill to every stage of the project. They guided us through the planning, design, and launch phases with excellent advice and attention to detail. Thanks to their expertise, our B2B platform now delivers a smooth user experience and reflects our brand values. The product launched successfully, and the feedback from our customers has been overwhelmingly positive. We appreciate their dedication and problem-solving abilities.",
    img: Gimg2,
  },
  {
    name: "366 Fruits",
    role: "Ecommerce Website",
    message:
      "Fyntraxis provided exceptional service throughout our ecommerce website project. They ensured that every aspect, from layout and navigation to visuals and performance, met our requirements and exceeded our expectations. Their communication was clear and timely, making the entire process stress-free. The final website is not only visually appealing but also highly functional, providing an excellent user experience for our customers. We are extremely satisfied with the results and look forward to working with them on future projects.",
    img: Gimg4,
  },
];


const Service7 = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
           slidesToShow: 1,
           slidesToScroll: 1 
          },
      },
    ],
  };

  return (
    <section className="relative bg-[#DFEBFF] py-24 px-4 md:px-28 rounded-t-[30px]">
      <h2 className="text-3xl md:text-4xl font-medium text-[#043678] mb-12 text-center">
        Voice of Our Clients
      </h2>

      <Slider {...settings}>
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10, scale: 1.05 }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-300 flex flex-col justify-between min-h-[280px] mx-4"
          >
            <div className="flex items-center mb-4">
              <img
                src={item.img}
                alt={item.name}
                className="w-12 h-12 rounded-full mr-4 object-cover"
              />
              <div>
                <h4 className="text-lg font-medium">{item.name}</h4>
                <p className="text-sm text-gray-500">{item.role}</p>
              </div>
            </div>
            <p className="text-gray-700 text-sm">{item.message}</p>
          </motion.div>
        ))}
      </Slider>

      {/* Contact Prompt */}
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
  );
};

export default Service7;
