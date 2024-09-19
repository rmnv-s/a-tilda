import s from "./card.module.css";
import Image from "next/image";
import { eneFont } from "../../layout";

export default function Card({ title, tags, img }) {
    return (
        <div className={`${eneFont.className} ${s.card}`}>
            <Image
                className={s.card__image}
                src={img}
                alt="название"
                priority
            />

            {tags.map((tagObject) => (
                <div key={tagObject.id}>
                    {Object.values(tagObject).map((tag, index) => (
                        <span key={index}>{tag}</span>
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
}
