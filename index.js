let questionText = document.getElementById("question");
let cardText = document.getElementById("card");
let sumText = document.getElementById("sum");
let firstCard 
let secondCard
let myCards;
let summation;
let startButton = document.querySelector(".start");
isPlayable() = true;

function start() {
    startButton.textContent = "Restart";
    firstCard = randomCard();
    secondCard = randomCard();
    myCards = [firstCard, secondCard];
    cardText.textContent = "Cards: " + myCards;
    summation = sumAllCards();
    sumText.textContent = "Sum: " + summation;
    checkSummation();
}

function draw() {
    if (isPlayable) {
        drawCard = randomCard();
        myCards.push(drawCard);
    }
    cardText.textContent = "Cards: " + myCards;
    summation = sumAllCards();
    checkSummation();
    sumText.textContent = "Sum: " + summation;
}

function randomCard() {
    return Math.floor(Math.random()*13)+1;
}

function sumAllCards() {
    let sum = 0;
    for (let i = 0; i < myCards.length; i++) {
        sum += myCards[i];
    }
    return sum;
}

function checkSummation() {
    if (summation < 21) {
        isPlayable = true;
        questionText.textContent = "Draw Another Card?";
    }
    else if(summation === 21) {
        isPlayable = false;
        questionText.textContent = "You've Got BlackJack";
    }
    else {
        isPlayable = false;
        questionText.textContent = "GET OUT OF HERE";
    }
}
