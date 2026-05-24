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


function displayScore(round, humanScore, computerScore) {
    console.log(`Round ${round} ⇢ you: ${humanScore} | computer: ${computerScore}`);
}

function playGame() {
    let humanScore = 0;
    let computerScore =0;
    let round = 1;

    function playRound(round, humanChoice, computerChoice) {
        let humanChoiceClean = humanChoice.toLowerCase();

        if (humanChoiceClean === computerChoice) {
            console.log(`👾 ${humanChoiceClean} vs ${computerChoice} : Draw`);
        } else if (((humanChoiceClean === "rock") && (computerChoice === "scissors")) ||
                ((humanChoiceClean === "paper") && (computerChoice === "rock")) ||
                ((humanChoiceClean === "scissors") && (computerChoice === "paper")))   {
                    humanScore += 1;
                    console.log(`🤩 ${humanChoiceClean} vs ${computerChoice} : You win this round!`);
        } else {
            computerScore += 1;
            console.log(`😵‍💫 ${humanChoiceClean} vs ${computerChoice} : You lost this round!`);
        }
        displayScore(round, humanScore, computerScore);
        round += 1;  
        return round;
    }

    round = playRound(round, getHumanChoice(), getComputerChoice());
    round = playRound(round, getHumanChoice(), getComputerChoice());
    round = playRound(round, getHumanChoice(), getComputerChoice());
    round = playRound(round, getHumanChoice(), getComputerChoice());
    round = playRound(round, getHumanChoice(), getComputerChoice());
    (humanScore > computerScore) ? console.log(`Final Score ${humanScore}-${computerScore} 🥳 You won`) :
    (computerScore > humanScore) ? console.log(`Final Score ${humanScore}-${computerScore} 😱 The machine is stronger than you `) :
    console.log(`Game over ${humanScore}-${computerScore} 🤪 equality`)
}
playGame()
