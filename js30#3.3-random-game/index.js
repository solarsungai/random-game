/* Глобальные переменные */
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
const userScoreText = document.querySelector('.user-score');
const compScoreText = document.querySelector('.comp-score');
let userScore = parseInt(userScoreText.textContent, 10);
let compScore = parseInt(compScoreText.textContent, 10);


/* Функция для перетасовки картинок, когда комп делает ход */
let lastCompImageIndex;
function changeImage() {
    const randomIndex = Math.floor(Math.random() * 3);
    circleScissors.style.backgroundImage = `url(${images[randomIndex]})`;
    lastCompImageIndex = randomIndex;
}

/* Если юзер выбирает первый кружок, камень */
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
                    compScore += 1;
                    compScoreText.innerHTML = compScore;
                    resultText.innerHTML = `Comp won :(`;
                }, 1000);
            }, 1000);
        }
        else if (lastCompImageIndex === 2) {
            afterCirclesText.innerHTML = 'comp chose a scissors';
            setTimeout(() => {
                afterCirclesText.innerHTML = 'rock blunts scissors';
                setTimeout(() => {
                    userScore += 1;
                    userScoreText.innerHTML = userScore;
                    resultText.innerHTML = `You win!`;
                }, 1000);
            }, 1000);
        }
    }, 1500);
});

/* Если юзер выбирает второй кружок, бумагу */
circlePaper.addEventListener('click', () => {
    circlePaper.style.border = '3px solid #ee5547';
    circleRock.classList.add('erase');
    circleScissors.classList.add('erase');
    circlePaper.style.position = 'relative';
    circlePaper.style.transform = 'translateX(calc(-10vh - 20px))';
    circleScissors.classList.remove('erase');
    afterCirclesText.innerHTML = 'comp makes its move';
    
    const interval = setInterval(changeImage, 50);
    setTimeout(() => {
        clearInterval(interval);

        if (lastCompImageIndex === 0) {
            afterCirclesText.innerHTML = 'comp chose a rock';
            setTimeout(() => {
                afterCirclesText.innerHTML = 'paper covers rock';
                setTimeout(() => {
                    userScore += 1;
                    userScoreText.innerHTML = userScore;
                    resultText.innerHTML = `You win!`;
                }, 1000);
            }, 1000);
        }
        else if (lastCompImageIndex === 1) {
            afterCirclesText.innerHTML = 'comp chose a paper';
            setTimeout(() => {
                afterCirclesText.innerHTML = 'Paper vs Paper';
                setTimeout(() => {
                    resultText.innerHTML = `It's a draw`;
                }, 1000);
            }, 1000);
        }
        else if (lastCompImageIndex === 2) {
            afterCirclesText.innerHTML = 'comp chose a scissors';
            setTimeout(() => {
                afterCirclesText.innerHTML = 'scissors cuts paper';
                setTimeout(() => {
                    compScore += 1;
                    compScoreText.innerHTML = compScore;
                    resultText.innerHTML = `Comp won :(`;
                }, 1000);
            }, 1000);
        }
    }, 1500);
});

/* Если юзер выбирает третий кружок, ножницы */
circleScissors.addEventListener('click', () => {
    
});