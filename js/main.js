let player = {
    name: "Nikolai",
    chips: 1000,
    sayHello: function() {
        console.log("Heisann!")
    }
}

// Game variables
let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""

// DOM elements
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")
let playerEl = document.getElementById("player-el")

playerEl.textContent = player.name + ": $" + player.chips // Display player info

// Function to get random card
function getRandomCard() {
    let randomNumber = Math.floor( Math.random()*13 ) + 1
    if (randomNumber > 10) {
        return 10
    } else if (randomNumber === 1) {
        return 11
    } else {
        return randomNumber
    }
}

// Start game function
function startGame() {
    isAlive = true
    hasBlackJack = false

    player.chips -= 50 // Deduct 50 chips to start the game
    playerEl.textContent = player.name + ": $" + player.chips // Update player info

    let firstCard = getRandomCard()
    let secondCard = getRandomCard()

    cards = [firstCard, secondCard]
    sum = firstCard + secondCard

    renderGame()
}

// Render game function
function renderGame() {
    cardsEl.textContent = "Cards: "
    for (let i = 0; i < cards.length; i++) {
        cardsEl.textContent += cards[i] + " "
    }
    
    sumEl.textContent = "Sum: " + sum

    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "You've got Blackjack!"
        hasBlackJack = true
        player.chips += 150 // Award 150 chips for winning
        playerEl.textContent = player.name + ": $" + player.chips // Update player info
    } else {
        message = "You're out of the game!"
        isAlive = false
    }

    messageEl.textContent = message
}

// New card function
function newCard() {
    if (isAlive === true && hasBlackJack === false) {
        let card = getRandomCard()
        sum += card
        cards.push(card)
        renderGame()        
    }
}

function endGame() {
    isAlive = false
    hasBlackJack = false
    cards = []
    sum = 0

    playerEl.textContent = player.name + ": $" + player.chips // Reset player info
    messageEl.textContent = "Game over! Click 'START GAME' to play again."
    cardsEl.textContent = "Cards: "
    sumEl.textContent = "Sum: "
}
