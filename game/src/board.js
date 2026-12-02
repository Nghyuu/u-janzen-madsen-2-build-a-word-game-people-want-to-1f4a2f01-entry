// The board: where letters sit on the 12x12 grid.
// One cell holds the next letter the snake needs (gold). The rest hold
// random decoy letters (pastel). Eaten or wrong letters respawn elsewhere.

function makeBoard() {
  return { cells: {}, targetCell: null };
}

// A key like "3,7" for a grid position.
function cellKey(x, y) {
  return x + "," + y;
}

function boardLetterAt(board, x, y) {
  return board.cells[cellKey(x, y)] || "";
}

function boardSetLetter(board, x, y, letter) {
  board.cells[cellKey(x, y)] = letter;
}

function boardClearLetter(board, x, y) {
  delete board.cells[cellKey(x, y)];
}

// Pick a random empty cell: not on the snake, not holding a letter.
function freeCell(board, snake) {
  var tries = 0;
  while (tries < 400) {
    tries++;
    var x = Math.floor(Math.random() * GRID_SIZE);
    var y = Math.floor(Math.random() * GRID_SIZE);
    if (snakeOccupies(snake, x, y)) continue;
    if (boardLetterAt(board, x, y) !== "") continue;
    return { x: x, y: y };
  }
  return null;
}

// Fill the board with decoy letters on most cells, leaving the snake's
// starting cells and a little breathing room clear.
function fillDecoys(board, snake, count) {
  var placed = 0;
  var tries = 0;
  while (placed < count && tries < 600) {
    tries++;
    var spot = freeCell(board, snake);
    if (!spot) break;
    boardSetLetter(board, spot.x, spot.y, randomDecoyLetter());
    placed++;
  }
}

// Put the next-needed letter on a free cell and remember where it is.
function spawnTargetLetter(board, snake, letter) {
  var spot = freeCell(board, snake);
  if (!spot) return false;
  boardSetLetter(board, spot.x, spot.y, letter);
  board.targetCell = { x: spot.x, y: spot.y, letter: letter };
  return true;
}

// The target letter was eaten or knocked away: move it to a fresh cell.
function respawnTargetLetter(board, snake) {
  if (!board.targetCell) return false;
  var letter = board.targetCell.letter;
  boardClearLetter(board, board.targetCell.x, board.targetCell.y);
  return spawnTargetLetter(board, snake, letter);
}

// A wrong letter the snake ate: clear it and put a fresh decoy elsewhere.
function respawnDecoy(board, snake, x, y) {
  boardClearLetter(board, x, y);
  var spot = freeCell(board, snake);
  if (!spot) return;
  boardSetLetter(board, spot.x, spot.y, randomDecoyLetter());
}

// After a crash the board is re-laid so the player starts clean.
function resetBoard(board, snake, targetLetter) {
  board.cells = {};
  board.targetCell = null;
  fillDecoys(board, snake, 26);
  if (targetLetter) spawnTargetLetter(board, snake, targetLetter);
}
