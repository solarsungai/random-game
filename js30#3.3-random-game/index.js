/* Глобальные переменные */
const headerText = document.querySelector('.header-text');
const currentScoreBlock = document.querySelector('.current-score');
const gameFieldBlock = document.querySelector('.game-field');
const resultTable = document.querySelector('.result-table');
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

/* Функция для перетасовки картинок, когда комп делает ход - для варианта SCISSORS */
function changeImageScissors() {
    const randomIndex = Math.floor(Math.random() * 3);
    circlePaper.classList.remove('erase');
    circlePaper.style.position = 'relative';
    circlePaper.style.transform = 'translateX(calc(10vh + 20px))';
    circlePaper.style.backgroundImage = `url(${images[randomIndex]})`;
    circlePaper.style.border = `2px solid ${borderColors[randomIndex]}`;
    lastCompImageIndex = randomIndex;
}



/* ROCK user option */

circleRock.addEventListener('click', () => {
    circleRock.classList.add('bounce');
    circleRock.style.border = '6px solid #EE47B0';
    circleRock.style.margin = '-4px -4px';
    afterCirclesText.innerHTML = 'rock';
    afterCirclesText.style.fontWeight = '400';
    afterCirclesText.style.color = '#EE47B0';
    
    function rockAnimationEnd() {
        circleRock.classList.remove('bounce');
        circlePaper.classList.add('erase');
        circlePaper.style.pointerEvents = 'none';
        circleScissors.style.pointerEvents = 'none';
        circleRock.style.pointerEvents = 'none';
        afterCirclesText.innerHTML = 'comp makes its move';
        afterCirclesText.style.fontWeight = '300';
        afterCirclesText.style.color = '#36EED9';

        const interval = setInterval(changeImage, 50);
        setTimeout(() => {
            clearInterval(interval);
        
            if (lastCompImageIndex === 0) {
                afterCirclesText.innerHTML = 'rock';
                afterCirclesText.style.fontWeight = '400';
                afterCirclesText.style.color = '#EE47B0';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'rock vs rock';
                    afterCirclesText.style.fontWeight = '300';
                    afterCirclesText.style.color = '#36EED9';
                    setTimeout(() => {
                        resultText.innerHTML = `It's a draw`;
                        newRoundAfterRock();
                    }, 1000);
                }, 1000);
            }
            else if (lastCompImageIndex === 1) {
                afterCirclesText.innerHTML = 'paper';
                afterCirclesText.style.fontWeight = '400';
                afterCirclesText.style.color = '#47A0FE';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'paper covers rock';
                    afterCirclesText.style.fontWeight = '300';
                    afterCirclesText.style.color = '#36EED9';
                    setTimeout(() => {
                        compScore += 1;
                        compScoreText.innerHTML = compScore;
                        resultText.innerHTML = `Comp won :(`;
                        newRoundAfterRock();
                    }, 1000);
                }, 1000);
            }
            else if (lastCompImageIndex === 2) {
                afterCirclesText.innerHTML = 'scissors';
                afterCirclesText.style.fontWeight = '400';
                afterCirclesText.style.color = '#FAC738';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'rock blunts scissors';
                    afterCirclesText.style.fontWeight = '300';
                    afterCirclesText.style.color = '#36EED9';
                    setTimeout(() => {
                        userScore += 1;
                        userScoreText.innerHTML = userScore;
                        resultText.innerHTML = `You win!`;
                        newRoundAfterRock();
                    }, 1000);
                }, 1000);
            }
            circleRock.removeEventListener('animationend', rockAnimationEnd);
        }, 1500);
    };
    circleRock.addEventListener('animationend', rockAnimationEnd);
});

/* ROCK - return to the original status */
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
    if (userScore + compScore === 10) {
        endGame(userScore, compScore);
    }
    else if (userScore + compScore < 10) {
        afterCirclesText.innerHTML = 'make your move';
        afterCirclesText.style.color = '#47A0FE';
    }
}



/* PAPER user option */

