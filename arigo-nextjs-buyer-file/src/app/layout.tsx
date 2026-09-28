import "../styles/index.css"
import type { Metadata, Viewport } from "next";
import {
  Instrument_Sans,
  Phudu,
  Bricolage_Grotesque,
  Source_Serif_4,
  Source_Sans_3,
} from "next/font/google";



const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

const phudu = Phudu({
  subsets: ["latin"],
  variable: "--font-phudu",
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-source-serif",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thecrimsonpr.com"),
  title: "The Crimson PR",
  description: "PR for immigration, visa, academia, scientific publications and business plans.",
};

export const viewport: Viewport = {
  themeColor: "#F7F3EC",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${instrumentSans.variable}
          ${phudu.variable}
          ${bricolageGrotesque.variable}
          ${sourceSerif.variable}
          ${sourceSans.variable}
        `}
      >
        {children}
      </body>
    </html>
  );
}