const langData = {
    en: {
        btnText: "ENG",
        nav_home: "Home",
        nav_shop: "Shop",
        nav_merch: "Game",
        nav_contact: "Contact",
        intro_shop: "SHOP.",
        intro_slim: "SLIM SHADY",
        intro_btn: "DROP"
    },
    ru: {
        btnText: "RUS",
        nav_home: "Главная",
        nav_shop: "Магазин",
        nav_merch: "Игра",
        nav_contact: "Контакты",
        intro_shop: "МАГАЗИН.",
        intro_slim: "СЛИМ ШЕЙДИ",
        intro_btn: "ДРОП"
    },
    uz: {
        btnText: "UZB",
        nav_home: "Bosh sahifa",
        nav_shop: "Do'kon",
        nav_merch: "Oyin",
        nav_contact: "Aloqa",
        intro_shop: "DO'KON.",
        intro_slim: "SLIM SHADY",
        intro_btn: "KIRISH"
    }
};

const langOrder = ["en", "ru", "uz"];
let currentLangIndex = 0;

const toggleBtn = document.getElementById('lang-toggle-btn');
const translatableElements = document.querySelectorAll('[data-lang-key]');

toggleBtn.addEventListener('click', () => {
    currentLangIndex = (currentLangIndex + 1) % langOrder.length;
    const currentLang = langOrder[currentLangIndex];

    toggleBtn.textContent = langData[currentLang].btnText;

    translatableElements.forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (langData[currentLang][key]) {
            element.textContent = langData[currentLang][key];
        }
    });
});