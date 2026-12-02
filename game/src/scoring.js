// Scoring, lives, words and speed for Letter Snake.

var MAX_LIVES = 3;
var WORDS_PER_ROUND = 5;
var ROUND_SECONDS = 120;

function makeScore() {
  return {
    score: 0,
    lives: MAX_LIVES,
    wordsDone: 0,
    combo: 0,
    bestCombo: 0,
    bestWord: "",
    bestWordScore: 0,
    wordsSpelled: [],
    wordScore: 0,
    level: 1
  };
}

// Points for one correct letter: its letter value, plus a combo bonus
// of 5 points per step of the current streak.
function correctLetterPoints(state, letter) {
  var pts = letterValue(letter) + state.combo * 5;
  state.score += pts;
  state.wordScore += pts;
  state.combo += 1;
  if (state.combo > state.bestCombo) state.bestCombo = state.combo;
  return pts;
}

// A wrong letter costs a life and breaks the streak.
function wrongLetterPenalty(state) {
  state.lives -= 1;
  state.combo = 0;
  return state.lives;
}

// A crash costs a life and breaks the streak.
function crashPenalty(state) {
  state.lives -= 1;
  state.combo = 0;
  return state.lives;
}

// Finishing a word: 50 per letter plus 2 per second left on the clock.
function wordBonus(state, word, secondsLeft) {
  var bonus = 50 * word.length + 2 * Math.max(0, Math.floor(secondsLeft));
  state.score += bonus;
  if (state.wordScore + bonus > state.bestWordScore) {
    state.bestWord = word;
    state.bestWordScore = state.wordScore + bonus;
  }
  state.wordsSpelled.push(word);
  state.wordsDone += 1;
  state.wordScore = 0;
  state.combo = 0;
  state.level += 1;
  return bonus;
}

// Tick length in ms: starts at 220 and speeds up one step per word.
function tickMsForLevel(level) {
  var ms = 220 - (level - 1) * 20;
  return ms < 120 ? 120 : ms;
}

function roundOver(state, secondsLeft) {
  return state.lives <= 0 || state.wordsDone >= WORDS_PER_ROUND || secondsLeft <= 0;
}