circlePaper.addEventListener('click', () => {
    circlePaper.classList.add('bounce');
    circlePaper.style.border = '6px solid #47A0FE';
    circlePaper.style.margin = '-4px -4px';
    afterCirclesText.innerHTML = 'paper';
    afterCirclesText.style.fontWeight = '400';
    afterCirclesText.style.color = '#47A0FE';

    function paperAnimationEnd() {
        circlePaper.classList.remove('bounce');
        circleRock.classList.add('erase');
        circlePaper.style.position = 'relative';
        circlePaper.style.transform = 'translateX(calc(-10vh - 20px))';
        circlePaper.style.pointerEvents = 'none';
        circleScissors.style.pointerEvents = 'none';
        circleRock.style.pointerEvents = 'none';
        afterCirclesText.innerHTML = 'comp makes its move';
        afterCirclesText.style.fontWeight = '300';
        afterCirclesText.style.color = '#36EED9';
    
        const interval = setInterval(changeImage, 50);
        setTimeout(() => {
            clearInterval(interval);

            if (lastCompImageIndex === 0) {
                afterCirclesText.innerHTML = 'rock';
                afterCirclesText.style.fontWeight = '400';
                afterCirclesText.style.color = '#EE47B0';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'paper covers rock';
                    afterCirclesText.style.fontWeight = '300';
                    afterCirclesText.style.color = '#36EED9';
                    setTimeout(() => {
                        userScore += 1;
                        userScoreText.innerHTML = userScore;
                        resultText.innerHTML = `You win!`;
                        newRoundAfterPaper();
                    }, 1000);
                }, 1000);
            }
            else if (lastCompImageIndex === 1) {
                afterCirclesText.innerHTML = 'paper';
                afterCirclesText.style.fontWeight = '400';
                afterCirclesText.style.color = '#47A0FE';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'paper vs paper';
                    afterCirclesText.style.fontWeight = '300';
                    afterCirclesText.style.color = '#36EED9';
                    setTimeout(() => {
                        resultText.innerHTML = `It's a draw`;
                        newRoundAfterPaper();
                    }, 1000);
                }, 1000);
            }
            else if (lastCompImageIndex === 2) {
                afterCirclesText.innerHTML = 'scissors';
                afterCirclesText.style.fontWeight = '400';
                afterCirclesText.style.color = '#FAC738';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'scissors cuts paper';
                    afterCirclesText.style.fontWeight = '300';
                    afterCirclesText.style.color = '#36EED9';
                    setTimeout(() => {
                        compScore += 1;
                        compScoreText.innerHTML = compScore;
                        resultText.innerHTML = `Comp won :(`;
                        newRoundAfterPaper();
                    }, 1000);
                }, 1000);
            }
            circlePaper.removeEventListener('animationend', paperAnimationEnd);
        }, 1500);
    };
    circlePaper.addEventListener('animationend', paperAnimationEnd);
});

/* PAPER - return to the original status */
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
    if (userScore + compScore === 10) {
        endGame(userScore, compScore);
    }
    else if (userScore + compScore < 10) {
        afterCirclesText.innerHTML = 'make your move';
        afterCirclesText.style.color = '#47A0FE';
    }
}



/* SCISSORS user option */

