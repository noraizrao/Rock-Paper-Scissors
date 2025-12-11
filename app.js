let userscore = 0;
let computerscore = 0;
let round = 1;
const MAX_ROUNDS = 10;
let playerName = "";
let gameOver = false;

// Emoji mapping
const choiceEmojis = {
    rock: "✊",
    paper: "✋",
    scissor: "✌️"
};

// Get player name on page load
const getPlayerName = () => {
    let name = prompt("🎮 Welcome to Rock Paper Scissors!\n\nEnter your name:");
    while (!name || name.trim() === "") {
        name = prompt("Please enter your name to continue:");
    }
    return name.trim();
};

playerName = getPlayerName();

const choices = document.querySelectorAll(".choice");
const msg = document.getElementById("msg");
const userScoreSpan = document.getElementById("user");
const computerScoreSpan = document.getElementById("computer");
const userNameSpan = document.getElementById("userName");
const roundSpan = document.getElementById("round");
const userChoiceSpan = document.getElementById("userChoice");
const computerChoiceSpan = document.getElementById("computerChoice");
const resetBtn = document.getElementById("resetBtn");

// Display player name
userNameSpan.innerText = playerName;
roundSpan.innerText = "1/" + MAX_ROUNDS;

const getComChoice = () => {
    const comChoice = ['rock', 'paper', 'scissor'];
    const random = Math.floor(Math.random() * 3);
    return comChoice[random];
};

const updateChoiceDisplay = (userChoice, computerChoice) => {
    userChoiceSpan.innerText = choiceEmojis[userChoice];
    computerChoiceSpan.innerText = choiceEmojis[computerChoice];
    
    // Add bounce animation
    userChoiceSpan.style.animation = 'none';
    computerChoiceSpan.style.animation = 'none';
    setTimeout(() => {
        userChoiceSpan.style.animation = 'bounce 0.5s ease';
        computerChoiceSpan.style.animation = 'bounce 0.5s ease';
    }, 10);
};

const endGame = () => {
    gameOver = true;
    let finalMsg = "";
    if (userscore > computerscore) {
        finalMsg = `🏆 ${playerName} WINS THE GAME! 🎉\nFinal Score: ${userscore} - ${computerscore}`;
        msg.innerText = `🏆 ${playerName} WINS! ${userscore} - ${computerscore}`;
        msg.className = "win";
    } else if (computerscore > userscore) {
        finalMsg = `😢 Computer WINS THE GAME!\nFinal Score: ${userscore} - ${computerscore}`;
        msg.innerText = `😢 Computer WINS! ${userscore} - ${computerscore}`;
        msg.className = "lose";
    } else {
        finalMsg = `🤝 IT'S A TIE!\nFinal Score: ${userscore} - ${computerscore}`;
        msg.innerText = `🤝 IT'S A TIE! ${userscore} - ${computerscore}`;
        msg.className = "draw";
    }
    setTimeout(() => alert(finalMsg), 500);
};

const drawGame = () => {
    msg.innerText = "🤝 It's a draw!";
    msg.className = "draw";
    
    if (round >= MAX_ROUNDS) {
        endGame();
    } else {
        round++;
        roundSpan.innerText = round + "/" + MAX_ROUNDS;
    }
};

const showWinner = (userWin) => {
    if (userWin) {
        userscore++;
        userScoreSpan.innerText = userscore;
        userScoreSpan.classList.add('score-up');
        setTimeout(() => userScoreSpan.classList.remove('score-up'), 300);
    } else {
        computerscore++;
        computerScoreSpan.innerText = computerscore;
        computerScoreSpan.classList.add('score-up');
        setTimeout(() => computerScoreSpan.classList.remove('score-up'), 300);
    }
};

const playGame = (user) => {
    if (gameOver) {
        alert("Game Over! Click 'Play Again' to start a new game.");
        return;
    }
    
    const computerChoice = getComChoice();
    
    // Update choice display
    updateChoiceDisplay(user, computerChoice);
    
    if (user === computerChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (user === "rock") {
            userWin = computerChoice === "paper" ? false : true;
        } else if (user === "paper") {
            userWin = computerChoice === "scissor" ? false : true;
        } else if (user === "scissor") {
            userWin = computerChoice === "rock" ? false : true;
        }
        
        if (userWin) {
            msg.innerText = `🎉 ${playerName} wins! ${choiceEmojis[user]} beats ${choiceEmojis[computerChoice]}`;
            msg.className = "win";
        } else {
            msg.innerText = `😢 Computer wins! ${choiceEmojis[computerChoice]} beats ${choiceEmojis[user]}`;
            msg.className = "lose";
        }
        
        showWinner(userWin);
        
        if (round >= MAX_ROUNDS) {
            endGame();
        } else {
            round++;
            roundSpan.innerText = round + "/" + MAX_ROUNDS;
        }
    }
};

const resetGame = () => {
    userscore = 0;
    computerscore = 0;
    round = 1;
    gameOver = false;
    
    userScoreSpan.innerText = "0";
    computerScoreSpan.innerText = "0";
    roundSpan.innerText = "1/" + MAX_ROUNDS;
    userChoiceSpan.innerText = "❓";
    computerChoiceSpan.innerText = "❓";
    msg.innerText = "Make your Move! 🎯";
    msg.className = "";
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const user = choice.getAttribute("id");
        playGame(user);
    });
});

resetBtn.addEventListener("click", resetGame);
