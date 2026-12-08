import "./globals.css";
import Intro from "@/components/Intro";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const sans = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
export const metadata = {
  title: "NITRA — Fine Jewellery",
  description: "Timeless craftsmanship, modern sensibility.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Intro>{children}</Intro>
      </body>
    </html>
  );
}
