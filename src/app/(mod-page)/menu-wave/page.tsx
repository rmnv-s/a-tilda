import g from "../mob-page.module.css";
import s from "./menu-wave.module.css";

import CodeSnippet from "../../components/сodeSnippet/сodeSnippet";

import type { Metadata } from "next";

export const metadata: Metadata = {
    metadataBase: new URL("https://atilda.ru"),
    title: "Эффект волны при наведении на пункты меню",
    description: "Эффект волны при наведении на пункты меню",
    keywords:
        "тильда, меню, мобильное меню, телефон, код для тильды, модификация тильды",

    openGraph: {
        title: "Эффект волны при наведении на пункты меню",
        description: "Тильда — эффект волны при наведении на пункты меню",
        url: "https://atilda.ru/menu-wave",
        siteName: "Atilda",
        images: {
            url: "/cardImg/wave.webp",
            width: 1200,
            height: 779,
            alt: "Атильда - эффект волны при наведении",
        },

        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Эффект волны при наведении на пункты меню",
        description: "Тильда — эффект волны при наведении на пункты меню",

        images: {
            url: "/cardImg/wave.webp",
            width: 1200,
            height: 779,
            alt: "Эффект волны",
        },
    },
};

export default function PnoneCenter() {
    const codeExample = `
<!--https://atilda.ru/menu-wave-->
<script src="https://unpkg.com/split-type"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>

<script>
   
    const menuList = new SplitType('.t229__list_item')
    const listLink = document.querySelector('.t229__list_item');
    
    
    document.querySelectorAll(".t229__list_item").forEach((menuItem) => {
    menuItem.addEventListener("mouseenter", () => {
        
        gsap.to(menuItem.querySelectorAll(".char"), {
            y: -10,
            stagger: 0.05,
            duration: 0.3,
            ease: "power1.out",
        });
    });

    menuItem.addEventListener("mouseleave", () => {
        
        gsap.to(menuItem.querySelectorAll(".char"), {
            y: 0,
            stagger: 0.05,
            duration: 0.3,
            ease: "power1.out",
        });
    });
});
   
</script>
	`;
    return (
        <>
            <div className={g.heroBlock}>
                <h1 className={g.heroBlock__heading}>
                    Эффект волны при наведении на{"\u00A0"}пункты меню
                </h1>
            </div>

            <main className={g.main}>
                <div className={g.main__inner}>
                    <div className={g["video-container"]}>
                        <video
                            src="https://s3.timeweb.cloud/48653bd7-db6c6216-f896-4d4a-a4a6-b6cfa1723e7a/menu-wave.mp4"
                            width="100%"
                            height="100%"
                            autoPlay
                            muted
                            loop
                        />
                    </div>
                    <section>
                        <div className={s.caption}>
                            <p className={s.caption__text}>
                                Стандартное меню — блок МЕ103 «Меню в{"\u00A0"}
                                одну линию, ссылки на{"\u00A0"}страницы центру»
                            </p>
                        </div>

                        <h2>Инструкция</h2>
                        <ul className={g.list}>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>1</span>
                                    <div>
                                        <p>
                                            Добавляем блок меню МЕ 103 на
                                            страницу
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>2</span>
                                    <div>
                                        <p>Добавляем блок Т123</p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>3</span>
                                    <div>
                                        <p>
                                            В блоке T123 перходим в контент →
                                            вставляем код
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>4</span>
                                    <div>
                                        <p>Сохраняем</p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>5</span>
                                    <div>
                                        <p>Жмём опубликовать → смотрим</p>
                                    </div>
                                </div>
                            </li>
                        </ul>

                        <p>Код для вставки</p>

                        <CodeSnippet code={codeExample} language="html" />
                    </section>
                </div>
            </main>
        </>
    );
}
