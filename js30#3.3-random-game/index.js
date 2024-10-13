/* Глобальные переменные */
const headerText = document.querySelector('.header-text');
const currentScoreBlock = document.querySelector('.current-score');
const endGameText = document.querySelector('.end-game-text');
const endGameResult = document.querySelector('.end-game-result');
const endGameUserScore = document.querySelector('.end-game-user-score');
const endGameCompScore = document.querySelector('.end-game-comp-score');
const gameFieldBlock = document.querySelector('.game-field');
const resultTable = document.querySelector('.result-table');
const restartButton = document.querySelector('.restart-button');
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
    afterCirclesText.style.color = '#EE47B0';
    
    function rockAnimationEnd() {
        circleRock.classList.remove('bounce');
        circlePaper.classList.add('erase');
        circlePaper.style.pointerEvents = 'none';
        circleScissors.style.pointerEvents = 'none';
        circleRock.style.pointerEvents = 'none';
        afterCirclesText.innerHTML = 'comp makes its move';
        afterCirclesText.style.color = '#cf6bf4';

        const interval = setInterval(changeImage, 50);
        setTimeout(() => {
            clearInterval(interval);
        
            if (lastCompImageIndex === 0) {
                afterCirclesText.innerHTML = 'rock';
                afterCirclesText.style.color = '#EE47B0';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'rock vs rock';
                    afterCirclesText.style.color = '#cf6bf4';
                    setTimeout(() => {   
                        resultText.innerHTML = `It's a draw`;
                        resultText.style.color = '#cf6bf4';
                        setTimeout(() => {
                            newRoundAfterRock();
                        }, 1500);
                    }, 900);
                }, 1000);
            }
            else if (lastCompImageIndex === 1) {
                afterCirclesText.innerHTML = 'paper';
                afterCirclesText.style.color = '#47A0FE';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'paper covers rock';
                    afterCirclesText.style.color = '#cf6bf4';
                    setTimeout(() => { 
                        compScore += 1;
                        compScoreText.innerHTML = compScore;
                        resultText.innerHTML = `Comp won :(`;
                        resultText.style.color = '#cf6bf4';
                        setTimeout(() => {
                            newRoundAfterRock();
                        }, 1500);
                    }, 900);
                }, 1000);
            }
            else if (lastCompImageIndex === 2) {
                afterCirclesText.innerHTML = 'scissors';
                afterCirclesText.style.color = '#FAC738';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'rock blunts scissors';
                    afterCirclesText.style.color = '#cf6bf4';
                    setTimeout(() => { 
                        userScore += 1;
                        userScoreText.innerHTML = userScore;
                        resultText.innerHTML = `You win!`;
                        resultText.style.color = '#fa6dbf';
                        setTimeout(() => {
                            newRoundAfterRock();
                        }, 1500);
                    }, 900);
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
    if (userScore + compScore === 9) {
        endGame(userScore, compScore);
    }
    else if (userScore + compScore < 9) {
        afterCirclesText.innerHTML = 'make your move';
        afterCirclesText.style.color = '#cf6bf4';
        resultText.innerHTML = `the game continues until 9 points in total`;
        resultText.style.color = '#fa6dbf';
    }
}



/* PAPER user option */

circlePaper.addEventListener('click', () => {
    circlePaper.classList.add('bounce');
    circlePaper.style.border = '6px solid #47A0FE';
    circlePaper.style.margin = '-4px -4px';
    afterCirclesText.innerHTML = 'paper';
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
        afterCirclesText.style.color = '#cf6bf4';
    
        const interval = setInterval(changeImage, 50);
        setTimeout(() => {
            clearInterval(interval);

            if (lastCompImageIndex === 0) {
                afterCirclesText.innerHTML = 'rock';
                afterCirclesText.style.color = '#EE47B0';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'paper covers rock';
                    afterCirclesText.style.color = '#cf6bf4';
                    setTimeout(() => {
                        userScore += 1;
                        userScoreText.innerHTML = userScore;
                        resultText.innerHTML = `You win!`;
                        resultText.style.color = '#fa6dbf';
                        setTimeout(() => {
                            newRoundAfterPaper();
                        }, 1500);
                    }, 900);
                }, 1000);
            }
            else if (lastCompImageIndex === 1) {
                afterCirclesText.innerHTML = 'paper';
                afterCirclesText.style.color = '#47A0FE';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'paper vs paper';
                    afterCirclesText.style.color = '#cf6bf4';
                    setTimeout(() => {
                        resultText.innerHTML = `It's a draw`;
                        resultText.style.color = '#cf6bf4';
                        setTimeout(() => {
                            newRoundAfterPaper();
                        }, 1500);
                    }, 900);
                }, 1000);
            }
            else if (lastCompImageIndex === 2) {
                afterCirclesText.innerHTML = 'scissors';
                afterCirclesText.style.color = '#FAC738';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'scissors cuts paper';
                    afterCirclesText.style.color = '#cf6bf4';
                    setTimeout(() => {
                        compScore += 1;
                        compScoreText.innerHTML = compScore;
                        resultText.innerHTML = `Comp won :(`;
                        resultText.style.color = '#cf6bf4';
                        setTimeout(() => {
                            newRoundAfterPaper();
                        }, 1500);
                    }, 900);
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
    if (userScore + compScore === 9) {
        endGame(userScore, compScore);
    }
    else if (userScore + compScore < 9) {
        afterCirclesText.innerHTML = 'make your move';
        afterCirclesText.style.color = '#cf6bf4';
        resultText.innerHTML = `the game continues until 9 points in total`;
        resultText.style.color = '#fa6dbf';
    }
}



