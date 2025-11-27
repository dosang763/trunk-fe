import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import "react-datepicker/dist/react-datepicker.css";
import "react-toastify/dist/ReactToastify.css";
import "rsuite/Popover/styles/index.css";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../globals.css";

import { AppProvider } from "@/stores/AppProvider";
import StoreProvider from "@/stores/StoreProvider";
import { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";

const Metropolitano = localFont({
  src: [
    {
      path: "../../public/font/Metropolitano/Metropolitano-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/font/Metropolitano/Metropolitano-Black.woff2",
      weight: "900",
      style: "normal",
    },

    {
      path: "../../public/font/Metropolitano/Metropolitano-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  display: "swap",
  fallback: ["sans-serif"],
  variable: "--font-metropolitano",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  fallback: ["sans-serif"],
});

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "SmileToon",
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const messages = await getMessages();
  const { locale } = await params;
  return (
    <html lang={locale}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        />
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-4GEYH8ZP62"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);} 
            gtag('js', new Date());

            gtag('config', 'G-4GEYH8ZP62');
          `}
        </Script>
      </head>
      <body
        className={`${montserrat.className} ${Metropolitano.variable}  bg-white dark:bg-primary2`}
      >
        <NextIntlClientProvider messages={messages}>
          <StoreProvider>
            <AppProvider>{children}</AppProvider>
          </StoreProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
