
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
    //how do we limit number of rounds
    roundsPlayed = 0

    const results = document.querySelector("#results")
    const humanChoicePara = document.querySelector("#human-choice");
    const computerChoicePara = document.querySelector("#computer-choice");
    const resultsPara = document.querySelector("#round-scores");
    const humanScorePara = document.querySelector("#human-score");
    const computerScorePara = document.querySelector("#computer-score");

    function playRound(humanChoice, computerChoice)
    {
        //display human and computer choices

        humanChoicePara.textContent = "Human Choice: " + humanChoice;
        computerChoicePara.textContent = "Computer Choice: " + computerChoice;

        results.appendChild(humanChoicePara);
        results.appendChild(computerChoicePara);

        //check who won this round and display scores:
        humanChoice = humanChoice.toLowerCase();
        computerChoice = computerChoice.toLowerCase();


        if ((humanChoice === "rock" && computerChoice === "paper")
            || (humanChoice === "paper" && computerChoice === "scissors")
            || (humanChoice === "scissors" && computerChoice === "rock"))
        {
            resultsPara.textContent = "Computer Wins!";
            computerScore++;
        }
        else if ((humanChoice === "rock" && computerChoice === "scissors")
            || (humanChoice === "paper" && computerChoice === "rock")
            || (humanChoice === "scissors" && computerChoice === "paper"))
        {
            resultsPara.textContent = "Human Wins!";
            humanScore++;
        }
        else if (humanChoice === computerChoice)
        {
            resultsPara.textContent = "It's a tie...";
        }

        results.appendChild(resultsPara);

        humanScorePara.textContent = `Human score: ${humanScore}`;
        computerScorePara.textContent = `Computer score: ${computerScore}`;

        roundsPlayed++;
    }

    function displayScores()
    {
        const finalScores = document.createElement("p");
        const humanFinalScore = document.createTextNode("Human score: " + humanScore);
        const computerFinalScore = document.createTextNode("Computer score: " + computerScore);

        finalScores.appendChild(humanFinalScore);
        finalScores.appendChild(computerFinalScore);
        results.appendChild(finalScores);
    }

    //make buttons trigger playRound function
    const buttons = document.querySelectorAll("button");

    buttons.forEach(btn =>
    {
        btn.addEventListener("click", event =>
        {
            if (roundsPlayed < numberOfRounds)
            {
                playRound(event.target.id, getComputerChoice())
            }
            else
            {
                displayScores();
            }
        });
    });

}

let humanScore = 0;
let computerScore = 0;

//playGame(5);
