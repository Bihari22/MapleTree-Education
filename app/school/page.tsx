"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function SchoolFunnel() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO */}
      <section className="relative bg-gradient-to-br from-indigo-700 via-blue-700 to-purple-800 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_white,_transparent_60%)]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            School Programs
          </h1>
          <p className="text-lg text-indigo-100 max-w-2xl mx-auto">
            Cambridge, IB, Edexcel & NCTB aligned academic programs designed for
            strong foundations and global success.
          </p>
        </motion.div>
      </section>

      {/* CONTENT + FORM */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Why Our School Program Works
          </h2>

          <ul className="space-y-3 text-slate-700">
            <li>✔ Curriculum-wise learning (Cambridge, IB, Edexcel, NCTB)</li>
            <li>✔ Experienced subject teachers</li>
            <li>✔ Small batches & personalized attention</li>
            <li>✔ Digital LMS access & resources</li>
            <li>✔ Continuous academic assessment</li>
          </ul>

          <p className="mt-6 text-slate-600">
            Our school programs are built to help students excel academically
            while developing confidence, discipline, and global exposure.
            Parents receive regular feedback and progress updates through our
            digital platform.
          </p>
        </motion.div>

        {/* RIGHT – FORM */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 shadow-lg border"
        >
          <h3 className="text-xl font-semibold text-slate-900 mb-6">
            Request Free Counselling
          </h3>

          {submitted ? (
            <div className="p-4 bg-green-100 text-green-700 rounded-lg">
              Thank you! Our team will contact you shortly.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4"
            >
              <input
                required
                placeholder="Student Name"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                required
                placeholder="Parent Name"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                required
                placeholder="Phone Number"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <select className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option>Cambridge</option>
                <option>IB</option>
                <option>Edexcel</option>
                <option>NCTB</option>
              </select>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-500 transition"
              >
                Submit Enquiry
              </button>
            </form>
          )}
        </motion.div>
      </section>

      {/* CTA STRIP */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h3 className="text-3xl font-bold mb-4">
            Give Your Child a Strong Academic Foundation
          </h3>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Join our school programs and experience a modern, structured, and
            supportive learning environment.
          </p>
        </div>
      </section>
    </div>
  );
}
