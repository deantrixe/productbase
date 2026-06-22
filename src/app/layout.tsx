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
  title: "ProductBase — кейс-аналитика для продуктовых аналитиков",
  description:
    "База из 200+ реальных кейсов от Яндекса, Avito, Ozon. Решайте задачи, получайте разборы, готовьтесь к собеседованиям.",
  openGraph: {
    title: "ProductBase — кейс-аналитика для продуктовых аналитиков",
    description:
      "База из 200+ реальных кейсов от топ-компаний. Готовьтесь к продуктовым собеседованиям.",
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
