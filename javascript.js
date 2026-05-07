function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3);
    
    if (randomNumber == 0) {
        return "rock";
    } else if (randomNumber == 1) {
        return "paper";
    } else {
        return "scissors";
    }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

    if (humanChoice == "rock" && computerChoice == "rock"
        || humanChoice == "paper" && computerChoice == "paper"
        || humanChoice == "scissors" && computerChoice == "scissors") {

        results.textContent = "It's a tie!";

    } else if (humanChoice == "rock" && computerChoice == "scissors"
        || humanChoice == "paper" && computerChoice == "rock"
        || humanChoice == "scissors" && computerChoice == "paper") {
        
        results.textContent = `You win! ${humanChoice.at(0).toUpperCase() + humanChoice.slice(1)} beats ${computerChoice.at(0).toUpperCase() + computerChoice.slice(1)}.`;
        humanScore++;

    } else {
        results.textContent = `You lose! ${computerChoice.at(0).toUpperCase() + computerChoice.slice(1)} beats ${humanChoice.at(0).toUpperCase() + humanChoice.slice(1)}.`;
        computerScore++;
    }
}

const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", (event) => {

        let humanSelection = event.target.textContent;
        humanSelection = humanSelection.toLowerCase();

        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);

        humanScoreDisplay.textContent = `Your score: ${humanScore}`;
        computerScoreDisplay.textContent = `Computers score: ${computerScore}`;

        const winnerMessage = document.createElement("div");
        body.appendChild(winnerMessage);

        if (humanScore == 5) {
            winnerMessage.textContent = `You won the game ${humanScore} to ${computerScore}! Refresh the page to play again.`;
            buttons.forEach((button) => button.disabled = true);
        } else if (computerScore == 5) {
            winnerMessage.textContent = `The computer won the game ${computerScore} to ${humanScore}! Refresh the page to play again.`;
            buttons.forEach((button) => button.disabled = true);
        }

    });
});

const results = document.createElement("div");

const body = document.querySelector("body");
body.appendChild(results);

const humanScoreDisplay = document.createElement("div");
const computerScoreDisplay = document.createElement("div");
const dashDiv = document.querySelector("div");

humanScoreDisplay.textContent = "Your score: 0";
computerScoreDisplay.textContent = "Computers score: 0";

body.insertBefore(computerScoreDisplay, dashDiv);
body.insertBefore(humanScoreDisplay, computerScoreDisplay);