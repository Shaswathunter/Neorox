import React from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaYoutube, FaDiscord } from "react-icons/fa";

export default function SocialLinks({ insta, youtube, discord }) {
  const socials = [
    { name: "YouTube", url: youtube, bg: "bg-red-600", glow: "red-500", icon: <FaYoutube /> },
    { name: "Instagram", url: insta, bg: "bg-pink-500", glow: "pink-400", icon: <FaInstagram /> },
    { name: "Discord", url: discord, bg: "bg-indigo-600", glow: "indigo-400", icon: <FaDiscord /> },
  ];

  return (
    <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-4">
      {socials.map(
        (s) =>
          s.url && (
            <motion.a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              whileHover={{
                scale: 1.1,
                boxShadow: `0 0 10px #fff, 0 0 20px var(--tw-color-${s.glow})`,
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white shadow-lg cursor-pointer ${s.bg} hover:shadow-2xl`}
            >
              <span className="text-lg text-white">{s.icon}</span>
              <span className="text-white">{s.name}</span>
            </motion.a>
          )
      )}
    </div>
  );
}
