"use client";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const ref = useRef(null);

  /* 🔥 Scroll control */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  /* 🔥 Image zoom */
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);

  /* 🔥 Text storytelling */
  const opacity1 = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
  const opacity3 = useTransform(scrollYProgress, [0.6, 1], [0, 1]);

  /* 🔥 Vertical parallax (up/down) */
  const ySlow = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const yMedium = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const yFast = useTransform(scrollYProgress, [0, 1], [300, -300]);

  return (
    <main className="bg-gray-50">

      {/* ================= HERO (UNCHANGED) ================= */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-6">
        <div className="max-w-6xl grid md:grid-cols-2 gap-10 items-center">

          {/* TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold leading-tight">
              We Build Apps & Websites That Grow Businesses
            </h1>

            <p className="mt-4 text-blue-100">
              Modern, scalable digital solutions for startups and companies.
            </p>

            <div className="mt-6 flex gap-4">
              <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
                Get Started
              </button>

              <button className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-blue-600 transition">
                Contact Us
              </button>
            </div>
          </motion.div>

          {/* IMAGE */}
          <motion.img
            src="https://illustrations.popsy.co/blue/web-development.svg"
            alt="hero"
            className="w-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          />
        </div>
      </section>


      {/* ================= APPLE STYLE STORY ================= */}
      <section ref={ref} className="h-[400vh] relative bg-black text-white">

        {/* Sticky container */}
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">

          {/* 🔥 Background image zoom */}
          <motion.img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475"
            className="absolute w-full h-full object-cover"
            style={{ scale }}
          />

          {/* overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* 🔥 BACKGROUND GLOW */}
          <motion.div
            style={{ y: ySlow }}
            className="absolute w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl"
          />

          {/* 🔥 FLOATING CARD (TOP) */}
          <motion.div
            style={{ y: yFast }}
            className="absolute top-20 left-10 bg-white text-black p-5 rounded-xl shadow-xl"
          >
            Smooth Animation
          </motion.div>

          {/* 🔥 FLOATING CARD (BOTTOM) */}
          <motion.div
            style={{ y: yMedium }}
            className="absolute bottom-20 right-10 bg-white text-black p-5 rounded-xl shadow-xl"
          >
            Depth & Parallax
          </motion.div>

          {/* 🔥 CENTER CARD */}
          <motion.div
            style={{ y: ySlow }}
            className="relative z-10 bg-gradient-to-r from-blue-600 to-indigo-600 p-12 rounded-3xl shadow-2xl text-center"
          >
            <h2 className="text-4xl font-bold">
              Scroll Driven Experience
            </h2>
            <p className="mt-4 text-blue-100">
              Smooth, layered animations inspired by Apple.
            </p>
          </motion.div>

          {/* 🔥 TEXT STORY */}
          <div className="absolute bottom-32 text-center z-20">

            <motion.h2
              style={{ opacity: opacity1 }}
              className="text-3xl font-bold absolute w-full"
            >
              Build Beautiful Interfaces
            </motion.h2>

            <motion.h2
              style={{ opacity: opacity2 }}
              className="text-3xl font-bold absolute w-full"
            >
              Powered by Smooth Scroll
            </motion.h2>

            <motion.h2
              style={{ opacity: opacity3 }}
              className="text-3xl font-bold"
            >
              Apple-Level Storytelling UI
            </motion.h2>

          </div>

        </div>
      </section>


      {/* ================= SIMPLE FOLLOW-UP SECTION ================= */}
      <section className="py-32 bg-white text-center">
        <h2 className="text-4xl font-bold">Continue Scrolling</h2>
        <p className="mt-4 text-gray-600">
          This section proves smooth transition after storytelling.
        </p>
      </section>

    </main>
  );
}