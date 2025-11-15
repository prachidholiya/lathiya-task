declare module "react-slick" {
  import * as React from "react";

  export interface Settings {
    dots?: boolean;
    infinite?: boolean;
    speed?: number;
    slidesToShow?: number;
    slidesToScroll?: number;
    autoplay?: boolean;
    autoplaySpeed?: number;
    pauseOnHover?: boolean;
    arrows?: boolean;
    centerMode?: boolean;
    centerPadding?: string;
    prevArrow?: React.ReactNode;
    nextArrow?: React.ReactNode;
    responsive?: any[];
  }

  const Slider: React.FC<Settings & React.HTMLAttributes<HTMLDivElement>>;
  export default Slider;
}
