const STORAGE_KEY = "inner-cards";

const avatars = ["🌫️", "✨", "🪨", "🌊"];
const symbols = ["☾", "💧", "✦"];

let state = {
  avatar: "🌫️",
  symbol: "☾"
};

const avatarDiv = document.getElementById("avatarChoices");
const symbolDiv = document.getElementById("symbolChoices");
const phraseEl = document.getElementById("phrase");
const vibeEl = document.getElementById("vibe");
const feed = document.getElementById("feed");
const myCard = document.getElementById("myCard");
const echo = document.getElementById("echo");

// storage
function getCards() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveCards(cards) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

// render choices
function renderChoices() {
  avatarDiv.innerHTML = avatars.map(a =>
    `<button class="choice-btn ${state.avatar === a ? 'active' : ''}" onclick="selectAvatar('${a}')">${a}</button>`
  ).join("");

  symbolDiv.innerHTML = symbols.map(s =>
    `<button class="choice-btn ${state.symbol === s ? 'active' : ''}" onclick="selectSymbol('${s}')">${s}</button>`
  ).join("");
}

// preview
function renderPreview() {
  myCard.innerHTML = `
    <div class="card">
      <div>${state.avatar} ${state.symbol}</div>
      <div>${phraseEl.value || "..."}</div>
    </div>
  `;
}

// feed
function renderFeed() {
  const cards = getCards();

  feed.innerHTML = cards.map(c => `
    <div class="card">
      <div>${c.avatar} ${c.symbol}</div>
      <div>${c.phrase}</div>
      <small>${c.vibe}</small>
    </div>
  `).join("");

  renderEcho(cards);
}

// echo
function renderEcho(cards) {
  const vibe = vibeEl.value;

  const similar = cards.filter(c => c.vibe === vibe).slice(0,3);

  echo.innerHTML = similar.length
    ? similar.map(c => `
        <div class="card">
          <div>${c.avatar} ${c.symbol}</div>
          <div>${c.phrase}</div>
        </div>
      `).join("")
    : "<p>Пока нет резонанса...</p>";
}

// actions
window.selectAvatar = (a) => {
  state.avatar = a;
  renderChoices();
  renderPreview();
};

window.selectSymbol = (s) => {
  state.symbol = s;
  renderChoices();
  renderPreview();
};

function publish() {
  if (!phraseEl.value.trim()) {
    alert("Напиши что-нибудь");
    return;
  }

  const newCard = {
    avatar: state.avatar,
    symbol: state.symbol,
    phrase: phraseEl.value,
    vibe: vibeEl.value
  };

  const cards = getCards();
  cards.unshift(newCard);

  saveCards(cards);
  renderFeed();
}

// events
document.getElementById("publishBtn").addEventListener("click", publish);
phraseEl.addEventListener("input", renderPreview);
vibeEl.addEventListener("change", renderFeed);

// init
renderChoices();
renderPreview();
renderFeed();