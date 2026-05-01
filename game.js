const CARD_GROUPS = [[1,5],[2,21],[3,3],[4,5],[5,15],[6,14]];
const MAX_PLAYERS = 10;

let playerCount = 2;

function renderPlayerInputs(values = []) {
  const container = document.getElementById('player-inputs');
  container.innerHTML = Array.from({ length: playerCount }, (_, i) => `
    <div class="player-input">
      <label>Player ${i + 1}</label>
      <input type="text" placeholder="${i === 0 ? 'Name' : 'Name (optional)'}" maxlength="20" autocomplete="off">
      ${playerCount > 1
        ? `<button type="button" class="remove-player-btn" onclick="removePlayer(${i})">×</button>`
        : ''}
    </div>
  `).join('');
  container.querySelectorAll('input').forEach((input, i) => {
    if (values[i]) input.value = values[i];
  });
  document.getElementById('add-player-btn').disabled = playerCount >= MAX_PLAYERS;
}

function addPlayer() {
  if (playerCount >= MAX_PLAYERS) return;
  const values = [...document.querySelectorAll('#player-inputs input')].map(el => el.value);
  playerCount++;
  renderPlayerInputs(values);
  document.querySelectorAll('#player-inputs input')[playerCount - 1].focus();
}

function removePlayer(index) {
  if (playerCount <= 1) return;
  const values = [...document.querySelectorAll('#player-inputs input')].map(el => el.value);
  values.splice(index, 1);
  playerCount--;
  renderPlayerInputs(values);
}

function buildDeck() {
  const cards = [];
  for (const [group, count] of CARD_GROUPS) {
    for (let i = 0; i < count; i++) {
      cards.push(`resources/Prancheta ${group}-${i}.png`);
    }
  }
  return cards;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function imgSrc(path) {
  return path.split('/').map(s => encodeURIComponent(s)).join('/');
}

function esc(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

const state = {
  players: [],    // [{name, points}]
  remainder: [],  // string[] — draw from end (pop)
  discard: [],    // [{card, playerIndex}]
  current: null,  // {card, playerIndex} | null
  drawCount: 0,   // net draws for round-robin assignment
};

function startGame(names) {
  state.players = names.map(name => ({ name, points: 0 }));
  state.remainder = shuffle(buildDeck());
  state.discard = [];
  state.current = null;
  state.drawCount = 0;

  renderTopBar();
  renderGame();

  document.getElementById('setup-screen').classList.add('hidden');
  document.getElementById('game-screen').classList.remove('hidden');
}

function drawCard() {
  if (state.remainder.length === 0) return;

  const playerIndex = state.drawCount % state.players.length;

  if (state.current !== null) {
    state.discard.push(state.current);
  }

  const card = state.remainder.pop();
  state.current = { card, playerIndex };
  state.drawCount++;

  renderGame();
}

function undoCard() {
  if (state.current === null) return;

  state.remainder.push(state.current.card);
  state.drawCount--;

  state.current = state.discard.length > 0 ? state.discard.pop() : null;

  renderGame();
}

function adjustPoints(playerIndex, delta) {
  state.players[playerIndex].points = Math.max(0, state.players[playerIndex].points + delta);
  document.querySelector(`.player-slot[data-index="${playerIndex}"] .points-value`).textContent =
    state.players[playerIndex].points;
}

function renderTopBar() {
  document.getElementById('top-bar').innerHTML = state.players.map((p, i) => `
    <div class="player-slot${i === 0 ? ' active' : ''}" data-index="${i}">
      <span class="player-name">${esc(p.name)}</span>
      <div class="points-row">
        <button class="pts-btn" onclick="adjustPoints(${i},-1)">−</button>
        <span class="points-value">0</span>
        <button class="pts-btn" onclick="adjustPoints(${i},1)">+</button>
      </div>
    </div>
  `).join('');
}

function renderGame() {
  const activeIndex = state.current ? state.current.playerIndex : 0;

  document.querySelectorAll('.player-slot').forEach((el, i) => {
    el.classList.toggle('active', i === activeIndex);
  });

  const cardArea = document.getElementById('current-card');
  if (state.current) {
    cardArea.innerHTML = `<img src="${imgSrc(state.current.card)}" alt="Card">`;
  } else {
    cardArea.innerHTML = '<span class="card-prompt">Tap the deck to draw a card</span>';
  }

  document.getElementById('remainder-count').textContent = state.remainder.length;
  document.getElementById('remainder-stack').classList.toggle('empty', state.remainder.length === 0);

  const discardFace = document.getElementById('discard-face');
  if (state.discard.length > 0) {
    const top = state.discard[state.discard.length - 1];
    discardFace.innerHTML = `<img src="${imgSrc(top.card)}" alt="Discard">`;
  } else {
    discardFace.innerHTML = '<span class="stack-empty-label">Empty</span>';
  }
  document.getElementById('discard-stack').classList.toggle('empty', state.current === null);
}

document.addEventListener('DOMContentLoaded', () => {
  renderPlayerInputs();

  document.getElementById('add-player-btn').addEventListener('click', addPlayer);

  document.getElementById('player-inputs').addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
    const inputs = [...document.querySelectorAll('#player-inputs input')];
    const idx = inputs.indexOf(e.target);
    if (idx < inputs.length - 1) inputs[idx + 1].focus();
    else document.getElementById('start-btn').click();
  });

  document.getElementById('start-btn').addEventListener('click', () => {
    const inputs = document.querySelectorAll('#player-inputs input');
    const names = [...inputs].map(el => el.value.trim()).filter(Boolean);
    if (names.length === 0) {
      document.getElementById('setup-error').classList.remove('hidden');
      return;
    }
    document.getElementById('setup-error').classList.add('hidden');
    startGame(names);
  });

  document.getElementById('remainder-stack').addEventListener('click', drawCard);
  document.getElementById('discard-stack').addEventListener('click', undoCard);
});
