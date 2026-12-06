import type { Metadata, Viewport } from "next";
import { Geist, Bricolage_Grotesque } from "next/font/google";
import { FloatingHearts } from "@/core/components/effects/FloatingHearts";
import { TapHearts } from "@/core/components/effects/TapHearts";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Para JMMF",
  description: "Um cantinho só nosso.",
};

export const viewport: Viewport = {
  themeColor: "#fff0f3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt"
      className={`${geistSans.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <FloatingHearts />
        <TapHearts />
        <main className="relative z-10 mx-auto min-h-dvh w-full max-w-md px-5 pb-12 pt-6">
          {children}
        </main>
      </body>
    </html>
  );
}
