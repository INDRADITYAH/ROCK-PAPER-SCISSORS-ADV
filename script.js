const userChoiceDisplay = document.getElementById("user-choice");
const computerChoiceDisplay = document.getElementById("computer-choice");
const winnerDisplay = document.getElementById("winner");

const soundClick = document.getElementById("sound-click");
const soundWin = document.getElementById("sound-win");
const soundLose = document.getElementById("sound-lose");

const userArm = document.querySelector("#player-you .arm-left");
const computerArm = document.querySelector("#player-computer .arm-right");
const userHand = document.getElementById("hand-you");
const computerHand = document.getElementById("hand-computer");

const buttons = document.querySelectorAll(".choice-btn");

const gestures = {
  rock: "✊",
  paper: "✋",
  scissors: "✌"
};

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const userChoice = btn.dataset.choice;
    playGame(userChoice);
  });
});

function playGame(userChoice) {
  soundClick.play();
  winnerDisplay.innerText = "Result: ...";
  winnerDisplay.style.color = "#555";
  userChoiceDisplay.innerText = "Your Choice: " + userChoice;
  computerChoiceDisplay.innerText = "Computer's Choice: thinking...";
  userHand.innerText = "";
  computerHand.innerText = "";

  // Start movement
  userArm.classList.add("playing-left");
  computerArm.classList.add("playing-right");

  const choices = ["rock", "paper", "scissors"];

  // After movement animation
  setTimeout(() => {
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    // Stop animation
    userArm.classList.remove("playing-left");
    computerArm.classList.remove("playing-right");

    // Show final hand gestures
    userHand.innerText = gestures[userChoice];
    computerHand.innerText = gestures[computerChoice];
    computerChoiceDisplay.innerText = "Computer's Choice: " + computerChoice;

    let result = "";
    if (userChoice === computerChoice) {
      result = "It's a Draw!";
      winnerDisplay.style.color = "#444";
    } else if (
      (userChoice === "rock" && computerChoice === "scissors") ||
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "scissors" && computerChoice === "paper")
    ) {
      result = "You Win! 🎉";
      winnerDisplay.style.color = "green";
      soundWin.play();
      confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } });
    } else {
      result = "Better Luck Next Time 😢";
      winnerDisplay.style.color = "red";
      soundLose.play();
    }

    winnerDisplay.innerText = "Result: " + result;
  }, 2000);
}
