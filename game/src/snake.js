// The snake: its body, direction, movement and collisions.
// The board is 12 by 12 cells. The head is segments[0]; every segment
// carries the letter it ate (or "" for the plain starting body).

var GRID_SIZE = 12;

function makeSnake() {
  var cx = Math.floor(GRID_SIZE / 2);
  var cy = Math.floor(GRID_SIZE / 2);
  return {
    segments: [
      { x: cx, y: cy, letter: "" },
      { x: cx - 1, y: cy, letter: "" },
      { x: cx - 2, y: cy, letter: "" }
    ],
    dir: { x: 1, y: 0 },
    nextDir: { x: 1, y: 0 },
    pendingGrowth: 0,
    invulnerableUntil: 0
  };
}

function snakeHead(snake) {
  return snake.segments[0];
}

// Queue a turn. Reversing straight back into your own neck is ignored.
function steerSnake(snake, dx, dy) {
  if (dx === -snake.dir.x && dy === -snake.dir.y) return;
  if (dx === snake.dir.x && dy === snake.dir.y) return;
  snake.nextDir = { x: dx, y: dy };
}

// Move one cell. Returns the cell the head just left, so the board can
// reuse it. The tail drops off unless the snake is growing.
function stepSnake(snake) {
  snake.dir = snake.nextDir;
  var head = snakeHead(snake);
  var moved = { x: head.x + snake.dir.x, y: head.y + snake.dir.y, letter: "" };
  snake.segments.unshift(moved);
  if (snake.pendingGrowth > 0) {
    snake.pendingGrowth--;
  } else {
    snake.segments.pop();
  }
  return moved;
}

function growSnake(snake, letter) {
  snake.pendingGrowth += 1;
  // Stamp the eaten letter on the tail's newest segment once it grows.
  snake.growLetter = letter;
}

// After a step, tag the newest tail segment with the letter just eaten.
function stampTailLetter(snake, letter) {
  var last = snake.segments[snake.segments.length - 1];
  if (last) last.letter = letter;
}

function snakeHitsWall(snake) {
  var head = snakeHead(snake);
  return head.x < 0 || head.y < 0 || head.x >= GRID_SIZE || head.y >= GRID_SIZE;
}

function snakeHitsSelf(snake) {
  var head = snakeHead(snake);
  var i;
  for (i = 1; i < snake.segments.length; i++) {
    if (snake.segments[i].x === head.x && snake.segments[i].y === head.y) return true;
  }
  return false;
}

function snakeOccupies(snake, x, y) {
  var i;
  for (i = 0; i < snake.segments.length; i++) {
    if (snake.segments[i].x === x && snake.segments[i].y === y) return true;
  }
  return false;
}

// Put the snake back in the middle after a crash, facing right.
function resetSnake(snake) {
  var fresh = makeSnake();
  snake.segments = fresh.segments;
  snake.dir = fresh.dir;
  snake.nextDir = fresh.nextDir;
  snake.pendingGrowth = 0;
  snake.invulnerableUntil = Date.now() + 1500;
}

function snakeIsInvulnerable(snake) {
  return Date.now() < snake.invulnerableUntil;
}
