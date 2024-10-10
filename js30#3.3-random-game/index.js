const circleRock = document.querySelector('#circle-one');
const circlePaper = document.querySelector('#circle-two');
const circleScissors = document.querySelector('#circle-three');
const images = [
    'img/rock.jpg',
    'img/paper.jpg',
    'img/scissors.jpg'
];

function changeImage() {
    const randomIndex = Math.floor(Math.random() * 3);
    circleScissors.style.backgroundImage = `url(${images[randomIndex]})`;
}

circleRock.addEventListener('click', () => {
    circleRock.style.border = '3px solid #ee5547';
    circlePaper.classList.add('erase');
    circleScissors.classList.add('erase');
    circleScissors.classList.remove('erase');
   
    const interval = setInterval(changeImage, 50);
    setTimeout(() => { clearInterval(interval); }, 1500);

});

circlePaper.addEventListener('click', () => {
    
});

circleScissors.addEventListener('click', () => {
    
});