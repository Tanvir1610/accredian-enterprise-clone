import type { Metadata, Viewport } from "next";
import { Poppins, Manrope } from "next/font/google";
import "./globals.css";

// Display face — rounded geometric sans, echoing the reference site's headings.
const display = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

// Body face — clean and readable.
const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Accredian Enterprise — Next-Gen expertise for your enterprise",
  description:
    "Cultivate high-performance teams through applied, expert-led learning. Tailored solutions, industry insights, and expert guidance for the enterprise.",
  keywords: ["corporate training", "enterprise upskilling", "L&D", "reskilling", "team learning"],
  openGraph: {
    title: "Accredian Enterprise — Next-Gen expertise for your enterprise",
    description: "Applied, expert-led learning tailored to your enterprise teams.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2f6bff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans bg-white">{children}</body>
    </html>
  );
}
