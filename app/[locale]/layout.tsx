import "../globals.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "react-toastify/dist/ReactToastify.css";
import "react-datepicker/dist/react-datepicker.css";
import "rsuite/Popover/styles/index.css";

import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";

import { Montserrat } from "next/font/google";
import { Metadata } from "next";
import { AppProvider } from "@/stores/AppProvider";
import StoreProvider from "@/stores/StoreProvider";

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
  params: { locale: string };
}>) {
  const messages = await getMessages({ locale: params.locale });

  return (
    <html lang={params.locale}>
      <body className={montserrat.className}>
        <NextIntlClientProvider messages={messages} locale={params.locale}>
          <StoreProvider>
            <AppProvider>{children}</AppProvider>
          </StoreProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
