const nextEl = document.querySelector('.next');
const imgsEl = document.querySelectorAll('img');
const carrosselimagensEl = document.querySelector('.carrossel-imagens');

let currentImg = 1;

nextEl.addEventListener('click', () => {
        currentImg++;
        updateImg();
});
function updateImg() {
     if(currentImg > imgsEl.length) 
        currentImg = 1;
     carrosselimagensEl.style.transform = `translateX(-${(currentImg-1) * 500}px)`;
}

