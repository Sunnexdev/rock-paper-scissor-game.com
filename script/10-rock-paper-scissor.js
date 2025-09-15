// we make used of JSON.parse to covert the JSON strings back javascript object using JSON.parse(localStorage.getItem('score')). getItem is using to get item saved in local storage. local storage is used for permanent savings even if the webpage is refreshed.
let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0 /*Another same*/,
  ties: 0,
};

//   let computerMove = ""; // known as a GLOBAL VARIABLE

// if (score === null) {
//   score = {
//     wins: 0,     Another same
//     losses: 0,
//     ties: 0,
//   };
// }
updateScoreElement();
//   document.querySelector(".js-result").innerHTML = `${result}`;

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = "";

  if (playerMove === "scissors") {
    //main if for scissor
    if (computerMove === "rock") {
      //sub if
      result = "You lose.";
    } else if (computerMove === "paper") {
      result = "You win.";
    } else if (computerMove === "scissors") {
      result = "Tie.";
    }
  } else if (playerMove === "paper") {
    // main else if for paper
    if (computerMove === "rock") {
      result = "You win.";
    } else if (computerMove === "paper") {
      result = "Tie.";
    } else if (computerMove === "scissors") {
      result = "You lose.";
    }
  } else if (playerMove === "rock") {
    // main else if for rock
    if (computerMove === "rock") {
      result = "Tie.";
    } else if (computerMove === "paper") {
      result = "You lose.";
    } else if (computerMove === "scissors") {
      result = "You win.";
    }
  }

  if (result === "You win.") {
    score.wins += 1;
  } else if (result === "You lose.") {
    score.losses += 1;
  } else if (result === "Tie.") {
    score.ties += 1;
  }
  // after running the codes above we then saved it in a local storage using localStorage.setItem('variable name', 'value'). Local storage only accept strings so we have to covert the javascriot obaject to strings using JSON.stringify('variable name').
  localStorage.setItem("score", JSON.stringify(score));

  updateScoreElement();

  document.querySelector(".js-result").innerHTML = result;

  document.querySelector(
    ".js-move"
  ).innerHTML = `You: <img src="image/${playerMove}-emoji.png" alt="" class="move-icon" />
          <img src="image/${computerMove}-emoji.png" alt="" class="move-icon move" />
          Computer`;

  // alert(
  //   `You picked ${playerMove}. Computer picked ${computerMove}. ${result}\nWin: ${score.wins}, Loses: ${score.losses}, Ties: ${score.ties}`
  // );
}

function updateScoreElement() {
  document.querySelector(
    ".js-score"
  ).innerHTML = `Win: ${score.wins}, Loses: ${score.losses}, Ties: ${score.ties}`;
}

function pickComputerMove() {
  const randomNumber = Math.random();

  let computerMove = "";

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = "paper";
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = "scissors";
  }

  return computerMove;
}
