import React from "react";
import { FaRegCalendarAlt } from "react-icons/fa";
import Blog1Img from "../image/Blog1Img.png";
import Blog2Img from "../image/Blog2Img.png";
import Blog3Img from "../image/Blog3Img.png";
import Blog4Img from "../image/Blog4Img.png";
import Blog5Img from "../image/Blog5Img.png";

const Blog1 = () => {
  const blogs = [
    {
      title: "The Future of Web Development: Trends to Watch in 2025",
      desc: "From AI-driven design to serverless architectures, discover the biggest trends shaping the way websites are built and experienced in 2025.",
      date: "Aug 25, 2025",
      img: Blog5Img,
      link: "https://www.digitalsilk.com/digital-trends/web-development-trends/",
    },
    {
      title: "Why Every Brand Needs a Strong Digital Presence",
      desc: "Being online is no longer optional. Websites, social media, and branding shape the way people trust and connect with your business.",
      date: "Aug 25, 2025",
      img: Blog3Img,
      link: "https://www.hostinger.com/tutorials/why-digital-presence-matters",
    },
    {
      title: "Top 5 Tools Every Web Developer Should Master",
      desc: "From VS Code and GitHub to React and Tailwind CSS, we explore the essential tools that make web development faster, smarter, and more creative.",
      date: "Aug 25, 2025",
      img: Blog2Img,
      link: "https://www.freecodecamp.org/news/top-web-development-tools/",
    },
    {
      title: "Social Media: Turning Scrolls into Engagement",
      desc: "Your audience is already scrolling — the question is, are they stopping at your content? Learn simple strategies to make your brand stand out.",
      date: "Aug 25, 2025",
      img: Blog4Img,
      link: "https://www.socialmediaexaminer.com/social-media-engagement-tips/",
    },
    {
      title: "The Power of Design: More Than Just Looks",
      desc: "Good design is not just about colors and shapes — it’s about solving problems, creating emotions, and building trust. UI/UX impacts user experiences.",
      date: "Aug 25, 2025",
      img: Blog1Img,
      link: "https://www.interaction-design.org/literature/article/what-is-user-experience-design-overview-tools-and-process",
    },
  ];

  return (
    <div className="bg-[#D3E0F3] py-8 px-4 sm:px-6 md:px-12 lg:px-20">
      {/* Section Header */}
      <div className="text-center mt-12 mb-8 sm:mt-16 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl font-medium text-[#0156D5] py-2">
          Insights & Ideas
        </h2>
        <p className="text-gray-800 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Stay updated with the latest trends, insights, and stories from the world of design, development, digital innovation, and Fyntraxis.
        </p>
      </div>

      {/* Blog Container */}
      <div className="grid grid-cols-1 gap-8 sm:gap-12">
        {blogs.map((blog, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            } bg-[#F9FAFB] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300`}
          >
            {/* Image */}
            <div className="md:w-1/2 w-full h-64 sm:h-72 md:h-auto">
              <img
                src={blog.img}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text */}
            <div className="md:w-1/2 w-full flex flex-col justify-between p-4 sm:p-6 md:p-8">
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-medium text-black mb-3 leading-snug">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base md:text-base leading-relaxed mb-3">
                  {blog.desc}
                </p>
                <p className="text-blue-400 text-sm font-medium mb-2">
                  <a
                    href={blog.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read more about ${blog.title}`}
                  >
                    <u>Read more</u>
                  </a>
                </p>
              </div>
              <p className="text-gray-500 text-xs sm:text-sm flex items-center gap-2">
                <FaRegCalendarAlt />
                {blog.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog1;
