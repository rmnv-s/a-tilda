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
                <p>V — [01]</p>
            </div>
        </footer>
    );
};

export default Footer;
