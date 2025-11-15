import {
  Hedvig_Letters_Serif,
  Inter,
  Playfair_Display,
  Poppins,
} from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
});

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const hedvig = Hedvig_Letters_Serif({
  subsets: ["latin"],
  weight: "400",
});
