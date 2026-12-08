const places = [
  { name: "Train station", image: "assets/places/train-station.webp", emoji: "🚉", mission: "I want to catch a train!", action: "Catch a train" },
  { name: "Hospital", image: "assets/places/hospital.webp", emoji: "🏥", mission: "I am feeling sick.", action: "Get help when you are sick" },
  { name: "Supermarket", image: "assets/places/supermarket.webp", emoji: "🛒", mission: "I want to buy some milk.", action: "Buy some milk" },
  { name: "Restaurant", image: "assets/places/restaurant.webp", emoji: "🍽️", mission: "I want to eat some lunch.", action: "Eat some lunch" },
  { name: "School", image: "assets/places/school.webp", emoji: "🏫", mission: "I want to see my teacher.", action: "See your teacher" },
  { name: "Amusement park", image: "assets/places/amusement-park.webp", emoji: "🎢", mission: "I want to have some fun!", action: "Have some fun" },
  { name: "Skatepark", image: "assets/places/skatepark.webp", emoji: "🛹", mission: "I want to go for a bike ride.", action: "Go for a bike ride" },
  { name: "Swimming pool", image: "assets/places/swimming-pool.svg", emoji: "🏊", mission: "I want to swim.", action: "Swim" },
  { name: "Cinema", image: "assets/places/cinema.svg", emoji: "🎬", mission: "I want to watch a movie.", action: "Watch a movie" }
];

const shuffle = items => [...items].sort(() => Math.random() - 0.5);

