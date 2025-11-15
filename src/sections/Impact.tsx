"use client";

import React from "react";
import Image from "next/image";
import { hedvig, inter } from "@/lib/fonts";
import { motion } from "framer-motion";

const stats = [
  {
    value: "$7M+",
    label: "Revenue",
    position: "top-[8%] left-[2%]",
    lineStart: { x: "20%", y: "12%" },
    lineEnd: { x: "40%", y: "12%" },
  },
  {
    value: "72%",
    label: "Growth",
    position: "top-[40%] left-[0%]",
    lineStart: { x: "18%", y: "45%" },
    lineEnd: { x: "40%", y: "45%" },
  },
  {
    value: "65%",
    label: "Skills",
    position: "top-[72%] left-[5%]",
    lineStart: { x: "22%", y: "75%" },
    lineEnd: { x: "40%", y: "75%" },
  },
  {
    value: "78%",
    label: "Impact",
    position: "top-[8%] right-[2%]",
    lineStart: { x: "80%", y: "12%" },
    lineEnd: { x: "60%", y: "12%" },
  },
  {
    value: "1%",
    label: "Designers",
    position: "top-[40%] right-[0%]",
    lineStart: { x: "82%", y: "45%" },
    lineEnd: { x: "60%", y: "45%" },
  },
  {
    value: "10+",
    label: "Consultants",
    position: "top-[72%] right-[5%]",
    lineStart: { x: "78%", y: "75%" },
    lineEnd: { x: "60%", y: "75%" },
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: d },
  }),
};

const Impact = () => {
  return (
    <section className="w-full py-20 bg-white dark:bg-[#0d1111]">
      <div className="container mx-auto px-4 lg:px-20">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <motion.div
            variants={fadeUp}
            custom={0.1}
            className={`flex items-center gap-2 text-[#1F514C] dark:text-[#F4C27F] text-sm font-medium ${inter.className}`}
          >
            <span className="w-2 h-2 rounded-full bg-[#1F514C] dark:bg-[#F4C27F]" />
            Impact
          </motion.div>

          <motion.h2
            variants={fadeUp}
            custom={0.2}
            className={`
              text-[30px] md:text-[40px]
              leading-[38px] md:leading-[50px]
              max-w-2xl mt-6 font-normal
              text-gray-900 dark:text-white/90
              ${hedvig.className}
            `}
          >
            Real results that drive lasting impact for everyone
          </motion.h2>

          <motion.p
            variants={fadeUp}
            custom={0.3}
            className={`text-gray-600 dark:text-white/70 mt-6 text-base md:text-lg max-w-2xl ${inter.className}`}
          >
            We deliver tailored strategies, innovative solutions, and dedicated
            support to drive lasting growth
          </motion.p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto mt-20 px-4">

          <motion.svg
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3 }}
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 0 }}
          >
            {stats.map((stat, index) => (
              <line
                key={`line-${index}`}
                x1={stat.lineStart.x}
                y1={stat.lineStart.y}
                x2={stat.lineEnd.x}
                y2={stat.lineEnd.y}
                stroke="currentColor"
                className="text-black dark:text-white"
                strokeWidth="1.5"
                opacity="0.3"
              />
            ))}
          </motion.svg>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ amount: 0.3 }}
            className="flex justify-center"
          >
            <div
              className="relative w-full max-w-[400px] md:max-w-[440px]"
              style={{ zIndex: 1 }}
            >
              <Image
                src="/static/impact.png"
                alt="Impact"
                width={440}
                height={520}
                className="w-full h-auto rounded-3xl object-cover dark:opacity-90"
              />
            </div>
          </motion.div>

          <div className="hidden lg:block">
            {stats.map((stat, index) => {
              const isLeftSide = index < 3;

              return (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    x: isLeftSide ? -40 : 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    transition: {
                      duration: 0.6,
                      delay: 0.2 + index * 0.1,
                    },
                  }}
                  viewport={{ once: true }}
                  className={`absolute ${stat.position} flex ${
                    isLeftSide ? "flex-row" : "flex-row-reverse"
                  } items-center gap-3`}
                  style={{ zIndex: 2 }}
                >
                  <div className="bg-[#FAFAFA] dark:bg-[#111c1a] px-4 py-1.5 items-center rounded-full flex gap-3 border border-gray-200 dark:border-white/10">
                    <span
                      className={`
                        text-lg bg-[#1F514C] dark:bg-[#F4C27F]
                        px-3 py-1 -ml-2 text-white dark:text-black
                        rounded-full font-semibold ${inter.className}
                      `}
                    >
                      {stat.value}
                    </span>
                    <span
                      className={`text-base font-medium text-gray-900 dark:text-white/90 ${inter.className}`}
                    >
                      {stat.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
