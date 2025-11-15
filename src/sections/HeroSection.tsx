"use client";

import { Button } from "@/components/ui/button";
import { hedvig, inter } from "@/lib/fonts";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: d },
  }),
};

const HeroSection = () => {
  return (
    <section className="w-full pt-3 pb-20">
      <div className="container mx-auto px-4 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="
            bg-[#1F514C]
           
            dark:bg-[#0d1111]
            dark:border dark:border-white/10
            text-white
            rounded-3xl
            p-6
            flex flex-col xl:flex-row
            items-center
            gap-12
          "
        >
          <div className="w-full xl:flex-1 xl:max-w-xl space-y-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.3 }}
              custom={0.1}
              className={`flex items-center gap-2 text-sm ${inter.className}`}
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="
                      w-4 h-4 text-white fill-white
                      dark:text-yellow-300 dark:fill-yellow-300
                    "
                  />
                ))}
              </div>
              <span className="dark:text-white/80">Rated 4.9/5</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.3 }}
              custom={0.2}
              className={`
                text-4xl lg:text-5xl leading-snug font-normal
                ${hedvig.className}
                dark:text-white/90
              `}
            >
              Expert consulting that drives real growth
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.3 }}
              custom={0.3}
              className={`
                text-base lg:text-lg leading-relaxed opacity-90
                ${inter.className}
                dark:text-white/70
              `}
            >
              Elevate your business with expert insights, tailored strategies,
              and unwavering support designed for sustainable long-term success.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.3 }}
              custom={0.4}
              className="flex flex-col md:flex-row items-start md:items-center gap-3 pt-2"
            >
              <Button
                className="
                  text-base gap-3 bg-white text-black
                  py-2 px-5 rounded-full
                  dark:bg-white/10 dark:text-white
                  dark:hover:bg-white/20 cursor-pointer dark:border dark:border-white/10
                "
              >
                Get in touch
                <span
                  className="
                    bg-[#1F514C] text-white rounded-full w-7 h-7
                    flex items-center justify-center -mr-3
                    dark:bg-white/20 
                  "
                >
                  <motion.div
                    whileHover={{ x: 3 }}
                    whileTap={{ x: 6 }}
                    transition={{ type: "spring", stiffness: 250, damping: 20 }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </span>
              </Button>

              <Button
                variant="outline"
                className="
                  px-6 py-3 rounded-full text-base
                  border-none bg-transparent
                  dark:text-white/70 dark:hover:text-white
                  dark:hover:bg-white/10 cursor-pointer dark:bg-transparent
                "
              >
                What we do
              </Button>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.2 }}
            custom={0.5}
            className="flex-1 w-full flex   xl:justify-end"
          >
            <div className="rounded-3xl overflow-hidden w-full h-[230px] xl:hidden relative">
              <Image
                src="/static/homeImg.png"
                alt="Consulting Expert"
                fill
                className="object-cover object-top dark:opacity-80 dark:brightness-[0.85]"
              />
            </div>

            <div className="hidden xl:block rounded-3xl overflow-hidden max-w-md w-full relative h-[600px]">
              <Image
                src="/static/homeImg.png"
                alt="Consulting Expert"
                fill
                className="object-cover dark:opacity-80 dark:brightness-[0.85]"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
