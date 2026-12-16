/**
 * THE GOLDEN CHAPTER — Story Configuration
 * -----------------------------------------
 * Edit this file to customise the passcode, hint, or personal message.
 * All supplied quiz questions, poems, and farewell copy are preserved verbatim.
 */

window.GOLDEN_CHAPTER_CONFIG = {
  /**
   * Passcode required on Screen 2 (Password Card).
   * Change `password` to any secret word, name, or date you'd like to share.
   * `caseSensitive: false` ensures mobile auto-capitalisation never blocks entry.
   */
  auth: {
    password: 'MAMA',
    caseSensitive: false,
    hint: 'Your newest, most precious title ✨',
    errorMessage: 'That passcode doesn’t seem quite right — try again, Mama-to-be.'
  },

  welcome: {
    headline: 'Well, hello there, Mama-to-be!',
    body: 'Before you begin your next beautiful adventure, we have a little game waiting for you.'
  },

  countdown: {
    lead: 'Well, Mama… your little surprise is ready.'
  },

  quizQuestions: [
    {
      numberWord: 'Question One',
      question: 'What do you think the baby’s first word will be?',
      options: [
        'Mama!',
        'Dada!',
        'Give me food!',
        'Something completely unexpected!'
      ]
    },
    {
      numberWord: 'Question Two',
      question: 'Who is going to be the bigger drama queen?',
      options: [
        'Mama, obviously!',
        'Baby, no competition!',
        'Both. Double trouble!',
        'Let’s blame Papa!'
      ]
    },
    {
      numberWord: 'Question Three',
      question: 'What is the baby’s future personality?',
      options: [
        'Little sunshine ☀️',
        'Tiny boss 👑',
        'Professional troublemaker',
        'Sleepy little angel'
      ]
    },
    {
      numberWord: 'Question Four',
      question: 'Who will the baby steal their looks from?',
      options: [
        'Mama’s gorgeous face',
        'Papa’s handsome face',
        'A perfect combination',
        'Surprise genetics!'
      ]
    },
    {
      numberWord: 'Question Five',
      question: 'What will be the baby’s favourite activity?',
      options: [
        'Sleeping like a champion',
        'Crying for VIP treatment',
        'Exploring everything',
        'Keeping everyone awake!'
      ]
    },
    {
      numberWord: 'Question Six',
      question: 'Who will be wrapped around the baby’s little finger?',
      options: [
        'Mama',
        'Papa',
        'Grandparents',
        'Absolutely everyone!'
      ]
    },
    {
      numberWord: 'Question Seven',
      question: 'What’s the baby’s future superpower?',
      options: [
        'Melting hearts',
        'Getting away with everything',
        'Mastering the puppy eyes',
        'Running the entire household'
      ]
    },
    {
      numberWord: 'Question Eight',
      question: 'What will Mama miss most during maternity leave?',
      options: [
        'Her peaceful sleep!',
        'Office gossip',
        'Her favourite colleagues',
        'Definitely the office coffee!'
      ]
    },
    {
      numberWord: 'Question Nine',
      question: 'What should we wish for this little one?',
      options: [
        'Endless happiness',
        'Good health and love',
        'A mischievous little personality',
        'All the above!'
      ]
    },
    {
      numberWord: 'Question Ten',
      question: 'The BIG question! What is your final guess?',
      isFinalGuess: true,
      options: [
        'A little boy 💙',
        'A little girl 🩷',
        'I have absolutely no clue!',
        'Surprise me!'
      ]
    }
  ],

  revealOutcomes: {
    boy: {
      theme: 'boy',
      eyebrow: 'Your Intuition Spoke',
      headline: 'It’s a Boy!',
      subtext: 'Wrapped in soft dusty blue, warm ivory, and endless love waiting to meet him.'
    },
    girl: {
      theme: 'girl',
      eyebrow: 'Your Intuition Spoke',
      headline: 'It’s a Girl!',
      subtext: 'Wrapped in dusty blush, warm ivory, and all the sweetest moments waiting to bloom.'
    },
    neutral: {
      theme: 'neutral',
      eyebrow: 'A Golden Surprise',
      headline: 'A Little Miracle Awaits!',
      subtext: 'Whether wrapped in dusty blue or softest blush, this little soul is already surrounded by endless love.'
    }
  },

  poems: {
    girl: {
      dedication: 'From Your Little Girl',
      stanzas: [
        [
          'I haven’t heard your voice,',
          'Or seen your beautiful smile.',
          'But I’ve been held by your love,',
          'For quite a little while.'
        ],
        [
          'One day I’ll reach for your hand,',
          'And you’ll teach me how to fly.',
          'We’ll share a thousand little moments,',
          'And watch the years go by.'
        ],
        [
          'Until I arrive, please remember this:',
          'You’re already my favourite place.'
        ]
      ],
      signature: [
        'All my tiny love,',
        'Your little girl.'
      ]
    },
    boy: {
      dedication: 'From Your Little Boy',
      stanzas: [
        [
          'I haven’t seen your face,',
          'Or felt your gentle embrace.',
          'But somewhere beneath your heart,',
          'You’ve loved me right from the start.'
        ],
        [
          'I don’t know the world outside,',
          'But I know I’m safe inside.',
          'One day I’ll hold your finger tight,',
          'And make your ordinary days bright.'
        ],
        [
          'So save a little hug for me,',
          'There’s a whole lifetime of love to be.',
          'Until then, I’m growing with your love.'
        ]
      ],
      signature: [
        'Love,',
        'Your little boy.'
      ]
    }
  },

  farewellMessage: [
    'To our lovely Mama-to-be! ♡',
    'Wishing you the happiest motherhood and lots of luck for this beautiful new journey. Thank you for patiently answering my endless WhatsApp queries and standing up for me whenever needed. We definitely had our share of sweet and not-so-sweet moments, but that’s what made the journey memorable!',
    'I must say, I brought you quite a bit of luck! Your brother got married, you married your favourite person, visited your dream destination Kashmir, and now you’re stepping into motherhood! Quite a list of milestones!',
    'Wishing you endless happiness, growth and beautiful memories ahead. Here’s to your most special role yet — Mama! ♡'
  ],

  closing: {
    message: 'May your days overflow with quiet wonder, tiny giggles, warm cuddles, and golden memories that stay with you forever. Enjoy every single moment of motherhood — we are cheering for you always! ♡'
  }
};
