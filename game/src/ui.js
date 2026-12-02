// DOM rendering for Letter Snake: the grid, the HUD, the target word,
// the on-screen pad and the start / pause / game-over screens.

var ui = {};

function el(id) {
  return document.getElementById(id);
}

// Build the 12x12 grid of cell divs once, then reuse them.
function buildGrid() {
  var grid = el("grid");
  grid.innerHTML = "";
  var y, x;
  for (y = 0; y < GRID_SIZE; y++) {
    for (x = 0; x < GRID_SIZE; x++) {
      var cell = document.createElement("div");
      cell.className = "cell";
      cell.id = "cell-" + x + "-" + y;
      grid.appendChild(cell);
    }
  }
}

function cellEl(x, y) {
  return el("cell-" + x + "-" + y);
}

// Paint the board: letters, the gold target tile, the snake with its
// eaten letters on its body, and the invulnerability flash.
function renderBoard(board, snake) {
  var y, x;
  for (y = 0; y < GRID_SIZE; y++) {
    for (x = 0; x < GRID_SIZE; x++) {
      var node = cellEl(x, y);
      if (!node) continue;
      node.className = "cell";
      node.textContent = "";
      var letter = boardLetterAt(board, x, y);
      if (letter) {
        node.textContent = letter;
        node.classList.add("letter");
        if (board.targetCell && board.targetCell.x === x && board.targetCell.y === y) {
          node.classList.add("target");
        } else {
          node.classList.add("decoy");
        }
      }
    }
  }
  var i;
  for (i = 0; i < snake.segments.length; i++) {
    var seg = snake.segments[i];
    var node2 = cellEl(seg.x, seg.y);
    if (!node2) continue;
    node2.className = "cell snake";
    node2.textContent = seg.letter || "";
    if (i === 0) node2.classList.add("head");
    else node2.classList.add("body");
    if (snakeIsInvulnerable(snake)) node2.classList.add("flash");
  }
}

// The big target word: eaten letters green, next letter gold, rest grey.
function renderTargetWord(word, eatenCount) {
  var box = el("target-word");
  box.innerHTML = "";
  var i;
  for (i = 0; i < word.length; i++) {
    var span = document.createElement("span");
    span.className = "target-letter";
    span.textContent = word[i];
    if (i < eatenCount) span.classList.add("eaten");
    else if (i === eatenCount) span.classList.add("next");
    else span.classList.add("todo");
    box.appendChild(span);
  }
}

// Score, lives as hearts, words done, timer bar and best word.
function renderHud(state, secondsLeft) {
  el("score").textContent = state.score;
  var hearts = "";
  var i;
  for (i = 0; i < MAX_LIVES; i++) {
    hearts += i < state.lives ? "♥" : "♡";
  }
  el("lives").textContent = hearts;
  el("words-count").textContent = state.wordsDone + " / " + WORDS_PER_ROUND;
  el("timer-text").textContent = Math.max(0, Math.ceil(secondsLeft)) + "s";
  var pct = Math.max(0, Math.min(100, (secondsLeft / ROUND_SECONDS) * 100));
  el("timer-bar").style.width = pct + "%";
  el("best-word").textContent = state.bestWord ? state.bestWord + " (" + state.bestWordScore + ")" : "—";
  var list = el("spelled-list");
  list.innerHTML = "";
  if (state.wordsSpelled.length === 0) {
    var none = document.createElement("li");
    none.textContent = "No words yet — spell your first!";
    none.className = "empty";
    list.appendChild(none);
  } else {
    for (i = 0; i < state.wordsSpelled.length; i++) {
      var item = document.createElement("li");
      item.textContent = "✓ " + state.wordsSpelled[i];
      list.appendChild(item);
    }
  }
}

// A short banner message over the board (bonus, wrong letter, crash).
function showMessage(text, kind) {
  var box = el("message");
  box.textContent = text;
  box.className = "message show " + (kind || "");
  if (ui.messageTimer) clearTimeout(ui.messageTimer);
  ui.messageTimer = setTimeout(function () {
    box.className = "message";
  }, 1600);
}

function hideOverlay(id) {
  el(id).classList.add("hidden");
}

function showOverlay(id) {
  el(id).classList.remove("hidden");
}

function showStartScreen() {
  showOverlay("overlay-start");
  hideOverlay("overlay-over");
  hideOverlay("overlay-pause");
}

function showPauseScreen() {
  showOverlay("overlay-pause");
}

function hidePauseScreen() {
  hideOverlay("overlay-pause");
}

function showGameOverScreen(state) {
  el("final-score").textContent = state.score;
  el("over-words").textContent = state.wordsSpelled.length > 0 ? state.wordsSpelled.join(", ") : "None spelled";
  el("over-best").textContent = state.bestWord ? state.bestWord + " (" + state.bestWordScore + " pts)" : "—";
  el("over-combo").textContent = "Best combo: x" + state.bestCombo;
  showOverlay("overlay-over");
  hideOverlay("overlay-start");
  hideOverlay("overlay-pause");
}

// A quick red shake on the whole board after a mistake.
function shakeBoard() {
  var grid = el("grid");
  grid.classList.remove("shake");
  void grid.offsetWidth;
  grid.classList.add("shake");
}
