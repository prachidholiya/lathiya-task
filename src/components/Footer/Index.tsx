"use client";

import { ArrowUpRight, SendHorizontal } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-white dark:bg-[#0c0f0f] pt-16 pb-12">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="max-w-md space-y-5 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-md bg-[#1F514C] flex items-center justify-center text-white">
                <SendHorizontal className="-rotate-45 p-1" />
              </div>
              <h1 className="text-2xl font-semibold dark:text-white">
                Stratex
              </h1>
            </div>

            <p className="text-gray-600 dark:text-white/70 leading-relaxed">
              Optimize your business strategy <br />
              with expert consulting solutions
            </p>

            <p className="flex items-center gap-1 text-gray-700 dark:text-white/70">
              Template by{" "}
              <span className="flex items-center gap-1 font-medium cursor-pointer">
                <ArrowUpRight size={16} /> Insert Supply
              </span>
            </p>
          </div>

          <div className="flex   justify-between md:justify-start lg:justify-between gap-16 col-span-1 md:col-span-1 lg:col-span-3">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold dark:text-white">Menu</h3>
              <ul className="space-y-2 text-gray-600 font-medium dark:text-white/60">
                <li>Services</li>
                <li>Features</li>
                <li>Pricing</li>
                <li>How it work</li>
                <li>Team</li>
                <li>Error 404</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold dark:text-white">
                Follow us:
              </h3>
              <ul className="space-y-2 text-gray-600 font-medium dark:text-white/60">
                <li>Instagram</li>
                <li>Linkedin</li>
                <li>Twitter</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold dark:text-white">Contact</h3>
              <ul className="space-y-2  text-gray-600 font-medium dark:text-white/60">
                <li>Insert.supply@gmail.com</li>
                <li>+123 456 789</li>
                <li>California, USA</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row justify-between items-center text-gray-500 dark:text-white/50 text-sm gap-4">
          <p>Copyright@2024</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
