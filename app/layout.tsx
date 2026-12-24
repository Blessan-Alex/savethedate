import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anith & Blessy — Save the Date",
  description: "We invite you to mark your calendar. 14 January 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}