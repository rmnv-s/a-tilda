"use client";
import { useEffect, useState } from "react";
import { ReactLenis } from "@studio-freight/react-lenis";

function SmoothScrolling({ children }) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 768px)");

        // Функция для обновления состояния при изменении медиа-запроса
        const handleMediaChange = (e) => {
            setIsMobile(e.matches);
        };

        // Устанавливаем начальное состояние
        setIsMobile(mediaQuery.matches);

        // Подписываемся на изменения
        mediaQuery.addEventListener("change", handleMediaChange);

        // Очистка подписки при размонтировании компонента
        return () =>
            mediaQuery.removeEventListener("change", handleMediaChange);
    }, []);

    if (isMobile) {
        // Возвращаем стандартный прокрутчик для мобильных устройств
        return <>{children}</>;
    }
    return (
        <ReactLenis
            root
            options={{ lerp: 0.1, duration: 1.5, smoothTouch: true }}
        >
            {children}
        </ReactLenis>
    );
}

export default SmoothScrolling;
