import s from "./footer.module.css";
import Link from "next/link";
// import FooterEffect from "./footerEffect";
const Footer = () => {
    return (
        <footer id="footer" className={s.footer}>
            {/* <FooterEffect /> */}
            {/* <h2>Контакты</h2> */}

            <div className={s.footer__bottom}>
                <p>MMXXIV</p>
                {/* <Link
                    className={`${s.link} ${s["link-policy"]}`}
                    href="/policy"
                >
                    политика конфиденциальности
                </Link> */}
                <Link
                    className={`${s.link}`}
                    href="https://t.me/rmnv-s"
                    target="_blank"
                >
                    Telegram
                </Link>
            </div>
        </footer>
    );
};

export default Footer;
