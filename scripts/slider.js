/* Slider */
const images = [
	'./images/slider/shoe-slide-1.jpg',
	'./images/slider/shoe-slide-2.jpg',
	'./images/slider/shoe-slide-3.jpg',
	'./images/slider/shoe-slide-4.jpg',
	'./images/slider/shoe-slide-5.jpg',
];

// Находим DOM-элемент, внутри которого будут располагаться все слайды (контейнер-лента).
const slider = document.querySelector('.slider');

// Находим кнопку «Назад» (prev) и «Вперёд» (next).
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');

// currentIndex хранит индекс реального слайда, который сейчас должен быть виден.
let currentIndex = 0;

// Время анимации перехода между слайдами (в секундах).
const ANIMATION_TIME = 1.5;

// Переменная для хранения идентификатора интервала автопрокрутки (setInterval).
let autoPlayInterval;

 //Функция setupSlides создаёт DOM-элементы слайдов, наполняет ими контейнер .slider
const setupSlides = () => {
	images.forEach((imageUrl, index) => {
		const img = document.createElement("img");
		img.classList.add('slider-shoe');
		img.src = imageUrl;
		img.alt = `snakers ${index + 1}`;

		slider.appendChild(img);
	})
	//После того как все реальные слайды добавлены, берём первый и последний элемент
	const firstClone = slider.firstElementChild.cloneNode(true);
	const lastClone = slider.lastElementChild.cloneNode(true);
	// Добавляем клон ПЕРВОГО слайда в КОНЕЦ ленты. Теперь после последнего реального слайда идёт клон первого.
	slider.appendChild(firstClone);
	 // Вставляем клон ПОСЛЕДНЕГО слайда в НАЧАЛО ленты (перед первым реальным). Теперь в начале ленты – клон последнего слайда, затем все реальные, затем клон первого.
	slider.insertBefore(lastClone, slider.firstChild);
};
// initSlider Инициализирует стартовое положение слайдера.
const initSlider = () => {
	const slideWidth = slider.firstElementChild.offsetWidth;// Берём ширину любого слайда
	slider.style.transition = `none`;// Отключаем анимацию на момент установки позиции.
	slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`  // Сдвигаем ленту влево так, чтобы первый *реальный* слайд оказался в окне просмотра.
    // Поскольку перед первым реальным слайдом стоит клон последнего (один дополнительный слайд), нужно сдвинуть на ширину (currentIndex + 1) слайдов.
    // При currentIndex = 0 сдвиг на 1 слайд – показываем первый реальный.
}
//Обработчик для кнопки «Назад».
const goToPrevSlide = () => {
	const slideWidth = slider.firstElementChild.offsetWidth;
	currentIndex--;
	slider.style.transition = `translate ${ANIMATION_TIME}s ease-in-out`;
	slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`

	slider.addEventListener(
		"transitionend",
		() => {
			if (currentIndex < 0 ) {
				currentIndex = images.length - 1;
				slider.style.transition = "none";
				slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`
				nextButton.disabled = false;
			}
		},
		{ once: true }
	)
}

const goToNextSlide = () => {
	const slideWidth = slider.firstElementChild.offsetWidth;
	currentIndex++;
	slider.style.transition = `translate ${ANIMATION_TIME}s ease-in-out`;
	slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`

	if (currentIndex >= images.length) {
		nextButton.disabled = true;
	}

	slider.addEventListener(
		"transitionend",
		() => {
			if (currentIndex >= images.length) {
				currentIndex = 0;
				slider.style.transition = "none";
				slider.style.translate = `-${slideWidth * (currentIndex + 1)}px`
				nextButton.disabled = false;
			}
		},
		{ once: true }
	)
}

prevButton.addEventListener('click', goToPrevSlide);
nextButton.addEventListener("click", goToNextSlide);

setupSlides();
initSlider();

window.addEventListener("resize", initSlider);

function startAutoPlay() {
	autoPlayInterval = setInterval(() => {
		goToNextSlide();
	}, 3000);
}
function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}
startAutoPlay();

slider.addEventListener('mouseenter', stopAutoPlay);
slider.addEventListener('mouseleave', startAutoPlay);

