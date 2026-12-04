// Rung Rush controller: the screens, the clock, the keyboard and the
// climb itself. ?seed=N fixes the ladder order; ?shot=start|play|end stages
// one scene for a screenshot and sets window.__shotReady when painted.
(function () {
  'use strict';

  var BEST_KEY = 'rung-rush.best';
  var Rules = window.RungRules;
  var UI = window.RungUI;
  var $ = UI.$;

  var params = new URLSearchParams(window.location.search);
  var shot = params.get('shot');
  var seedParam = Number.parseInt(params.get('seed') || '', 10);
  var seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

  function readBest() {
    try { return Number.parseInt(window.localStorage.getItem(BEST_KEY) || '0', 10) || 0; }
    catch (e) { return 0; }
  }
  function saveBest(v) {
    try { window.localStorage.setItem(BEST_KEY, String(v)); } catch (e) { /* private mode */ }
  }

  var state = null;
  var timerId = null;

  function freshState() {
    return {
      ladders: window.RungWords.pickLadders(seed),
      ladderIndex: 0,
      chain: [],
      score: 0,
      rungsClimbed: 0,
      secondsLeft: Rules.TOTAL_SECONDS,
      best: readBest(),
      screen: 'title',
      won: false
    };
  }

  function currentLadder() { return state.ladders[state.ladderIndex]; }
  function currentWord() { return state.chain[state.chain.length - 1]; }

  function announce(msg) { $('status').textContent = msg; }

  function refresh() {
    UI.paintHud(state);
    UI.paintLadderHead(currentLadder());
    UI.paintRungs(state.chain, currentLadder());
  }

  function startLadder() {
    var lad = currentLadder();
    state.chain = [lad.start];
    refresh();
    UI.setFeedback('Climb from ' + lad.start + ' to ' + lad.target + ' — one letter at a time.');
    $('guess').value = '';
    $('guess').focus();
  }

  function startGame() {
    stopTimer();
    state = freshState();
    state.screen = 'play';
    UI.showScreen('play');
    startLadder();
    timerId = window.setInterval(tick, 1000);
    announce('Playing. ' + state.ladders.length + ' ladders, ' + Rules.formatClock(state.secondsLeft) + ' on the clock.');
  }

  function stopTimer() {
    if (timerId !== null) { window.clearInterval(timerId); timerId = null; }
  }

  function tick() {
    if (state.screen !== 'play') return;
    state.secondsLeft -= 1;
    UI.paintHud(state);
    if (state.secondsLeft <= 0) endGame(false);
  }

  function endGame(won) {
    stopTimer();
    state.screen = 'end';
    state.won = won;
    if (won) state.score += Rules.winBonus(state.secondsLeft);
    if (state.score > state.best) { state.best = state.score; saveBest(state.best); }
    UI.paintEnd(state, won);
    UI.showScreen('end');
    announce(won
      ? 'You won! Score ' + state.score + '.'
      : 'Time ran out. Score ' + state.score + '.');
  }

  function submitGuess(raw) {
    if (state.screen !== 'play') return;
    var guess = (raw || '').toUpperCase().replace(/[^A-Z]/g, '');
    var verdict = Rules.judgeStep(guess, currentWord(), window.RungWords.isWord);
    if (!verdict.ok) {
      UI.setFeedback('✗ ' + verdict.reason, 'bad');
      announce(verdict.reason);
      return;
    }
    climb(guess, false);
  }

  // Move one rung up. `byHint` marks a rung the HINT button revealed.
  function climb(word, byHint) {
    state.chain.push(word);
    state.rungsClimbed += 1;
    state.score += Rules.RUNG_POINTS - (byHint ? Rules.HINT_COST : 0);
    var lad = currentLadder();
    if (word === lad.target) {
      state.score += Rules.ladderBonus();
      if (state.ladderIndex + 1 >= state.ladders.length) {
        refresh();
        UI.setFeedback('🏆 ' + lad.target + '! Final ladder climbed!', 'good');
        endGame(true);
        return;
      }
      state.ladderIndex += 1;
      UI.setFeedback('🎉 ' + lad.target + '! Ladder complete — +' + Rules.ladderBonus() +
        ' bonus. Next: ' + currentLadder().start + ' → ' + currentLadder().target, 'good');
      announce('Ladder complete. Next ladder ' + currentLadder().start + ' to ' + currentLadder().target + '.');
      startLadder();
      return;
    }
    refresh();
    UI.setFeedback((byHint ? '💡 Hint: ' : '✓ ') + word + ' — nice climb! +' +
      Rules.RUNG_POINTS + (byHint ? ' (−' + Rules.HINT_COST + ' hint)' : ''), 'good');
    $('guess').value = '';
    $('guess').focus();
  }

  function useHint() {
    if (state.screen !== 'play') return;
    var lad = currentLadder();
    var next = lad.path[state.chain.length];
    if (!next) return;
    if (state.score < Rules.HINT_COST && state.rungsClimbed === 0) {
      UI.setFeedback('✗ Not enough points for a hint yet — climb a rung first.', 'bad');
      return;
    }
    climb(next, true);
  }

  function bindInput() {
    var guess = $('guess');
    guess.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { submitGuess(guess.value); ev.preventDefault(); }
    });
    guess.addEventListener('input', function () {
      guess.value = guess.value.toUpperCase().replace(/[^A-Z]/g, '');
    });
    $('btnClimb').addEventListener('click', function () { submitGuess(guess.value); });
    $('btnHint').addEventListener('click', useHint);
    $('btnStart').addEventListener('click', startGame);
    $('btnAgain').addEventListener('click', startGame);
    UI.buildKeyboard(
      function (ch) { if (guess.value.length < currentWord().length) guess.value += ch; guess.focus(); },
      function () { guess.value = guess.value.slice(0, -1); guess.focus(); },
      function () { submitGuess(guess.value); }
    );
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopTimer();
      else if (state && state.screen === 'play' && timerId === null) timerId = window.setInterval(tick, 1000);
    });
  }

  // ---- screenshot staging: paint one fixed scene, no loop needed ----
  function stageShot(name) {
    state = freshState();
    if (name === 'start') {
      state.screen = 'title';
      $('bestTitle').textContent = String(Math.max(state.best, 1250));
      UI.showScreen('title');
      announce('Rung Rush. Press Start to play.');
    } else if (name === 'play') {
      // Mid-climb on the COLD → WARM ladder: two rungs up, feedback showing.
      state.ladders = window.RungWords.LADDERS.slice();
      state.ladderIndex = 1;
      state.chain = ['COLD', 'CORD', 'CARD'];
      state.score = 450;
      state.rungsClimbed = 5;
      state.secondsLeft = 192;
      state.screen = 'play';
      UI.showScreen('play');
      refresh();
      UI.setFeedback('✓ CARD — nice climb! +100', 'good');
      $('guess').value = 'WARD';
    } else if (name === 'end') {
      state.ladders = window.RungWords.LADDERS.slice();
      state.ladderIndex = 3;
      state.chain = window.RungWords.LADDERS[3].path.slice();
      state.score = 2850;
      state.rungsClimbed = 22;
      state.secondsLeft = 10;
      state.screen = 'end';
      state.won = true;
      state.best = 2850;
      UI.paintHud(state);
      UI.paintEnd(state, true);
      UI.showScreen('end');
    }
    var painted = 0;
    (function paint() {
      painted += 1;
      if (painted < 2) window.requestAnimationFrame(paint);
      else window.__shotReady = true;
    })();
  }

  // Test hook: the playtester drives the real game through these.
  window.__rung = {
    state: function () { return state; },
    start: startGame,
    submit: submitGuess,
    hint: useHint,
    tick: tick
  };

  bindInput();
  $('bestTitle').textContent = String(readBest());
  if (shot) stageShot(shot);
  else { state = freshState(); UI.showScreen('title'); }
})();
