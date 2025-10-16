import { HeadProvider, Title, Meta } from 'react-head';
import React from "react";
import { Routes, Route } from "react-router-dom"; // remove BrowserRouter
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

function App() {
  return (
    <HeadProvider>
      <Title>Fyntraxis – Web Development, UI/UX & Creative Branding</Title>
      <Meta name="description" content="Fyntraxis provides modern web development, UI/UX design, social media marketing, and branding solutions to help businesses grow digitally." />
      <Meta name="keywords" content="Fyntraxis, web development, UI/UX, branding, digital marketing, social media, creative agency" />
      <Meta property="og:title" content="Fyntraxis – Creative Web Agency" />
      <Meta property="og:description" content="We design modern websites and creative branding experiences for growing businesses." />
      <Meta property="og:type" content="website" />
      <Meta property="og:image" content="https://fyntraxis.com/logo192.png" />
      <Meta property="og:url" content="https://fyntraxis.com" />
      <Meta name="robots" content="index, follow" />

      <Navbar />
      <Routes>
        <Route path="/" element={<HomeIndex />} />
        <Route path="/contact" element={<ContactIndex />} />
        <Route path="/gallery" element={<GalleryIndex />} />
        <Route path="/about" element={<AboutUsIndex />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/services" element={<ServiceIndex />} />
        <Route path="/project" element={<ProjectIndex />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>
    </HeadProvider>
  );
}

export default App;
