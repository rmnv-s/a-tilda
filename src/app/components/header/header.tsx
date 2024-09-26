import s from "./header.module.css";
// import Image from "next/image";
// import logo from "../../../../public/atilda.svg";
import SvgAtilda from "../icons/atildaLogo";
import Link from "next/link";

export default function Header() {
    return (
        <header className={s.header}>
            <Link href="/">
                <SvgAtilda className={s.logo} />
            </Link>
        </header>
    );
}
