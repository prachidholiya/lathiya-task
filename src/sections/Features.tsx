"use client";

import {
  MessageCircle,
  RefreshCw,
  Globe,
  FileText,
  Headphones,
  Check,
} from "lucide-react";

import { motion } from "framer-motion";
import { inter, hedvig } from "@/lib/fonts";

const benefits = [
  {
    icon: MessageCircle,
    title: "Unlimited consultations",
    desc: "Schedule as many strategy sessions as needed to your business",
  },
  {
    icon: RefreshCw,
    title: "Tailored solutions",
    desc: "Get customized strategies designed to with your unique goals",
  },
  {
    icon: Globe,
    title: "Expert insights",
    desc: "Leverage industry-leading expertise to drive informed decisions",
  },
  {
    icon: FileText,
    title: "Data strategies",
    desc: "Make confident moves with insights backed by research & analytics.",
  },
  {
    icon: Headphones,
    title: "Ongoing support",
    desc: "Stay ahead with continuous guidance and recommendation",
  },
  {
    icon: Check,
    title: "Seamless execution",
    desc: "From planning to implementation, we ensure a smooth & process",
  },
];

const Features = () => {
  return (
    <section className="w-full py-20 bg-white dark:bg-[#0d1111]">
      <div className="container mx-auto px-4 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ amount: 0.3 }}
          className="flex flex-col items-center text-center"
        >
          <div
            className={`flex items-center gap-2 text-[#1F514C] dark:text-[#F4C27F] text-sm font-medium mb-5 ${inter.className}`}
          >
            <span className="w-2 h-2 rounded-full bg-[#1F514C] dark:bg-[#F4C27F]" />
            Features
          </div>

          <h2
            className={`
              text-[30px] leading-[40px]
              md:text-[40px] md:leading-[48px]
              max-w-3xl font-normal mb-16
              text-gray-900 dark:text-white/90
              ${hedvig.className}
            `}
          >
            Key benefits that set us apart <br /> from other ferns
          </h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl w-full"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.3 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            {benefits.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 25, scale: 0.92 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { type: "spring", stiffness: 90 },
                    },
                  }}
                  className={`flex flex-col items-center text-center gap-4 ${inter.className}`}
                >
                  <div className="bg-[#1F514C] dark:bg-[#F4C27F] w-12 h-12 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white dark:text-black" />
                  </div>

                  <p className="text-xl font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </p>

                  <p className="text-md opacity-70 leading-relaxed max-w-[220px] text-gray-700 dark:text-white/60">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