export function renderPlaces(gameArea) {
  let mode = "individual";
  let questions = [];
  let questionIndex = 0;
  let scores = [0, 0];
  let answered = false;

  const root = document.createElement("section");
  root.className = "city-explorer";
  root.innerHTML = '<header class="city-header"><div class="city-kicker">🌈 ENGLISH CITY ADVENTURE</div><h1>City Explorer</h1><p>Find the right place in the city!</p></header><nav class="city-tabs"><button type="button" class="city-tab active" data-screen="learn">🏙️ Explore the city</button><button type="button" class="city-tab" data-screen="play">🎯 Play a mission</button></nav><div class="city-content" id="cityContent"></div>';
  gameArea.appendChild(root);
  const content = root.querySelector("#cityContent");

  root.querySelectorAll(".city-tab").forEach(button => {
    button.addEventListener("click", () => {
      root.querySelectorAll(".city-tab").forEach(tab => tab.classList.toggle("active", tab === button));
      button.dataset.screen === "learn" ? renderLearn() : renderSetup();
    });
  });

  function renderLearn() {
    content.innerHTML = '<div class="city-instructions">👀 Look at the buildings. Click a place to learn what you can do there!</div><div class="city-map"></div><div class="city-discovery" aria-live="polite">Choose a building to discover it!</div>';
    const map = content.querySelector(".city-map");
    places.forEach(place => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "city-place";
      card.innerHTML = '<img class="city-building-image" src="' + place.image + '" alt="" loading="lazy"><span class="city-place-name">' + place.name + '</span>';
      card.addEventListener("click", () => {
        map.querySelectorAll(".city-place").forEach(item => item.classList.toggle("selected", item === card));
        content.querySelector(".city-discovery").innerHTML = '<strong>' + place.emoji + ' ' + place.name + '</strong><span>You can: <b>' + place.action.toLowerCase() + '.</b></span><span class="city-example">“' + place.mission + '”</span>';
      });
      map.appendChild(card);
    });
  }

  function renderSetup() {
    content.innerHTML = '<div class="city-instructions">🎮 Choose how you want to play!</div><div class="city-mode-picker"><button type="button" class="city-mode selected" data-mode="individual"><span>🧒</span><b>Individual</b><small>Play by yourself</small></button><button type="button" class="city-mode" data-mode="teams"><span>👫</span><b>Two teams</b><small>Team A vs Team B</small></button></div><div class="city-howto">Read the mission. Choose the correct place. Get one point for every correct answer!</div><button type="button" class="city-primary" id="cityStart">Start the adventure 🚀</button>';
    content.querySelectorAll(".city-mode").forEach(button => {
      button.addEventListener("click", () => {
        mode = button.dataset.mode;
        content.querySelectorAll(".city-mode").forEach(item => item.classList.toggle("selected", item === button));
      });
    });
    content.querySelector("#cityStart").addEventListener("click", startGame);
  }

  function startGame() {
    questions = shuffle(places);
    questionIndex = 0;
    scores = [0, 0];
    renderQuestion();
  }

  function renderQuestion() {
    answered = false;
    const place = questions[questionIndex];
    const team = mode === "teams" ? questionIndex % 2 : 0;
    const options = shuffle([place, ...shuffle(places.filter(item => item !== place)).slice(0, 3)]);
    content.innerHTML = '<div class="city-scoreboard"><div class="city-score"><small>QUESTION</small><b>' + (questionIndex + 1) + ' / 9</b></div><div class="city-score"><small>' + (mode === "teams" ? "TEAM A" : "YOUR SCORE") + '</small><b>' + scores[0] + '</b></div>' + (mode === "teams" ? '<div class="city-score"><small>TEAM B</small><b>' + scores[1] + '</b></div>' : '') + '</div><div class="city-turn">' + (mode === "teams" ? 'Team ' + (team === 0 ? 'A' : 'B') + ' — your turn!' : 'Your mission!') + '</div><div class="city-mission"><span>🗺️ MISSION</span><strong>' + place.mission + '</strong><small>Where should I go?</small></div><div class="city-choice-title">Choose the correct place:</div><div class="city-map city-choices"></div><div class="city-feedback" aria-live="polite">Tap a building to answer.</div><button type="button" class="city-primary city-next" id="cityNext" disabled>' + (questionIndex === 8 ? 'See my score 🏆' : 'Next mission ➜') + '</button><button type="button" class="city-secondary" id="cityBack">Back to game menu</button>';
    const map = content.querySelector(".city-choices");
    options.forEach(option => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "city-place";
      card.innerHTML = '<img class="city-building-image" src="' + option.image + '" alt="" loading="lazy"><span class="city-place-name">' + option.name + '</span>';
      card.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const correct = option === place;
        if (correct) scores[team] += 1;
        card.classList.add(correct ? "correct" : "incorrect");
        map.querySelectorAll(".city-place").forEach(item => {
          item.disabled = true;
          if (item.querySelector(".city-place-name").textContent === place.name) item.classList.add("correct");
        });
        content.querySelector(".city-feedback").textContent = correct ? '🎉 Great job! ' + place.name + ' is correct!' : '😊 Good try! The answer is ' + place.name + '.';
        content.querySelectorAll(".city-score b")[1].textContent = scores[0];
        if (mode === "teams") content.querySelectorAll(".city-score b")[2].textContent = scores[1];
        content.querySelector("#cityNext").disabled = false;
      });
      map.appendChild(card);
    });
    content.querySelector("#cityNext").addEventListener("click", () => {
      questionIndex += 1;
      questionIndex < questions.length ? renderQuestion() : renderResults();
    });
    content.querySelector("#cityBack").addEventListener("click", renderSetup);
  }

  function renderResults() {
    const winner = scores[0] === scores[1] ? "It's a tie!" : scores[0] > scores[1] ? "Team A wins! 🏆" : "Team B wins! 🏆";
    content.innerHTML = '<div class="city-results"><div class="city-trophy">🏆</div><h2>Adventure complete!</h2><p>' + (mode === "teams" ? winner : 'Fantastic work, City Explorer!') + '</p><div class="city-final-scores"><div><small>' + (mode === "teams" ? 'TEAM A' : 'YOUR SCORE') + '</small><b>' + scores[0] + ' / 9</b></div>' + (mode === "teams" ? '<div><small>TEAM B</small><b>' + scores[1] + ' / 9</b></div>' : '') + '</div><p>🌟 You are a city expert!</p><button type="button" class="city-primary" id="cityAgain">Play again 🔄</button><button type="button" class="city-secondary" id="cityMenu">Explore the city</button></div>';
    content.querySelector("#cityAgain").addEventListener("click", startGame);
    content.querySelector("#cityMenu").addEventListener("click", () => {
      root.querySelectorAll(".city-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.screen === "learn"));
      renderLearn();
    });
  }

  renderLearn();
}
