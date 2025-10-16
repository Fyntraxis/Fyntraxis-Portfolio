import React from "react";
import { MdEmail } from "react-icons/md";
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { IoPersonSharp } from "react-icons/io5";

const Contact = () => {
  return (
    <section className="bg-[#EEF5FF] py-32 px-6 sm:px-12 md:px-20 lg:px-32">
      {/* Section Header */}
      <div className="text-center mb-16">
        <div className="flex justify-center items-center gap-3">
          <h2 className="text-[#0156D5] text-4xl sm:text-5xl font-medium">
            Contact Us
          </h2>
          <IoPersonSharp className="w-9 h-9 text-blue-700" aria-label="Contact Icon" />
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Section */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-normal text-[#0156D5] mb-10">
            Let’s Create Something Amazing Together!
          </h3>

          {/* Info Cards */}
          <div className="grid gap-5 mb-10">
            <div className="rounded-md p-4 text-sm sm:text-base text-[#5F5F5F] font-semibold">
              Customer Support <br />
              <span className="font-normal">Our team is always here to help!</span>
            </div>
            <div className="rounded-md p-4 text-sm sm:text-base text-[#5F5F5F] font-semibold">
              Feedback <br />
              <span className="font-normal">
                We’re a student-led studio; your feedback helps us grow.
              </span>
            </div>
          </div>
        </div>

        {/* Right Contact Card */}
        <div className="relative bg-[#0156D5] rounded-md text-white w-full min-h-[480px] flex flex-col justify-between p-8 shadow-md mx-auto lg:mx-0">
          {/* Header */}
          <div>
            <h3 className="text-2xl font-medium mb-2">Get in touch</h3>
            <p className="text-[11px] sm:text-sm text-white/70 mb-3">
              Have a project in mind or just want to say hi? We’d love to hear from you.
            </p>
            <p className="text-[11px] sm:text-sm text-[#A7B9D1] leading-5 mb-4">
              Reach out to us through email, phone, or the form — we’d love to connect.
            </p>
            <hr className="border border-white/70 mb-4" />
          </div>

          {/* Contact Details */}
          <div className="space-y-3 text-[#ADADAD] text-[15px]">
            <a
              href="mailto:team@fyntraxis.in"
              className="flex items-center gap-3 hover:text-blue-500 transition-colors"
              aria-label="Email Fyntraxis"
            >
              <MdEmail className="w-5 h-5 text-white" />
              <span>team@fyntraxis.in</span>
            </a>

            <a
              href="https://wa.me/916362860907?text=Hello%20Team%20Fyntraxis!"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-green-400 transition-colors"
              aria-label="WhatsApp Fyntraxis"
            >
              <FaWhatsapp className="w-5 h-5 text-white" />
              <span>+91 63628 60907</span>
            </a>

            <a
              href="https://www.instagram.com/fyntraxis/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-pink-500 transition-colors"
              aria-label="Instagram Fyntraxis"
            >
              <FaInstagram className="w-5 h-5 text-white" />
              <span>Fyntraxis</span>
            </a>

            <a
              href="https://www.linkedin.com/company/fyntraxis/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-blue-400 transition-colors"
              aria-label="LinkedIn Fyntraxis"
            >
              <FaLinkedinIn className="w-5 h-5 text-white" />
              <span>Fyntraxis</span>
            </a>
          </div>

          <hr className="border border-white/70 mt-6 mb-4" />

          {/* Get Connected Button */}
          <div className="flex justify-center lg:justify-start">
            <button className="bg-white text-[#0156D5] rounded-lg px-6 py-2 font-semibold text-sm hover:bg-gray-100 transition">
              <a
                href="https://wa.me/916362860907?text=Hello%20Team%20Fyntraxis!"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#0156D5] rounded-lg px-6 py-2 font-semibold text-sm hover:bg-gray-100 transition w-fit mx-auto sm:mx-0 text-center"
              >
                Get Connected
              </a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
