import g from "../mob-page.module.css";
import s from "./phone-center.module.css";
import Image from "next/image";
import img from "../../../../public/cardImg/block-two-columns.webp";

import CodeSnippet from "../../components/сodeSnippet/сodeSnippet";

import type { Metadata } from "next";

export const metadata: Metadata = {
    metadataBase: new URL("https://atilda.ru"),

    title: "Тильда — два стандартных блока по горизонтали",
    description: "Тильда — два стандартных блока по горизонтали",
    keywords:
        "тильда, блоки, два блока, эффект, слайдер, код для тильды, модификация тильды",
    openGraph: {
        title: "Тильда — размещаем два стандартных блока по горизонтали",
        description: "Тильда — размещаем два стандартных блока по горизонтали",
        url: "https://atilda.ru/phone-center",
        siteName: "Atilda",
        images: {
            url: "/cardImg/block-two-columns.webp",
            width: 1200,
            height: 779,
            alt: "Тильда — два стандартных блока по горизонтали",
        },

        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Тильда — два стандартных блока по горизонтали",
        description: "Тильда — два стандартных блока по горизонтали",

        images: {
            url: "/cardImg/block-two-columns.webp",
            width: 1200,
            height: 779,
            alt: "Тильда — два стандартных блока по горизонтали",
        },
    },
};

export default function Page() {
    const codeExample = `
    <!--https://atilda.ru/blocks-two-columns-->
<style>
        
        /*ЗАМЕНИТЕ на ID вашего zero блока*/
        #rec797916134 .t396 {
            display: none;
        }
        
        .uc-doubleblock {
             display: grid;
             grid-template-columns: repeat(auto-fit, minmax(650px, 1fr));
        }
        
        .uc-childblock {
            height: 100%;
        }
        
        .t-prefix_2 {
            padding-left: 0;
        }
       
    </style>
    
    <script>
        let zeroBlock = document.querySelector(".uc-doubleblock");
        
        // ЗАМЕНИТЕ на ID вашего первого блока
        let blockOne = document.querySelector("#rec797893519");
        // ЗАМЕНИТЕ на ID вашего второго блока
        let blockTwo = document.querySelector("#rec799482309");
        
        zeroBlock.append(blockOne);
        zeroBlock.append(blockTwo);
        
    </script>
	`;
    return (
        <>
            <div className={g.heroBlock}>
                <h1 className={g.heroBlock__heading}>
                    Размещаем по горизонтали на{"\u00A0"}одном экране два
                    {"\u00A0"}стандартных блока
                </h1>
            </div>

            <main className={g.main}>
                <div className={g.main__inner}>
                    <Image
                        className={g.image}
                        src={img}
                        alt="название"
                        priority
                    />
                    <section>
                        <div className={s.caption}>
                            <p className={s.caption__text}>
                                Для данной модификации нужно будет создать zero
                                блок, → прописать ему дополнительный класс, →
                                далее ниже разместить два стандартных блока, →
                                создать блок T123 → вставить в него код → в коде
                                добавить id ваших блоков
                            </p>
                        </div>

                        <h2>Инструкция</h2>
                        <ul className={g.list}>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>1</span>
                                    <div>
                                        <p>
                                            Добавляем zero блок на страницу и
                                            все удаляем из него, оставляем его
                                            пустым
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>2</span>
                                    <div>
                                        <p>
                                            Переходим в настройки ZERO блока и
                                            добавляем класс{" "}
                                            <b>uc-doubleblock</b>
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>3</span>
                                    <div>
                                        <p>
                                            Добавляем два блока друг под другом
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>4</span>
                                    <div>
                                        <p>
                                            Добавляем блок Т123, и в него
                                            вставляем код
                                        </p>
                                        <p>
                                            {" "}
                                            <b>
                                                В коде нужно указать ID блоков:
                                            </b>
                                        </p>

                                        <ol>
                                            <li> id zero блока</li>
                                            <li> id певрого блока</li>
                                            <li> id второго блока</li>
                                        </ol>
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
