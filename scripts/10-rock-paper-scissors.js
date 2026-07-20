// We use JSON.parse() to convert the string back to an object when we retrieve it from local storage.

/*
    - localStorage.getItem("score") tries to pull a previously saved score from the browser's storage.
        Local storage only stores strings, so if something was saved,
        it comes back as a JSON string like '{"wins":2,"losses":1,"ties":0}'.


        - JSON.parse(...) converts that string back into a real JavaScript object.

        - If nothing was saved yet, getItem returns null, and JSON.parse(null) also returns null
        — so the default operator || { wins: 0, losses: 0, ties: 0 } kicks in and gives a fresh score object.
      */
let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};

updateScoreElement();
//instead of checking if score === null, we can check if score is falsy.
//If score is falsy, we initialize it to an object with wins, losses, and ties properties set to 0.
/*
            if (!score) {
              score = {
                wins: 0,
                losses: 0,
                ties: 0,
              };
            }
            */

// 1. The computer randomly selects an option
function pickComputerMove() {
  const randomNumber = Math.random();

  // Since we are reassigning the value of computerChoice later.
  let computerChoice = "";

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerChoice = "Rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerChoice = "Paper";
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerChoice = "Scissors";
  }

  return computerChoice;
}

// 2. Compare the player's choice with the computer's choice
function playGame(playerMove) {
  // we name this computerChoice to match the value in the onClick function,
  // The computerChoice value saves the avlue returned from pickComputerMove function.
  const computerChoice = pickComputerMove();

  let result = "";

  if (playerMove === "Scissors") {
    if (computerChoice === "Rock") {
      result = "You Lose.";
    } else if (computerChoice === "Paper") {
      result = "You Win.";
    } else if (computerChoice === "Scissors") {
      result = "Tie.";
    }
  } else if (playerMove === "Paper") {
    if (computerChoice === "Rock") {
      result = "You Win.";
    } else if (computerChoice === "Paper") {
      result = "Tie.";
    } else if (computerChoice === "Scissors") {
      result = "You Lose.";
    }
  } else if (playerMove === "Rock") {
    if (computerChoice === "Rock") {
      result = "Tie.";
    } else if (computerChoice === "Paper") {
      result = "You Lose.";
    } else if (computerChoice === "Scissors") {
      result = "You Win.";
    }
  }

  // 3. Update the Score
  if (result === "You Win.") {
    score.wins++;
  } else if (result === "You Lose.") {
    score.losses++;
  } else if (result === "Tie.") {
    score.ties++;
  }

  // After we update the score we save it in local storage
  // Since local storage can only store strings, we need to convert the score object
  // to a string before storing it in local storage.
  localStorage.setItem("score", JSON.stringify(score));

  //displat the result and score
  updateScoreElement();

  document.querySelector(".js-result").innerHTML = result;

  document.querySelector(".js-moves").innerHTML =
    `You <img src="images/${playerMove}-emoji.png" class="move-icon" /> 
          <img src="images/${computerChoice}-emoji.png" class="move-icon" /> Computer`;
}

function resetScore() {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;

  localStorage.removeItem("score");
  updateScoreElement();
}

function updateScoreElement() {
  document.querySelector(".js-scores").innerHTML =
    `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

let isAutoPlaying = false;
let intervalId;

//Set interval returns an id which can be used to stop the interval.
function autoPlay() {
  if (!isAutoPlaying) {
    intervalId = setInterval(function () {
      const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000);
    isAutoPlaying = true;
  } else {
    clearInterval(intervalId);
    isAutoPlaying = false;
  }
}

document.querySelector(".js-rock-button").addEventListener("click", () => {
  playGame("Rock");
});

document.querySelector(".js-paper-button").addEventListener("click", () => {
  playGame("Paper");
});

document.querySelector(".js-scissors-button").addEventListener("click", () => {
  playGame("Scissors");
});

document.querySelector(".js-reset-button").addEventListener("click", () => {
  resetScore();
});

document.querySelector(".js-autoplay-button").addEventListener("click", () => {
  autoPlay();
});
