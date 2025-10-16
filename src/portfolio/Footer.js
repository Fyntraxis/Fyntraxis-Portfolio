import React from "react";
import Logo from "./image/Logo.png";
import { FaInstagram, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[radial-gradient(47.37%_44.16%_at_52.63%_109.02%,#1C65D3_0%,#1F66D3_55.36%,#0F1219_100%)] rounded-t-[60px] text-white px-6 sm:px-12 md:px-24 lg:px-32 py-16 mt-10">
      
      {/* Main Footer Content */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-10 md:gap-16">

        {/* Left Section - Logo + Description */}
        <div className="flex flex-col items-start text-left space-y-4 md:w-1/3">
          <img src={Logo} alt="Fyntraxis Logo" className="w-28 h-auto mb-2" />
          <p className="text-[#CFCDCD] text-sm md:text-base leading-relaxed max-w-[300px]">
            A student-led creative studio crafting websites, designs, and digital solutions that make an impact.
          </p>
        </div>

        {/* Middle Section - Quick Links + Other Services */}
        <div className="flex flex-col sm:flex-row justify-center gap-24 md:w-1/3 text-left">
          
          {/* Quick Links */}
          <div className="flex flex-col space-y-2">
            <h3 className="font-semibold text-sm mb-4 underline tracking-wide">Quick Links</h3>
            <ul className="space-y-2 text-xs text-[#CFCDCD] ">
              <li><a href="/services" className="hover:text-blue-200 transition">Our Services</a></li>
              <li><a href="/project" className="hover:text-blue-200 transition">Our Projects</a></li>
              <li><a href="/about" className="hover:text-blue-200 transition">About Us</a></li>
              <li><a href="/blog" className="hover:text-blue-200 transition">Blog</a></li>
              {/* <li><a href="/gallery" className="hover:text-blue-200 transition">Gallery</a></li> */}
            </ul>
          </div>

          {/* Other Services */}
          <div className="flex flex-col space-y-2">
            <h3 className="font-semibold text-sm mb-4 underline tracking-wide">Other Services</h3>
            <ul className="space-y-2 text-xs text-[#CFCDCD] ">
              <li><a href="/terms" className="hover:text-blue-200 transition">Terms & Conditions</a></li>
              <li><a href="/privacy" className="hover:text-blue-200 transition">Privacy Policy</a></li>
              <li><a href="/contact" className="hover:text-blue-200 transition">Contact Support</a></li>
            </ul>
          </div>

        </div>

        {/* Right Section - Contact + Social */}
        <div className="flex flex-col items-start md:items-end text-left md:text-right space-y-3 md:w-1/3">
          <p className="text-sm text-gray-200">Get in touch with us @</p>
          <a href="mailto:team@fyntraxis.in" className="text-sm font-medium hover:text-blue-200 transition">
            team@fyntraxis.in
          </a>

          {/* Social Icons */}
          <div className="flex space-x-5 mt-4 text-xl">
            <a href="mailto:teamfyntraxis@gmail.com" className="hover:text-blue-300 transition" aria-label="Email"><FaEnvelope /></a>
            <a href="https://www.instagram.com/fyntraxis/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://www.linkedin.com/company/fyntraxis/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://wa.me/916362860907?text=Hello%20Team%20Fyntraxis!" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>

      </div>

      {/* Divider / Bottom Section */}
      <div className="border-t border-gray-500 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-gray-400 text-xs">
        <p className="text-center md:text-left">
          © 2025 Fyntraxis. All Rights Reserved.
        </p>
        <div className="flex gap-4 mt-3 md:mt-0">
          <a href="/terms" target="_blank" rel="noopener noreferrer">Terms & Conditions</a>
          <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
