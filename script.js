(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Configuration
     ------------------------------------------------------------------------ */

  const DIFFICULTIES = {
    easy: { label: 'Easy', cols: 4, rows: 3, pairs: 6 },
    medium: { label: 'Medium', cols: 4, rows: 4, pairs: 8 },
    hard: { label: 'Hard', cols: 6, rows: 4, pairs: 12 }
  };

  // Twelve custom retro icons on a 64 x 64 grid. Charcoal #1A1A1A + orange #F26419.
  const RETRO = 'class="card__icon" viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  const SYMBOLS = [
    {
      name: 'Gamepad',
      icon: `<svg ${RETRO}>
        <path d="M19 20h26c6 0 9.2 4.4 10.8 10.8l2.6 10.4c1.4 5.6-2.2 10.4-7.4 10.4-3.4 0-5.6-1.6-7.8-4.2l-2.8-3.4H23.6l-2.8 3.4c-2.2 2.6-4.4 4.2-7.8 4.2-5.2 0-8.8-4.8-7.4-10.4l2.6-10.4C9.8 24.4 13 20 19 20Z" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.6"/>
        <path d="M21 29v10M16 34h10" stroke="#1A1A1A" stroke-width="3.8"/>
        <circle cx="42.5" cy="30.5" r="3.2" fill="#F26419" stroke="#1A1A1A" stroke-width="2.2"/>
        <circle cx="49.5" cy="37" r="3.2" fill="#F26419" stroke="#1A1A1A" stroke-width="2.2"/>
        <circle cx="36" cy="37.5" r="2.6" fill="#1A1A1A"/>
      </svg>`
    },
    {
      name: 'Bolt',
      icon: `<svg ${RETRO}>
        <path d="M37 5 12 36h15l-3.5 23L52 26H36.5L37 5Z" fill="#F26419" stroke="#1A1A1A" stroke-width="3.8"/>
        <path d="M32.5 14 21.5 29" stroke="#FFFFFF" stroke-width="3.2"/>
      </svg>`
    },
    {
      name: 'Star',
      icon: `<svg ${RETRO}>
        <path d="M32 6.5 40 22.4l17.5 2.6-12.6 12.4 3 17.4L32 46.6 16.1 54.8l3-17.4L6.5 25 24 22.4 32 6.5Z" fill="#F26419" stroke="#1A1A1A" stroke-width="3.8"/>
        <path d="M25.5 23.5c1.8-3.2 4.6-5.2 8-6" stroke="#FFFFFF" stroke-width="3.2"/>
      </svg>`
    },
    {
      name: 'Heart',
      icon: `<svg ${RETRO}>
        <path d="M32 54.5S8.5 41 8.5 24.6C8.5 16 15 10 22.4 10c4 0 7.6 1.9 9.6 5 2-3.1 5.6-5 9.6-5C49 10 55.5 16 55.5 24.6 55.5 41 32 54.5 32 54.5Z" fill="#F26419" stroke="#1A1A1A" stroke-width="3.8"/>
        <path d="M19.5 21c1.6-2.6 4.2-4 7.2-3.6" stroke="#FFFFFF" stroke-width="3.4"/>
      </svg>`
    },
    {
      name: 'Diamond',
      icon: `<svg ${RETRO}>
        <path d="M20.5 9h23L56 24.5 32 56 8 24.5 20.5 9Z" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.6"/>
        <path d="M24.2 24.5h15.6L32 56 24.2 24.5Z" fill="#F26419"/>
        <path d="M8 24.5h48M20.5 9l3.7 15.5L32 56l7.8-31.5L43.5 9" stroke="#1A1A1A" stroke-width="3"/>
      </svg>`
    },
    {
      name: 'Moon',
      icon: `<svg ${RETRO}>
        <g transform="translate(4.4 14) scale(2.3)">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" fill="#F26419" stroke="#1A1A1A" stroke-width="1.6"/>
        </g>
        <path d="M50 12c.8 3.4 1.9 4.5 5.3 5.3-3.4.8-4.5 1.9-5.3 5.3-.8-3.4-1.9-4.5-5.3-5.3 3.4-.8 4.5-1.9 5.3-5.3Z" fill="#1A1A1A"/>
        <circle cx="55" cy="29.5" r="2.4" fill="#F26419" stroke="#1A1A1A" stroke-width="1.8"/>
      </svg>`
    },
    {
      name: 'Sun',
      icon: `<svg ${RETRO}>
        <circle cx="32" cy="32" r="11" fill="#F26419" stroke="#1A1A1A" stroke-width="3.8"/>
        <path d="M32 5.5v8M32 50.5v8M5.5 32h8M50.5 32h8M13.3 13.3l5.7 5.7M45 45l5.7 5.7M50.7 13.3 45 19M19 45l-5.7 5.7" stroke="#1A1A1A" stroke-width="4.2"/>
      </svg>`
    },
    {
      name: 'Crown',
      icon: `<svg ${RETRO}>
        <path d="M9 19.5 21.5 30 32 10l10.5 20L55 19.5 51.5 47h-39L9 19.5Z" fill="#F26419" stroke="#1A1A1A" stroke-width="3.8"/>
        <path d="M12.5 54.5h39" stroke="#1A1A1A" stroke-width="4.2"/>
        <circle cx="21.5" cy="39" r="2.6" fill="#FFFFFF"/>
        <circle cx="32" cy="40.5" r="2.6" fill="#FFFFFF"/>
        <circle cx="42.5" cy="39" r="2.6" fill="#FFFFFF"/>
      </svg>`
    },
    {
      name: 'Rocket',
      icon: `<svg ${RETRO}>
        <path d="M26.5 43.5c0 5.6-1.5 9.5-4.2 13M32 43.5c0 6.2.3 10 0 14.5M37.5 43.5c0 5.6 1.5 9.5 4.2 13" stroke="#F26419" stroke-width="4"/>
        <path d="M20.4 31.5 11.5 39l2.4 9.6 7.4-4.8M43.6 31.5 52.5 39l-2.4 9.6-7.4-4.8" fill="#F26419" stroke="#1A1A1A" stroke-width="3.6"/>
        <path d="M32 5c7.6 6.2 11.8 15 11.8 25.4L43.4 43H20.6l-.4-12.6C20.2 20 24.4 11.2 32 5Z" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.6"/>
        <circle cx="32" cy="25.5" r="5.6" fill="#F26419" stroke="#1A1A1A" stroke-width="3.2"/>
      </svg>`
    },
    {
      name: 'Ghost',
      icon: `<svg ${RETRO}>
        <path d="M12.5 52.5V29.5C12.5 18.2 21 8.5 32 8.5s19.5 9.7 19.5 21v23l-6.5-5.4-6.5 5.4-6.5-5.4-6.5 5.4-6.5-5.4-6.5 5.4Z" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.8"/>
        <circle cx="24.8" cy="28" r="4" fill="#F26419" stroke="#1A1A1A" stroke-width="2.6"/>
        <circle cx="39.2" cy="28" r="4" fill="#F26419" stroke="#1A1A1A" stroke-width="2.6"/>
        <path d="M26.5 37.5c2.8 3.4 8.2 3.4 11 0" stroke="#1A1A1A" stroke-width="3.6"/>
      </svg>`
    },
    {
      name: 'Music note',
      icon: `<svg ${RETRO}>
        <path d="M25 47V14.5l25-5V41" stroke="#1A1A1A" stroke-width="4.2"/>
        <ellipse cx="17.5" cy="47.5" rx="8.5" ry="6.3" fill="#F26419" stroke="#1A1A1A" stroke-width="3.8" transform="rotate(-17 17.5 47.5)"/>
        <ellipse cx="42.5" cy="41.5" rx="8.5" ry="6.3" fill="#F26419" stroke="#1A1A1A" stroke-width="3.8" transform="rotate(-17 42.5 41.5)"/>
        <path d="M25 14.5 50 9.5v9l-25 5v-9Z" fill="#F26419" stroke="#1A1A1A" stroke-width="3.6"/>
      </svg>`
    },
    {
      name: 'Flame',
      icon: `<svg ${RETRO}>
        <path d="M35 5c1.8 9.2 11.2 14.6 11.2 27.2C46.2 44.8 40 57 31.6 57 22 57 14.6 47.8 14.6 35.8c0-6.8 3.4-11.4 6.8-15.6 1.2 4.6 3.4 7.4 6.2 8.6C26.6 20.4 29.4 11.4 35 5Z" fill="#F26419" stroke="#1A1A1A" stroke-width="3.8"/>
        <path d="M32.5 34c3.8 4.2 6.4 7 6.4 11 0 4.4-2.9 7.6-6.7 7.6s-6.7-3-6.7-7.2c0-3.4 1.8-5.8 4-8.2.6 1.8 1.6 3.2 3 4.6Z" fill="#FFFFFF" stroke="#1A1A1A" stroke-width="3.2"/>
      </svg>`
    }
  ];

  const BACK_MARK_SVG = `
    <svg class="card__back-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3c1.5 7 5 10.5 12 12-7 1.5-10.5 5-12 12-1.5-7-5-10.5-12-12 7-1.5 10.5-5 12-12Z" fill="currentColor"/>
      <circle cx="25.4" cy="25.4" r="2.4" fill="currentColor"/>
    </svg>`;

  const STORAGE_KEY_PREFIX = 'memory-match.best.';
  const MISMATCH_DELAY = 820;
  const WIN_REVEAL_DELAY = 720;
  const JUST_MATCHED_MS = 700;
  const TIMER_TICK_MS = 200;
  const BOARD_CARD_ASPECT = 5 / 6; // Keep in sync with .card aspect-ratio
  // Below these sizes a squeezed board looks worse than a normal page scroll.
  const MIN_FITTED_CARD_HEIGHT = 66;
  const MOBILE_MIN_FITTED_CARD_HEIGHT = 50;

  // Fixed title in the DOM: STAGE CLEAR. Copy shifts with the star rating.
  const WIN_COPY = {
    3: 'Flawless run — every pair locked in. The arcade is yours.',
    2: 'Great focus. One more run and those three stars are yours.',
    1: 'Every pair found. Play again and chase a cleaner run.'
  };

  /* ------------------------------------------------------------------------
     Element references and game state
     ------------------------------------------------------------------------ */

  const els = {};
  let state = null;
  let cardElements = [];
  let focusBeforeModal = null;
  let resizeFrame = null;

  function cacheElements() {
    els.page = document.getElementById('page');
    els.app = document.getElementById('app');
    els.board = document.getElementById('board');
    els.newGameBtn = document.getElementById('newGameBtn');
    els.resetBestBtn = document.getElementById('resetBestBtn');
    els.movesValue = document.getElementById('movesValue');
    els.timerValue = document.getElementById('timerValue');
    els.matchesValue = document.getElementById('matchesValue');
    els.bestValue = document.getElementById('bestValue');
    els.bestMeta = document.getElementById('bestMeta');
    els.statusMessage = document.getElementById('statusMessage');
    els.screenMode = document.getElementById('screenMode');
    els.difficultyButtons = Array.from(document.querySelectorAll('.diff-pill'));

    els.winModal = document.getElementById('winModal');
    els.closeModalBtn = document.getElementById('closeModalBtn');
    els.playAgainBtn = document.getElementById('playAgainBtn');
    els.winTitle = document.getElementById('winTitle');
    els.winMessage = document.getElementById('winMessage');
    els.winStars = document.getElementById('winStars');
    els.winTime = document.getElementById('winTime');
    els.winMoves = document.getElementById('winMoves');
    els.winNewBest = document.getElementById('winNewBest');
    els.winBestNote = document.getElementById('winBestNote');
    els.winFootnote = document.getElementById('winFootnote');
    els.starEls = Array.from(els.winStars.querySelectorAll('.star'));
  }

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */

  function shuffle(items) {
    for (let i = items.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }

  function buildDeck(pairs) {
    const chosen = SYMBOLS.slice(0, pairs).map((symbol, id) => ({ ...symbol, id }));
    return shuffle(chosen.flatMap((symbol) => [{ ...symbol }, { ...symbol }]));
  }

  function formatTime(milliseconds) {
    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  function movesLabel(moves) {
    return `${moves} ${moves === 1 ? 'move' : 'moves'}`;
  }

  function threeStarLimit(pairs) {
    return Math.ceil(pairs * 1.5);
  }

  function twoStarLimit(pairs) {
    return Math.ceil(pairs * 2.25);
  }

  function calculateStars(moves, pairs) {
    if (moves <= threeStarLimit(pairs)) return 3;
    if (moves <= twoStarLimit(pairs)) return 2;
    return 1;
  }

  /* ------------------------------------------------------------------------
     Best score persistence (one localStorage key per difficulty)
     ------------------------------------------------------------------------ */

  function readBest(difficulty) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY_PREFIX + difficulty);
      if (!raw) return null;

      const data = JSON.parse(raw);
      if (!data || typeof data !== 'object') return null;
      if (typeof data.timeMs !== 'number' || !Number.isFinite(data.timeMs) || data.timeMs < 0) return null;
      if (!Number.isInteger(data.moves) || data.moves < 1) return null;

      return { timeMs: data.timeMs, moves: data.moves };
    } catch (error) {
      return null;
    }
  }

  function writeBest(difficulty, record) {
    try {
      window.localStorage.setItem(STORAGE_KEY_PREFIX + difficulty, JSON.stringify(record));
      return true;
    } catch (error) {
      return false;
    }
  }

  function clearBest(difficulty) {
    try {
      window.localStorage.removeItem(STORAGE_KEY_PREFIX + difficulty);
    } catch (error) {
      /* Storage unavailable — the HUD simply falls back to NO RECORD. */
    }
  }

  /* ------------------------------------------------------------------------
     Game lifecycle
     ------------------------------------------------------------------------ */

  function createGameState(difficulty) {
    const config = DIFFICULTIES[difficulty];
    return {
      difficulty,
      config,
      deck: buildDeck(config.pairs),
      flipped: [],
      matched: new Set(),
      moves: 0,
      matches: 0,
      locked: false,
      started: false,
      won: false,
      startTime: 0,
      finalMs: 0,
      timerId: null,
      wrongTimer: null,
      winTimer: null,
      result: null
    };
  }

  function clearGameTimers(game) {
    if (!game) return;

    if (game.timerId !== null) {
      window.clearInterval(game.timerId);
      game.timerId = null;
    }
    if (game.wrongTimer !== null) {
      window.clearTimeout(game.wrongTimer);
      game.wrongTimer = null;
    }
    if (game.winTimer !== null) {
      window.clearTimeout(game.winTimer);
      game.winTimer = null;
    }
  }

  function startNewGame(difficulty, options = {}) {
    const nextDifficulty = DIFFICULTIES[difficulty] ? difficulty : 'easy';
    const { focusFirstCard = false } = options;

    if (state) clearGameTimers(state);
    hideWinModal({ restoreFocus: false });

    state = createGameState(nextDifficulty);
    cardElements = [];

    els.timerValue.textContent = '00:00';
    els.movesValue.textContent = '0';
    els.matchesValue.textContent = `0 / ${state.config.pairs}`;
    els.statusMessage.textContent = `Find all ${state.config.pairs} pairs`;
    els.screenMode.textContent = `${state.config.label.toUpperCase()} · ${state.config.cols} × ${state.config.rows}`;

    renderBoard();
    renderBest();
    updateDifficultyButtons();
    fitBoardToViewport();

    if (focusFirstCard && cardElements[0]) {
      cardElements[0].focus({ preventScroll: true });
    }
  }

  // Shrink the board only when the whole console (header + board + controls)
  // would otherwise overflow the visible window height.
  function fitBoardToViewport() {
    const board = els.board;
    board.style.removeProperty('--board-fit-width');

    if (!state) return;

    const consoleRect = els.app.getBoundingClientRect();
    const boardRect = board.getBoundingClientRect();
    const aboveBoard = boardRect.top - consoleRect.top;
    const belowBoard = consoleRect.bottom - boardRect.bottom;
    const pageStyle = window.getComputedStyle(els.page);
    const pagePadY = (parseFloat(pageStyle.paddingTop) || 0) + (parseFloat(pageStyle.paddingBottom) || 0);
    const availableBoardHeight = window.innerHeight - pagePadY - aboveBoard - belowBoard - 4;

    const gap = parseFloat(window.getComputedStyle(board).columnGap) || 0;
    const { cols, rows } = state.config;
    const maxCardHeight = (availableBoardHeight - (rows - 1) * gap) / rows;

    const naturalCardWidth = boardRect.width > 0 ? (boardRect.width - (cols - 1) * gap) / cols : 0;
    const fittedCardWidth = maxCardHeight * BOARD_CARD_ASPECT;

    // Only shrink when it actually helps and when cards stay comfortably large.
    const minCardHeight = window.innerWidth <= 760 ? MOBILE_MIN_FITTED_CARD_HEIGHT : MIN_FITTED_CARD_HEIGHT;
    if (maxCardHeight < minCardHeight) return;
    if (naturalCardWidth > 0 && fittedCardWidth >= naturalCardWidth) return;

    const fitWidth = Math.floor(cols * fittedCardWidth + (cols - 1) * gap);
    board.style.setProperty('--board-fit-width', `${fitWidth}px`);
  }

  function renderBoard() {
    const { config, difficulty } = state;

    els.board.dataset.difficulty = difficulty;
    els.board.style.setProperty('--cols', String(config.cols));
    els.board.setAttribute(
      'aria-label',
      `${config.label} memory game board, ${config.cols} by ${config.rows}`
    );

    const fragment = document.createDocumentFragment();

    cardElements = state.deck.map((symbol, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'card';
      card.dataset.index = String(index);
      card.dataset.symbol = String(symbol.id);
      card.setAttribute('aria-label', `Card ${index + 1}, face down`);
      card.setAttribute('aria-pressed', 'false');
      card.innerHTML = `
        <span class="card__inner">
          <span class="card__face card__face--back" aria-hidden="true">${BACK_MARK_SVG}</span>
          <span class="card__face card__face--front" aria-hidden="true">${symbol.icon}</span>
        </span>`;

      fragment.appendChild(card);
      return card;
    });

    els.board.replaceChildren(fragment);
  }

  function renderBest() {
    const best = readBest(state.difficulty);

    if (best) {
      els.bestValue.textContent = formatTime(best.timeMs);
      els.bestMeta.textContent = movesLabel(best.moves);
    } else {
      els.bestValue.textContent = '--:--';
      els.bestMeta.textContent = 'No record';
    }
  }

  function resetBest() {
    if (!state) return;
    clearBest(state.difficulty);
    renderBest();

    els.bestValue.classList.remove('is-pulse');
    void els.bestValue.offsetWidth;
    els.bestValue.classList.add('is-pulse');
  }

  function updateDifficultyButtons() {
    els.difficultyButtons.forEach((button) => {
      const isActive = button.dataset.difficulty === state.difficulty;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
  }

  function updateCounters(game) {
    els.movesValue.textContent = String(game.moves);
    els.matchesValue.textContent = `${game.matches} / ${game.config.pairs}`;
  }

  function syncCardAccessibility(index) {
    const card = cardElements[index];
    if (!card) return;

    const name = state.deck[index].name;
    let label = `Card ${index + 1}, face down`;

    if (card.classList.contains('is-matched')) {
      label = `Card ${index + 1}, ${name}, matched`;
    } else if (card.classList.contains('is-wrong')) {
      label = `Card ${index + 1}, ${name}, not a match`;
    } else if (card.classList.contains('is-flipped')) {
      label = `Card ${index + 1}, ${name}, face up`;
    }

    card.setAttribute('aria-label', label);
    card.setAttribute(
      'aria-pressed',
      String(card.classList.contains('is-flipped') || card.classList.contains('is-matched'))
    );
  }

  /* ------------------------------------------------------------------------
     Timer
     ------------------------------------------------------------------------ */

  function startTimer(game) {
    if (game.started || game.won) return;

    game.started = true;
    game.startTime = Date.now();
    game.timerId = window.setInterval(() => {
      if (state !== game || game.won) return;
      els.timerValue.textContent = formatTime(Date.now() - game.startTime);
    }, TIMER_TICK_MS);
  }

  /* ------------------------------------------------------------------------
     Card clicks and matching
     ------------------------------------------------------------------------ */

  function handleCardClick(event) {
    const target = event.target instanceof Element ? event.target.closest('.card') : null;
    if (!target || !els.board.contains(target)) return;
    if (!state || state.won || state.locked) return;

    const index = Number(target.dataset.index);
    if (!Number.isInteger(index) || index < 0 || index >= state.deck.length) return;

    // Ignore already face-up cards, matched cards and any extra clicks.
    if (state.matched.has(index) || state.flipped.includes(index)) return;
    if (state.flipped.length >= 2) return;

    const game = state;

    if (!game.started) startTimer(game);

    target.classList.add('is-flipped');
    syncCardAccessibility(index);
    game.flipped.push(index);

    if (game.flipped.length < 2) {
      els.statusMessage.textContent = 'Pick one more card';
      return;
    }

    const firstIndex = game.flipped[0];
    const secondIndex = game.flipped[1];
    game.moves += 1;
    updateCounters(game);

    if (game.deck[firstIndex].id === game.deck[secondIndex].id) {
      handleMatch(game, firstIndex, secondIndex);
    } else {
      handleMismatch(game, firstIndex, secondIndex);
    }
  }

  function handleMatch(game, firstIndex, secondIndex) {
    game.matched.add(firstIndex);
    game.matched.add(secondIndex);
    game.flipped = [];
    game.matches += 1;

    [firstIndex, secondIndex].forEach((index) => {
      const card = cardElements[index];
      if (!card) return;

      card.classList.add('is-matched', 'just-matched');
      syncCardAccessibility(index);

      // Purely visual cleanup; safe even if the board is rebuilt first.
      window.setTimeout(() => card.classList.remove('just-matched'), JUST_MATCHED_MS);
    });

    updateCounters(game);

    const total = game.config.pairs;
    if (game.matches === total) {
      finishGame(game);
    } else {
      els.statusMessage.textContent = game.matches === total - 1
        ? 'One pair left!'
        : `${game.matches} of ${total} pairs matched`;
    }
  }

  function handleMismatch(game, firstIndex, secondIndex) {
    game.locked = true;

    const firstCard = cardElements[firstIndex];
    const secondCard = cardElements[secondIndex];

    firstCard.classList.add('is-wrong');
    secondCard.classList.add('is-wrong');
    syncCardAccessibility(firstIndex);
    syncCardAccessibility(secondIndex);

    els.statusMessage.textContent = 'Not a match — keep trying!';

    game.wrongTimer = window.setTimeout(() => {
      if (state !== game) return;

      game.wrongTimer = null;
      firstCard.classList.remove('is-flipped', 'is-wrong');
      secondCard.classList.remove('is-flipped', 'is-wrong');
      syncCardAccessibility(firstIndex);
      syncCardAccessibility(secondIndex);

      game.flipped = [];
      game.locked = false;
      els.statusMessage.textContent = `${game.matches} of ${game.config.pairs} pairs matched`;
    }, MISMATCH_DELAY);
  }

  function finishGame(game) {
    game.won = true;
    game.locked = true;

    if (game.timerId !== null) {
      window.clearInterval(game.timerId);
      game.timerId = null;
    }

    game.finalMs = Math.max(0, Date.now() - game.startTime);

    // Compare and store the same whole-second value that the player sees.
    const finalTimeMs = Math.floor(game.finalMs / 1000) * 1000;
    const pairs = game.config.pairs;
    const rating = calculateStars(game.moves, pairs);

    els.timerValue.textContent = formatTime(finalTimeMs);
    els.statusMessage.textContent = 'All pairs found!';

    const previousBest = readBest(game.difficulty);
    const isNewBest = previousBest === null
      || finalTimeMs < previousBest.timeMs
      || (finalTimeMs === previousBest.timeMs && game.moves < previousBest.moves);

    let best = previousBest;

    if (isNewBest) {
      best = { timeMs: finalTimeMs, moves: game.moves };
      writeBest(game.difficulty, best);
      els.bestValue.textContent = formatTime(best.timeMs);
      els.bestMeta.textContent = movesLabel(best.moves);
      els.bestValue.classList.remove('is-pulse');
      void els.bestValue.offsetWidth;
      els.bestValue.classList.add('is-pulse');
    }

    game.result = {
      timeMs: finalTimeMs,
      moves: game.moves,
      rating,
      isNewBest,
      best,
      threeStarLimit: threeStarLimit(pairs)
    };

    // Let the final pair's glow animation play before showing the modal.
    game.winTimer = window.setTimeout(() => {
      if (state !== game || !game.won) return;
      game.winTimer = null;
      showWinModal(game.result);
    }, WIN_REVEAL_DELAY);
  }

  /* ------------------------------------------------------------------------
     Win modal
     ------------------------------------------------------------------------ */

  function showWinModal(result) {
    els.winTitle.textContent = 'STAGE CLEAR';
    els.winMessage.textContent = WIN_COPY[result.rating] || WIN_COPY[1];
    els.winTime.textContent = formatTime(result.timeMs);
    els.winMoves.textContent = String(result.moves);

    els.winNewBest.hidden = !result.isNewBest;
    els.winBestNote.textContent = `Best run · ${formatTime(result.best.timeMs)} · ${movesLabel(result.best.moves)}`;

    els.winStars.setAttribute('aria-label', `${result.rating} out of ${els.starEls.length} stars`);
    els.winStars.dataset.rating = String(result.rating);
    els.starEls.forEach((star) => star.classList.remove('is-earned'));
    void els.winStars.offsetWidth;
    els.starEls.forEach((star, index) => {
      star.classList.toggle('is-earned', index < result.rating);
    });

    els.winFootnote.textContent = `${result.isNewBest ? 'New best score! ' : ''}3 stars at ${result.threeStarLimit} moves or fewer.`;
    els.winFootnote.classList.toggle('is-new-best', result.isNewBest);

    focusBeforeModal = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : els.newGameBtn;

    els.winModal.hidden = false;
    els.app.inert = true;
    document.body.classList.add('modal-open');

    els.playAgainBtn.focus({ preventScroll: true });
  }

  function hideWinModal({ restoreFocus = false } = {}) {
    if (!els.winModal || els.winModal.hidden) return;

    els.winModal.hidden = true;
    els.app.inert = false;
    document.body.classList.remove('modal-open');

    if (restoreFocus) {
      const target = focusBeforeModal
        && document.contains(focusBeforeModal)
        && typeof focusBeforeModal.focus === 'function'
        ? focusBeforeModal
        : els.newGameBtn;
      target.focus({ preventScroll: true });
    }
  }

  function handleGlobalKeydown(event) {
    if (els.winModal.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      hideWinModal({ restoreFocus: true });
      return;
    }

    if (event.key !== 'Tab') return;

    const focusable = Array.from(els.winModal.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((element) => !element.hidden);

    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (!els.winModal.contains(active)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Event wiring and start-up
     ------------------------------------------------------------------------ */

  function bindEvents() {
    els.board.addEventListener('click', handleCardClick);

    els.newGameBtn.addEventListener('click', () => {
      startNewGame(state.difficulty, { focusFirstCard: true });
    });

    els.resetBestBtn.addEventListener('click', resetBest);

    els.playAgainBtn.addEventListener('click', () => {
      startNewGame(state.difficulty, { focusFirstCard: true });
    });

    els.closeModalBtn.addEventListener('click', () => {
      hideWinModal({ restoreFocus: true });
    });

    els.winModal.addEventListener('click', (event) => {
      if (event.target === els.winModal) hideWinModal({ restoreFocus: true });
    });

    els.difficultyButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const difficulty = button.dataset.difficulty;
        if (!DIFFICULTIES[difficulty] || difficulty === state.difficulty) return;
        startNewGame(difficulty, { focusFirstCard: false });
      });
    });

    document.addEventListener('keydown', handleGlobalKeydown);

    window.addEventListener('resize', () => {
      if (resizeFrame !== null) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = null;
        fitBoardToViewport();
      });
    });

    window.addEventListener('storage', (event) => {
      if (!state) return;
      if (event.key === null || event.key === STORAGE_KEY_PREFIX + state.difficulty) {
        renderBest();
      }
    });
  }

  function init() {
    cacheElements();
    bindEvents();
    startNewGame('easy');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
