// Letter values and decoy letters for Letter Snake.
// Common letters are cheap, rare letters pay more, so long words with a
// J, Q, X or Z feel rewarding to chase.

// Points for eating a letter, by how rare it is in English words.
var LETTER_POINTS = {
  A: 5, E: 5, I: 5, O: 5, U: 5, R: 5, S: 5, T: 5, L: 5, N: 5,
  B: 10, C: 10, D: 10, F: 10, G: 10, H: 10, M: 10, P: 10, W: 10, Y: 10,
  K: 10, V: 10, J: 25, Q: 25, X: 25, Z: 25
};

// How much each letter weighs when we pick a random decoy letter.
// Vowels and everyday consonants show up most; J, Q, X, Z barely appear.
var DECOY_WEIGHTS = {
  A: 9, E: 12, I: 9, O: 8, U: 4, R: 7, S: 7, T: 9, L: 6, N: 7,
  B: 2, C: 3, D: 4, F: 2, G: 3, H: 5, M: 3, P: 2, W: 2, Y: 2,
  K: 1, V: 1, J: 1, Q: 1, X: 1, Z: 1
};

function letterValue(letter) {
  return LETTER_POINTS[letter] || 10;
}

// Pick one decoy letter, weighted toward common letters.
function randomDecoyLetter() {
  var bag = "";
  var ch;
  for (ch in DECOY_WEIGHTS) {
    var i;
    for (i = 0; i < DECOY_WEIGHTS[ch]; i++) bag += ch;
  }
  return bag[Math.floor(Math.random() * bag.length)];
}

// A random letter that is NOT the one given (used when a wrong letter
// must respawn somewhere else without becoming the target by accident).
function randomLetterExcept(except) {
  var letter = randomDecoyLetter();
  while (letter === except) letter = randomDecoyLetter();
  return letter;
}
