// Rock Paper Scissors

function rps(pc, cc) {
  if (
    (pc === "Rock" && cc === "Rock") ||
    (pc === "Paper" && cc === "Paper") ||
    (pc === "Scissors" && cc === "Scissors")
  ) {
    return "Draw";
  } 
  else if (pc === "Rock" && cc === "Paper") {
    return "Computer Wins";
  } 
  else if (pc === "Rock" && cc === "Scissors") {
    return "Player Wins";
  } 
  else if (pc === "Paper" && cc === "Rock") {
    return "Player Wins";
  } 
  else if (pc === "Paper" && cc === "Scissors") {
    return "Computer Wins";
  } 
  else if (pc === "Scissors" && cc === "Paper") {
    return "Player Wins";
  } 
  else if (pc === "Scissors" && cc === "Rock") {
    return "Computer Wins";
  } 
  else {
    return "Invalid Choice";
  }
}

let pc = "Rock";
let cc = "Scissors";

console.log(rps(pc, cc));
