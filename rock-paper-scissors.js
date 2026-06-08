
function ComputerChoice()
{
    let computerChoice;

    //generate a random number between 1 and 3
    let randomNum = Math.floor(Math.random() * 3) + 1
    console.log(randomNum)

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
    /*
    if (randomNum === 1)
    {
        computerChoice = "Rock";
    }
    else if (randomNum === 2)
    {
        computerChoice = "Paper";
    }
    else if (randomNum === 3)
    {
        computerChoice = "Scissors";
    }
        */

    return computerChoice;
}

console.log(ComputerChoice());