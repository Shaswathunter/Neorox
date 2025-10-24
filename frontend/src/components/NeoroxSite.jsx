// NeoroxSite.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Header from "./Header";
import Sponsors from "./Sponsors";
import DownloadsSection from "./DownloadsSection";
import VideoGallery from "./VideoGallery";
import CourseCard from "./CourseCard";
import Footer from "./Footer";
import SocialLinks from "./SocialLinks";

export default function NeoroxSite({ data = {} }) {
  const [error, setError] = useState(false);

  const {
    brand = "Neorox Gaming",
    nav = [
      { label: "Home", href: "#" },
      { label: "Downloads", href: "#download" },
      { label: "Course", href: "#course" },
    ],
    sponsors = [
      {
        name: "Neorox Gaming",
        logo: "/path/to/logo.png",
        tagline: "Official Partner",
        href: "https://neorox.com",
      },
      {
        name: "Klutch Sponsor",
        reelUrl:
          "https://www.instagram.com/reel/DPyAfCYE265/?utm_source=ig_web_copy_link",
        tagline: "Check out our sponsored Reel!",
      },
    ],
    games = [],
    videos = [],
    social = {},
    course = {
      title: "How to become a full-time gamer",
      subtitle: "A complete paid course to turn your passion into income",
      points: [
        "Streaming setup",
        "Monetization",
        "Brand deals",
        "Schedule & growth",
      ],
      features: [
        "30+ lessons",
        "Weekly live Q&A",
        "Templates & overlays",
        "Community access",
      ],
      buyHref: "#",
      curriculumHref: "#",
    },
    heroImage = "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=60",
  } = data;

  return (
    <div className="min-h-screen w-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white overflow-x-hidden font-sans">
      {/* Header */}
      <Header brand={brand} 
       />

      <main className="pt-6">
        {/* Hero Section */}
        <section className="relative w-full min-h-screen flex flex-col lg:flex-row items-center justify-between px-6 sm:px-12 lg:px-24 bg-gradient-to-b from-black via-gray-900 to-gray-800 overflow-hidden">
          {/* Animated Text */}
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex-1 text-center lg:text-left"
          >
    <h1 className="text-[4rem] mt- sm:text-[3.5rem] md:text-[4rem] font-target italic font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500 tracking-tight leading-tight">
  {brand}
</h1>


            <p className="mt-4 text-gray-300 text-lg md:text-xl">
              Download games, watch collabs & learn to become a pro gamer.
            </p>

            {/* Buttons & Social */}
            <div className="mt-6 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <SocialLinks
                youtube={social.youtube}
                insta={social.insta}
                discord={social.discord}
              />
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex-1 mt-10 lg:mt-0"
          >
            <img
              src={heroImage}
              alt="hero"
              className="w-full h-64 sm:h-80 md:h-96 lg:h-[550px] object-cover rounded-xl shadow-2xl border-4 border-purple-700"
            />
          </motion.div>
        </section>

        {/* Sponsors */}
        <section className="w-full py-12 bg-gray-900">
          <Sponsors sponsors={sponsors} />
        </section>

        {/* Downloads */}
        <section
          id="download"
          className="w-full py-12 px-6 sm:px-12 lg:px-24 bg-gray-800"
        >
          <DownloadsSection games={games} />
        </section>

        {/* Video Gallery */}
<section className="relative w-full h-screen overflow-hidden">
  {/* Background YouTube Video */}
  <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
    <iframe
  className="absolute top-1/2 left-1/2 w-[177.77vh] h-full -translate-x-1/2 -translate-y-1/2 object-cover pointer-events-none"
  src="https://www.youtube-nocookie.com/embed/kZFESwvV2Gk?autoplay=1&mute=1&loop=1&playlist=kZFESwvV2Gk&controls=0&modestbranding=1&showinfo=0"
  title="Background Video"
  frameBorder="0"
  allow="autoplay; fullscreen"
></iframe>

  </div>

  {/* Content on top of video */}
  <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 sm:px-12 lg:px-24">
    <VideoGallery videos={videos} />
  </div>
</section>





        {/* Paid Course */}
        <section
          id="course"
          className="w-full py-12 px-6 sm:px-12 lg:px-24 bg-gray-800"
        >
          <CourseCard course={course} />
        </section>
      </main>

      {/* Footer */}
      <Footer copyrightText={`© ${new Date().getFullYear()} ${brand}`} />
    </div>
  );
}
