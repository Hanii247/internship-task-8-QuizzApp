// (Quiz logic unchanged, only background particles added at the end)

// ================== QUIZ LOGIC ==================
const categories = {
  science: [
    { question: "What planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: 1 },
    { question: "H2O is the chemical formula for what?", options: ["Oxygen", "Hydrogen", "Water", "Helium"], answer: 2 },
    { question: "What gas do plants breathe in?", options: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Helium"], answer: 0 },
    { question: "What is the speed of light?", options: ["300,000 km/s", "150,000 km/s", "1,000 km/s", "3,000 km/s"], answer: 0 },
    { question: "The powerhouse of the cell is?", options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"], answer: 1 },
    { question: "Which planet is closest to the Sun?", options: ["Mercury", "Venus", "Earth", "Mars"], answer: 0 },
    { question: "What is the boiling point of water (Celsius)?", options: ["90", "100", "110", "120"], answer: 1 },
    { question: "Which blood cells fight infection?", options: ["Red", "White", "Platelets", "Plasma"], answer: 1 },
    { question: "Which vitamin is produced by sunlight?", options: ["A", "B", "C", "D"], answer: 3 },
    { question: "Which planet has rings?", options: ["Mars", "Saturn", "Neptune", "Earth"], answer: 1 }
  ],
  fun: [
    { question: "What has keys but can’t open locks?", options: ["Piano", "Map", "Door", "Keyboard"], answer: 0 },
    { question: "The more you take, the more you leave behind. What am I?", options: ["Steps", "Time", "Money", "Breath"], answer: 0 },
    { question: "I’m tall when I’m young, and short when I’m old. What am I?", options: ["Tree", "Candle", "Pencil", "Shadow"], answer: 1 },
    { question: "What can travel around the world while staying in a corner?", options: ["Stamp", "Sun", "Air", "Moon"], answer: 0 },
    { question: "What has hands but can’t clap?", options: ["Clock", "Robot", "Monkey", "Book"], answer: 0 },
    { question: "Which word is spelled incorrectly in every dictionary?", options: ["Incorrectly", "Apple", "Banana", "Correct"], answer: 0 },
    { question: "I have branches but no fruit, trunk, or leaves. What am I?", options: ["Library", "Bank", "Tree", "River"], answer: 1 },
    { question: "What gets wetter as it dries?", options: ["Towel", "Rain", "Soap", "Cloud"], answer: 0 },
    { question: "What goes up but never comes down?", options: ["Age", "Ball", "Sun", "Rocket"], answer: 0 },
    { question: "I’m always in front of you but can’t be seen. What am I?", options: ["Future", "Shadow", "Air", "Mirror"], answer: 0 }
  ],
  sports: [
    { question: "Which country won FIFA World Cup 2022?", options: ["France", "Brazil", "Argentina", "Germany"], answer: 2 },
    { question: "How many players in a cricket team?", options: ["9", "10", "11", "12"], answer: 2 },
    { question: "In which sport is the term 'slam dunk' used?", options: ["Football", "Tennis", "Basketball", "Volleyball"], answer: 2 },
    { question: "Which country hosts Wimbledon?", options: ["USA", "France", "UK", "Australia"], answer: 2 },
    { question: "The Olympics are held every?", options: ["2 years", "3 years", "4 years", "5 years"], answer: 2 },
    { question: "What sport uses a shuttlecock?", options: ["Badminton", "Tennis", "Hockey", "Golf"], answer: 0 },
    { question: "Who is known as the 'King of Football'?", options: ["Messi", "Pele", "Maradona", "Ronaldo"], answer: 1 },
    { question: "How long is a marathon?", options: ["21 km", "42 km", "30 km", "50 km"], answer: 1 },
    { question: "In baseball, how many bases are there?", options: ["3", "4", "5", "6"], answer: 1 },
    { question: "Which country invented karate?", options: ["China", "Japan", "Korea", "Thailand"], answer: 1 }
  ]
};


let currentCategory = [];
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 60;

function startQuiz(category) {
  document.getElementById("home").style.display = "none";
  document.getElementById("quiz").style.display = "block";
  currentCategory = categories[category];
  currentQuestion = 0;
  score = 0;
  timeLeft = 60;
  loadQuestion();
  startTimer();
}

function loadQuestion() {
  const q = currentCategory[currentQuestion];
  document.getElementById("question").textContent = q.question;
  document.getElementById("progressText").textContent = `Question ${currentQuestion + 1}/10`;
  document.getElementById("progress").style.width = `${((currentQuestion + 1) / 10) * 100}%`;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.disabled = false; // ✅ re-enable buttons
    btn.className = "";   // ✅ clear old correct/wrong styles
    btn.onclick = () => selectOption(i, btn);
    optionsDiv.appendChild(btn);
  });
}


function selectOption(selected, btn) {
  const q = currentCategory[currentQuestion];
  const buttons = document.querySelectorAll("#options button");
  buttons.forEach(b => b.disabled = true);

  if (selected === q.answer) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    buttons[q.answer].classList.add("correct");
  }
}

function nextQuestion() {
  if (currentQuestion < currentCategory.length - 1) {
    currentQuestion++;
    loadQuestion();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      submitQuiz();
    }
  }, 1000);
}

function submitQuiz() {
  clearInterval(timer);
  document.getElementById("quiz").style.display = "none";
  document.getElementById("result").style.display = "block";
  document.getElementById("scoreText").textContent = `You scored ${score}/10`;

  let feedback = "";
  if (score <= 3) feedback = "Better luck next time 😅";
  else if (score <= 6) feedback = "Good job 👍";
  else if (score <= 9) feedback = "Excellent 🤩";
  else feedback = "Outstanding 🎉";

  document.getElementById("feedback").textContent = feedback;
}

// Theme toggle
document.querySelector(".theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const icon = document.getElementById("themeIcon");
  if (document.body.classList.contains("dark")) {
    icon.classList.replace("fa-moon", "fa-sun");
  } else {
    icon.classList.replace("fa-sun", "fa-moon");
  }
});

// ================== PARTICLE BACKGROUND ==================
const canvas = document.getElementById("background");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 80;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = Math.random() * 3 + 1;
    this.dx = (Math.random() - 0.5) * 0.6;
    this.dy = (Math.random() - 0.5) * 0.6;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.fill();
  }
  update() {
    this.x += this.dx;
    this.y += this.dy;

    if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.dy *= -1;

    this.draw();
  }
}

for (let i = 0; i < particleCount; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => p.update());
  requestAnimationFrame(animateParticles);
}

animateParticles();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
