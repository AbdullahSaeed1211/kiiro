import { Anton, Boldonse, Inter_Tight } from "next/font/google";

// The three families the neoclassical design system uses.
// Anton (condensed display), Boldonse (heavy display), Inter Tight (body).
export const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

export const boldonse = Boldonse({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-boldonse",
  display: "swap",
});

export const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  style: ["normal", "italic"],
});
