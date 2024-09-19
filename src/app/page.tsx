import s from "./page.module.css";
import Header from "./components/header/header";
import HeroHeading from "./components/heroHeading/HeroHeading";
import Projects from "./components/projects/projects";
import Footer from "./components/footer/footer";

export default function Home() {
    return (
        <>
            <Header />
            <HeroHeading />
            <main className={s.main}>
                <Projects />
            </main>
        </>
    );
}
