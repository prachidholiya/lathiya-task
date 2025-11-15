"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CalendarIcon, ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { hedvig, inter } from "@/lib/fonts";

const ContactUs = () => {
  return (
    <section className="w-full py-8 bg-[#1F514C] dark:bg-[#0d1715]">
      <div className="container mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ amount: 0.3 }}
          className="flex flex-col lg:flex-row items-center gap-20"
        >
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ amount: 0.3 }}
            className="flex-1 max-w-xl text-white"
          >
            <div
              className={`flex items-center gap-2 mb-4 text-sm font-medium ${inter.className}`}
            >
              <span className="w-2 h-2 rounded-full bg-white dark:bg-[#F4C27F]" />
              <span className="dark:text-[#F4C27F]">Contact us</span>
            </div>

            <h2
              className={`
                ${hedvig.className} 
                text-[32px] md:text-[40px] leading-tight md:leading-12
                font-normal mb-10 dark:text-white/90
              `}
            >
              Get in touch with our <br /> experts team
            </h2>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.2 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.12 } },
              }}
              className="space-y-5"
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <Input
                  className="bg-white/10 text-white h-12 rounded-lg placeholder:text-white/80 border-none"
                  placeholder="Full Name"
                />
                <Input
                  className="bg-white/10 text-white h-12 rounded-lg placeholder:text-white/80 border-none"
                  placeholder="Email Address"
                />
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="dd-mm-yyyy"
                    className="bg-white/10 text-white h-12 rounded-lg placeholder:text-white/80 border-none"
                  />
                  <CalendarIcon className="absolute right-3 top-3 text-white/70 w-5 h-5" />
                </div>

                <Select>
                  <SelectTrigger className="bg-white/10  !text-white  border-none  w-full !h-12 rounded-lg">
                    <SelectValue placeholder="Service..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="consulting">Consulting</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="strategy">Strategy</SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Input
                  className="bg-white/10 text-white h-12 rounded-lg placeholder:text-white/80 border-none"
                  placeholder="Budget..."
                />
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Textarea
                  className="bg-white/10 text-white rounded-lg min-h-28 placeholder:text-white/80 border-none"
                  placeholder="How Can We Help?"
                />
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Button
                  className="
                    hidden md:flex items-center gap-3 text-base
                    bg-white/10 text-white cursor-pointer rounded-full px-6 py-3
                    hover:bg-white/20 transition
                  "
                >
                  Submit Your Form
                  <span className="bg-white  text-black rounded-full w-7 h-7 flex items-center justify-center -mr-3.5">
                    <motion.div
                      whileHover={{ x: 3 }}
                      whileTap={{ x: 6 }}
                      transition={{
                        type: "spring",
                        stiffness: 250,
                        damping: 20,
                      }}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </span>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ amount: 0.3 }}
            className="flex-1 max-w-xl"
          >
            <Image
              src="/static/contactUs.avif"
              width={600}
              height={800}
              alt="Contact Team"
              className="rounded-[40px] object-cover w-full h-auto dark:opacity-90 dark:brightness-[0.85]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactUs;
