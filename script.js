// 1. Данные (Названия файлов как вы просили)
const entities = [
    {
        city: 'Rostov-on-Don<br>LCD admiral',
        area: '81 m2',
        time: '3.5 months',
        cost: 'Upon request',
        img: 'img/Rostov-on-Don, Admiral.png',
        linkTitle: 'Rostov-on-Don, Admiral'
    },
    {
        city: 'Sochi<br>Thieves',
        area: '105 m2',
        time: '4 months',
        cost: 'Upon request',
        img: 'img/Sochi_Thieves.png',
        linkTitle: 'Sochi Thieves'
    },
    {
        city: 'Rostov-on-Don<br>Patriotic',
        area: '93 m2',
        time: '3 months',
        cost: 'Upon request',
        img: 'img/Rostov-on-Don_Patriotic.png',
        linkTitle: 'Rostov-on-Don Patriotic'
    }
];

// 2. Элементы
const imgElement = document.getElementById('slider-image');
const cityElement = document.getElementById('city');
const areaElement = document.getElementById('area');
const timeElement = document.getElementById('time');
const costElement = document.getElementById('cost');
const dotsContainer = document.getElementById('dots');
const linksContainer = document.getElementById('links');

// Переменные состояния
let currentIndex = 0;
let isAnimating = false; // Защита от частых кликов

// 3. Инициализация
function initSlider() {
    // Генерация точек и ссылок
    entities.forEach((slide, index) => {
        // Точки
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => {
            if (currentIndex !== index) setSlide(index);
        });
        dotsContainer.appendChild(dot);

        // Ссылки
        const link = document.createElement('a');
        link.className = `nav-link ${index === 0 ? 'active' : ''}`;
        link.innerText = slide.linkTitle;
        link.addEventListener('click', () => {
            if (currentIndex !== index) setSlide(index);
        });
        linksContainer.appendChild(link);
    });

    // Установка первого слайда без анимации
    updateContent(0);
}

// 4. Обновление контента (без анимации, служебная функция)
function updateContent(index) {
    cityElement.innerHTML = entities[index].city;
    areaElement.innerText = entities[index].area;
    timeElement.innerText = entities[index].time;
    costElement.innerText = entities[index].cost;
    imgElement.src = entities[index].img;

    // Активные классы
    document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
    document.querySelectorAll('.dot')[index].classList.add('active');

    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.querySelectorAll('.nav-link')[index].classList.add('active');
    
    currentIndex = index;
}

// 5. Функция переключения с АНИМАЦИЕЙ
function setSlide(index) {
    if (isAnimating) return; // Блокируем, если анимация уже идет
    isAnimating = true;

    // Кольцевая логика
    if (index < 0) index = entities.length - 1;
    if (index >= entities.length) index = 0;

    // Элементы для анимации
    const elementsToAnimate = [cityElement, areaElement, timeElement, costElement, imgElement];

    // Шаг 1: Скрываем (fade-out)
    elementsToAnimate.forEach(el => el.classList.add('fade-out'));

    // Шаг 2: Ждем исчезновения, меняем данные, показываем (fade-in)
    setTimeout(() => {
        updateContent(index);
        elementsToAnimate.forEach(el => el.classList.remove('fade-out'));
        isAnimating = false; // Разблокируем
    }, 400); // 400мс должно совпадать с CSS transition
}

// 6. Обработчики стрелок
document.getElementById('prev').addEventListener('click', () => {
    setSlide(currentIndex - 1);
});

document.getElementById('next').addEventListener('click', () => {
    setSlide(currentIndex + 1);
});

// Старт
document.addEventListener('DOMContentLoaded', initSlider);