
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import Layoutwrapper from "@/components/Layout/Layoutwrapper";
import ToastProvider from "@/components/ToastProvider";
import Stickyfooter from "@/components/Stickyfooter";
import InquiryChat from "@/components/InquiryChat";




const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "Hybrid B2B Marketplace in India | Inquiry Bazaar",
  description:
    "Inquiry Bazaar is the Smartest B2B Marketplace, combining marketplace and performance marketing to deliver high-intent business inquiries and real growth.",
  openGraph: {
    title: "Hybrid B2B Marketplace in India | Inquiry Bazaar",
    description:
      "Inquiry Bazaar is the Smartest B2B Marketplace, combining marketplace and performance marketing to deliver high-intent business inquiries and real growth.",
    url: "https://inquirybazaar.com",
    siteName: "Inquiry Bazaar",
    images: [
      {
        url: "https://inquirybazaar.com/logoo.png",
        alt: "Inquiry Bazaar",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },


  verification: {
    google: "6bbu4UfJBXU6bw_utiN0GWbpnttBceKaSZe77oyWJME",
  },
  alternates: {
    canonical: "https://inquirybazaar.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
    >
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({
                'gtm.start': new Date().getTime(),
                event:'gtm.js'
              });
              var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),
                  dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-PQSVK9SL');
          `}
        </Script>
      </head>

      <body className="h-full font-sans">
        {/* Google Tag Manager - NoScript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PQSVK9SL"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-CPKW84FGMJ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-CPKW84FGMJ');
          `}
        </Script>

        <ToastProvider />

        <Layoutwrapper>
          <Stickyfooter />
          {children}
        </Layoutwrapper>

        <InquiryChat />

        {/* Contentsquare */}
        <Script
          src="https://t.contentsquare.net/uxa/eed592bfb5b81.js"
          strategy="afterInteractive"
        />

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);
              t.async=1;
              t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];
              y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "wpdsdgoo5y");
          `}
        </Script>
      </body>
    </html>
  );
}
