import React from "react";
import s from "./page.module.css";
import Link from "next/link";
function NotFound() {
    return (
        <div className={s.broken}>
            <div className={s.broken__inner}>
                <span>упс...</span>
                <h1>404</h1>
                <Link className={s.link} href="/">
                    {" "}
                    вернуться на главную{" "}
                </Link>
            </div>
        </div>
    );
}

export default NotFound;
