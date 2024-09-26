"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import s from "./footer.module.css"; // Импортируем стили

gsap.registerPlugin(ScrollTrigger);

const FooterEffect = () => {
    useEffect(() => {
        const footer = document.querySelector(`.${s.footer}`);
        const conclusion = document.querySelector(`.${s.projects}`);
        console.log(conclusion);

        if (!footer || !conclusion) return;

        gsap.set(footer, { yPercent: -50 });

        const uncover = gsap.timeline({
            paused: true,
        });

        uncover.to(footer, { yPercent: 0, ease: "none" });

        ScrollTrigger.create({
            trigger: conclusion,
            start: "top bottom",
            end: "+=75%",
            animation: uncover,
            scrub: true,
        });
    }, []);

    return null;
};

export default FooterEffect;
