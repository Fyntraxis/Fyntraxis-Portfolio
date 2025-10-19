import React from "react";
import Logo from "./image/Logo.png";
import { FaInstagram, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      className="bg-[radial-gradient(47.37%_44.16%_at_52.63%_109.02%,#1C65D3_0%,#1F66D3_55.36%,#0F1219_100%)] 
                 rounded-t-[60px] text-white px-6 sm:px-12 md:px-24 lg:px-32 py-16 mt-10"
      role="contentinfo"
    >
      {/* Schema.org JSON-LD for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Fyntraxis",
          url: "https://www.fyntraxis.in",
          logo: "https://www.fyntraxis.in/logo.png",
          sameAs: [
            "https://www.instagram.com/fyntraxis/",
            "https://www.linkedin.com/company/fyntraxis/",
            "https://wa.me/916362860907?text=Hello%20Team%20Fyntraxis!"
          ],
          contactPoint: {
            "@type": "ContactPoint",
            email: "team@fyntraxis.in",
            contactType: "customer support"
          }
        })}
      </script>

      {/* Main Footer Section */}
      <section
        className="flex flex-col md:flex-row justify-between items-start gap-10 md:gap-16"
        aria-label="Footer Navigation Section"
      >
        {/* Company Info */}
        <div className="flex flex-col items-start text-left space-y-4 md:w-1/3">
          <img
            src={Logo}
            alt="Fyntraxis company logo - Creative Studio"
            className="w-28 h-auto mb-2"
          />
          <p className="text-[#CFCDCD] text-sm md:text-base leading-relaxed max-w-[300px]">
            Fyntraxis is a student-led creative studio crafting websites, designs, and
            digital solutions that make an impact.
          </p>
        </div>

        {/* Footer Navigation */}
        <nav
          className="flex flex-col sm:flex-row justify-center gap-24 md:w-1/3 text-left"
          aria-label="Footer Navigation Links"
        >
          {/* Quick Links */}
          <div className="flex flex-col space-y-2">
            <h3 className="font-semibold text-sm mb-4 underline tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs text-[#CFCDCD]">
              <li>
                <Link
                  to="/services"
                  title="Explore Fyntraxis services"
                  className="hover:text-blue-200 transition"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  to="/project"
                  title="View our completed projects and case studies"
                  className="hover:text-blue-200 transition"
                >
                  Our Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  title="Learn more about the Fyntraxis team"
                  className="hover:text-blue-200 transition"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  title="Read creative and tech blogs from Fyntraxis"
                  className="hover:text-blue-200 transition"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Support */}
          <div className="flex flex-col space-y-2">
            <h3 className="font-semibold text-sm mb-4 underline tracking-wide">
              Company Info
            </h3>
            <ul className="space-y-2 text-xs text-[#CFCDCD]">
              <li>
                <Link
                  to="/terms"
                  title="Review our Terms and Conditions"
                  className="hover:text-blue-200 transition"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  title="Understand our Privacy Policy"
                  className="hover:text-blue-200 transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  title="Contact our support team at Fyntraxis"
                  className="hover:text-blue-200 transition"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Contact and Social Links */}
        <address
          className="flex flex-col items-start md:items-end text-left md:text-right space-y-3 md:w-1/3 not-italic"
          aria-label="Contact Information"
        >
          <p className="text-sm text-gray-200">Get in touch with us:</p>
          <a
            href="mailto:team@fyntraxis.in"
            className="text-sm font-medium hover:text-blue-200 transition"
            title="Email Fyntraxis team"
          >
            team@fyntraxis.in
          </a>

          <div className="flex space-x-5 mt-4 text-xl">
            <a
              href="mailto:teamfyntraxis@gmail.com"
              title="Send us an email"
              className="hover:text-blue-300 transition"
              aria-label="Email Fyntraxis"
            >
              <FaEnvelope />
            </a>
            <a
              href="https://www.instagram.com/fyntraxis/"
              title="Follow Fyntraxis on Instagram"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 transition"
              aria-label="Instagram Profile"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/company/fyntraxis/"
              title="Connect on LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
              aria-label="LinkedIn Company Page"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://wa.me/916362860907?text=Hello%20Team%20Fyntraxis!"
              title="Chat on WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-400 transition"
              aria-label="WhatsApp Chat"
            >
              <FaWhatsapp />
            </a>
          </div>
        </address>
      </section>

      {/* Bottom Bar */}
      <div className="border-t border-gray-500 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-gray-400 text-xs">
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} Fyntraxis. All Rights Reserved.
        </p>
        <div className="flex gap-4 mt-3 md:mt-0">
          <Link to="/terms" title="Fyntraxis Terms of Service">
            Terms & Conditions
          </Link>
          <Link to="/privacy" title="Fyntraxis Privacy Policy">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
