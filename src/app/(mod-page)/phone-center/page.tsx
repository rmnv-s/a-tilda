import g from "../mob-page.module.css";
import s from "./phone-center.module.css";
import Image from "next/image";
import img from "../../../../public/cardImg/phone-mob-menu.webp";

import CodeSnippet from "../../components/сodeSnippet/сodeSnippet";

import type { Metadata } from "next";

export const metadata: Metadata = {
    metadataBase: new URL("https://atilda.ru"),
    title: "Тильда — телефон в стандартном меню по центру",
    description: "Тильда — телефон в стандартном меню по центру",
    keywords:
        "тильда, меню, мобильное меню, эффект, телефон, код для тильды, модификация тильды",
    openGraph: {
        title: "Тильда — модификация стандартного меню",
        description: "Tilda — модификация стандартного меню",
        url: "https://atilda.ru/phone-center",
        siteName: "Atilda",
        images: {
            url: "/cardImg/phone-mob-menu.webp",
            width: 1200,
            height: 779,
            alt: "Тильда - телефон в стандартном меню по центру",
        },

        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Tilda — модификация мобильного меню",
        description:
            "Мобильное меню тильда с телефоном по центру на мобильных устройств",

        images: {
            url: "/cardImg/phone-mob-menu.webp",
            width: 1200,
            height: 779,
            alt: "Атильда - эффект волны при наведении на пункты меню",
        },
    },
};

export default function PnoneCenter() {
    const codeExample = `
<!--https://atilda.ru/phone-center-->
<style>
  @media only screen and (max-width: 980px) {
    /*укажите свой ID блока меню*/
    #rec800497314 .t456__list_item:last-child a.t-menu__link-item {
      display: none;
  }
    .t456__leftwrapper {
      display: none;
    }  
  }	
  
  .mob-center {
    display: block !important;
    position: absolute;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}
</style>
	
<script>
  const phone = document.querySelector(
    // укажите свой ID блока меню
    #rec800497314 .t456__list_item:last-child
  );

  const phoneClone = phone.cloneNode(true);
  const phoneLinkMobile = phoneClone.querySelector('.t-menu__link-item');

  if (phoneLinkMobile) {
	phoneLinkMobile.classList.add('mob-center'); 
  }
  
  const menuMobile = document.querySelector(".tmenu-mobile__container");
  menuMobile.append(phoneClone);

</script>
	`;
    return (
        <>
            <div className={g.heroBlock}>
                <h1 className={g.heroBlock__heading}>
                    Номер телефона в{"\u00A0"}стандартном меню по{"\u00A0"}
                    центру на{"\u00A0"}мобильных устройствах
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
                                Стандартное меню тильды — блок МЕ201
                                <br />
                                «Меню с логотипом слева, ссылки на{"\u00A0"}
                                страницы справа»
                            </p>
                            <p className={s.caption__text}>
                                Бывает нужно добавить в список меню номер
                                телефона или кнопку,{"\u00A0"}и что бы на
                                мобильном версии телефон был по центру экрана
                            </p>
                        </div>

                        <h2>Инструкция</h2>
                        <ul className={g.list}>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>1</span>
                                    <div>
                                        <p>
                                            Добавляем блок меню МЕ 201 на
                                            {"\u00A0"}страницу
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>2</span>
                                    <div>
                                        <p>
                                            Контент → список пунктов меню →
                                            добавляем телефон
                                        </p>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className={g.list__text}>
                                    <span className={g.number}>3</span>
                                    <div>
                                        <p>
                                            Настройки → настройки мобильной
                                            версии
                                        </p>
                                        <p>
                                            Проставляем галочку → Показывать
                                            «гамбургер» в мобильной версии
                                        </p>
                                        <p>
                                            Проставляем галочку → Располагать
                                            логотип в шапке меню в мобильной
                                            версии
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
                                    <span className={g.number}>4</span>
                                    <div>
                                        <p>Добавляем блок Т123 </p>
                                        <p>Контент → вставляем код</p>
                                        <p>
                                            В коде меняем ID (копировали на
                                            прошлом шаге)
                                        </p>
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
