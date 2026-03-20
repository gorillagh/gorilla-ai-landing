import type { Metadata } from "next";
import { Ubuntu, Montserrat } from "next/font/google";
import "./globals.css";

const ubuntu = Ubuntu({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-ubuntu",
});

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Gorilla AI — Custom AI Agents for African Businesses",
  description:
    "Building custom AI agents that help African businesses serve more customers, automate operations, and scale without limits.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${ubuntu.variable} ${montserrat.variable}`}
    >
      <head>
        <script src="/theme.js" defer />
      </head>
      <body>{children}</body>
    </html>
  );
}
