const opciones = ["piedra", "papel", "tijera"];
let userScore, computerScore;

function getComputerChoice() {
  return opciones[Math.floor(Math.random() * opciones.length)];
}

function getHumanChoice() {
  const humanChoice = prompt("Elige piedra, papel o tijera:").toLowerCase();
  if (!opciones.includes(humanChoice)) {
    alert("Opción inválida. Por favor, elige piedra, papel o tijera.");
    return getHumanChoice();
  }
  return humanChoice;
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("La maquina saco: " + computerChoice + ". Empataste!!");
    return "Tie";
  }
  if (
    (computerChoice === "papel" && humanChoice != "tijera") ||
    (computerChoice === "piedra" && humanChoice != "papel") ||
    (computerChoice === "tijera" && humanChoice != "piedra")
  ) {
    console.log("La maquina saco: " + computerChoice + ". Perdiste!!");
    return "Win";
  }
  console.log("La maquina saco: " + computerChoice + ". Ganaste!!");
  return "Lost";
}

function playGame() {
  let humanScore;
  let computerScore;

  for (let i = 0; i < 5; i++) {
    const result = playRound(getHumanChoice(), getComputerChoice());
    if (result === "Win") {
      humanScore++;
    }
    if (result === "Lost") {
      computerScore;
    }
  }

  if (humanScore > computerScore) {
    console.log(
      "Puntaje Maquina: " + computerScore + ". Puntaje Usuario: " + humanScore,
    );
    console.log("Ganaste");
  } else if (humanScore < computerScore) {
    console.log(
      "Puntaje Maquina: " + computerScore + ". Puntaje Usuario: " + humanScore,
    );
    console.log("Perdiste");
  } else {
    console.log(
      "Puntaje Maquina: " + computerScore + ". Puntaje Usuario: " + humanScore,
    );
    console.log("Es un empate");
  }
}

playGame();
