"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    title: "School Programs",
    desc: "Cambridge, IB, Edexcel & NCTB aligned learning paths.",
  },
  {
    title: "Academic Coaching",
    desc: "Personalized coaching for strong academic foundations.",
  },
  {
    title: "Cadet / BKSP Admission",
    desc: "Focused preparation for elite institutions.",
  },
  {
    title: "University / Medical Admission",
    desc: "End-to-end guidance for top universities.",
  },
  {
    title: "IELTS & Language Tests",
    desc: "Structured preparation for global exams.",
  },
  {
    title: "Visa & Job Support Abroad",
    desc: "Complete migration and career assistance.",
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-700 to-purple-800 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_white,_transparent_60%)]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl mx-auto px-6 text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            A Complete
            <span className="block text-yellow-300">
              Digital Education Platform
            </span>
          </h1>

          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10">
            School Programs, Coaching, Admissions, IELTS & Global Education
            Support — all in one intelligent system.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/school"
              className="px-8 py-4 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-indigo-50 transition"
            >
              Explore School Program
            </Link>
            <Link
              href="/ielts"
              className="px-8 py-4 rounded-xl border border-white/70 text-white hover:bg-white/10 transition"
            >
              IELTS Preparation
            </Link>
          </div>
        </motion.div>
      </section>

      {/* VALUE */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
          Built for Modern Education
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          A single platform to manage curriculum, courses, students, resources
          and admissions — designed for institutes that think globally.
        </p>
      </section>

      {/* SERVICES */}
<section className="max-w-6xl mx-auto px-6 pb-24">
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {services.map((s, i) => (
      <motion.div
        key={s.title}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.08 }}
        whileHover={{ y: -6, scale: 1.01 }}
        className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border cursor-pointer group"
      >
        <h3 className="text-lg font-semibold text-slate-900 mb-2">
          {s.title}
        </h3>

        <p className="text-slate-600 text-sm mb-4">
          {s.desc}
        </p>

        <span className="inline-flex items-center text-indigo-600 text-sm font-medium group-hover:gap-2 transition-all">
          Learn more
          <span className="ml-1 group-hover:ml-2 transition-all">→</span>
        </span>
      </motion.div>
    ))}
  </div>
</section>

      {/* CTA */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Institute?
          </h3>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8">
            Start with a smart digital foundation and scale your education
            services globally.
          </p>
          <Link
            href="/school"
            className="inline-block px-10 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
