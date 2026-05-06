function getComputerChoice() {
  const randomNumber = Math.floor(Math.random() * 3);
  if (randomNumber === 0) {
    return "rock"
  }
  else if (randomNumber === 1) {
    return "paper";
  }
  else {
    return "scissors"
  }
}

// Skor değişkenlerini burada tanımladım
let humanScore = 0;
let computerScore = 0;
let roundCount = 0;  // Artık kullanıcı seçimleri butonlarla yapıyor.
// Bu yüzden for döngüsüyle otomatik 5 round oynatmadım.

// Kullanıcıdan seçim almak için prompt vardı, kaldırdım

function playRound(humanChoice, computerChoice) {
  // round oynatma mantığı...
  roundCount++;

  if (humanChoice === computerChoice) {
    console.log("It's a tie! Both chose " + humanChoice);
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log("You win! " + humanChoice + " beats " + computerChoice);
    humanScore++; // burada arttırma yaptım
  } else {
    console.log("You lose! " + computerChoice + " beats " + humanChoice);
    computerScore++; // burada arttırma yaptım
  }

  if (roundCount % 5 === 0) {
    if (humanScore > computerScore) {
      alert("Final Result: You win the game!");
    } else if (computerScore > humanScore) {
      alert("Final Result: Computer wins the game!");
    } else {
      alert("Final Result: It's a tie!");
    }
  }
  // Skorları göster (konsola)
  console.log("Human Score: " + humanScore);
  console.log("Computer Score: " + computerScore);

  // Skorları HTML’de güncelle
  document.querySelector(".scoreboard").textContent =
    `Human: ${humanScore} | Computer: ${computerScore}`;

}

// Event listener’lar fonksiyonun dışında 
document.getElementById("rock").addEventListener("click", () => {
  playRound("rock", getComputerChoice());
});

document.getElementById("paper").addEventListener("click", () => {
  playRound("paper", getComputerChoice());
});

document.getElementById("scissors").addEventListener("click", () => {
  playRound("scissors", getComputerChoice());
});

