"use client";

import { hedvig, inter } from "@/lib/fonts";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "Standard",
    price: 99,
    highlight: false,
    desc: "Perfect for small teams looking to streamline consulting processes",
    features: [
      "Personalized strategy sessions",
      "Essential business analytics",
      "Core reporting tools",
      "Up to 5 team members",
      "Dedicated email support",
      "Customizable workflow insights",
    ],
    button: "Request Consultation",
  },
  {
    name: "Premium",
    price: 299,
    highlight: true,
    tag: "Popular",
    desc: "Designed for growing consulting firms needing insights & support.",
    features: [
      "Unlimited strategy consultations",
      "Advanced business analytics",
      "Up to 10 team members",
      "Comprehensive reporting suite",
      "Up to 10 team members",
      "Priority email & chat support",
    ],
    button: "Get Started",
  },
];

const Pricing = () => {
  return (
    <section className="w-full py-20 bg-white dark:bg-[#0d1111]">
      <div className="container mx-auto px-4 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ amount: 0.3 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <div
            className={`flex items-center gap-2 text-[#1F514C] dark:text-[#F4C27F] text-sm font-medium ${inter.className}`}
          >
            <span className="w-2 h-2 rounded-full bg-[#1F514C] dark:bg-[#F4C27F]" />
            Pricing
          </div>

          <h2
            className={`
              text-[30px] leading-10
              md:text-[40px] md:leading-12
              max-w-3xl mt-4 font-normal
              text-gray-900 dark:text-white/90
              ${hedvig.className}
            `}
          >
            Flexible pricing tailored to <br /> your business needs
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ amount: 0.3 }}
              className={`
                rounded-3xl border p-10 relative
                ${
                  plan.highlight
                    ? "bg-[#F0FBEF] border-[#DDF2DD] dark:bg-[#11221f] dark:border-white/10"
                    : "bg-white border-gray-200 dark:bg-transparent dark:border-white/10"
                }
              `}
            >
              {plan.highlight && (
                <div className="absolute top-5 right-5 text-[12px] px-3 py-1 bg-white dark:bg-white/10 rounded-full border text-[#1F514C] dark:text-[#F4C27F] dark:border-white/20">
                  {plan.tag}
                </div>
              )}

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {plan.name}
              </h3>

              <p className="text-sm opacity-70 text-gray-700 dark:text-white/60 max-w-xs">
                {plan.desc}
              </p>

              <div className="mt-6 flex items-end gap-1">
                <p className="text-4xl font-semibold text-gray-900 dark:text-white">
                  ${plan.price}
                </p>
                <span className="opacity-70 text-gray-700 dark:text-white/60">
                  /Month
                </span>
              </div>

              <button
                className={`
                  w-full py-3 mt-6 rounded-full text-sm border
                  transition
                  ${
                    plan.highlight
                      ? "bg-[#1F514C] text-white hover:bg-[#17403a]"
                      : "bg-white text-black hover:bg-gray-100 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
                  }
                `}
              >
                {plan.button}
              </button>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Check
                      className={`
                        w-5 h-5
                        ${
                          plan.highlight
                            ? "text-[#1F514C] dark:text-[#F4C27F]"
                            : "text-[#1F514C] dark:text-[#F4C27F]"
                        }
                      `}
                    />
                    <p className="text-sm opacity-80 text-gray-800 dark:text-white/70">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
