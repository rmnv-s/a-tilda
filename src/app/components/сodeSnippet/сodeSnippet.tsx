"use client";
// import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
// import { okaidia } from "react-syntax-highlighter/dist/esm/styles/prism";
// import { docco } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import { useState } from "react";
import s from "./codeSnippet.module.css";
interface CodeSnippetProps {
    code: string;
    language?: string; // Добавь сюда пропс language, если его нет
}

const CodeSnippet: React.FC<CodeSnippetProps> = ({ code, language }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000); // Убираем уведомление через 2 секунды
        } catch (error) {
            console.error("Ошибка копирования текста: ", error);
        }
    };

    return (
        <div className={s["code-block"]}>
            <SyntaxHighlighter
                language={language}
                style={atomDark}
                customStyle={{
                    fontSize: "12px",
                    borderRadius: "8px", // Можно добавить скругление
                    padding: "0 16px",
                }}
            >
                {code}
            </SyntaxHighlighter>
            <button onClick={handleCopy}>
                {copied ? "Скопировано!" : "Скопировать"}
            </button>
        </div>
    );
};

export default CodeSnippet;
