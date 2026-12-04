// Rung Rush rules, kept pure so they can be tested without the page:
// how far apart two words are, whether a guess climbs one rung, and points.
(function () {
  'use strict';

  var RUNG_POINTS = 100;
  var LADDER_BONUS = 150;
  var HINT_COST = 25;
  var TIME_BONUS_PER_SECOND = 5;
  var TOTAL_SECONDS = 240;

  // Count the positions where two same-length words differ.
  function diffCount(a, b) {
    if (a.length !== b.length) return -1;
    var n = 0;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) n++;
    return n;
  }

  // Judge one submitted word against the word it must climb from.
  // Returns { ok, reason } — reason is the feedback the player sees.
  function judgeStep(guess, from, isWord) {
    if (!guess || guess.length !== from.length) {
      return { ok: false, reason: 'That word must be ' + from.length + ' letters long.' };
    }
    if (guess === from) {
      return { ok: false, reason: 'Same word — change a letter!' };
    }
    var diff = diffCount(guess, from);
    if (diff !== 1) {
      return { ok: false, reason: 'Change exactly ONE letter — ' + guess + ' changes ' + diff + '.' };
    }
    if (!isWord(guess)) {
      return { ok: false, reason: guess + ' is not in the word list.' };
    }
    return { ok: true, reason: '' };
  }

  // Points for finishing a ladder, and the win bonus for time left.
  function ladderBonus() { return LADDER_BONUS; }
  function winBonus(secondsLeft) { return Math.max(0, Math.round(secondsLeft)) * TIME_BONUS_PER_SECOND; }

  function formatClock(seconds) {
    var s = Math.max(0, Math.ceil(seconds));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  window.RungRules = {
    RUNG_POINTS: RUNG_POINTS, HINT_COST: HINT_COST, TOTAL_SECONDS: TOTAL_SECONDS,
    diffCount: diffCount, judgeStep: judgeStep,
    ladderBonus: ladderBonus, winBonus: winBonus, formatClock: formatClock
  };
})();
