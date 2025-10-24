import React from "react";
import { motion } from "framer-motion";
import p1 from "../assets/4.png";
import p2 from "../assets/1.png";
import p3 from "../assets/3.png";
import p4 from "../assets/2.png";
import p5 from "../assets/6.png";

const reels = [
  {
    id: 1,
    link: "https://www.instagram.com/reel/DOQgHbDk3Ul/",
    thumbnail: p1,
    title: "Epic Gaming Moment 1",
    channel: "@neorox_gaming",
  },
  {
    id: 2,
    link: "https://www.instagram.com/reel/DPigSiiE6mK/",
    thumbnail: p2,
    title: "Epic Gaming Moment 2",
    channel: "@neorox_gaming",
  },
  {
    id: 3,
    link: "https://www.instagram.com/reel/DN7NVN2k7Q4/",
    thumbnail: p3,
    title: "Epic Gaming Moment 3",
    channel: "@neorox_gaming",
  },
  {
    id: 4,
    link: "https://www.instagram.com/reel/DQJBg8Xk3pQ/",
    thumbnail: p4,
    title: "Epic Gaming Moment 4",
    channel: "@neorox_gaming",
  },
  {
    id: 5,
    link: "https://www.instagram.com/reel/DPLxQhvk3i0/",
    thumbnail: p5,
    title: "Epic Gaming Moment 5",
    channel: "@neorox_gaming",
  },
];

export default function VideoGallery() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-purple-400 text-center">
          Latest Reels
        </h2>

        {/* Mobile Carousel */}
        <div className="sm:hidden overflow-x-auto px-2 py-2 flex gap-4 snap-x snap-mandatory scrollbar-hide">
          {reels.map((r) => (
            <motion.a
              key={r.id}
              href={r.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 15px rgba(128,0,255,0.6)",
              }}
              transition={{ duration: 0.4 }}
              className="snap-start flex-shrink-0 min-w-[220px] cursor-pointer bg-white/5 p-2 rounded-xl border border-purple-700 shadow-lg hover:border-pink-500 hover:text-pink-400 transition-all"
            >
              <img
                src={r.thumbnail}
                alt={r.title}
                className="w-full h-56 sm:h-48 md:h-60 lg:h-64 object-cover rounded-lg"
              />
              <h3 className="mt-2 font-semibold text-white">{r.title}</h3>
              <p className="text-xs text-gray-400">{r.channel}</p>
            </motion.a>
          ))}
        </div>

        {/* Desktop Grid */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-6">
          {reels.map((r) => (
            <motion.a
              key={r.id}
              href={r.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 15px rgba(128,0,255,0.6)",
              }}
              transition={{ duration: 0.4 }}
              className="cursor-pointer bg-white/5 p-2 rounded-xl border border-purple-700 shadow-lg hover:border-pink-500 hover:text-pink-400 transition-all"
            >
              <img
                src={r.thumbnail}
                alt={r.title}
                className="w-full h-56 sm:h-48 md:h-60 lg:h-64 object-cover rounded-lg"
              />
              <h3 className="mt-2 font-semibold text-white">{r.title}</h3>
              <p className="text-xs text-gray-400">{r.channel}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
