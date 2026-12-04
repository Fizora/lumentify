import type { Metadata } from "next";
import { Epilogue, Geist_Mono, Ubuntu } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import { siteContent } from "@/const/data";

const sans = Epilogue({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.siteUrl),
  title: {
    default: siteContent.metadata.title,
    template: siteContent.metadata.template,
  },
  description: siteContent.metadata.description,
  applicationName: siteContent.brandName,
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll="smooth"
      className={`${sans.variable} ${mono.variable} ${ubuntu.variable} h-full antialiased scrollbar-thin`}
    >
      <body className="min-h-full w-full flex flex-col overflow-x-clip bg-black">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
