import React, { useState } from "react";
import Logo from "./image/Logo.png";
import { IoMdMenu } from "react-icons/io";
import { HiOutlineX } from "react-icons/hi";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/services", label: "Our Services" },
    { path: "/project", label: "Our Projects" },
    { path: "/about", label: "About Us" },
    { path: "/blog", label: "Blog" },
    { path: "/gallery", label: "Gallery" },
  ];

  return (
    <header
      className="fixed top-0 w-full bg-[#111111]/60 backdrop-blur-md shadow-lg z-50"
      role="banner"
    >
      <div className="flex justify-between items-center py-2 px-3 sm:px-8 lg:px-16 xl:px-24 2xl:px-40">
        {/* Logo with alt text for SEO */}
        <Link to="/" className="flex items-center" aria-label="Fyntraxis Home">
          <img
            src={Logo}
            alt="Fyntraxis Logo – Web Development & Creative Branding Agency"
            className="h-6 sm:h-8 md:h-10 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex space-x-8 xl:space-x-10 text-white text-sm xl:text-sm"
          aria-label="Primary Navigation"
          role="navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`${
                location.pathname === link.path
                  ? "text-blue-500 font-medium"
                  : "hover:text-blue-400"
              } transition-colors duration-200`}
              aria-current={location.pathname === link.path ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Contact Button (Desktop) */}
        <Link to="/contact" className="hidden lg:block" aria-label="Contact Fyntraxis">
          <button
            className={`font-medium py-2 px-6 rounded-full text-sm xl:text-sm transition-colors duration-200 ${
              location.pathname === "/contact"
                ? "bg-blue-700 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            Contact
          </button>
        </Link>

        {/* Mobile Hamburger Menu */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white text-2xl lg:hidden focus:outline-none"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <HiOutlineX /> : <IoMdMenu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <nav
        className={`lg:hidden flex flex-col items-center bg-[#111111]/50 backdrop-blur-md text-white text-sm sm:text-sm font-medium space-y-6 
        overflow-hidden transition-all duration-500 ease-in-out
        ${isOpen ? "max-h-screen py-8 opacity-100" : "max-h-0 py-0 opacity-0"}`}
        aria-label="Mobile Navigation"
      >
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={() => setIsOpen(false)}
            className={`${
              location.pathname === link.path
                ? "text-blue-500 font-semibold"
                : "hover:text-blue-400"
            } transition-colors duration-200`}
            aria-current={location.pathname === link.path ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}

        <Link
          to="/contact"
          onClick={() => setIsOpen(false)}
          aria-label="Contact Fyntraxis (Mobile)"
        >
          <button
            className={`font-semibold py-2 px-6 rounded-full transition-colors duration-200 ${
              location.pathname === "/contact"
                ? "bg-blue-700 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            Contact
          </button>
        </Link>
      </nav>

      {/* JSON-LD Structured Data for Organization */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Fyntraxis",
          url: "https://fyntraxis.in",
          logo: "https://fyntraxis.in/logo192.png",
          sameAs: [
            "https://www.instagram.com/fyntraxis",
            "https://www.linkedin.com/company/fyntraxis",
          ],
        })}
      </script>
    </header>
  );
}

export default Navbar;
