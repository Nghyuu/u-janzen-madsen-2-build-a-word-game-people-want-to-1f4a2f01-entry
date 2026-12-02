// Letter Snake wiring: the game state machine, input, the tick timer
// and the screenshot presets (?shot=start | play | end).

var game = {
  phase: "start", // start | playing | paused | over
  snake: null,
  board: null,
  score: null,
  word: "",
  wordIndex: 0,
  eaten: 0,
  secondsLeft: ROUND_SECONDS,
  timerId: null,
  clockId: null,
  startedAt: 0,
  usedWords: []
};

function pickWord() {
  var pool = TARGET_WORDS.filter(function (w) { return game.usedWords.indexOf(w) < 0; });
  if (pool.length === 0) {
    game.usedWords = [];
    pool = TARGET_WORDS.slice();
  }
  var word = pool[Math.floor(Math.random() * pool.length)];
  game.usedWords.push(word);
  return word;
}

function startWord() {
  game.word = pickWord();
  game.eaten = 0;
  resetBoard(game.board, game.snake, game.word[0]);
}

function newRound() {
  game.snake = makeSnake();
  game.board = makeBoard();
  game.score = makeScore();
  game.usedWords = [];
  game.secondsLeft = ROUND_SECONDS;
  game.startedAt = Date.now();
  startWord();
  game.phase = "playing";
  hideOverlay("overlay-start");
  hideOverlay("overlay-over");
  hideOverlay("overlay-pause");
  renderTargetWord(game.word, 0);
  renderHud(game.score, game.secondsLeft);
  renderBoard(game.board, game.snake);
  startTimers();
}

function startTimers() {
  stopTimers();
  game.timerId = setInterval(tick, tickMsForLevel(game.score.level));
  game.clockId = setInterval(function () {
    if (game.phase !== "playing") return;
    game.secondsLeft = ROUND_SECONDS - (Date.now() - game.startedAt) / 1000;
    renderHud(game.score, game.secondsLeft);
    if (game.secondsLeft <= 0) endRound("Time up!");
  }, 250);
}

function stopTimers() {
  if (game.timerId) clearInterval(game.timerId);
  if (game.clockId) clearInterval(game.clockId);
  game.timerId = null;
  game.clockId = null;
}

// One tick: move, then check what the head landed on.
function tick() {
  if (game.phase !== "playing") return;
  stepSnake(game.snake);
  var head = snakeHead(game.snake);

  if (snakeHitsWall(game.snake) || (!snakeIsInvulnerable(game.snake) && snakeHitsSelf(game.snake))) {
    var lives = crashPenalty(game.score);
    showMessage("Crash! A life lost.", "bad");
    shakeBoard();
    renderHud(game.score, game.secondsLeft);
    if (lives <= 0) { endRound("Out of lives!"); return; }
    resetSnake(game.snake);
    resetBoard(game.board, game.snake, game.word[game.eaten]);
    renderBoard(game.board, game.snake);
    return;
  }

  var letter = boardLetterAt(game.board, head.x, head.y);
  if (letter) {
    var wanted = game.word[game.eaten];
    if (letter === wanted) {
      eatCorrectLetter(letter, head);
    } else {
      eatWrongLetter(letter, head);
      if (game.score.lives <= 0) { endRound("Out of lives!"); return; }
    }
  }
  renderTargetWord(game.word, game.eaten);
  renderHud(game.score, game.secondsLeft);
  renderBoard(game.board, game.snake);
}

function eatCorrectLetter(letter, head) {
  boardClearLetter(game.board, head.x, head.y);
  var pts = correctLetterPoints(game.score, letter);
  growSnake(game.snake, letter);
  stampTailLetter(game.snake, letter);
  game.eaten += 1;
  showMessage("+" + pts + "  " + letter + "!", "good");
  if (game.eaten >= game.word.length) {
    var bonus = wordBonus(game.score, game.word, game.secondsLeft);
    showMessage(game.word + " spelled! +" + bonus + " bonus", "good");
    if (game.score.wordsDone >= WORDS_PER_ROUND) { endRound(game.word + " spelled!"); return; }
    startWord();
    // Speed up for the next word.
    clearInterval(game.timerId);
    game.timerId = setInterval(tick, tickMsForLevel(game.score.level));
  } else {
    spawnTargetLetter(game.board, game.snake, game.word[game.eaten]);
  }
}

function eatWrongLetter(letter, head) {
  wrongLetterPenalty(game.score);
  showMessage("Wrong letter! That was " + letter + ", not " + game.word[game.eaten] + ".", "bad");
  shakeBoard();
  respawnDecoy(game.board, game.snake, head.x, head.y);
}

function endRound(reason) {
  game.phase = "over";
  stopTimers();
  showMessage(reason, "bad");
  showGameOverScreen(game.score);
}

function pauseGame() {
  if (game.phase !== "playing") return;
  game.phase = "paused";
  stopTimers();
  showPauseScreen();
}

function resumeGame() {
  if (game.phase !== "paused") return;
  game.phase = "playing";
  game.startedAt = Date.now() - (ROUND_SECONDS - game.secondsLeft) * 1000;
  hidePauseScreen();
  startTimers();
}

