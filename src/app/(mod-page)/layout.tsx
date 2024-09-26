import g from "./mob-page.module.css";
import Link from "next/link";
import OtherProjectLinks from "../components/otherProjectLinks/otherProjectLinks";
import { ReactNode } from "react";
interface LayoutProps {
    children: ReactNode;
}
const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <>
            <div>{children}</div>

            <OtherProjectLinks />

            <section className={g.contact}>
                <p>
                    Есть идеи, сложности с{"\u00A0"}реализацией или что-то не
                    {"\u00A0"}
                    получается?
                </p>
                <p>Всегда буду рад обратной связи и{"\u00A0"}готов помочь.</p>

                <p>
                    По всем вопросам пишите в{"\u00A0"}
                    <Link
                        className={g["link-contact__tg"]}
                        href="https://t.me/rmnv_s"
                        target="_blank"
                    >
                        Telegram
                    </Link>
                </p>
            </section>
        </>
    );
};

export default Layout;
