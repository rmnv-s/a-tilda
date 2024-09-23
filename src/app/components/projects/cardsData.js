import phoneMobileMenu from "../../../../public/cardImg/phone-mob-menu.webp";
import waveMenu from "../../../../public/cardImg/wave-menu.jpg";
import twoBlocks from "../../../../public/cardImg/two-blocks.jpg";

const cardsData = [
    {
        id: "e1",
        image: waveMenu,
        title: "Стандартная форма\nв 2 колонки",
        tags: [
            {
                id: 1,
                one: "форма",
                two: "колонки",
                three: "пример",
            },
        ],
        path: "form-two-columns",
    },
    {
        id: "e2",
        image: waveMenu,
        title: "Эффект волны по ховеру\nдля пунктов меню",
        tags: [
            {
                id: 2,
                one: "меню",
                two: "эффекты",
                three: "ховер",
            },
        ],
        path: "menu-wave",
    },
    {
        id: "e3",
        image: phoneMobileMenu,
        title: "Телефон в стандартном меню по центру на мобильных устройствах",
        tags: [
            {
                id: 3,
                one: "мобильные",
                two: "меню",
                three: "центр",
            },
        ],
        path: "phone-center",
    },
    {
        id: "e4",
        image: twoBlocks,
        title: "Стандартные блоки\nв 2 колонки",
        tags: [
            {
                id: 4,
                one: "блоки",
                two: "колонки",
                three: "стандартные",
            },
        ],
        path: "blocks-two-columns",
    },
];

export default cardsData;
