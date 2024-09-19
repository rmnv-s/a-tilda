import s from "./card.module.css";
import Image from "next/image";

import { StaticImageData } from "next/image";

interface Tag {
    id: number;
    one: string;
    two: string;
    three: string;
}

interface CardProps {
    title: string;
    tags: Tag[];
    img: StaticImageData;
}

const Card: React.FC<CardProps> = ({ title, tags, img }) => {
    return (
        <div className={s.card}>
            <Image
                className={s.card__image}
                src={img}
                alt="название"
                priority
            />

            {tags.map((tagObject) => (
                <div className={s.card__tags} key={tagObject.id}>
                    {Object.entries(tagObject)
                        .filter(([key]) => key !== "id")
                        .map(([key, tag]) => (
                            <span className={s.card__tag} key={tag.id}>
                                {tag}
                            </span>
                        ))}
                </div>
            ))}

            <h2 className={s.card__heading}>
                {title.split("\n").map((line, index) => (
                    <span key={index}>
                        {line}
                        <br />
                    </span>
                ))}
            </h2>
        </div>
    );
};

export default Card;
