function getHumanChoice() {
    const userChoice = prompt("Please type your choice below (rock, paper, or scissors):");

    return userChoice;
}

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

let humanSelection = getHumanChoice();
let computerSelection = getComputerChoice();

function playGame() {

    let humanScore = 0;
    let computerScore = 0;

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

    playRound(humanSelection, computerSelection);

    console.log(`Your score: ${humanScore} , Computer score: ${computerScore}`);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);

    console.log(`Your score: ${humanScore} , Computer score: ${computerScore}`);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);

    console.log(`Your score: ${humanScore} , Computer score: ${computerScore}`);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);

    console.log(`Your score: ${humanScore} , Computer score: ${computerScore}`);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);

    console.log(`Your score: ${humanScore} , Computer score: ${computerScore}`);

}

playGame();