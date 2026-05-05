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

// let humanSelection = getHumanChoice();
let computerSelection = getComputerChoice();

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice == "rock" && computerChoice == "rock"
        || humanChoice == "paper" && computerChoice == "paper"
        || humanChoice == "scissors" && computerChoice == "scissors") {

        console.log("It's a tie!");

    } else if (humanChoice == "rock" && computerChoice == "scissors"
        || humanChoice == "paper" && computerChoice == "rock"
        || humanChoice == "scissors" && computerChoice == "paper") {
        
        console.log(`You win! ${humanChoice.at(0).toUpperCase() + humanChoice.slice(1)} beats ${computerChoice.at(0).toUpperCase() + computerChoice.slice(1)}`);
        humanScore++;

    } else {
        console.log(`You lose! ${computerChoice.at(0).toUpperCase() + computerChoice.slice(1)} beats ${humanChoice.at(0).toUpperCase() + humanChoice.slice(1)}`);
        computerScore++;
    }
}


const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", buttonClicked)
});

function buttonClicked(event) {
    const playerSelection = event.target.textContent;
    playRound(playerSelection, computerSelection);
}
