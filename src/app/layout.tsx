import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin", "cyrillic"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ProductBase — медиа о продукте, метриках и росте",
  description:
    "Авторские разборы продуктов, бизнес-моделей и приёмов роста на примере реальных компаний.",
  openGraph: {
    title: "ProductBase — медиа о продукте, метриках и росте",
    description:
      "Авторские разборы продуктов, бизнес-моделей и приёмов роста на примере реальных компаний.",
    url: "https://productbase.ru",
    siteName: "ProductBase",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${lora.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
