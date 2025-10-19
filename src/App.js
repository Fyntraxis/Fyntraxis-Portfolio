import React from "react";
import { HeadProvider, Title, Meta } from "react-head";
import { Routes, Route } from "react-router-dom";
import Navbar from "./portfolio/Navbar";

import HomeIndex from "./portfolio/HomeIndex";
import ContactIndex from "./portfolio/ContactIndex";
import GalleryIndex from "./portfolio/GalleryIndex";
import AboutUsIndex from "./portfolio/AboutUsIndex";
import BlogIndex from "./portfolio/BlogIndex";
import ServiceIndex from "./portfolio/ServiceIndex";
import ProjectIndex from "./portfolio/ProjectIndex";
import Terms from "./portfolio/Terms";
import Privacy from "./portfolio/Privacy";

// Common JSON-LD structured data
const OrganizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Fyntraxis",
  url: "https://fyntraxis.com",
  logo: "https://fyntraxis.com/logo192.png",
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
};

function App() {
  const seoData = {
    "/": {
      title: "Fyntraxis – Home | Web Development & Creative Branding",
      description:
        "Welcome to Fyntraxis – a creative studio delivering web development, UI/UX design, branding, and digital marketing solutions.",
      keywords:
        "Fyntraxis, web development, UI/UX, branding, creative agency, digital marketing, India",
      url: "https://fyntraxis.com/",
    },
    "/about": {
      title: "About Us – Fyntraxis | Creative Studio & Web Agency",
      description:
        "Learn more about Fyntraxis, our team, mission, and how we help businesses grow through web development, UI/UX, and branding.",
      keywords:
        "Fyntraxis, About Us, creative agency, web design, branding, UI/UX",
      url: "https://fyntraxis.com/about",
    },
    "/services": {
      title: "Our Services – Fyntraxis | Web Development & Digital Solutions",
      description:
        "Discover the range of services offered by Fyntraxis including web development, UI/UX design, branding, and digital marketing.",
      keywords:
        "Fyntraxis, services, web development, UI/UX design, branding, digital marketing",
      url: "https://fyntraxis.com/services",
    },
    "/project": {
      title: "Our Projects – Fyntraxis | Portfolio & Case Studies",
      description:
        "Explore the projects we have completed at Fyntraxis, showcasing web development, design, and creative branding solutions.",
      keywords: "Fyntraxis, projects, portfolio, case studies, web design",
      url: "https://fyntraxis.com/project",
    },
    "/blog": {
      title: "Blog – Fyntraxis | Insights on Web Development & Design",
      description:
        "Read the latest blogs from Fyntraxis on web development, UI/UX, branding, and digital marketing trends.",
      keywords: "Fyntraxis, blog, web development, UI/UX, branding, digital marketing",
      url: "https://fyntraxis.com/blog",
    },
    "/gallery": {
      title: "Gallery – Fyntraxis | Design & Creative Work Showcase",
      description:
        "Browse our gallery to see creative designs, website projects, and branding work completed by Fyntraxis.",
      keywords: "Fyntraxis, gallery, design showcase, creative work",
      url: "https://fyntraxis.com/gallery",
    },
    "/contact": {
      title: "Contact – Fyntraxis | Get in Touch with Us",
      description:
        "Contact Fyntraxis for web development, UI/UX design, branding, or digital marketing services.",
      keywords: "Fyntraxis, contact, web development, UI/UX, branding",
      url: "https://fyntraxis.com/contact",
    },
    "/terms": {
      title: "Terms & Conditions – Fyntraxis",
      description: "Read the Terms and Conditions of using Fyntraxis website and services.",
      keywords: "Fyntraxis, terms and conditions, website usage",
      url: "https://fyntraxis.com/terms",
    },
    "/privacy": {
      title: "Privacy Policy – Fyntraxis",
      description: "Learn about how Fyntraxis handles user privacy and data protection.",
      keywords: "Fyntraxis, privacy policy, data protection",
      url: "https://fyntraxis.com/privacy",
    },
  };

  const renderSEO = (path) => {
    const data = seoData[path] || seoData["/"];
    return (
      <>
        <Title>{data.title}</Title>
        <Meta name="description" content={data.description} />
        <Meta name="keywords" content={data.keywords} />
        <Meta property="og:title" content={data.title} />
        <Meta property="og:description" content={data.description} />
        <Meta property="og:type" content="website" />
        <Meta property="og:image" content="https://fyntraxis.com/logo192.png" />
        <Meta property="og:url" content={data.url} />
        <Meta name="robots" content="index, follow" />
        <Meta name="canonical" content={data.url} />
        <script type="application/ld+json">
          {JSON.stringify(OrganizationSchema)}
        </script>
      </>
    );
  };

  return (
    <HeadProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<>{renderSEO("/")}{<HomeIndex />}</>} />
        <Route path="/contact" element={<>{renderSEO("/contact")}{<ContactIndex />}</>} />
        <Route path="/gallery" element={<>{renderSEO("/gallery")}{<GalleryIndex />}</>} />
        <Route path="/about" element={<>{renderSEO("/about")}{<AboutUsIndex />}</>} />
        <Route path="/blog" element={<>{renderSEO("/blog")}{<BlogIndex />}</>} />
        <Route path="/services" element={<>{renderSEO("/services")}{<ServiceIndex />}</>} />
        <Route path="/project" element={<>{renderSEO("/project")}{<ProjectIndex />}</>} />
        <Route path="/terms" element={<>{renderSEO("/terms")}{<Terms />}</>} />
        <Route path="/privacy" element={<>{renderSEO("/privacy")}{<Privacy />}</>} />
      </Routes>
    </HeadProvider>
  );
}

export default App;
