import type { Metadata, Viewport } from "next";
import { Jost, Marcellus } from "next/font/google";
import Script from "next/script";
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

const siteUrl = "https://www.samvasa.com";
const siteTitle = "Samvasa | Private Pool Villa on ECR near Pondicherry";
const siteDescription =
  "Book Samvasa by the Sea, a private pool villa on 20 acres at Marakkanam on the ECR for up to 12 guests, or calm city rooms in Anna Nagar East, Chennai. Best rate when you book direct.";
const ogImage = {
  url: "/assets/915631ef5f7f7d34c02ca611a3f06de1.jpg",
  alt: "Samvasa by the Sea: private pool lit up at dusk",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Samvasa",
    "Samvasa by the Sea",
    "Samvasa City Edition",
    "private pool villa ECR",
    "villa near Pondicherry",
    "Marakkanam villa",
    "farm stay ECR",
    "villa for 12 guests near Chennai",
    "weekend getaway from Chennai",
    "rooms in Anna Nagar East",
    "stay in Anna Nagar Chennai",
  ],
  applicationName: "Samvasa",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Samvasa",
    locale: "en_IN",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },
  // Google Search Console "HTML tag" verification
  verification: {
    google: "oKxSRb3bVWak-LcF5Higch9RFcijy0oqWIsC_W-dFrg",
  },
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
      <head>
        {/* <!-- Google tag (gtag.js) --> */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-Y5DXBM3400"
        ></Script>
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());

        gtag('config', 'G-Y5DXBM3400');`}
        </Script>
        {/* <!-- Google Tag Manager --> */}
        <Script
          strategy="afterInteractive"
          id="gtm-script"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5WRLB2BR');`,
          }}
        />
      </head>
      <body suppressHydrationWarning={true}>
        {/* <!-- Google Tag Manager (noscript) --> */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5WRLB2BR"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          ></iframe>
        </noscript>
        {/* <!-- End Google Tag Manager (noscript) --> */}
        <WebProvider>
          {children}
          <LandingFooter />
          <MobileBar />
          <FormPopUp />
        </WebProvider>
      </body>
      {/* <!-- Eazbot Script (Next.js) --> */}
      <Script id="chatbot-config" strategy="afterInteractive">
        {`
          window.eazbotConfig = {
            ndid: "fb362511-1974-4c3b-92f8-f7f863f129bb",
            hid: "82537391",
          };
        `}
      </Script>
      <Script
        src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js"
        strategy="afterInteractive"
      />
    </html>
  );
}
