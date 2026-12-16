/**
 * THE GOLDEN CHAPTER — Main Story Controller
 * Orchestrates Screens 1–9, envelope choreography, quiz state,
 * golden countdown, floral reveal branching, storybook page turn, and replay.
 */

(() => {
  const CONFIG = window.GOLDEN_CHAPTER_CONFIG;
  const AudioFX = window.GoldenAudio;
  const Atmosphere = window.GoldenAtmosphere;

  // Screen elements
  const screens = {
    envelope: document.getElementById('screen-envelope'),
    welcome: document.getElementById('screen-welcome'),
    quiz: document.getElementById('screen-quiz'),
    countdown: document.getElementById('screen-countdown'),
    reveal: document.getElementById('screen-reveal'),
    poem: document.getElementById('screen-poem'),
    storybook: document.getElementById('screen-storybook'),
    closing: document.getElementById('screen-closing')
  };

  // Envelope & Password DOM
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const envelope3d = document.getElementById('envelope-3d');
  const waxSeal = document.getElementById('wax-seal');
  const openingCaption = document.getElementById('opening-caption');
  const tapOpenBtn = document.getElementById('tap-to-open-btn');
  const passwordCard = document.getElementById('password-card');
  const passwordForm = document.getElementById('password-form');
  const passwordInput = document.getElementById('password-input');
  const togglePassVisBtn = document.getElementById('toggle-password-vis');
  const passwordError = document.getElementById('password-error');
  const passwordHintBtn = document.getElementById('password-hint-btn');
  const passwordHintText = document.getElementById('password-hint-text');

  // Welcome DOM
  const welcomeHeadline = document.getElementById('welcome-headline');
  const welcomeBody = document.getElementById('welcome-body');
  const welcomeStartBtn = document.getElementById('welcome-start-btn');

  // Quiz DOM
  const quizCard = document.getElementById('quiz-card');
  const quizBackBtn = document.getElementById('quiz-back-btn');
  const quizProgressLabel = document.getElementById('quiz-progress-label');
  const quizProgressFill = document.getElementById('quiz-progress-fill');
  const quizNumberScript = document.getElementById('quiz-number-script');
  const quizQuestionText = document.getElementById('quiz-question-text');
  const quizOptions = document.getElementById('quiz-options');

  // Countdown DOM
  const countdownLead = document.getElementById('countdown-lead');
  const countdownNumber = document.getElementById('countdown-number');

  // Reveal DOM
  const revealStage = document.getElementById('reveal-stage');
  const revealEyebrow = document.getElementById('reveal-eyebrow');
  const revealHeadline = document.getElementById('reveal-headline');
  const revealSubtext = document.getElementById('reveal-subtext');
  const revealNextBtn = document.getElementById('reveal-next-btn');

  // Poem DOM
  const poemDedication = document.getElementById('poem-dedication');
  const poemSwitcher = document.getElementById('poem-neutral-switcher');
  const poemContent = document.getElementById('poem-content');
  const poemNextBtn = document.getElementById('poem-next-btn');

  // Storybook DOM
  const storybook3d = document.getElementById('storybook-3d');
  const bookCover = document.getElementById('book-cover');
  const farewellMessageBody = document.getElementById('farewell-message-body');
  const storybookNextBtn = document.getElementById('storybook-next-btn');

  // Closing & Audio DOM
  const closingMessage = document.getElementById('closing-message');
  const replayBtn = document.getElementById('replay-btn');
  const audioToggle = document.getElementById('audio-toggle');

  // Story State
  let currentScreenKey = 'envelope';
  let envelopeOpened = false;
  let quizIndex = 0;
  let quizLocked = false;
  const selectedAnswers = new Array(CONFIG.quizQuestions.length).fill(null);
  let revealOutcome = 'neutral'; // 'boy' | 'girl' | 'neutral'
  let activeTimers = [];

  function setTimer(fn, ms) {
    const id = window.setTimeout(fn, ms);
    activeTimers.push(id);
    return id;
  }

  function clearAllTimers() {
    activeTimers.forEach((id) => window.clearTimeout(id));
    activeTimers = [];
  }

  function setBodyTheme(themeName) {
    document.body.classList.remove(
      'theme-champagne',
      'theme-countdown',
      'theme-girl',
      'theme-boy',
      'theme-neutral'
    );
    document.body.classList.add(`theme-${themeName}`);
    Atmosphere.setTheme(themeName);
  }

  function transitionTo(nextKey) {
    const prevScreen = screens[currentScreenKey];
    const nextScreen = screens[nextKey];
    if (!nextScreen || currentScreenKey === nextKey) return;

    if (prevScreen) {
      prevScreen.classList.add('screen--leaving');
      prevScreen.classList.remove('screen--active');
      setTimer(() => {
        prevScreen.hidden = true;
        prevScreen.classList.remove('screen--leaving');
      }, 520);
    }

    currentScreenKey = nextKey;
    nextScreen.hidden = false;
    // Force layout flush so entry transition plays cleanly
    void nextScreen.offsetWidth;
    nextScreen.classList.add('screen--active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ========================================================================
     AUDIO TOGGLE
     ======================================================================== */
  audioToggle.addEventListener('click', () => {
    const on = AudioFX.toggle();
    audioToggle.setAttribute('aria-pressed', String(on));
  });

  /* ========================================================================
     SCREEN 1 — THE OPENING ENVELOPE CHOREOGRAPHY
     ======================================================================== */
  function openEnvelopeSequence() {
    if (envelopeOpened) return;
    envelopeOpened = true;

    AudioFX.enableOnFirstGesture();
    AudioFX.playEnvelopeOpen();

    // Burst golden sparkles at the wax seal position
    const sealRect = waxSeal.getBoundingClientRect();
    Atmosphere.burstAt(
      sealRect.left + sealRect.width / 2,
      sealRect.top + sealRect.height / 2,
      28
    );

    openingCaption.classList.add('is-hidden');
    tapOpenBtn.classList.add('is-hidden');
    envelope3d.classList.add('is-opening');

    // Step 1: Wax seal breaks
    envelope3d.classList.add('phase-seal');

    // Step 2: Satin ribbon loosens
    setTimer(() => {
      envelope3d.classList.add('phase-ribbon');
    }, 420);

    // Step 3: Envelope flap lifts in 3D
    setTimer(() => {
      envelope3d.classList.add('phase-flap');
    }, 820);

    // Step 4: Password card slides out
    setTimer(() => {
      envelope3d.classList.add('phase-card-rise');
    }, 1340);

    // Step 5: Card settles at center of screen
    setTimer(() => {
      envelopeWrapper.classList.add('is-settled');
      envelope3d.classList.add('phase-card-settled');
      passwordCard.setAttribute('aria-hidden', 'false');
    }, 2020);
  }

  envelope3d.addEventListener('click', (e) => {
    if (!envelopeOpened) {
      openEnvelopeSequence();
    } else if (e.target === envelope3d) {
      e.stopPropagation();
    }
  });

  envelope3d.addEventListener('keydown', (e) => {
    if (!envelopeOpened && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      openEnvelopeSequence();
    }
  });

  tapOpenBtn.addEventListener('click', openEnvelopeSequence);

  /* ========================================================================
     SCREEN 2 — PASSWORD CARD
     ======================================================================== */
  togglePassVisBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    togglePassVisBtn.setAttribute('aria-label', isPassword ? 'Hide passcode' : 'Show passcode');
  });

  passwordHintBtn.addEventListener('click', () => {
    const isHidden = passwordHintText.hidden;
    passwordHintText.hidden = !isHidden;
    passwordHintText.textContent = CONFIG.auth.hint;
    passwordHintBtn.textContent = isHidden ? 'Hide hint' : 'Need a little hint?';
  });

  passwordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = passwordInput.value.trim();
    const expected = CONFIG.auth.password;
    const isValid = CONFIG.auth.caseSensitive
      ? raw === expected
      : raw.toLowerCase() === expected.toLowerCase();

    if (!isValid) {
      passwordError.textContent = CONFIG.auth.errorMessage;
      passwordCard.classList.remove('is-shaking');
      void passwordCard.offsetWidth;
      passwordCard.classList.add('is-shaking');
      passwordInput.focus();
      return;
    }

    passwordError.textContent = '';
    AudioFX.playSparkle();
    const btnRect = document.getElementById('password-submit').getBoundingClientRect();
    Atmosphere.burstAt(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, 26);

    setTimer(() => {
      transitionTo('welcome');
    }, 320);
  });

  /* ========================================================================
     SCREEN 3 — WELCOME
     ======================================================================== */
  function hydrateStaticCopy() {
    // Keep "Mama-to-be!" together on its own line without altering exact wording
    const rawWelcome = CONFIG.welcome.headline;
    if (rawWelcome.includes('Mama-to-be!')) {
      const parts = rawWelcome.split('Mama-to-be!');
      welcomeHeadline.textContent = '';
      welcomeHeadline.appendChild(document.createTextNode(parts[0]));
      const span = document.createElement('span');
      span.style.whiteSpace = 'nowrap';
      span.textContent = 'Mama-to-be!';
      welcomeHeadline.appendChild(span);
      if (parts[1]) welcomeHeadline.appendChild(document.createTextNode(parts[1]));
    } else {
      welcomeHeadline.textContent = rawWelcome;
    }
    welcomeBody.textContent = CONFIG.welcome.body;
    countdownLead.textContent = CONFIG.countdown.lead;
    closingMessage.textContent = CONFIG.closing.message;

    farewellMessageBody.innerHTML = '';
    CONFIG.farewellMessage.forEach((paragraph) => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      farewellMessageBody.appendChild(p);
    });
  }

  welcomeStartBtn.addEventListener('click', () => {
    AudioFX.playSparkle();
    quizIndex = 0;
    renderQuizQuestion(false);
    transitionTo('quiz');
  });

  /* ========================================================================
     SCREEN 4 — INTERACTIVE QUIZ (10 QUESTIONS)
     ======================================================================== */
  function spawnButtonSparkles(button) {
    const vectors = [
      [-44, -26], [0, -34], [44, -24],
      [-52, 8], [52, 8],
      [-34, 30], [18, 34], [42, 26]
    ];
    vectors.forEach(([sx, sy]) => {
      const sp = document.createElement('span');
      sp.className = 'btn-sparkle';
      sp.style.left = '50%';
      sp.style.top = '50%';
      sp.style.setProperty('--sx', `${sx}px`);
      sp.style.setProperty('--sy', `${sy}px`);
      button.appendChild(sp);
      setTimer(() => sp.remove(), 700);
    });
  }

  function renderQuizQuestion(animateSlide = true) {
    const total = CONFIG.quizQuestions.length;
    const item = CONFIG.quizQuestions[quizIndex];
    const formattedNum = String(quizIndex + 1).padStart(2, '0');

    const updateContent = () => {
      quizProgressLabel.textContent = `QUESTION ${formattedNum} / ${total}`;
      quizProgressFill.style.width = `${((quizIndex + 1) / total) * 100}%`;
      quizNumberScript.textContent = item.numberWord;
      quizQuestionText.textContent = item.question;
      quizBackBtn.hidden = quizIndex === 0;

      quizOptions.innerHTML = '';
      item.options.forEach((optionLabel, optIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        btn.textContent = optionLabel;
        if (selectedAnswers[quizIndex] === optIdx) {
          btn.classList.add('is-selected');
        }
        btn.addEventListener('click', () => handleOptionSelect(btn, optIdx));
        quizOptions.appendChild(btn);
      });
      quizLocked = false;
    };

    if (!animateSlide) {
      updateContent();
      return;
    }

    quizCard.classList.add('is-sliding-out');
    setTimer(() => {
      updateContent();
      quizCard.classList.remove('is-sliding-out');
      quizCard.classList.add('is-sliding-in');
      void quizCard.offsetWidth;
      quizCard.classList.remove('is-sliding-in');
    }, 280);
  }

  function handleOptionSelect(btn, optIdx) {
    if (quizLocked) return;
    quizLocked = true;

    selectedAnswers[quizIndex] = optIdx;
    Array.from(quizOptions.children).forEach((child) => child.classList.remove('is-selected'));
    btn.classList.add('is-selected');

    AudioFX.playSparkle();
    spawnButtonSparkles(btn);
    const rect = btn.getBoundingClientRect();
    Atmosphere.burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);

    const currentQ = CONFIG.quizQuestions[quizIndex];
    if (currentQ.isFinalGuess) {
      if (optIdx === 0) revealOutcome = 'boy';
      else if (optIdx === 1) revealOutcome = 'girl';
      else revealOutcome = 'neutral';
    }

    setTimer(() => {
      if (quizIndex < CONFIG.quizQuestions.length - 1) {
        quizIndex += 1;
        renderQuizQuestion(true);
      } else {
        startCountdownSequence();
      }
    }, 640);
  }

  quizBackBtn.addEventListener('click', () => {
    if (quizLocked || quizIndex === 0) return;
    quizIndex -= 1;
    renderQuizQuestion(true);
  });

  /* ========================================================================
     SCREEN 5 — GOLDEN COUNTDOWN
     ======================================================================== */
  function startCountdownSequence() {
    setBodyTheme('countdown');
    Atmosphere.setMode('vortex');
    countdownNumber.textContent = '3';
    transitionTo('countdown');

    const runBeat = (value) => {
      countdownNumber.textContent = String(value);
      countdownNumber.classList.remove('is-ticking');
      void countdownNumber.offsetWidth;
      countdownNumber.classList.add('is-ticking');
      AudioFX.playCountdownTick(value);
    };

    setTimer(() => runBeat(3), 180);
    setTimer(() => runBeat(2), 1250);
    setTimer(() => runBeat(1), 2320);
    setTimer(() => triggerBabyReveal(), 3400);
  }

  /* ========================================================================
     SCREEN 6 — BABY REVEAL (FLORAL BLOOM)
     ======================================================================== */
  function triggerBabyReveal() {
    const outcomeData = CONFIG.revealOutcomes[revealOutcome] || CONFIG.revealOutcomes.neutral;

    setBodyTheme(outcomeData.theme);
    Atmosphere.setMode('bloom');
    AudioFX.playRevealChord();

    revealEyebrow.textContent = outcomeData.eyebrow;
    revealHeadline.textContent = outcomeData.headline;
    revealSubtext.textContent = outcomeData.subtext;

    revealStage.classList.remove('is-bloomed');
    transitionTo('reveal');

    setTimer(() => {
      revealStage.classList.add('is-bloomed');
      Atmosphere.burstAt(window.innerWidth / 2, window.innerHeight / 2, 34);
    }, 140);
  }

  revealNextBtn.addEventListener('click', () => {
    AudioFX.playPageTurn();
    renderPoemPage();
    transitionTo('poem');
  });

  /* ========================================================================
     SCREEN 7 — BABY'S POEM (SEPARATE STORYBOOK PAGE)
     ======================================================================== */
  function renderPoemBody(poemKey) {
    const poem = CONFIG.poems[poemKey] || CONFIG.poems.girl;
    poemDedication.textContent = poem.dedication;
    poemContent.innerHTML = '';

    poem.stanzas.forEach((lines) => {
      const p = document.createElement('p');
      p.className = 'poem-stanza';
      lines.forEach((line, idx) => {
        p.appendChild(document.createTextNode(line));
        if (idx < lines.length - 1) {
          p.appendChild(document.createElement('br'));
        }
      });
      poemContent.appendChild(p);
    });

    const sig = document.createElement('p');
    sig.className = 'poem-signature';
    poem.signature.forEach((line, idx) => {
      sig.appendChild(document.createTextNode(line));
      if (idx < poem.signature.length - 1) {
        sig.appendChild(document.createElement('br'));
      }
    });
    poemContent.appendChild(sig);
  }

  function renderPoemPage() {
    if (revealOutcome === 'neutral') {
      poemSwitcher.hidden = false;
      const tabs = poemSwitcher.querySelectorAll('.poem-tab');
      tabs.forEach((t) => t.classList.toggle('is-active', t.dataset.poem === 'girl'));
      renderPoemBody('girl');
    } else {
      poemSwitcher.hidden = true;
      renderPoemBody(revealOutcome);
    }
  }

  poemSwitcher.addEventListener('click', (e) => {
    const tab = e.target.closest('.poem-tab');
    if (!tab) return;
    const key = tab.dataset.poem;
    poemSwitcher.querySelectorAll('.poem-tab').forEach((t) => {
      t.classList.toggle('is-active', t === tab);
    });
    AudioFX.playPageTurn();
    renderPoemBody(key);
  });

  poemNextBtn.addEventListener('click', () => {
    AudioFX.playPageTurn();
    // Transition back to champagne gold and settle petals
    setBodyTheme('champagne');
    Atmosphere.setMode('settled');
    storybook3d.classList.remove('is-open');
    transitionTo('storybook');
  });

  /* ========================================================================
     SCREEN 8 — FAREWELL STORYBOOK (REALISTIC PAGE TURN)
     ======================================================================== */
  function openStorybook() {
    if (storybook3d.classList.contains('is-open')) return;
    AudioFX.playPageTurn();
    storybook3d.classList.add('is-open');
  }

  bookCover.addEventListener('click', openStorybook);
  bookCover.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openStorybook();
    }
  });

  storybookNextBtn.addEventListener('click', () => {
    AudioFX.playSparkle();
    transitionTo('closing');
  });

  /* ========================================================================
     SCREEN 9 — CLOSING & REPLAY
     ======================================================================== */
  function resetExperience() {
    clearAllTimers();
    envelopeOpened = false;
    quizIndex = 0;
    quizLocked = false;
    selectedAnswers.fill(null);
    revealOutcome = 'neutral';

    // Reset Envelope & Password Card
    envelopeWrapper.classList.remove('is-settled');
    envelope3d.classList.remove(
      'is-opening',
      'phase-seal',
      'phase-ribbon',
      'phase-flap',
      'phase-card-rise',
      'phase-card-settled'
    );
    openingCaption.classList.remove('is-hidden');
    tapOpenBtn.classList.remove('is-hidden');
    passwordCard.setAttribute('aria-hidden', 'true');
    passwordInput.value = '';
    passwordInput.type = 'password';
    passwordError.textContent = '';
    passwordHintText.hidden = true;
    passwordHintBtn.textContent = 'Need a little hint?';

    // Reset Reveal & Storybook
    revealStage.classList.remove('is-bloomed');
    storybook3d.classList.remove('is-open');

    // Return to Champagne Gold Ambient Atmosphere
    setBodyTheme('champagne');
    Atmosphere.setMode('ambient');
    transitionTo('envelope');
  }

  replayBtn.addEventListener('click', () => {
    AudioFX.playSparkle();
    resetExperience();
  });

  /* ========================================================================
     INITIALIZE
     ======================================================================== */
  hydrateStaticCopy();
  setBodyTheme('champagne');
  Atmosphere.start();
})();
