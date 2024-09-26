import g from "../mob-page.module.css";
import s from "./phone-center.module.css";
import Image from "next/image";
import img from "../../../../public/cardImg/form-two-columns.webp";

import CodeSnippet from "../../components/сodeSnippet/сodeSnippet";

import type { Metadata } from "next";

export const metadata: Metadata = {
    metadataBase: new URL("https://atilda.ru"),
    title: "Тильда — форма в две колонки",
    description: "Тильда — адаптивная форма в две колонки",
    keywords:
        "тильда, форма,  эффект, модификация формы, код для тильды, модификация тильды",
    openGraph: {
        title: "Тильда —  адаптивная стандартная форма в две колонки",
        description: "Тilda —  адаптивная форма в две колонки",
        url: "https://atilda.ru/phone-center",
        siteName: "Atilda",
        images: {
            url: "/cardImg/phone-mob-menu.webp",
            width: 1200,
            height: 779,
            alt: "Тильда - форма в две колонки",
        },

        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Tilda — адаптивная стандартная форма в две колонки",
        description: "адаптивная стандартная форма в две колонки",

        images: {
            url: "/cardImg/phone-mob-menu.webp",
            width: 1200,
            height: 779,
            alt: "Тильда - форма в две колонки",
        },
    },
};

export default function Page() {
    const codeExample = `
 <!--https://atilda.ru/form-two-columns-->
<style>
  /*ЗАМЕНИТЕ на ID вашего zero блока*/
  #rec803219177 .t-form__inputsbox {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: flex-start;
    gap: 10px 20px;
  }

  /*ЗАМЕНИТЕ на ID вашего zero блока*/
  #rec803219177 .tn-form__submit {
    top: -80px;
    position: relative;
    grid-column: 2/3;
  }

  /*ЗАМЕНИТЕ на ID вашего zero блока*/
  #rec803219177 .tn-form__submit .t-submit {
    min-width: 100%;
    
  }


  @media (max-width: 768px) {
    /*ЗАМЕНИТЕ на ID вашего zero блока*/
    #rec803219177 .t-form__inputsbox { 
      grid-template-columns: 1fr;
      gap: 0;
  }
    /*ЗАМЕНИТЕ на ID вашего zero блока*/
    #rec803219177 .tn-form__submit {
      top: -20px;
      grid-column: 1;
      margin: 20px 0;
  }
}
     
</style>
	`;
    return (
        <>
            <div className={g.heroBlock}>
                <h1 className={g.heroBlock__heading}>
                    Форма zero блок в две колони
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
                                блок, → добавить и настроить форму, → создать
                                блок T123 → вставить в него код → в коде
                                добавить id блока zero формы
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
                                            {"\u00A0"}
                                            все удаляем из него, оставляем его
                                            {"\u00A0"}пустым
                                        </p>
                                        <b>
                                            Копируем Block IB,
                                            <i>он нужен для вставки в код</i>
                                        </b>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>2</span>
                                    <div>
                                        <p>
                                            Добавляем в блок форму <br />
                                            (нажимаем на + → Add form)
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>3</span>
                                    <div>
                                        <p>
                                            Добавляем поля в форму → INPUT
                                            FIELDS (в примере всего 5 полей)
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>4</span>
                                    <div>
                                        <p>
                                            {" "}
                                            На всех разрешениях растягиваем
                                            форму на всю ширину{" "}
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>5</span>
                                    <div>
                                        <p>
                                            Добавляем блок Т123, и в него
                                            вставляем код
                                        </p>
                                        <p>Контент → вставляем код</p>
                                        <p>В коде уазываем ID zero блока</p>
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
