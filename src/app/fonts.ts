import { Bodoni_Moda, Inter, Montserrat } from "next/font/google";

/* Downloaded at build time and served from our own site: visitors never contact Google.
   All three are under the SIL Open Font License (see README). */
export const headingFont = Bodoni_Moda({ variable: "--font-heading", subsets: ["latin"], axes: ["opsz"], display: "swap" });
export const bodyFont = Montserrat({ variable: "--font-body", subsets: ["latin"], display: "swap" });
// Numbers and codes: even, lining digits.
export const numberFont = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