// ---- input: keyboard and the on-screen arrow pad ----

function steer(dx, dy) {
  if (game.phase === "playing" && game.snake) steerSnake(game.snake, dx, dy);
}

function onKeyDown(event) {
  var key = event.key;
  if (key === "ArrowUp" || key === "w" || key === "W") { steer(0, -1); event.preventDefault(); }
  else if (key === "ArrowDown" || key === "s" || key === "S") { steer(0, 1); event.preventDefault(); }
  else if (key === "ArrowLeft" || key === "a" || key === "A") { steer(-1, 0); event.preventDefault(); }
  else if (key === "ArrowRight" || key === "d" || key === "D") { steer(1, 0); event.preventDefault(); }
  else if (key === "p" || key === "P") {
    if (game.phase === "playing") pauseGame();
    else if (game.phase === "paused") resumeGame();
  }
  else if (key === "r" || key === "R") {
    if (game.phase !== "start") newRound();
  }
  else if (key === "Enter") {
    if (game.phase === "start" || game.phase === "over") newRound();
    else if (game.phase === "paused") resumeGame();
  }
}

function bindPad() {
  var buttons = document.querySelectorAll("#pad button");
  var i;
  for (i = 0; i < buttons.length; i++) {
    (function (btn) {
      btn.addEventListener("click", function () {
        var dir = btn.getAttribute("data-dir");
        if (dir === "up") steer(0, -1);
        else if (dir === "down") steer(0, 1);
        else if (dir === "left") steer(-1, 0);
        else if (dir === "right") steer(1, 0);
      });
    })(buttons[i]);
  }
}

// ---- screenshot presets: ?shot=start | play | end ----

function shotParam() {
  var match = location.search.match(/shot=(start|play|end)/);
  return match ? match[1] : "";
}

function applyShotPreset(shot) {
  if (shot === "play") {
    // A fixed, pleasant mid-round scene: PLANET with P, L, A eaten.
    game.snake = makeSnake();
    game.board = makeBoard();
    game.score = makeScore();
    game.score.score = 240;
    game.score.lives = 3;
    game.score.wordsSpelled = ["SNAKE"];
    game.score.wordsDone = 1;
    game.score.bestWord = "SNAKE";
    game.score.bestWordScore = 320;
    game.word = "PLANET";
    game.eaten = 3;
    game.secondsLeft = 83;
    game.phase = "playing";
    // Snake across the middle, head pointing right, tail spelling P L A.
    game.snake.segments = [
      { x: 7, y: 6, letter: "" },
      { x: 6, y: 6, letter: "A" },
      { x: 5, y: 6, letter: "L" },
      { x: 4, y: 6, letter: "P" },
      { x: 3, y: 6, letter: "" },
      { x: 2, y: 6, letter: "" }
    ];
    game.snake.dir = { x: 1, y: 0 };
    game.snake.nextDir = { x: 1, y: 0 };
    // Fixed decoys and the gold N tile ahead of the head.
    var decoys = [
      [1, 1, "E"], [3, 2, "R"], [8, 2, "T"], [10, 3, "O"], [2, 4, "S"],
      [9, 4, "U"], [4, 8, "M"], [7, 9, "B"], [10, 8, "C"], [1, 9, "D"],
      [5, 3, "F"], [8, 7, "G"], [3, 10, "H"], [10, 10, "I"], [6, 1, "K"]
    ];
    var i;
    for (i = 0; i < decoys.length; i++) {
      boardSetLetter(game.board, decoys[i][0], decoys[i][1], decoys[i][2]);
    }
    boardSetLetter(game.board, 9, 6, "N");
    game.board.targetCell = { x: 9, y: 6, letter: "N" };
    hideOverlay("overlay-start");
    hideOverlay("overlay-over");
    hideOverlay("overlay-pause");
    renderTargetWord(game.word, game.eaten);
    renderHud(game.score, game.secondsLeft);
    renderBoard(game.board, game.snake);
  } else if (shot === "end") {
    game.score = makeScore();
    game.score.score = 1240;
    game.score.lives = 0;
    game.score.wordsDone = 3;
    game.score.bestWord = "PLANET";
    game.score.bestWordScore = 540;
    game.score.bestCombo = 6;
    game.score.wordsSpelled = ["SNAKE", "PLANET", "ROCKET"];
    game.phase = "over";
    showGameOverScreen(game.score);
  } else {
    showStartScreen();
  }
}

// ---- boot ----

function boot() {
  buildGrid();
  bindPad();
  document.addEventListener("keydown", onKeyDown);
  document.getElementById("start-btn").addEventListener("click", newRound);
  document.getElementById("again-btn").addEventListener("click", newRound);
  document.getElementById("resume-btn").addEventListener("click", resumeGame);
  document.getElementById("restart-btn").addEventListener("click", newRound);
  // A quiet idle board behind the title screen.
  game.snake = makeSnake();
  game.board = makeBoard();
  game.score = makeScore();
  fillDecoys(game.board, game.snake, 26);
  renderBoard(game.board, game.snake);
  renderTargetWord("PLANET", 0);
  renderHud(game.score, ROUND_SECONDS);
  applyShotPreset(shotParam());
}

document.addEventListener("DOMContentLoaded", boot);
