
function getComputerChoice()
{
    let computerChoice;

    //generate a random number between 1 and 3
    let randomNum = Math.floor(Math.random() * 3) + 1
    //console.log(randomNum)

    //depending on number, choose rock paper or scissors
    switch (randomNum)
    {
        case 1:
            computerChoice = "Rock";
            break;

        case 2:
            computerChoice = "Paper";
            break;

        case 3:
            computerChoice = "Scissors";
            break;

        default:
            console.error("Something went wrong, the computer choice is out of bounds 1-3")
            break;
    }

    return computerChoice;
}

function getHumanChoice()
{
    // prompt for string input
    //assume valid input
    return prompt("Choose: Rock, Paper or Scissors?")
}

function playGame(numberOfRounds)
{
    function playRound(humanChoice, computerChoice)
    {
        console.log("Human Choice: " + humanChoice);
        console.log("Computer Choice: " + computerChoice);

        //does this change the vars outside of function?
        humanChoice = humanChoice.toLowerCase();
        computerChoice = computerChoice.toLowerCase();

        //this if chain feels inefficient
        if (humanChoice === "rock")
        {
            switch (computerChoice)
            {
                case "rock":
                    console.log("it's a tie!")
                    break;

                case "paper":
                    console.log("Computer wins!")
                    computerScore++;
                    break;

                case "scissors":
                    console.log("Human wins!")
                    humanScore++;
                    break;
            }
        }
        else if (humanChoice === "paper")
        {
            switch (computerChoice)
            {
                case "rock":
                    console.log("Human wins!")
                    humanScore++;
                    break;

                case "paper":
                    console.log("It's a tie!")
                    break;

                case "scissors":
                    console.log("Computer wins!")
                    computerScore++;
                    break;
            }
        }
        else if (humanChoice === "scissors")
        {
            switch (computerChoice)
            {
                case "rock":
                    console.log("Computer wins!")
                    computerScore++;
                    break;

                case "paper":
                    console.log("Human wins!")
                    humanScore++
                    break;

                case "scissors":
                    console.log("It's a tie!")
                    break;
            }
        }

        console.log("Human score:" + humanScore);
        console.log("Computer score:" + computerScore);
    }

    for (let i = 1; i <= numberOfRounds; i++)
    {
        console.log(`This is round ${i} out of ${numberOfRounds}`)
        playRound(getHumanChoice(), getComputerChoice());
    }

    let gameOverMessage = "";
    if(humanScore > computerScore)
    {
        alert("Human Wins! congrats");
    }
    else if(computerScore > humanScore)
    {
        alert("Computer Wins! better luck next time");
    }
    else if(computerScore === humanScore)
    {
        alert ("It's a Tie!");
    }

}

let humanScore = 0;
let computerScore = 0;

playGame(5);
