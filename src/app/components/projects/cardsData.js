import phoneMobileMenu from "../../../../public/cardImg/phone-mob-menu.webp";
import waveMenu from "../../../../public/cardImg/wave.webp";
import twoBlocks from "../../../../public/cardImg/block-two-columns.webp";
import formTwoColumns from "../../../../public/cardImg/form-two-columns.webp";
import twistText from "../../../../public/cardImg/twisttext.webp";

const cardsData = [
    {
        id: "e1",
        image: waveMenu,
        title: "Эффект волны при наведении\nдля пунктов меню",
        tags: [
            {
                id: 1,
                one: "меню",
                two: "эффекты",
                three: "ховер",
            },
        ],
        path: "menu-wave",
        slug: "card-1",
    },
    {
        id: "e2",
        image: phoneMobileMenu,
        title: "Номер телефона в стандартном меню по центру",
        tags: [
            {
                id: 2,
                one: "мобильные",
                two: "меню",
                three: "центр",
            },
        ],
        path: "phone-center",
        slug: "card-2",
    },
    {
        id: "e3",
        image: twoBlocks,
        title: "Стандартные блоки\nв 2 колонки",
        tags: [
            {
                id: 3,
                one: "блоки",
                two: "колонки",
                three: "стандартные",
            },
        ],
        path: "blocks-two-columns",
        slug: "card-3",
    },
    {
        id: "e4",
        image: formTwoColumns,
        title: "Форма\nв две колонки",
        tags: [
            {
                id: 4,
                one: "форма",
                two: "колонки",
                three: "пример",
            },
        ],
        path: "form-two-columns",
        slug: "card-4",
    },
    {
        id: "e5",
        image: twistText,
        title: "Закручивание текста при наведени",
        tags: [
            {
                id: 4,
                one: "ховер",
                two: "анимация",
                three: "эффект",
            },
        ],
        path: "twist-text",
        slug: "card-5",
    },
];

export default cardsData;
