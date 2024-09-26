import s from "./page.module.css";

import HeroHeading from "./components/heroHeading/HeroHeading";
import Projects from "./components/projects/projects";

export default function Home() {
    return (
        <>
            <HeroHeading />
            <main className={s.main}>
                <Projects />
            </main>
        </>
    );
}
