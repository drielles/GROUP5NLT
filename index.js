const rounds = [
  {
    images: [
      "img/puppet1.png",
      "img/puppet2.png",
      "img/puppet3.png",
      "img/puppet4.png"
    ],
    answer: "puppet",
    hint: "Hint:___ Passion"
  },
  {
    images: [
      "img/kulintang1.png",
      "img/kulintang2.png",
      "img/kulintang3.png",
      "img/kulintang4.png"
    ],
    answer: "kulintang",
    hint: ""
  },
  {
    images: [
      "img/montano1.png",
      "img/montano2.png",
      "img/montano3.png",
      "img/montano4.png"
    ],
    answer: "montano",
    hint: "Hint: Apelyido"
  },
  {
    images: [
      "img/sarsuwela1.png",
      "img/sarsuwela2.png",
      "img/sarsuwela3.png",
      "img/sarsuwela4.png"
    ],
    answer: "sarsuwela",
    hint: ""
  }
];

let currentRound = 0;

// Load round
function loadRound(roundIndex) {
  document.getElementById("round-number").textContent = `Round ${roundIndex + 1}`;
  document.getElementById("img1").src = rounds[roundIndex].images[0];
  document.getElementById("img2").src = rounds[roundIndex].images[1];
  document.getElementById("img3").src = rounds[roundIndex].images[2];
  document.getElementById("img4").src = rounds[roundIndex].images[3];
  document.getElementById("answer").value = "";
  document.getElementById("feedback").textContent = "";

  // Display hint (if any)
  if (rounds[roundIndex].hint) {
    document.getElementById("feedback").textContent = rounds[roundIndex].hint;
  }
}

// Event listener
document.getElementById("submit").addEventListener("click", () => {
  const userAnswer = document.getElementById("answer").value.trim().toLowerCase();
  const correctAnswer = rounds[currentRound].answer.toLowerCase();

  if (userAnswer === correctAnswer) {
    document.getElementById("feedback").textContent = "Tama! Susunod...";
    currentRound++;

    if (currentRound < rounds.length) {
      setTimeout(() => loadRound(currentRound), 1000);
    } else {
      document.getElementById("feedback").textContent = "Tama! Pagbati sa iyong pagtatapos!";
      document.getElementById("submit").disabled = true;
    }
  } else {
    // Keep hint if exists
    const hintText = rounds[currentRound].hint ? rounds[currentRound].hint + " | Mali! Subukan ulit." : "Mali! Subukan ulit.";
    document.getElementById("feedback").textContent = hintText;
  }
});

// Start game
loadRound(currentRound);
