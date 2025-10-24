import React from "react";
import { motion } from "framer-motion";
import p5 from "../assets/5.png";

export default function Sponsors({ sponsors = [] }) {
  const socialSponsors = sponsors.filter((s) => s.reelUrl || s.postUrl);

  return (
    <section className="py-12 bg-gradient-to-b from-gray-900 via-black to-gray-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-8 text-purple-400 text-center tracking-wide">
          Our Sponsors
        </h2>

        {/* Horizontal scroll container */}
        <div className="overflow-x-auto py-4 scrollbar-hide flex justify-center">
          <div className="flex gap-6 sm:gap-8 min-w-max">
            {socialSponsors.map((s, i) => {
              const href = s.reelUrl || s.postUrl;
              const imageSrc = s.thumbnail || p5;

              return (
                <motion.a
                  key={s.name + i}
                  whileHover={{
                    scale: 1.08,
                    rotate: 1,
                    boxShadow: "0 0 25px rgba(128,0,255,0.8)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="min-w-[180px] sm:min-w-[220px] bg-white/5 p-4 sm:p-6 rounded-3xl border border-white/10 flex-shrink-0 flex flex-col items-center gap-2 cursor-pointer hover:border-pink-500 hover:bg-gradient-to-tl hover:from-purple-900 hover:to-pink-900 relative z-20"
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {/* Bigger Image */}
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-white/10 flex items-center justify-center p-2 sm:p-3 shadow-lg">
                    <img
                      src={imageSrc}
                      alt={s.name}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>

                  {/* Smaller Text */}
                  <div className="text-center">
                    <div className="font-semibold text-sm sm:text-base text-purple-300 hover:text-pink-400 transition-colors duration-300">
                      {s.name}
                    </div>
                    {s.tagline && (
                      <div className="text-xs text-gray-300 mt-1">{s.tagline}</div>
                    )}
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
