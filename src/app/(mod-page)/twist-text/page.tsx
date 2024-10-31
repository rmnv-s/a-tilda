import g from "../mob-page.module.css";
import s from "./twist-text.module.css";

import CodeSnippet from "../../components/сodeSnippet/сodeSnippet";

import type { Metadata } from "next";

export const metadata: Metadata = {
    metadataBase: new URL("https://atilda.ru"),
    title: "Эффект закручивания текста",
    description: "Эффект закручивания текста",
    keywords: "тильда, фишки, текст, ховер, эффект, приёмы, модификации",

    openGraph: {
        title: "Эффект закручивания текста",
        description: "Тильда — эффект закручивания текста",
        url: "https://atilda.ru/menu-wave",
        siteName: "Atilda",
        images: {
            url: "/cardImg/twisttext.webp",
            width: 1200,
            height: 779,
            alt: "Атильда - эффект закручивания текста",
        },

        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Эффект эффект закручивания текста",
        description: "Тильда — эффект закручивания текста",

        images: {
            url: "/cardImg/twisttext.webp",
            width: 1200,
            height: 779,
            alt: "Эффект закручивания текста",
        },
    },
};

export default function TwistText() {
    const codeExample = `
<!--https://atilda.ru/twist-text-->
<style>
    :root {
        --duration: 0.6s;
        --easing: cubic-bezier(0.8, 0, 0.25, 0.7);
    }

    /* укажите ваш id zero блока */
    #rec806985777 .mod-text {
        font-size: 100px;
        font-family: Arial, Sans-Serif;
        font-weight: bold;
        cursor: pointer;
        display: inline-block;
        text-decoration: none;
        overflow: hidden;
        color: #1a1a1a;
        width: auto;
        height: 1.1em !important;
    }

    /* укажите ваш id zero блока */
    #rec806985777 .mod-text:hover .letter {
        transform: translateY(-100%);
    }

    /* укажите ваш id zero блока */
    #rec806985777 .mod-text .block:last-child {
        color: #e40b9b;
    }

    .letter {
        display: inline-block;
        position: relative;
        transition: transform var(--duration) var(--easing);
        transition-delay: var(--delay);
    }
</style>

<script>
    /* укажите ваш id zero блока */
    const header = document.querySelectorAll('#rec806985777 .mod-text');

    header.forEach((element) => {
    let innerText = element.innerText;
    element.innerHTML = ""; // Очищаем текст

    let textContainer = document.createElement("div");
    textContainer.classList.add("block");

    // Создаем span для каждой буквы
    for (let i = 0; i < innerText.length; i++) {
    let span = document.createElement("span");
    span.innerText =
    innerText[i] === " " ? "\xa0" : innerText[i];
    span.classList.add("letter");

    span.style.setProperty("--delay",  (i * 0.02) + "s");
    textContainer.appendChild(span);
    }

    // Клонируем текстовый контейнер для второго текста
    element.appendChild(textContainer);
    element.appendChild(textContainer.cloneNode(true));
    });
</script>
	`;
    return (
        <>
            <div className={g.heroBlock}>
                <h1 className={g.heroBlock__heading}>
                    Закручивание текста при ховере
                </h1>
            </div>

            <main className={g.main}>
                <div className={g.main__inner}>
                    <div className={g["video-container"]}>
                        <video
                            src="https://s3.timeweb.cloud/48653bd7-db6c6216-f896-4d4a-a4a6-b6cfa1723e7a/a-tilda/twist-text2.mp4"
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
                                Zero блок с текстом
                            </p>
                        </div>

                        <h2>Инструкция</h2>
                        <ul className={g.list}>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>1</span>
                                    <div>
                                        <p>Добавляем Zero блок </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>2</span>
                                    <div>
                                        <p>
                                            Пишем текст (в примере 3 тектовых
                                            заголовка) и каждому добавляем класс
                                            mod-text
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>3</span>
                                    <div>
                                        <p>
                                            Копируем id zero блока (настройка →
                                            Block id)
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>4</span>
                                    <div>
                                        <p>Добавляем блок T123 </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>5</span>
                                    <div>
                                        <p>
                                            {" "}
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
                                        <p>
                                            В коде нужно указать ваш ID Zero
                                            блока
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
