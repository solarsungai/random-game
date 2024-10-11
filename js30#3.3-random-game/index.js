/* Глобальные переменные */
const circleRock = document.querySelector('#circle-one');
const circlePaper = document.querySelector('#circle-two');
const circleScissors = document.querySelector('#circle-three');
const images = [
    'img/rock.jpg',
    'img/paper.jpg',
    'img/scissors.jpg'
];
const borderColors = ['#EE47B0', '#47A0FE', '#FAC738'];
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
    circleScissors.style.border = `2px solid ${borderColors[randomIndex]}`;
    lastCompImageIndex = randomIndex;
}

/* Если юзер выбирает первый кружок, камень */
circleRock.addEventListener('click', () => {
    circleRock.style.border = '6px solid #EE47B0';
    circleRock.style.margin = '-4px -4px';
    circlePaper.classList.add('erase');
    circlePaper.style.pointerEvents = 'none';
    circleScissors.style.pointerEvents = 'none';
    circleRock.style.pointerEvents = 'none';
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
                    newRoundAfterRock();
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
                    newRoundAfterRock();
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
                    newRoundAfterRock();
                }, 1000);
            }, 1000);
        }
    }, 1500);
});

/* Функция для возвращения изначального состояния игровому полю после выбора варианта камень */
function newRoundAfterRock() {
    circlePaper.classList.remove('erase');
    circleScissors.classList.remove('erase');
    circleRock.style.pointerEvents = 'auto';
    circlePaper.style.pointerEvents = 'auto';
    circleScissors.style.pointerEvents = 'auto';
    circleRock.style.border = '2px solid #EE47B0';
    circleRock.style.margin = '0';
    circleScissors.style.backgroundImage = `url(${images[2]})`;
    circleScissors.style.border = `2px solid ${borderColors[2]}`;
    afterCirclesText.innerHTML = 'make your move';
}

/* Если юзер выбирает второй кружок, бумагу */

circlePaper.addEventListener('click', () => {
    circlePaper.style.border = '6px solid #47A0FE';
    circlePaper.style.margin = '-4px -4px';
    circleRock.classList.add('erase');
    circlePaper.style.position = 'relative';
    circlePaper.style.transform = 'translateX(calc(-10vh - 20px))';
    circlePaper.style.pointerEvents = 'none';
    circleScissors.style.pointerEvents = 'none';
    circleRock.style.pointerEvents = 'none';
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
                    newRoundAfterPaper();
                }, 1000);
            }, 1000);
        }
        else if (lastCompImageIndex === 1) {
            afterCirclesText.innerHTML = 'comp chose a paper';
            setTimeout(() => {
                afterCirclesText.innerHTML = 'Paper vs Paper';
                setTimeout(() => {
                    resultText.innerHTML = `It's a draw`;
                    newRoundAfterPaper();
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
                    newRoundAfterPaper();
                }, 1000);
            }, 1000);
        }
    }, 1500);
});

/* Функция для возвращения изначального состояния игровому полю после выбора варианта бумага */
function newRoundAfterPaper() {
    circleRock.classList.remove('erase');
    circleRock.style.pointerEvents = 'auto';
    circlePaper.style.pointerEvents = 'auto';
    circleScissors.style.pointerEvents = 'auto';
    circlePaper.style.border = '2px solid #47A0FE';
    circlePaper.style.margin = '0';
    circlePaper.style.position = '';
    circlePaper.style.transform = '';
    circleScissors.style.backgroundImage = `url(${images[2]})`;
    circleScissors.style.border = `2px solid ${borderColors[2]}`;
    afterCirclesText.innerHTML = 'make your move';
}

/* Если юзер выбирает третий кружок, ножницы */
circleScissors.addEventListener('click', () => {
    
});