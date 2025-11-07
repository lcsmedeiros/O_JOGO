const choiceButtons = document.querySelectorAll('.choice-btn');
const numberButtons = document.querySelectorAll('.number-btn');
const playButton = document.getElementById('play-button');
const resetButton = document.getElementById('reset-button');
const computerChoiceDisplay = document.getElementById('computer-choice');
const computerNumberDisplay = document.getElementById('computer-number');
const userChoiceDisplay = document.getElementById('user-choice');
const userNumberDisplay = document.getElementById('user-number');
const resultPopup = document.getElementById('result-popup');
const popupSumValue = document.getElementById('popup-sum-value');
const popupResultMessage = document.getElementById('popup-result-message');
const closePopupBtn = document.getElementById('close-popup-btn');
const closePopupX = document.getElementById('close-popup');
const playAgainBtn = document.getElementById('play-again-btn');

let computerNumber = 0;
let computerChoice = '';
let userNumber = null;
let userChoice = '';

function generateRandomNumber() {
    return Math.floor(Math.random() * 11);
}

function isEven(number) {
    return number % 2 === 0;
}

function getComputerChoice(userChoice) {
    return userChoice === 'par' ? 'ímpar' : 'par';
}

function showPopup(sum, message, isWin) {
    popupSumValue.textContent = sum;
    popupResultMessage.textContent = message;
    popupResultMessage.className = `popup-result-message ${isWin ? 'win' : 'lose'}`;
    resultPopup.classList.add('show');
}

function closePopup() {
    resultPopup.classList.remove('show');
}

function resetGame() {
    computerChoiceDisplay.textContent = '-';
    computerNumberDisplay.textContent = '-';
    userChoiceDisplay.textContent = '-';
    userNumberDisplay.textContent = '-';
    userNumber = null;
    userChoice = '';
    playButton.disabled = true;
    
    closePopup();
    
    choiceButtons.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('selected');
    });
    
    numberButtons.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('selected');
    });
}

function selectChoice(choice) {
    if (userChoice !== '') {
        choiceButtons.forEach(btn => {
            if (btn.dataset.choice === userChoice) {
                btn.classList.remove('selected');
            }
        });
    }
    
    userChoice = choice;
    userChoiceDisplay.textContent = userChoice.toUpperCase();
    
    choiceButtons.forEach(btn => {
        if (btn.dataset.choice === choice) {
            btn.classList.add('selected');
        }
    });
    
    if (userNumber !== null) {
        playButton.disabled = false;
    }
}

function selectNumber(number) {
    if (userNumber !== null) {
        numberButtons.forEach(btn => {
            if (parseInt(btn.dataset.number) === userNumber) {
                btn.classList.remove('selected');
            }
        });
    }
    
    userNumber = number;
    userNumberDisplay.textContent = userNumber;
    
    numberButtons.forEach(btn => {
        if (parseInt(btn.dataset.number) === number) {
            btn.classList.add('selected');
        }
    });
    
    if (userChoice !== '') {
        playButton.disabled = false;
    }
}

function playGame() {
    if (userChoice === '') {
        alert('Por favor, escolha Par ou Ímpar!');
        return;
    }
    
    if (userNumber === null) {
        alert('Por favor, escolha um número!');
        return;
    }
    
    computerNumber = generateRandomNumber();
    computerChoice = getComputerChoice(userChoice);
    computerChoiceDisplay.textContent = computerChoice.toUpperCase();
    computerNumberDisplay.textContent = computerNumber;
    userChoiceDisplay.textContent = userChoice.toUpperCase();
    userNumberDisplay.textContent = userNumber;
    
    const sum = computerNumber + userNumber;
    const sumIsEven = isEven(sum);
    let winner = '';
    if (sumIsEven && userChoice === 'par') {
        winner = 'usuário';
    } else if (!sumIsEven && userChoice === 'ímpar') {
        winner = 'usuário';
    } else {
        winner = 'computador';
    }
    
    const isWin = winner === 'usuário';
    const message = isWin 
        ? `🎉 Você ganhou! A soma é ${sumIsEven ? 'PAR' : 'ÍMPAR'}.`
        : `😢 O computador ganhou! A soma é ${sumIsEven ? 'PAR' : 'ÍMPAR'}.`;
    
    showPopup(sum, message, isWin);
    
    choiceButtons.forEach(btn => {
        btn.disabled = true;
    });
    numberButtons.forEach(btn => {
        btn.disabled = true;
    });
    playButton.disabled = true;
}

choiceButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        if (!this.disabled) {
            selectChoice(this.dataset.choice);
        }
    });
});

numberButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        if (!this.disabled) {
            selectNumber(parseInt(this.dataset.number));
        }
    });
});

playButton.addEventListener('click', playGame);
resetButton.addEventListener('click', resetGame);

closePopupBtn.addEventListener('click', closePopup);
closePopupX.addEventListener('click', closePopup);
playAgainBtn.addEventListener('click', function() {
    resetGame();
});

resultPopup.addEventListener('click', function(e) {
    if (e.target === resultPopup) {
        closePopup();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && resultPopup.classList.contains('show')) {
        closePopup();
    }
});

resetGame();

