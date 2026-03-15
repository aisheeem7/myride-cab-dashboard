import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyRide Analytics",
  description: "Real-time Cab Analytics Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className="antialiased bg-black text-white font-bold"
        style={{ fontFamily: 'Arial, sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
