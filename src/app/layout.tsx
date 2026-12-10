import type { Metadata, Viewport } from "next";
import { Jost, Marcellus } from "next/font/google";
import "./globals.css";
import "./style.scss";
import { WebProvider } from "../context-api/WebContext";
import LandingFooter from "../components/footer/LandingFooter";
import MobileBar from "../components/ContactButton/MobileBar";
import FormPopUp from "../components/forms/FormPopUp";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Samvasa | Private Pool Villa on the ECR & City Rooms in Anna Nagar",
  description:
    "A private pool villa on 20 acres at Marakkanam on the East Coast Road for up to 12 guests, and calm city rooms in Anna Nagar East. Book direct for the best rate and a late checkout.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A1B1A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${jost.variable} h-full antialiased`}
    >
      {/* Add Meta Pixel / GA4 / GTM / EazBot scripts for Samvasa here */}
      <body suppressHydrationWarning={true}>
        <WebProvider>
          {children}
          <LandingFooter />
          <MobileBar />
          <FormPopUp />
        </WebProvider>
      </body>
    </html>
  );
}
