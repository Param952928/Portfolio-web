import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "../Component/Navbar/Navbar";
import Footer from "../Component/Footer/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-instrument-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata = {
  metadataBase: new URL("https://portfolio-web-rosy-ten.vercel.app"),
  title: {
    default: "Paramjeet Singh · Full Stack Developer",
    template: "%s · Paramjeet Singh",
  },
  description:
    "Portfolio of Paramjeet Singh Rathore, a Full Stack Developer with 4+ years of experience building SaaS, voice AI and eCommerce products with React, Next.js, Node.js and AWS.",
  openGraph: {
    title: "Paramjeet Singh · Full Stack Developer",
    description: "SaaS, voice AI and eCommerce products built with React, Next.js, Node.js and AWS.",
    images: ["/assets/Dp.jpg"],
    type: "website",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b1020" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

// Applies the saved theme before first paint to avoid a flash. Light is the default.
const themeScript = `try{document.documentElement.classList.toggle('dark',localStorage.getItem('theme')==='dark')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="pt-24 sm:pt-28">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