/* SCISSORS user option */

circleScissors.addEventListener('click', () => {
    circleScissors.classList.add('bounce');
    circleScissors.style.border = '6px solid #FAC738';
    circleScissors.style.margin = '-4px -4px';
    afterCirclesText.innerHTML = 'scissors';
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
        afterCirclesText.style.color = '#cf6bf4';

        const interval = setInterval(changeImageScissors, 50);
        setTimeout(() => {
            clearInterval(interval);

            if (lastCompImageIndex === 0) {
                afterCirclesText.innerHTML = 'rock';
                afterCirclesText.style.color = '#EE47B0';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'rock blunts scissors';
                    afterCirclesText.style.color = '#cf6bf4';
                    setTimeout(() => {
                        compScore += 1;
                        compScoreText.innerHTML = compScore;
                        resultText.innerHTML = `Comp won :(`;
                        resultText.style.color = '#cf6bf4';
                        setTimeout(() => {
                            newRoundAfterScissors();
                        }, 1500);
                    }, 900);
                }, 1000);
            }
            else if (lastCompImageIndex === 1) {
                afterCirclesText.innerHTML = 'paper';
                afterCirclesText.style.color = '#47A0FE';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'scissors cuts paper';
                    afterCirclesText.style.color = '#cf6bf4';
                    setTimeout(() => {
                        userScore += 1;
                        userScoreText.innerHTML = userScore;
                        resultText.innerHTML = `You win!`;
                        resultText.style.color = '#fa6dbf';
                        setTimeout(() => {
                            newRoundAfterScissors();
                        }, 1500);
                    }, 900);
                }, 1000);
            }
            else if (lastCompImageIndex === 2) {
                afterCirclesText.innerHTML = 'scissors';
                afterCirclesText.style.color = '#FAC738';
                setTimeout(() => {
                    afterCirclesText.innerHTML = 'scissors vs scissors';
                    afterCirclesText.style.color = '#cf6bf4';
                    setTimeout(() => {
                        resultText.innerHTML = `It's a draw`;
                        resultText.style.color = '#cf6bf4';
                        setTimeout(() => {
                            newRoundAfterScissors();
                        }, 1500);
                    }, 900);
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
    if (userScore + compScore === 9) {
        endGame(userScore, compScore);
    }
    else if (userScore + compScore < 9) {
        afterCirclesText.innerHTML = 'make your move';
        afterCirclesText.style.color = '#cf6bf4';
        resultText.innerHTML = `the game continues until 9 points in total`;
        resultText.style.color = '#fa6dbf';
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
        endGameText.style.display = 'flex';

        headerText.innerHTML = "Game Results";
        headerText.classList.remove('erase');
        endGameText.classList.add('appearance');
        endGameResult.innerHTML = userScore > compScore ? 'You win!' : 'Comp won :(';
        endGameUserScore.innerHTML = `your score : ${userScore}`;
        endGameCompScore.innerHTML = `comp score : ${compScore}`;

        setTimeout(() => {
            endGameText.classList.add('erase-text');
            endGameText.classList.remove('appearance');
            headerText.classList.add('erase');
            setTimeout(() => {
                endGameText.style.display = 'none';
                headerText.innerHTML = "RESULTS TABLE&nbsp;&nbsp;&nbsp;for last 10 games";
                headerText.classList.remove('erase');
                resultTable.style.display = 'table';
                resultTable.classList.add('appearance');

                const resultRows = resultTable.querySelectorAll('tr:not(.titles)');
                resultRows.forEach(row => row.remove());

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
                restartButton.style.display = 'flex';
                restartButton.classList.add('appearance');
            }, 1500);
        }, 2500);
        
    }, 1500);
}

restartButton.addEventListener('click', () => {
    resultTable.classList.remove('appearance');
    resultTable.classList.add('erase-text');
    restartButton.classList.remove('appearance');
    restartButton.classList.add('erase-text');
    
    setTimeout(() => {
        resultTable.style.display = 'none';
        restartButton.style.display = 'none';

        currentScoreBlock.classList.remove('erase');
        currentScoreBlock.style.display = 'flex';
        resultText.classList.remove('erase');
        resultText.style.display = 'flex';
        gameFieldBlock.classList.remove('erase');
        gameFieldBlock.style.display = 'flex';
        afterCirclesText.classList.remove('erase');
        afterCirclesText.style.display = 'flex';

        userScore = 0;
        compScore = 0;
        userScoreText.innerHTML = userScore;
        compScoreText.innerHTML = compScore;
        resultText.innerHTML = 'the game continues until 9 points in total';
        headerText.innerHTML = "Let's play!";

        endGameText.classList.remove('erase-text');
        resultTable.classList.remove('erase-text');
        restartButton.classList.remove('erase-text');
    }, 1500);
});