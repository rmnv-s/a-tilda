"use client";
import s from "./heroHeading.module.css";
import { motion, Variants } from "framer-motion";

const animateHeading = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};
export default function HeroHeading() {
    return (
        <>
            <div className={s.heroBlock}>
                <motion.h1
                    className={s.heading}
                    variants={animateHeading}
                    initial="initial"
                    animate="animate"
                >
                    {/* <span>Бесплатная</span> */}
                    Библиотека
                    <br />
                    модификаций <br />
                    для&nbsp;тильды
                </motion.h1>
            </div>
        </>
    );
}
