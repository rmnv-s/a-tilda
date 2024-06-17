"use client";
import s from "./page.module.css";
import Header from "./components/header/header";
import { motion, Variants } from "framer-motion";

const listItemVariants = {
	initial: { opacity: 0, y: 30 },
	animate: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function Home() {
	return (
		<>
			<main className={s.main}>
				<Header />
				<motion.h1
					className={s.heading}
					variants={listItemVariants}
					initial="initial"
					animate="animate"
				>
					<span>Бесплатная</span>
					Библиотека модификаций для&nbsp;тильды
				</motion.h1>
				<p>скоро — следите за новостями</p>
			</main>
		</>
	);
}
