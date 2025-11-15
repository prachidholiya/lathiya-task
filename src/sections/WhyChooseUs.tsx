"use client";

import { hedvig, inter } from "@/lib/fonts";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const otherFirms = [
  { title: "Generic Strategies", desc: "One-size-fits-all solutions that lack personalized insights and flexibility." },
  { title: "Limited Guidance", desc: "Clients are left to navigate complex challenges with minimal expert support." },
  { title: "Hidden Fees", desc: "Unexpected costs and additional charges that inflate your total investment." },
];

const withStratex = [
  { title: "Tailored Consulting", desc: "Custom strategies designed to fit your unique business needs and goals." },
  { title: "Dedicated Support", desc: "Expert guidance and hands-on assistance at every stage of your journey." },
  { title: "Transparent Pricing", desc: "No surprises—clear pricing structure so you pay only for what you need." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: d },
  }),
};

const WhyChooseUs = () => {
  return (
    <section className="w-full py-14 bg-white dark:bg-linear-to-b dark:from-[#0d1715] dark:to-[#050707]">
      <div className="container mx-auto px-4 lg:px-16">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          className={`flex flex-col items-center text-center mb-16 ${inter.className}`}
        >
          <motion.div
            variants={fadeUp}
            custom={0.1}
            className="flex items-center gap-2 text-[#1F514C] dark:text-[#F4C27F] text-md font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-[#1F514C] dark:bg-[#F4C27F]" />
            Why choose us
          </motion.div>

          <motion.h2
            variants={fadeUp}
            custom={0.2}
            className={`
              text-[32px] leading-10 lg:text-[40px] max-w-xl lg:leading-12 mt-5 font-normal
              text-gray-900 dark:text-white/90
              ${hedvig.className}
            `}
          >
            Expert consulting tailored to your business success
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2 }}
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7 },
            },
          }}
          className="
            grid border bg-[#F7FEF3] border-gray-200 rounded-[40px] 
            dark:bg-white/3 dark:border-white/10 
            grid-cols-1 lg:grid-cols-2 gap-10 lg:max-w-5xl mx-auto
            backdrop-blur-sm
          "
        >
          <motion.div
            variants={fadeUp}
            custom={0.3}
            className={`p-10 ${inter.className}`}
          >
            <h3 className="text-2xl font-semibold mb-10 text-gray-900 dark:text-white/80">
              Other Firms
            </h3>

            <div className="space-y-8">
              {otherFirms.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  custom={0.35 + idx * 0.1}
                  className="flex items-start gap-4"
                >
                  <Check className="w-5 h-5 mt-1 text-[#1F514C] dark:text-[#F4C27F]" />
                  <div>
                    <p className="text-xl font-medium text-gray-900 dark:text-white/90">
                      {item.title}
                    </p>
                    <p className="text-sm font-normal opacity-60 leading-relaxed text-gray-700 dark:text-white/60">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={0.4}
            className={`
              bg-white dark:bg-[#0f1a18]/60
              m-2 lg:m-0 p-10 border rounded-[40px]
              border-gray-200 dark:border-white/10
              shadow-[0_8px_40px_-10px_rgba(0,0,0,0.08)]
              dark:shadow-[0_0_40px_-10px_rgba(0,0,0,0.6)]
              backdrop-blur-lg 
              ${inter.className}
            `}
          >
            <h3 className="text-2xl font-semibold mb-10 text-gray-900 dark:text-white">
              With Stratex
            </h3>

            <div className="space-y-8">
              {withStratex.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  custom={0.45 + idx * 0.1}
                  className="flex items-start gap-4"
                >
                  <Check
                    className="
                      w-6 h-5 mt-1 text-white bg-[#1F514C] rounded-full p-1
                      dark:bg-[#F4C27F] dark:text-black
                    "
                  />
                  <div>
                    <p className="text-xl font-semibold text-gray-900 dark:text-white/90">
                      {item.title}
                    </p>
                    <p className="text-sm font-normal opacity-60 leading-relaxed text-gray-700 dark:text-white/60">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
