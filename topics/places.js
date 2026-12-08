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
  root.innerHTML = '<header class="city-header"><div class="city-kicker">🌈 ENGLISH CITY ADVENTURE</div><h1>City Explorer</h1><p>Explore the city and find the right place!</p></header><nav class="city-tabs"><button type="button" class="city-tab active" data-screen="learn">🏙️ Explore the city</button><button type="button" class="city-tab" data-screen="play">🎯 Play a mission</button></nav><div class="city-content" id="cityContent"></div>';
  gameArea.appendChild(root);
  const content = root.querySelector("#cityContent");

  root.querySelectorAll(".city-tab").forEach(button => {
    button.addEventListener("click", () => {
      root.querySelectorAll(".city-tab").forEach(tab => tab.classList.toggle("active", tab === button));
      button.dataset.screen === "learn" ? renderLearn() : renderSetup();
    });
  });

  function makePlaceCard(place, extraClass = "") {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "city-place " + extraClass;
    card.innerHTML = '<img class="city-building-image" src="' + place.image + '" alt="" loading="lazy"><span class="city-place-name">' + place.name + '</span>';
    return card;
  }

  function renderLearn() {
    content.innerHTML = '<div class="city-instructions">👀 Explore the city! Choose a building to discover what you can do there.</div><div class="city-learn-layout"><div class="city-learn-map"></div><aside class="city-discovery" aria-live="polite"><div class="city-discovery-icon">🗺️</div><strong>Your city adventure starts here!</strong><span>Tap any building on the map.</span></aside></div>';
    const map = content.querySelector(".city-learn-map");
    places.forEach(place => {
      const card = makePlaceCard(place);
      card.addEventListener("click", () => {
        map.querySelectorAll(".city-place").forEach(item => item.classList.toggle("selected", item === card));
        content.querySelector(".city-discovery").innerHTML = '<div class="city-discovery-icon">' + place.emoji + '</div><strong>' + place.name + '</strong><span>You can: <b>' + place.action.toLowerCase() + '.</b></span><span class="city-example">“' + place.mission + '”</span>';
      });
      map.appendChild(card);
    });
  }

  function renderSetup() {
    content.innerHTML = '<div class="city-instructions">🎮 Choose your adventure!</div><div class="city-mode-picker"><button type="button" class="city-mode selected" data-mode="individual"><span>🧒</span><b>Single Player</b><small>Play by yourself</small></button><button type="button" class="city-mode" data-mode="teams"><span>👫</span><b>Team Play</b><small>Team A vs Team B</small></button></div><div class="city-howto"><b>How to play</b><p>Read the mission, look at the city and choose the correct place. Every correct answer earns one point!</p></div><button type="button" class="city-primary" id="cityStart">Start the adventure 🚀</button>';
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
    content.innerHTML = '<div class="city-game-top"><div class="city-progress"><span>QUESTION</span><b>' + (questionIndex + 1) + ' / 9</b></div><div class="city-scoreboard"><div class="city-score"><small>' + (mode === "teams" ? "TEAM A" : "YOUR SCORE") + '</small><b data-score="0">' + scores[0] + '</b></div>' + (mode === "teams" ? '<div class="city-score city-team-b"><small>TEAM B</small><b data-score="1">' + scores[1] + '</b></div>' : '') + '</div></div><div class="city-quiz-layout"><section class="city-quiz-panel"><div class="city-turn">' + (mode === "teams" ? 'Team ' + (team === 0 ? 'A' : 'B') + ' — your turn!' : 'Your mission!') + '</div><div class="city-character-row"><div class="city-character" aria-hidden="true">🧒</div><div class="city-speech"><span>YOUR MISSION</span><strong>' + place.mission + '</strong></div></div><div class="city-choice-title">Where should I go?</div><div class="city-answer-grid"></div><div class="city-feedback" aria-live="polite">Choose a place on the map!</div><div class="city-game-actions"><button type="button" class="city-primary city-next" id="cityNext" disabled>' + (questionIndex === 8 ? 'See my score 🏆' : 'Next mission ➜') + '</button><button type="button" class="city-secondary" id="cityBack">Exit game</button></div></section><aside class="city-map-panel"><div class="city-map-heading"><span>🗺️</span><b>THE CITY</b></div><div class="city-mini-map"></div></aside></div>';
    const answers = content.querySelector(".city-answer-grid");
    options.forEach(option => {
      const card = makePlaceCard(option, "city-answer");
      card.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const correct = option === place;
        if (correct) scores[team] += 1;
        card.classList.add(correct ? "correct" : "incorrect");
        answers.querySelectorAll(".city-place").forEach(item => {
          item.disabled = true;
          if (item.querySelector(".city-place-name").textContent === place.name) item.classList.add("correct");
        });
        const mapPlace = [...content.querySelectorAll(".city-mini-map .city-place")].find(item => item.dataset.place === place.name);
        if (mapPlace) mapPlace.classList.add("map-highlight");
        content.querySelector(".city-feedback").innerHTML = correct ? '<span class="feedback-icon">✓</span><span><b>Correct!</b> That’s the ' + place.name + '!</span>' : '<span class="feedback-icon">★</span><span><b>Good try!</b> The answer is ' + place.name + '.</span>';
        content.querySelector('[data-score="0"]').textContent = scores[0];
        if (mode === "teams") content.querySelector('[data-score="1"]').textContent = scores[1];
        content.querySelector("#cityNext").disabled = false;
      });
      answers.appendChild(card);
    });
    const miniMap = content.querySelector(".city-mini-map");
    places.forEach((item, index) => {
      const mapCard = document.createElement("div");
      mapCard.className = "city-map-stop";
      mapCard.dataset.place = item.name;
      mapCard.innerHTML = '<img src="' + item.image + '" alt="" loading="lazy"><span>' + item.name + '</span>';
      miniMap.appendChild(mapCard);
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
