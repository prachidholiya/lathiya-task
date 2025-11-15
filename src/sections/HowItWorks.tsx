"use client";

import { hedvig, inter } from "@/lib/fonts";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const steps = [
  {
    id: "01",
    title: "Simple Booking",
    desc: "Effortlessly schedule a consultation to discuss your business needs and challenges. We streamline the process to get started quickly.",
    image: "/static/works1.png",
  },
  {
    id: "02",
    title: "Tailored Strategy",
    desc: "We analyze your goals and create a customized strategy designed to drive measurable success for your business needs and exploring more ideas.",
    image: "/static/works2.png",
  },
  {
    id: "03",
    title: "Continuous Support",
    desc: "From implementation to optimization, we provide ongoing guidance and adjustments to ensure long-term growth for your business.",
    image: "/static/works3.png",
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

const HowItWorks = () => {
  return (
    <section className="w-full max-w-7xl mx-auto pb-28 bg-white dark:bg-[#0d1111]">
      <div className="container mx-auto px-4 lg:px-20">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.25 }}
          className="flex flex-col items-center text-center mb-24"
        >
          <motion.div
            variants={fadeUp}
            custom={0.1}
            className={`flex items-center gap-2 text-[#1F514C] dark:text-[#F4C27F] text-md font-medium ${inter.className}`}
          >
            <span className="w-2 h-2 rounded-full bg-[#1F514C] dark:bg-[#F4C27F]" />
            How it works
          </motion.div>

          <motion.h2
            variants={fadeUp}
            custom={0.2}
            className={`text-[32px] md:text-[40px] leading-11 md:leading-[52px] mt-4 font-normal text-gray-900 dark:text-white/90 ${hedvig.className}`}
          >
            A proven process to achieve <br /> your biggest goals
          </motion.h2>

          <motion.button
            variants={fadeUp}
            custom={0.3}
            className="mt-6 flex items-center gap-2 bg-[#1F514C]
              hover:bg-[#17403a]
              dark:bg-[#F4C27F] dark:text-black dark:hover:bg-[#eab769]
              text-white px-6 py-3 rounded-full transition"
          >
            Get in touch
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>

        <div className="relative max-w-7xl mx-auto">
          <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gray-300 dark:bg-white/10" />

          {steps.map((step, i) => {
            const isEvenIndex = i % 2 === 0;

            return (
              <motion.div
                key={step.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.25 }}
                className="relative mb-32 last:mb-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

                  <motion.div
                    variants={{
                      hidden: { opacity: 0, x: isEvenIndex ? -50 : 50 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.7, delay: 0.1 },
                      },
                    }}
                    className={`flex justify-center ${isEvenIndex ? "lg:justify-end" : "lg:justify-start"}`}
                  >
                    {isEvenIndex ? (
                      <div className="rounded-3xl overflow-hidden w-full max-w-[500px]">
                        <Image
                          src={step.image}
                          alt={step.title}
                          width={500}
                          height={350}
                          className="w-full h-[350px] object-cover dark:opacity-90"
                        />
                      </div>
                    ) : (
                      <motion.div
                        variants={fadeUp}
                        custom={0.2}
                        className={`w-full max-w-[500px] pt-8 ${inter.className}`}
                      >
                        <h3 className="text-[32px] font-normal leading-tight text-gray-900 dark:text-white">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 dark:text-white/60 mt-4 leading-relaxed text-base">
                          {step.desc}
                        </p>
                        <button className="flex items-center gap-2 mt-6 text-base font-medium text-black dark:text-white hover:gap-3 transition-all">
                          Discover More <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </motion.div>

                  <motion.div
                    variants={{
                      hidden: { opacity: 0, x: isEvenIndex ? 50 : -50 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.7, delay: 0.15 },
                      },
                    }}
                    className={`flex justify-center ${isEvenIndex ? "lg:justify-start" : "lg:justify-end"}`}
                  >
                    {isEvenIndex ? (
                      <motion.div
                        variants={fadeUp}
                        custom={0.2}
                        className={`w-full max-w-[500px] pt-8 ${inter.className}`}
                      >
                        <h3 className="text-[32px] font-normal leading-tight text-gray-900 dark:text-white">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 dark:text-white/60 mt-4 leading-relaxed text-base">
                          {step.desc}
                        </p>
                        <button className="flex items-center gap-2 mt-6 text-base font-medium text-black dark:text-white hover:gap-3 transition-all">
                          Discover More <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ) : (
                      <div className="rounded-3xl overflow-hidden w-full max-w-[500px]">
                        <Image
                          src={step.image}
                          alt={step.title}
                          width={500}
                          height={350}
                          className="w-full h-[350px] object-cover dark:opacity-90"
                        />
                      </div>
                    )}
                  </motion.div>
                </div>

                <motion.div
                  variants={fadeUp}
                  custom={0.3}
                  className="
                    hidden lg:flex absolute 
                    top-10 left-1/2 -translate-x-1/2
                    w-8 h-8 rounded-full 
                    bg-[#1F514C] dark:bg-[#F4C27F]
                    text-white dark:text-black
                    items-center justify-center 
                    font-semibold text-sm
                    z-10 shadow-lg
                  "
                >
                  {step.id}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
