import s from "./projects.module.css";
import Card from "./card";
import cardsData from "./cardsData";
export default function Projects() {
    return (
        <section className={s.projects}>
            <div className={s.projects__list}>
                {cardsData.map((card) => (
                    <Card
                        key={card.id}
                        id={card.id}
                        img={card.image}
                        tags={card.tags}
                        title={card.title}
                        path={card.path}
                    />
                ))}
            </div>
        </section>
    );
}
