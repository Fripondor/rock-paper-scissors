function getComputerChoice() {
    choice = Math.floor(Math.random() * 3);
    switch(choice) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

function getHumanChoice () {
    choice = prompt("What will you play? Rock Paper Scissors");
    return choice;
    }


let humanScore = 0;
let computerScore =0;

function displayScore() {
    console.log(`Scoreboard:  you: ${humanScore} | computer: ${computerScore}`);
}

function playRound(humanChoice, computerChoice) {
    let humanChoiceClean = humanChoice.toLowerCase();

    if (humanChoiceClean === computerChoice) {
        console.log(`same choice: ${humanChoiceClean}`);
    } else if (((humanChoiceClean === "rock") && (computerChoice === "scissors")) ||
              ((humanChoiceClean === "paper") && (computerChoice === "stone")) ||
              ((humanChoiceClean === "scissors") && (computerChoice === "paper")))   {
                humanScore += 1;
                console.log(`You win this round!`);
    } else {
        computerScore += 1;
        console.log(`You lost this round!`);
    }
}

/* const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection); */