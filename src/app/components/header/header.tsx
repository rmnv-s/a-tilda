import s from "./header.module.css";
// import Image from "next/image";
// import logo from "../../../../public/atilda.svg";
import SvgAtilda from "../icons/atildaLogo";

export default function Header() {
    return (
        <header className={s.header}>
            {/* <Image
				className={s.logo}
				src={logo}
				width={65}
				alt="logo"
				priority
			/> */}
            <SvgAtilda className={s.logo} />
        </header>
    );
}
