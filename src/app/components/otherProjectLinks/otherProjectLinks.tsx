"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import cardsData from "../projects/cardsData";
import s from "./otherProjectLinks.module.css";
import Image from "next/image";
import SvgStar from "../assets/icons/star";

interface Card {
    id: string;
    slug: string;
    title: string;
    path: string;
}

function OtherProjectLinks() {
    const pathname = usePathname(); // Получаем текущий путь

    // Извлекаем сегмент пути, который соответствует path карточки
    const currentPath = pathname.split("/").pop();

    // Найдите индекс текущей карточки по path
    const currentIndex = cardsData.findIndex(
        (card: Card) => card.path === currentPath
    );

    // Проверяем корректность currentIndex
    if (currentIndex === -1) {
        return <div>Карточка не найдена</div>; // Этот блок сработает, если карточка не найдена
    }

    // Определяем предыдущую и следующую карточки
    const prevCard =
        cardsData[(currentIndex - 1 + cardsData.length) % cardsData.length];
    const nextCard = cardsData[(currentIndex + 1) % cardsData.length];

    const prevImage = prevCard.image; // Изображение предыдущей карточки
    const nextImage = nextCard.image; // Изображение следующей карточки

    return (
        <section className={s.section}>
            <h3 className={s.section__heading}>Другие модификации</h3>
            <ul className={s.list}>
                <Link className={s.link} href={`/${prevCard.path}`}>
                    <li className={s.list__item}>
                        <div className={s["list__item-inner"]}>
                            <Image
                                className={s.image}
                                src={prevImage} // Используем изображение предыдущей карточки
                                width={300}
                                alt={prevCard.title}
                                priority
                            />

                            <div className={s.list__title}>
                                <p>{prevCard.title}</p>
                                <SvgStar className={s["svg-star"]} />
                            </div>
                        </div>
                    </li>
                </Link>

                <Link className={s.link} href={`/${nextCard.path}`}>
                    <li className={s.list__item}>
                        <div className={s["list__item-inner"]}>
                            <Image
                                className={s.image}
                                src={nextImage} // Используем изображение предыдущей карточки
                                width={300}
                                alt={nextCard.title}
                                priority
                            />
                            <div className={s.list__title}>
                                <p>{nextCard.title}</p>
                                <SvgStar className={s["svg-star"]} />
                            </div>
                        </div>
                    </li>
                </Link>
            </ul>
        </section>
    );
}

export default OtherProjectLinks;
