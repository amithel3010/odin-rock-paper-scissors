
function getComputerChoice()
{
    //generate a random number between 1 and 3
    let randomNum = Math.floor(Math.random() * 3) + 1

    //depending on number, choose rock paper or scissors
    switch (randomNum)
    {
        case 1:
            return "Rock";
            break;

        case 2:
            return "Paper";
            break;

        case 3:
            return "Scissors";
            break;

        default:
            console.error("Something went wrong, the computer choice is out of bounds 1-3")
            break;
    }
}

function capitalizeFirstLetter(string)
{
    let lowerCaseString = string.toLowerCase();

    let firstLetter = lowerCaseString.slice(0, 1);
    let restOfString = lowerCaseString.slice(1);

    let capitalizedFirstLetter = firstLetter.toUpperCase();

    let newString = capitalizedFirstLetter + restOfString;

    return newString;
}

function playGame(numberOfRoundsToWin)
{
    function restartGame()
    {
        humanScore = 0;
        computerScore = 0;
        roundNumber = 1;
        humanChoiceText.textContent = "";
        computerChoiceText.textContent = "";
        gameOverText.textContent = "";
        humanScoreText.textContent = "";
        computerScoreText.textContent = "";
        roundNumberText.textContent = "";
        buttons.forEach(btn => btn.disabled = false);

    }
    function getRoundResults(humanChoice, computerChoice)
    {
        let roundWinner = "";

        humanChoice = humanChoice.toLowerCase();
        computerChoice = computerChoice.toLowerCase();

        if ((humanChoice === "rock" && computerChoice === "paper")
            || (humanChoice === "paper" && computerChoice === "scissors")
            || (humanChoice === "scissors" && computerChoice === "rock"))
        {
            return "computer";
        }
        else if ((humanChoice === "rock" && computerChoice === "scissors")
            || (humanChoice === "paper" && computerChoice === "rock")
            || (humanChoice === "scissors" && computerChoice === "paper"))
        {
            return "human";
        }
        else if (humanChoice === computerChoice)
        {
            return "tie";
        }
    }
    function updateScore(roundresults)
    {
        switch (roundresults)
        {
            case "human":
                humanScore++;
                humanScoreText.textContent = (`Human score: ${humanScore}`);
                computerScoreText.textContent = (`Computer score: ${computerScore}`);
                break;

            case "computer":
                computerScore++
                humanScoreText.textContent = (`Human score: ${humanScore}`);
                computerScoreText.textContent = (`Computer score: ${computerScore}`);
                break;

            default:
                break;
        }


    }
    function playRound(humanChoice, computerChoice)
    {
        roundNumberText.textContent = ("Round " + roundNumber);
        humanChoiceText.textContent = ("Human Choice: " + humanChoice);
        computerChoiceText.textContent = ("Computer Choice: " + computerChoice);

        let roundresults = getRoundResults(humanChoice, computerChoice);
        updateScore(roundresults);

        roundNumber++;
    }
    function isGameOver(numberOfRoundsToWin)
    {
        return (humanScore === numberOfRoundsToWin || computerScore === numberOfRoundsToWin)
    }
    function generateGameOverText()
    {
        if (humanScore === computerScore)
        {
            return "it's a tie...";
        }
        else if (humanScore > computerScore)
        {
            return 'You won the game! :D';
        }
        else if (humanScore < computerScore)
        {
            return "You lost the game :(";
        }
    }
    function handleClick(humanChoice)
    {
        if (isGameOver(numberOfRoundsToWin))
        {
            gameOverText.textContent = generateGameOverText();
            buttons.forEach(btn =>
            {
                btn.disabled = true;
            })


            let restartButton = document.querySelector("#rematch-button");
            if (!restartButton)
            {
                restartButton = document.createElement("button");
                restartButton.id = "rematch-button";
                restartButton.textContent = "rematch?";
                restartButton.addEventListener("click", restartGame)
                contentDiv.appendChild(restartButton);
            }

            return;
        }

        playRound(humanChoice, getComputerChoice());
        //update ui
    }

    //GAME SCRIPT

    //vars
    let roundNumber = 1;
    let humanScore = 0;
    let computerScore = 0;

    //query relvant elements
    const contentDiv = document.querySelector(".content");
    const buttons = document.querySelectorAll("button");
    const roundNumberText = document.querySelector("#round-number");
    const humanChoiceText = document.querySelector("#human-choice");
    const computerChoiceText = document.querySelector("#computer-choice");
    const humanScoreText = document.querySelector("#human-score");
    const computerScoreText = document.querySelector("#computer-score");
    const gameOverText = document.querySelector("#game-over-text");

    buttons.forEach(btn =>
    {
        btn.addEventListener("click", event =>
        {
            handleClick( capitalizeFirstLetter(btn.id));
        });
    });


}

playGame(5);
