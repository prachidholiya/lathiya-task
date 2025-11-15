"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { hedvig, inter } from "@/lib/fonts";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, SendHorizontal } from "lucide-react";
import { ModeToggle } from "../mode-toggle";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = -80;
      const top = element.getBoundingClientRect().top + window.scrollY + offset;

      window.scrollTo({ top, behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <nav className="sticky top-0 left-0 w-full bg-white dark:bg-[#0c0f0f] z-50  dark:border-white/10">
      <div
        className={`container mx-auto flex items-center justify-between py-6 px-4 xl:px-16 ${inter.className}`}
      >
        <div
          className={`flex items-center gap-2 text-gray-900 dark:text-gray-100 text-xl font-semibold ${hedvig.className}`}
        >
          <div className="w-8 h-8 bg-[#1F514C] dark:bg-[#1F514C] rounded-lg flex items-center justify-center text-white">
            <SendHorizontal className="-rotate-45 p-1" />
          </div>
          Stratex
        </div>

        <ul className="hidden md:flex items-center gap-6 text-gray-900 dark:text-gray-300 font-medium">
          <li
            onClick={() => scrollToSection("services")}
            className="hover:text-[#1F514C] dark:hover:text-white cursor-pointer"
          >
            Services
          </li>

          <li
            onClick={() => scrollToSection("features")}
            className="hover:text-[#1F514C] dark:hover:text-white cursor-pointer"
          >
            Features
          </li>

          <li
            onClick={() => scrollToSection("pricing")}
            className="hover:text-[#1F514C] dark:hover:text-white cursor-pointer"
          >
            Pricing
          </li>

          <li
            onClick={() => scrollToSection("how-it-works")}
            className="hover:text-[#1F514C] dark:hover:text-white cursor-pointer"
          >
            How it work
          </li>
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <ModeToggle />

          <Button className="text-base flex items-center gap-3 bg-[#1F514C] dark:bg-[#2c2c2c] text-white py-2 rounded-full px-4 hover:bg-[#15423f] dark:hover:bg-[#000000]">
            Get in touch
            <span className="bg-white dark:bg-black dark:text-white -mr-3 text-black rounded-full w-7 h-7 flex items-center justify-center overflow-hidden">
              <motion.div
                whileHover={{ x: 3 }}
                whileTap={{ x: 6 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </span>
          </Button>
        </div>

        <Button
          variant="outline"
          onClick={() => setOpen(!open)}
          className="md:hidden w-8 h-8 flex items-center justify-center relative z-50 border-none shadow-none bg-transparent"
        >
          <motion.span
            className="absolute w-7 h-[3px] bg-black dark:bg-white rounded-full"
            animate={open ? { rotate: 45 } : { rotate: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          />
          <motion.span
            className="absolute w-7 h-[3px] bg-black dark:bg-white rounded-full"
            animate={open ? { rotate: -45 } : { rotate: 0, y: 6 }}
            transition={{ duration: 0.25 }}
          />
        </Button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white dark:bg-[#0c0f0f] absolute top-full left-0 w-full py-6 z-40  dark:border-white/10"
          >
            <li
              onClick={() => scrollToSection("services")}
              className="py-2 hover:text-[#1F514C] dark:hover:text-white cursor-pointer"
            >
              Services
            </li>

            <li
              onClick={() => scrollToSection("features")}
              className="py-2 hover:text-[#1F514C] dark:hover:text-white cursor-pointer"
            >
              Features
            </li>

            <li
              onClick={() => scrollToSection("pricing")}
              className="py-2 hover:text-[#1F514C] dark:hover:text-white cursor-pointer"
            >
              Pricing
            </li>

            <li
              onClick={() => scrollToSection("how-it-works")}
              className="py-2 hover:text-[#1F514C] dark:hover:text-white cursor-pointer"
            >
              How it work
            </li>

            <div className="px-6 mt-4">
              <ModeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
