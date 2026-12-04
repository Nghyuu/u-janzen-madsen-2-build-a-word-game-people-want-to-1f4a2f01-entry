// Rung Rush screen painting: the ladder rungs, the clock, the keyboard and
// the end screen. It only touches the DOM — the rules live in ladder.js.
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  var LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  function buildKeyboard(onLetter, onBackspace, onEnter) {
    var keys = $('keys');
    keys.innerHTML = '';
    LETTERS.forEach(function (ch) {
      var b = document.createElement('button');
      b.className = 'key';
      b.textContent = ch;
      b.type = 'button';
      b.addEventListener('click', function () { onLetter(ch); });
      keys.appendChild(b);
    });
    var del = document.createElement('button');
    del.className = 'key wide'; del.textContent = '⌫ DEL'; del.type = 'button';
    del.addEventListener('click', onBackspace);
    keys.appendChild(del);
    var ent = document.createElement('button');
    ent.className = 'key wide'; ent.textContent = '⏎ CLIMB'; ent.type = 'button';
    ent.addEventListener('click', onEnter);
    keys.appendChild(ent);
  }

  // Paint the climbed rungs. `chain` holds the words so far (start first);
  // `path` is the solution, used only to light up which letters changed.
  function paintRungs(chain, current) {
    var box = $('rungs');
    box.innerHTML = '';
    chain.forEach(function (word, idx) {
      var row = document.createElement('div');
      row.className = 'rung';
      var prev = idx > 0 ? chain[idx - 1] : null;
      for (var i = 0; i < word.length; i++) {
        var tile = document.createElement('span');
        tile.className = 'tile';
        if (prev && prev[i] !== word[i]) tile.className += ' changed';
        if (idx === chain.length - 1) tile.className += ' current';
        tile.textContent = word[i];
        row.appendChild(tile);
      }
      var lab = document.createElement('span');
      lab.className = 'rung-label';
      lab.textContent = idx === 0 ? 'START' : 'rung ' + idx;
      row.appendChild(lab);
      box.appendChild(row);
    });
    // Ghost row: the target, waiting at the top of the climb.
    var ghost = document.createElement('div');
    ghost.className = 'rung';
    for (var j = 0; j < current.target.length; j++) {
      var g = document.createElement('span');
      g.className = 'tile ghost';
      g.textContent = current.target[j];
      ghost.appendChild(g);
    }
    var glab = document.createElement('span');
    glab.className = 'rung-label';
    glab.textContent = 'TARGET';
    ghost.appendChild(glab);
    box.appendChild(ghost);
  }

  function paintHud(state) {
    $('clock').textContent = window.RungRules.formatClock(state.secondsLeft);
    $('clock').classList.toggle('low', state.secondsLeft <= 30);
    $('score').textContent = String(state.score);
    $('ladderNo').textContent = (state.ladderIndex + 1) + '/' + state.ladders.length;
    $('timerfill').style.width = Math.max(0, state.secondsLeft / window.RungRules.TOTAL_SECONDS * 100) + '%';
    $('timerfill').classList.toggle('low', state.secondsLeft <= 30);
    var dots = $('ladderDots');
    dots.innerHTML = '';
    state.ladders.forEach(function (lad, i) {
      var d = document.createElement('span');
      d.className = 'dot' + (i < state.ladderIndex ? ' done' : i === state.ladderIndex ? ' now' : '');
      d.textContent = i < state.ladderIndex ? '✓' : String(i + 1);
      dots.appendChild(d);
    });
  }

  function paintLadderHead(ladder) {
    $('startWord').textContent = ladder.start;
    $('targetWord').textContent = ladder.target;
  }

  function showScreen(name) {
    $('screen-title').classList.toggle('hidden', name !== 'title');
    $('screen-play').classList.toggle('hidden', name !== 'play');
    $('screen-end').classList.toggle('hidden', name !== 'end');
  }

  function setFeedback(text, kind) {
    var el = $('feedback');
    el.textContent = text;
    el.className = 'feedback' + (kind ? ' ' + kind : '');
  }

  function paintEnd(state, won) {
    $('endTitle').textContent = won ? '🏆 YOU DID IT!' : '⏰ TIME RAN OUT!';
    $('endText').textContent = won
      ? 'You climbed all ' + state.ladders.length + ' ladders — from ' +
        state.ladders[0].start + ' to ' + state.ladders[state.ladders.length - 1].target +
        ' and every stop between.'
      : 'The clock hit zero on ladder ' + (state.ladderIndex + 1) + ' (' +
        state.ladders[state.ladderIndex].start + ' → ' +
        state.ladders[state.ladderIndex].target + '). So close — climb again!';
    $('endScore').textContent = String(state.score);
    $('endRungs').textContent = String(state.rungsClimbed);
    $('endTime').textContent = window.RungRules.formatClock(state.secondsLeft);
    $('endBest').textContent = String(state.best);
  }

  window.RungUI = {
    buildKeyboard: buildKeyboard, paintRungs: paintRungs, paintHud: paintHud,
    paintLadderHead: paintLadderHead, showScreen: showScreen,
    setFeedback: setFeedback, paintEnd: paintEnd, $: $
  };
})();
