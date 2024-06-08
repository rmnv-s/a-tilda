import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
import Footer from "./components/footer/footer";
import { YandexMetrica } from "./components/yandexMetrica/YandexMetrica";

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
			<body className={inter.className}>
				<YandexMetrica yid={97520895} />

				{children}
				<Footer />
			</body>
		</html>
	);
}