circleScissors.addEventListener('click', () => {
    circleScissors.classList.add('bounce');
    circleScissors.style.border = '6px solid #FAC738';
    circleScissors.style.margin = '-4px -4px';
    afterCirclesText.innerHTML = 'scissors';
    afterCirclesText.style.fontWeight = '400';
    afterCirclesText.style.color = '#FAC738';

    function scissorsAnimationEnd() {
        circleScissors.classList.remove('bounce');
        circleRock.classList.add('erase');
        circlePaper.classList.add('erase');
        circleScissors.style.position = 'relative';
        circleScissors.style.transform = 'translateX(calc(-20vh - 40px))';
        circleScissors.style.pointerEvents = 'none';
        circlePaper.style.pointerEvents = 'none';
        circleRock.style.pointerEvents = 'none';
        afterCirclesText.innerHTML = 'comp makes its move';
        afterCirclesText.style.fontWeight = '300';
        afterCirclesText.style.color = '#36EED9';

        const interval = setInterval(changeImageScissors, 50);
        setTimeout(() => {
            clearInterval(interval);

            if (lastCompImageIndex === 0) {
                afterCirclesText.innerHTML = 'rock';
                afterCirclesText.style.fontWeight = '400';
                afterCirclesText.style.color = '#EE47B0';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'rock blunts scissors';
                    afterCirclesText.style.fontWeight = '300';
                    afterCirclesText.style.color = '#36EED9';
                    setTimeout(() => {
                        compScore += 1;
                        compScoreText.innerHTML = compScore;
                        resultText.innerHTML = `Comp won :(`;
                        newRoundAfterScissors();
                    }, 1000);
                }, 1000);
            }
            else if (lastCompImageIndex === 1) {
                afterCirclesText.innerHTML = 'paper';
                afterCirclesText.style.fontWeight = '400';
                afterCirclesText.style.color = '#47A0FE';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'scissors cuts paper';
                    afterCirclesText.style.fontWeight = '300';
                    afterCirclesText.style.color = '#36EED9';
                    setTimeout(() => {
                        userScore += 1;
                        userScoreText.innerHTML = userScore;
                        resultText.innerHTML = `You win!`;
                        newRoundAfterScissors();
                    }, 1000);
                }, 1000);
            }
            else if (lastCompImageIndex === 2) {
                afterCirclesText.innerHTML = 'scissors';
                afterCirclesText.style.fontWeight = '400';
                afterCirclesText.style.color = '#FAC738';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'scissors vs scissors';
                    afterCirclesText.style.fontWeight = '300';
                    afterCirclesText.style.color = '#36EED9';
                    setTimeout(() => {
                        resultText.innerHTML = `It's a draw`;
                        newRoundAfterScissors();
                    }, 1000);
                }, 1000);
            }
            circleScissors.removeEventListener('animationend', scissorsAnimationEnd);
        }, 1500);
    };
    circleScissors.addEventListener('animationend', scissorsAnimationEnd);
});

/* SCISSORS - return to the original status */
function newRoundAfterScissors() {
    circleRock.classList.remove('erase');
    circleRock.style.pointerEvents = 'auto';
    circlePaper.style.pointerEvents = 'auto';
    circleScissors.style.pointerEvents = 'auto';
    circleScissors.style.position = '';
    circleScissors.style.transform = '';
    circleScissors.style.backgroundImage = `url(${images[2]})`;
    circleScissors.style.border = '2px solid #FAC738';
    circleScissors.style.margin = '0';
    circlePaper.style.position = '';
    circlePaper.style.transform = '';
    circlePaper.style.backgroundImage = `url(${images[1]})`;
    circlePaper.style.border = `2px solid #47A0FE`;
    if (userScore + compScore === 10) {
        endGame(userScore, compScore);
    }
    else if (userScore + compScore < 10) {
        afterCirclesText.innerHTML = 'make your move';
        afterCirclesText.style.color = '#47A0FE';
    }
}



/* END GAME function */

function endGame(userScore, compScore) {
    let gameResults = JSON.parse(localStorage.getItem('gameResults')) || [];

    const newResult = {
        userScore,
        compScore,
        date: new Date().toLocaleString('en-US', {
            day: '2-digit',
            month: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        }).replace(',', '')
    };

    gameResults.push(newResult);
    localStorage.setItem('gameResults', JSON.stringify(gameResults));

    currentScoreBlock.classList.add('erase');
    resultText.classList.add('erase');
    gameFieldBlock.classList.add('erase');
    afterCirclesText.classList.add('erase');
    headerText.classList.add('erase');

    setTimeout(() => {
        currentScoreBlock.style.display = 'none';
        resultText.style.display = 'none';
        gameFieldBlock.style.display = 'none';
        afterCirclesText.style.display = 'none';

        headerText.innerHTML = "RESULTS TABLE&nbsp;&nbsp;&nbsp;for last 10 games";
        headerText.classList.remove('erase');
        resultTable.classList.add('appearance');

        const lastTenResults = gameResults.slice(-10);
        lastTenResults.forEach(result => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${result.date}</td>
                <td>${result.userScore}</td>
                <td>${result.compScore}</td>
            `;
            resultTable.appendChild(row);
        });
    }, 1500);

    userScore = 0;
    compScore = 0;
}

/* console.log(`Комп выбрал ${lastCompImageIndex} User - ${userScore}, Comp - ${compScore}`); */