import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rehan Ansari — Portfolio",
  description:
    "Portfolio of Rehan Ansari — Computer Engineering Student & Aspiring SDE.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#0A1931]">
        {children}
      </body>
    </html>
  );
}
