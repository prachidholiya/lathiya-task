"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const slides = [
  {
    img: "/static/works1.png",
    title: "Digital transformation",
    desc: "Leverage cutting-edge technology to modernize your business and stay ahead.",
  },
  {
    img: "/static/works2.png",
    title: "Business consulting",
    desc: "Gain a clear roadmap for growth with tailored strategies that align with your goals.",
  },
  {
    img: "/static/works2.png",
    title: "Operational efficiency",
    desc: "Streamline workflows and optimize processes to boost productivity and reduce costs.",
  },
  {
    img: "/static/works2.png",
    title: "Strategic planning",
    desc: "Build a sustainable future with data-driven insights and innovative solutions.",
  },
];

interface ArrowProps {
  onClick?: () => void;
}

function PrevArrow({ onClick }: ArrowProps) {
  return (
    <Button
      onClick={onClick}
      size="icon"
      className="
        absolute bg-[#1F514C] hover:bg-[#17423a]
        cursor-pointer -ml-3 left-4 lg:left-1/3 
        top-1/2 -translate-y-1/2 z-40
        w-12 h-12 rounded-full shadow-xl
        transition-all duration-300
      "
    >
      <ArrowLeft className="w-5 h-5 text-white" />
    </Button>
  );
}

function NextArrow({ onClick }: ArrowProps) {
  return (
    <Button
      onClick={onClick}
      size="icon"
      className="
        absolute bg-[#1F514C] hover:bg-[#17423a]
        cursor-pointer right-4 -mr-3 lg:right-1/3
        top-1/2 -translate-y-1/2 z-40
        w-12 h-12 rounded-full shadow-xl
        transition-all duration-300
      "
    >
      <ArrowRight className="w-5 h-5 text-white" />
    </Button>
  );
}

const ServicesCarousel = () => {
  const [active, setActive] = useState(0);
  const sliderRef = useRef<any>(null);

  useEffect(() => {
    setActive(0);
  }, []);

  const settings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    beforeChange: (_: number, next: number) => setActive(next),
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3, centerMode: true },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1, centerMode: true, centerPadding: "60px" },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1, centerMode: true, centerPadding: "40px" },
      },
    ],
  };

  return (
    <section className="w-full py-20 bg-white dark:bg-[#0d1111]">
      <div className="flex flex-col items-center text-center mb-16 px-4">
        <div className="flex items-center gap-2 text-[#1F514C] dark:text-[#F4C27F] text-sm font-medium mb-3">
          <span className="w-2 h-2 rounded-full bg-[#1F514C] dark:bg-[#F4C27F]" />
          Services
        </div>

        <h2 className="text-3xl lg:text-5xl font-normal text-gray-900 dark:text-white/90 max-w-3xl leading-tight">
          Reliable expertise to drive your greatest success
        </h2>
      </div>

      <div className="max-w-7xl mx-auto relative px-4">
        <style>{`
          .slick-slide {
            padding: 0 16px;
            transition: all 0.5s ease;
          }
          .slick-center {
            transform: scale(1);
          }
          .slick-slide:not(.slick-center) {
            transform: scale(0.85);
            opacity: 0.5;
          }
        `}</style>

        <Slider {...settings}>
          {slides.map((slide, index) => {
            const isActive = index === active;

            return (
              <div key={index} className="outline-none">
                <div
                  className={`
                    relative transition-all duration-700 ease-out mx-auto
                    ${isActive ? "shadow-2xl" : "shadow-md"}
                  `}
                  style={{ maxWidth: "560px" }}
                >
                  <div
                    className={`
                      relative w-full h-[420px] overflow-hidden
                      ${isActive ? "rounded-3xl" : "rounded-2xl"}
                      transition-all duration-700
                    `}
                  >
                    <img
                      src={slide.img}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <h3 className="text-white text-2xl font-semibold mb-3">
                        {slide.title}
                      </h3>
                      <p className="text-white/90 text-base leading-relaxed">
                        {slide.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Slider>
      </div>
    </section>
  );
};

export default ServicesCarousel;
