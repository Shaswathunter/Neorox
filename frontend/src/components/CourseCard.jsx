import React from "react";
import { motion } from "framer-motion";

export default function CourseCard({ course }) {
  return (
    <section className="py-10 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white rounded-2xl shadow-xl">
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl font-bold text-purple-400">{course.title}</h2>
          <p className="mt-3 text-gray-300">{course.subtitle}</p>

          <ul className="mt-4 space-y-2 text-gray-200">
            {course.points.map((p, i) => (
              <li key={i}>• {p}</li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-3 flex-wrap">
            <a href={course.buyHref} className="bg-yellow-500 px-4 py-2 rounded-md font-semibold hover:scale-105 transition transform">Enroll Now</a>
            <a href={course.curriculumHref} className="text-sm underline hover:text-yellow-400 transition">View Curriculum</a>
          </div>
        </motion.div>

        <motion.div initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} className="bg-white/5 p-6 rounded-2xl border border-white/5 shadow-inner">
          <h3 className="font-bold mb-3 text-purple-400">What you'll get</h3>
          <div className="grid grid-cols-1 gap-2">
            {course.features.map((f, idx) => (
              <div key={idx} className="text-sm text-gray-300">• {f}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
