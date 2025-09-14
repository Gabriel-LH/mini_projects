import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Modo de Renderizado",
  description: "Conociendo los modos de renderizado de next app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
