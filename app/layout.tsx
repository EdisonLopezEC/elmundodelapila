import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { VisitTracker } from "@/components/VisitTracker";
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EL MUNDO DE LA PILA | Baterías, Relojería y Bazar",
  description: "Tienda especializada en baterías, pilas, relojería, bisutería y artículos de bazar. Productos de alta calidad para tus necesidades diarias.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark scroll-smooth">
      <body className={`${outfit.variable} bg-slate-950 text-slate-50 antialiased selection:bg-primary-500 selection:text-white`}>
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
