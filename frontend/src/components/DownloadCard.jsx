// DownloadCard.jsx
import { motion } from "framer-motion";

export default function DownloadCard({ game }) {
  return (
    <motion.div
      className="bg-gradient-to-tr from-red-900/30 via-black/50 to-red-700/30 rounded-xl p-4 border border-white/10 shadow-lg hover:scale-105 transition-transform cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <img src={game.cover} alt={game.title} className="w-full h-40 object-cover rounded-lg" />
      <h3 className="font-bold mt-3 text-lg">{game.title}</h3>
      <p className="text-gray-300 text-sm">{game.short}</p>
      <div className="mt-3 flex justify-between items-center">
        <a href={game.downloadHref} className="bg-red-600 px-3 py-1 rounded-md text-sm font-semibold hover:bg-red-700 transition">
          Download
        </a>
        <span className="text-xs text-gray-400">{game.size}</span>
      </div>
    </motion.div>
  );
}
