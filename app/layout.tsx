import type { Metadata } from "next";
import { Manrope, Epilogue } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const epilogue = Epilogue({
  subsets: ["latin"],
  variable: "--font-epilogue",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "606 Agency | High-End Editorial Strategy",
  description: "Disruptive 2026 Marketing Strategy execution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${manrope.variable} ${epilogue.variable} antialiased selection:bg-primary selection:text-surface`}
      >
        <div className="noise-bg mix-blend-overlay"></div>
        {children}
      </body>
    </html>
  );
}
