import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luvora — sedikit hal ajaib, khusus untukmu",
  description: "Sebuah scrapbook digital berisi kenangan, surat, dan banyak rasa sayang.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
