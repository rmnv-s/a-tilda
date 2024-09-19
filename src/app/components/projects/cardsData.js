import phoneMobileMenu from "../../../../public/cardImg/phone-mob-menu.jpg";
import waveMenu from "../../../../public/cardImg/wave-menu.jpg";
import twoBlocks from "../../../../public/cardImg/two-blocks.jpg";

const cardsData = [
    {
        id: "e1",
        image: waveMenu,
        title: "Стандартная форма\nв 2 колонки",
        tags: [
            {
                // id: 1,
                one: "форма",
                two: "эффекты",
                three: "пример",
            },
        ],
    },
    {
        id: "e2",
        image: waveMenu,
        title: "Эффект волны по ховеру\nдля пунктов меню",
        tags: [
            {
                // id: 2,
                one: "эффекты",
                two: "ховер",
                three: "меню",
            },
        ],
    },
    {
        id: "e3",
        image: phoneMobileMenu,
        title: "Телефон в стандартном меню по центу на мобильных устройствах",
        tags: [
            {
                // id: 3,
                one: "мобильные",
                two: "меню",
                three: "центр",
            },
        ],
    },
    {
        id: "e4",
        image: twoBlocks,
        title: "Стандартные блоки\nв 2 колонки",
        tags: [
            {
                // id: 4,
                one: "блоки",
                two: "колонки",
                three: "стандартные",
            },
        ],
    },
];

export default cardsData;
