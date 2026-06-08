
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

console.log("Human Choice: " + getHumanChoice());
console.log("Computer Choice: " + getComputerChoice());