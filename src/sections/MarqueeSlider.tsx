import Image from "next/image";
import { Marquee } from "@/components/ui/marquee";
import { inter } from "@/lib/fonts";

const logos = [
  { img: "/static/marquee.svg" },
  { img: "/static/marquee2.svg" },
  { img: "/static/marquee3.svg" },
];

export function MarqueeSlider() {
  return (
    <section className="w-full pb-16">
      <div className="max-w-xl mx-auto px-4">
        <h3
          className={`
            text-center text-base lg:text-lg font-medium mb-10
            text-gray-900 dark:text-white/80
            ${inter.className}
          `}
        >
          We&apos;ve partnered with:
        </h3>

        <div className="relative flex w-full items-center justify-center overflow-hidden">
          <Marquee pauseOnHover className="flex items-center gap-10 [--duration:8s]">
            {logos.map((logo, index) => (
              <div key={index} className="flex items-center justify-center px-4">
                <Image
                  src={logo.img}
                  alt="partner-logo"
                  width={80}
                  height={50}
                  className="object-contain dark:opacity-80 dark:brightness-[0.85]"
                />
              </div>
            ))}
          </Marquee>

          <div className="absolute inset-y-0 left-0 w-32 pointer-events-none bg-linear-to-r from-white to-transparent dark:from-[#0d1111] dark:to-transparent" />
          <div className="absolute inset-y-0 right-0 w-32 pointer-events-none bg-linear-to-l from-white to-transparent dark:from-[#0d1111] dark:to-transparent" />
        </div>
      </div>
    </section>
  );
}
