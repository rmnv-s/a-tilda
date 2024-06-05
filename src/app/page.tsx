import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
	return (
		<>
			<main className={styles.main}>
				<div className={styles.center}>
					<h1>A TILDA</h1>
				</div>
				<p>custom your tilda projects</p>
			</main>
			<p>2024</p>
		</>
	);
}
