import s from "./page.module.css";
import Header from "./components/header/header";
import HeroHeading from "./components/heroHeading/HeroHeading";

export default function Home() {
    return (
        <>
            <main className={s.main}>
                <Header />
                <HeroHeading />
            </main>
        </>
    );
}
