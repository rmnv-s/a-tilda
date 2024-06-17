import s from "./page.module.css";
import Header from "./components/header/header";

export default function Home() {
	return (
		<>
			<main className={s.main}>
				<Header />
				<h1 className={s.heading}>
					<span>Бесплатная</span>
					Библиотека модификаций для&nbsp;тильды
				</h1>
				<p>скоро — следите за новостями</p>
			</main>
		</>
	);
}
