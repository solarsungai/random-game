const circleRock = document.querySelector('#circle-one');
const circlePaper = document.querySelector('#circle-two');
const circleScissors = document.querySelector('#circle-three');
const images = [
    'img/rock.jpg',
    'img/paper.jpg',
    'img/scissors.jpg'
];
const afterCirclesText = document.querySelector('.after-circles-text');
const resultText = document.querySelector('.result-text');


let lastCompImageIndex;
function changeImage() {
    const randomIndex = Math.floor(Math.random() * 3);
    circleScissors.style.backgroundImage = `url(${images[randomIndex]})`;
    lastCompImageIndex = randomIndex;
}


circleRock.addEventListener('click', () => {
    circleRock.style.border = '3px solid #ee5547';
    circlePaper.classList.add('erase');
    circleScissors.classList.add('erase');
    circleScissors.classList.remove('erase');
    afterCirclesText.innerHTML = 'comp makes its move';
    
    const interval = setInterval(changeImage, 50);
    setTimeout(() => {
        clearInterval(interval);

        if (lastCompImageIndex === 0) {
            afterCirclesText.innerHTML = 'comp chose a rock';
            setTimeout(() => {
                afterCirclesText.innerHTML = 'Rock vs Rock';
                setTimeout(() => {
                    resultText.innerHTML = `It's a draw`;
                }, 1000);
            }, 1000);
        }
        else if (lastCompImageIndex === 1) {
            afterCirclesText.innerHTML = 'comp chose a paper';
            setTimeout(() => {
                afterCirclesText.innerHTML = 'paper covers rock';
                setTimeout(() => {
                    resultText.innerHTML = `Comp won :(`;
                }, 1000);
            }, 1000);
        }
        else if (lastCompImageIndex === 2) {
            afterCirclesText.innerHTML = 'comp chose a scissors';
            setTimeout(() => {
                afterCirclesText.innerHTML = 'rock blunts scissors';
                setTimeout(() => {
                    resultText.innerHTML = `You win!`;
                }, 1000);
            }, 1000);
        }
    }, 1500);
});

circlePaper.addEventListener('click', () => {
    
});

circleScissors.addEventListener('click', () => {
    
});