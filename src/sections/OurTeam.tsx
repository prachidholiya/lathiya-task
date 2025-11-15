import { Button } from "@/components/ui/button";
import { hedvig } from "@/lib/fonts";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

const team = [
  {
    img: "/static/works1.png",
    name: "Sarah Mitchell",
    role: "Lead Consultant",
  },
  {
    img: "/static/works2.png",
    name: "James Carter",
    role: "Business Expertuitant",
  },
  {
    img: "/static/works3.png",
    name: "Emily Ross",
    role: "Efficiency Specialist",
  },
  {
    img: "/static/works2.png",
    name: "Daniel Lee",
    role: "Financial & Growth Advisor",
  },
  {
    img: "/static/works1.png",
    name: "Olivia Stone",
    role: "Strategy Consultant",
  },
];

function PrevArrow(props: any) {
  const { onClick } = props;
  return (
    <Button
      onClick={onClick}
      size="icon"
      className="absolute left-1/2 -translate-x-[70px] bg-[#1F514C] -bottom-16 z-30 w-12 h-12 rounded-full  hover:bg-primary/90 text-primary-foreground"
    >
      <ChevronLeft className="w-6 h-6" />
    </Button>
  );
}

function NextArrow(props: any) {
  const { onClick } = props;
  return (
    <Button
      onClick={onClick}
      size="icon"
      className="absolute left-1/2 translate-x-5 -bottom-16 z-30 w-12 h-12 rounded-full bg-[#1F514C] hover:bg-primary/90 text-primary-foreground"
    >
      <ChevronRight className="w-6 h-6" />
    </Button>
  );
}

const TeamCarousel = () => {
  const settings = {
    infinite: true,
    speed: 700,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className={`text-center max-w-xl text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-16  mx-auto ${hedvig.className}`}>
          Meet the experts behind your business success
        </h2>

        <div className="relative pb-20">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-32 md:w-52 bg-linear-to-r from-background via-background/80 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-32 md:w-52 bg-linear-to-l from-background via-background/80 to-transparent z-10" />

          <Slider {...settings}>
            {team.map((member, index) => (
              <div key={index} className="px-3">
                <div className="rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="relative aspect-3/4 w-full">
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-xl font-semibold mb-1">
                        {member.name}
                      </h3>
                      <p className="text-sm text-white/90">{member.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default TeamCarousel;
