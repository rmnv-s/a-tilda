import s from "./heroHeading.module.css";
import HeroHeadingAnimation from "./heroHeadingAnimation";
import localFont from "next/font/local";
// import { atildaFont } from "../../layout";
const atildaFont = localFont({
    src: [
        {
            path: "../assets/fonts/Atilda-regular.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "../assets/fonts/Atilda-bold.woff2",
            weight: "700",
            style: "bold",
        },
    ],
});
export default function HeroHeading() {
    return (
        <>
            <div className={`${atildaFont.className} ${s.heroBlock}`}>
                <HeroHeadingAnimation />
            </div>
        </>
    );
}
