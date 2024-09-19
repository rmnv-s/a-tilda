import type { Metadata } from "next";

import "./globals.css";
import localFont from "next/font/local";

import Footer from "./components/footer/footer";
import { YandexMetrica } from "./components/yandexMetrica/YandexMetrica";

const atildaFont = localFont({
    src: [
        {
            path: "./components/assets/fonts/Atilda-regular.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "./components/assets/fonts/Atilda-bold.woff2",
            weight: "700",
            style: "bold",
        },
    ],
});

export const eneFont = localFont({
    src: [
        {
            path: "./components/assets/fonts/Ene-Regular.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "./components/assets/fonts/Ene-Medium.woff2",
            weight: "500",
            style: "medium",
        },
        {
            path: "./components/assets/fonts/Ene-Bold.woff2",
            weight: "700",
            style: "bold",
        },
    ],
});

export const metadata: Metadata = {
    title: "A-tilda",
    description: "кастомизируй тильду",
    keywords: "тильда, код для тильды, кастомные функции тильды",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html suppressHydrationWarning lang="ru">
            <body className={atildaFont.className}>
                <YandexMetrica yid={97520895} />

                {children}
                <Footer />
            </body>
        </html>
    );
}
