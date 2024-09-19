import s from "./heroHeading.module.css";
import HeroHeadingAnimation from "./heroHeadingAnimation";
import { atildaFont } from "../../layout";

export default function HeroHeading() {
    return (
        <>
            <div className={`${atildaFont.className} ${s.heroBlock}`}>
                <HeroHeadingAnimation />
            </div>
        </>
    );
}
