import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const khTeka = localFont({
  src: [
    {
      path: "../src/app/fonts/kh teka/KHTeka-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../src/app/fonts/kh teka/KHTeka-LightItalic.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../src/app/fonts/kh teka/KHTeka-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../src/app/fonts/KHTeka-RegularItalic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../src/app/fonts/kh teka/KHTeka-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../src/app/fonts/kh teka/KHTeka-MediumItalic.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../src/app/fonts/kh teka/KHTeka-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../src/app/fonts/KHTeka-BoldItalic.ttf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../src/app/fonts/kh teka/KHTeka-Black.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../src/app/fonts/kh teka/KHTeka-BlackItalic.ttf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-kh-teka",
  display: "swap",
});

const khInterference = localFont({
  src: [
    {
      path: "../src/app/fonts/kh interface/KHInterference-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../src/app/fonts/kh interface/KHInterference-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../src/app/fonts/kh interface/KHInterference-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-kh-interference",
  display: "swap",
});

const khitHaungg = localFont({
  src: [
    {
      path: "../src/app/fonts/Myanmar/Khithaungg/Z20-KhitHaungg-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../src/app/fonts/Myanmar/Khithaungg/Z20-KhitHaungg-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../src/app/fonts/Myanmar/Khithaungg/Z20-KhitHaungg-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../src/app/fonts/Myanmar/Khithaungg/Z20-KhitHaungg-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-khit-haungg",
  display: "swap",
});

const a03Octagon = localFont({
  src: "../src/app/fonts/Myanmar/A03/A03_Octagon-Regular.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-a03-octagon",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Phone OFF | Trade-in Calculator",
  description: "Buy, Sell, Trade, Repair. Get an instant estimate for your device trade-in value.",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${khTeka.variable} ${khInterference.variable} ${khitHaungg.variable} ${a03Octagon.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111827] font-sans">
        {children}
      </body>
    </html>
  );
}
