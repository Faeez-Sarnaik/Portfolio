import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faeez Sarnaik | MERN Stack Developer",
  description:
    "Portfolio of Faeez Sarnaik — MCA Graduate and MERN Stack Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}