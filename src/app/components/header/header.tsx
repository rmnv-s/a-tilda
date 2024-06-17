import s from "./header.module.css";
import Image from "next/image";
import logo from "../../../../public/atilda.svg";
// import logo from "@/public/atilda.svg";

export default function Header() {
	return (
		<header>
			<Image
				className={s.logo}
				src={logo}
				width={65}
				alt="logo"
				priority
			/>
		</header>
	);
}
