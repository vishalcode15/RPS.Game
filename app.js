let userScore = 0;
let compScore = 0;
let userWin = true;


const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () =>{
    const options = ["rock","paper", "scissors"];
    const randidx = Math.floor (Math.random() *3);
    return options[randidx];
}

const drawGame = () => {
    console.log ("Game was Draw");
    msg.innerText = "Game was a Draw. Play Again.";
    msg.style.backgroundColor = "#aacef6ff";
    msg.style.color = "#0b3d91";
}

const showWinner = (userWin, userChoice, CompChoice) =>{
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        console.log ("You Win!");
        msg.innerText = `You Win! Your ${userChoice} beat ${CompChoice}.`;
        msg.style.backgroundColor = "Green";
        msg.style.color = "white";

    } else {
        compScore++;
        compScorePara.innerText = compScore;
        
        console.log("You Lose!");
        msg.innerText = `You Lose! ${CompChoice} beat your ${userChoice}.`;
        msg.style.backgroundColor = "Red";
        msg.style.color = "white";
    }
};

const playGame = (userChoice) => {
    console.log (`user choice = ${userChoice}`);
    // Generate Computer CHoice
    const CompChoice = genCompChoice ();
    console.log (`Comp choice = ${CompChoice}`);

    if (userChoice === CompChoice) {
        // Draw Game
        drawGame ();
        return;
    } else {
        if ( userChoice === "rock") {
            //other options = scissors and paper
            userWin = CompChoice === "paper" ? false : true;
        
        } else if (userChoice === "paper") {
            //other options = scissors and rock
            userWin = CompChoice === "scissors" ? false : true; 
        } else {
            //other options = paper and rock
            userWin = CompChoice === "rock" ? false : true;
        }

    }
    showWinner (userWin, userChoice, CompChoice );

}

choices.forEach ((choice) => {
    // console.log (choice);
    choice.addEventListener("click", () => {
        const  userChoice = choice.getAttribute("id");
        // console.log("choice was clicked", userChoice);
        playGame (userChoice);
    })
});