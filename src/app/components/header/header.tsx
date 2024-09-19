import s from "./header.module.css";
// import Image from "next/image";
// import logo from "../../../../public/atilda.svg";
import SvgAtilda from "../icons/atildaLogo";

export default function Header() {
    return (
        <header className={s.header}>
            <SvgAtilda className={s.logo} />
        </header>
    );
}
