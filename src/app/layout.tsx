import type { Metadata } from "next";
import "./globals.css";
import MaintenancePage from "./maintenance/page";

export const metadata: Metadata = {
  title: "Temporarily under maintenance | Deepti Sherawat",
  description:
    "The Deepti Sherawat website is temporarily under maintenance.",
  icons: {
    icon: "/deepa-chakra-small.svg",
    shortcut: "/deepa-chakra-small.svg",
    apple: "/deepa-chakra-small.svg",
  },
};

export default function RootLayout() {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <MaintenancePage />
        {/* Existing routes are intentionally disabled during maintenance. */}
        {/* {children} */}
      </body>
    </html>
  );
}
