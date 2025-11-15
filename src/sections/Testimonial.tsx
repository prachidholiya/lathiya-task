"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";
import { hedvig, inter } from "@/lib/fonts";

const Testimonial = () => {
  return (
    <section className="w-full py-20 bg-white dark:bg-[#0d1111]">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ amount: 0.3 }}
        className="flex flex-col items-center text-center px-4"
      >
        <motion.div
          className={`flex items-center gap-2 text-sm mb-6 ${inter.className}`}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 15, scale: 0.8 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
            >
              <Star className="w-4 h-4 fill-black text-black dark:fill-yellow-300 dark:text-yellow-300" />
            </motion.div>
          ))}

          <span className="text-[15px] text-gray-700 dark:text-white/70">
            Rated 4.9/5
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewport={{ amount: 0.3 }}
          className={`
            text-[30px] md:text-[40px]
            leading-[42px] md:leading-[52px]
            max-w-3xl font-normal
            text-gray-900 dark:text-white/90
            ${hedvig.className}
          `}
        >
          Startex revolutionized our customer <br />
          understanding, boosting retention like <br />
          never before.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ amount: 0.3 }}
          className={`flex items-center gap-4 mt-10 ${inter.className}`}
        >
          <Image
            src="/static/team1.jpg"
            alt="Team member"
            width={48}
            height={48}
            className="w-12 h-12 rounded-md object-cover"
          />

          <div className="text-left">
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              Muzamal Hussain
            </p>

            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs bg-[#EAF6E7] text-[#1F514C] dark:bg-white/10 dark:text-white px-3 py-1 rounded-full">
                High conversion
              </span>

              <span className="text-xs bg-[#EAF6E7] text-[#1F514C] dark:bg-white/10 dark:text-white px-3 py-1 rounded-full">
                2x sales
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Testimonial;
