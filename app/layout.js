import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({ weight: ["500", "600", "700"], subsets: ["latin"], variable: "--f-display" });
const body = Jost({ subsets: ["latin"], variable: "--f-body" });

export const metadata = {
  title: "Guru DJ & Decor | DJ sound and event decoration in Bari, Dholpur",
  description: "DJ sound, wedding decoration, haldi and mehndi setups, house decoration and private parties in Bari, Dholpur, Rajasthan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
