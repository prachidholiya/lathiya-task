"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { inter, hedvig } from "@/lib/fonts";
import { motion } from "framer-motion";

const faqItems = [
  {
    question: "How does your consulting process work?",
    answer:
      "Our consulting process starts with understanding your business needs, followed by strategic planning and tailored execution.",
  },
  {
    question: "What industries do you specialize in?",
    answer:
      "We specialize in multiple sectors including finance, technology, healthcare, and small businesses.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Most clients begin to see measurable improvements within the first 4–6 weeks.",
  },
  {
    question: "Do you offer one-time consultations?",
    answer:
      "Yes, we provide both one-time consultations and long-term partnership plans.",
  },
  {
    question: "Can small businesses afford your services?",
    answer:
      "Absolutely. Our pricing is flexible and designed to support companies of all sizes.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply reach out through our contact page and we’ll walk you through the onboarding process.",
  },
];

const FAQ = () => {
  return (
    <section className="w-full max-w-3xl mx-auto py-24">
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ amount: 0.3 }}
        className={`flex items-center justify-center gap-2 text-sm mb-4 ${inter.className}`}
      >
        <span className="w-2 h-2 rounded-full bg-[#1F514C] dark:bg-[#F4C27F]" />
        <span className="text-[#1F514C] dark:text-[#F4C27F] font-medium">FAQ</span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ amount: 0.3 }}
        className={`
          text-center text-[32px] md:text-[40px] leading-[42px] md:leading-[52px]
          font-normal mb-14 text-gray-900 dark:text-white/90
          ${hedvig.className}
        `}
      >
        Answers to your most <br /> common questions
      </motion.h2>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
      >
        <Accordion type="single" collapsible className="w-full max-w-xl px-5  mg:mx-auto">
          {faqItems.map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              <AccordionItem
                value={`item-${index}`}
                className="border-b border-gray-200 dark:border-white/10"
              >
                <AccordionTrigger
                  className="
                    py-6 text-left text-lg font-medium 
                    text-gray-900 dark:text-white/90 cursor-pointer
                  "
                >
                  {item.question}
                </AccordionTrigger>

                <AccordionContent
                  className="
                    pb-6 text-gray-600 dark:text-white/60 text-base leading-relaxed
                  "
                >
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </motion.div>
    </section>
  );
};

export default FAQ;
