/**
 * ============================================================================
 * SARASWATI.EXE — CENTRAL CONTENT & CUSTOMIZATION CONFIG
 * ============================================================================
 * Hey Akruti, Tanay, Shri & Insiyah!
 * Edit this single file to customize messages, replace Memory Lane photos,
 * tweak shayaris, or add your own birthday background track.
 * ============================================================================
 */

export const BIRTHDAY_CONFIG = {
  recipientName: 'Saraswati',
  birthdayMonth: 12, // December (1-12)
  birthdayDay: 11,   // 11th
  creatorsList: 'Akruti, Tanay, Shri & Insiyah',

  /**
   * OPTIONAL CUSTOM MUSIC TRACK:
   * Put an MP3 file in `public/audio/birthday.mp3` and set `customAudioPath: '/audio/birthday.mp3'`.
   * Leave as `null` to use the built-in dreamy Web Audio "Happy Birthday" music box!
   */
  customAudioPath: null,
};

export const HERO_CONTENT = {
  badge: 'EDITION 11.12 • SARASWATI.EXE',
  heading: 'HEY SARASWATI!! 💙',
  subheading:
    'Finally, the day has arrived when the world got one more year of tolerating you!',
  ctaText: 'OPEN YOUR SURPRISE 🎁',
};

export const PROFILE_CARDS = [
  {
    id: 'topper',
    emoji: '📚',
    tag: 'ACADEMIC WEAPON',
    title: 'Topper Alert',
    description:
      'Books are scared of her. Even Google probably asks her for answers.',
    accent: 'from-blue-500/20 to-sky-400/20',
  },
  {
    id: 'patience',
    emoji: '🧘',
    tag: 'ZEN MASTER',
    title: 'Patience Level',
    description:
      'Patience itna hai ki humari bakwaas bhi bina complaint ke sun leti hai.',
    accent: 'from-sky-400/20 to-indigo-500/20',
  },
  {
    id: 'tamil-nadu',
    emoji: '🌸',
    tag: 'SOUTH INDIAN ROYALTY',
    title: 'Tamil Nadu Girl',
    description:
      'From Tamil Nadu with brains, beauty and unlimited attitude.',
    accent: 'from-indigo-500/20 to-blue-600/20',
  },
  {
    id: 'blue-lover',
    emoji: '💙',
    tag: 'AESTHETIC CERTIFIED',
    title: 'Favourite Colour',
    description:
      'Obviously BLUE! Because apparently even her favourite colour has standards.',
    accent: 'from-cyan-400/20 to-blue-500/20',
  },
];

export const SHAYARIS = [
  {
    id: 1,
    label: 'Shayari #01 • Topper Chronicles',
    lines: [
      'Kitabon se hai iska gehra naata,',
      'Har exam mein number hai laata,',
      'Itni topper hai madam hamari,',
      'Teacher bhi inse notes maangne aata!',
    ],
  },
  {
    id: 2,
    label: 'Shayari #02 • Cake Tax Notice',
    lines: [
      'Patience iska hai bemisaal,',
      'Par nakhre hain kamaal,',
      'Birthday pe zyada bhaav mat khaana,',
      'Cake ka bill bhi khud hi bhar jaana!',
    ],
  },
  {
    id: 3,
    label: 'Shayari #03 • Entertainment Guarantee',
    lines: [
      'Topper hai toh kya hua,',
      'Thodi pagal bhi zaroor hai,',
      'Duniya ke liye intelligent hogi,',
      'Par humare liye entertainment ka source hai!',
    ],
  },
  {
    id: 4,
    label: 'Shayari #04 • Royal Attitude',
    lines: [
      'Chaand bhi sharmaaye, taare bhi ghabraaye,',
      'Jab Saraswati apna attitude dikhaaye,',
      'Padhai mein toh hai number one,',
      'Par doston ko tang karna iski favourite fun!',
    ],
  },
];

export const ROAST_CARDS = [
  {
    badge: 'OFFICIAL WARNING',
    title: 'Silent Judge Mode 👀',
    body: 'Bolti kam hai, par uski ek side-eye look puri group chat ko chup kara sakti hai.',
    sticker: '100% Savage',
  },
  {
    badge: '24/7 HELPLINE',
    title: 'Exam Eve Lifesaver 📖',
    body: 'Humari poori degree aur sanity sirf Saraswati ke "haan bhej rahi hoon notes" pe tiki hai.',
    sticker: 'Topper Energy',
  },
  {
    badge: 'BIRTHDAY TAX',
    title: 'Party Pending Alert 🍕',
    body: '11 December ko "busy hoon" bolne ki koshish mat karna, treat toh wasool karke rahenge!',
    sticker: 'Treat Due 💙',
  },
];

export const SCRAPBOOK_STICKERS = [
  'Certified Brainiac ✨',
  'Blue Era Forever 💙',
  'Tamil Nadu Finest 🌸',
  'Patience Queen 👑',
  'Professional Headache 😂',
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is Saraswati's favourite colour?",
    options: [
      {
        text: 'Neon Pink & Glitter',
        isCorrect: false,
        feedback:
          'Arre galat! Pink dekh ke hi madam side-eye de degi. Standards hain unke! 💅',
      },
      {
        text: 'Blue — every dreamy shade of it 💙',
        isCorrect: true,
        feedback:
          'Sahi jawaab! Baby blue, sky blue, royal blue — poori website usi ke naam hai! 💙',
      },
      {
        text: 'Plain Boring Grey',
        isCorrect: false,
        feedback:
          'Excuse me? Itni vibrant personality ko grey bol diya?! Try again! 😂',
      },
      {
        text: 'Exam Answer Sheet White',
        isCorrect: false,
        feedback:
          'Topper hai toh kya hua, favourite colour abhi bhi Blue hi hai! 📚',
      },
    ],
  },
  {
    id: 2,
    question: 'What is she famous for academically?',
    options: [
      {
        text: 'Bunking lectures every week',
        isCorrect: false,
        feedback:
          'Yeh toh humara department hai, Saraswati ka nahi! 😅',
      },
      {
        text: 'Being the undisputed Topper & notes savior 📚',
        isCorrect: true,
        feedback:
          '100/100! Books bhi inse permission leke khulti hain! 👑',
      },
      {
        text: 'Sleeping in the front bench',
        isCorrect: false,
        feedback:
          'Impossible! Madam toh neend mein bhi extra marks score kar le! 😂',
      },
      {
        text: 'Asking "syllabus kya hai?" on exam morning',
        isCorrect: false,
        feedback:
          'Woh hum poochte hain... aur Saraswati humein bachati hai! 🙏',
      },
    ],
  },
  {
    id: 3,
    question: 'Which state does she belong to?',
    options: [
      {
        text: 'Tamil Nadu 🌸',
        isCorrect: true,
        feedback:
          'Vanakkam! Tamil Nadu ki shaan — brains, grace aur full-on swag! ✨',
      },
      {
        text: 'Delhi',
        isCorrect: false,
        feedback:
          'Geography weak hai kya? Saraswati ke notes leke padho! 🗺️',
      },
      {
        text: 'Goa',
        isCorrect: false,
        feedback:
          'Wahan toh humari trip pending hai, par hometown Tamil Nadu hai! 🌴',
      },
      {
        text: 'Hogwarts',
        isCorrect: false,
        feedback:
          'Honourable mention kyunki padhai mein toh magic hi karti hai, par actual answer Tamil Nadu hai! 🪄',
      },
    ],
  },
  {
    id: 4,
    question: 'What is her most noticeable personality trait?',
    options: [
      {
        text: 'Getting angry in 2 seconds',
        isCorrect: false,
        feedback:
          'Bilkul ulta! Itni shant aur patient hai ki hum khud shock ho jaate hain! 🧘',
      },
      {
        text: 'Unlimited patience (tolerating our bakwaas daily) 🧘‍♀️',
        isCorrect: true,
        feedback:
          'Koti koti naman is patience ko! Humari nonstop bakwaas jhelna koi aasaan kaam nahi hai! 💙',
      },
      {
        text: 'Forgetting everyone’s birthdays',
        isCorrect: false,
        feedback:
          'Nahi yaar, woh sabse zyada caring aur thoughtful dost hai! 💌',
      },
      {
        text: 'Talking non-stop nonsense',
        isCorrect: false,
        feedback:
          'Woh kaam toh Akruti, Tanay, Shri aur Insiyah ka hai! 😂',
      },
    ],
  },
];

/**
 * ============================================================================
 * SPECIAL VIDEO SURPRISE (EASY TO UPDATE!)
 * ============================================================================
 * HOW TO ADD YOUR GROUP BIRTHDAY VIDEO:
 * 1. Place your video file inside `public/videos/` named:
 *    `public/videos/saraswati-birthday.mp4`
 * 2. That's it! The website automatically detects `public/videos/saraswati-birthday.mp4`
 *    and switches from the "Getting Ready" preview to the live cinema player.
 * 3. Or change `videoSrc` below if you use a different filename.
 * ============================================================================
 */
export const VIDEO_SURPRISE = {
  kicker: 'A SPECIAL VIDEO MESSAGE FOR YOU 💙',
  heading: 'A LITTLE SURPRISE FROM YOUR FAVOURITE PEOPLE!',
  subtitle: 'Four people, one video, and unlimited love for you.',
  // Put your MP4 at: public/videos/saraswati-birthday.mp4
  videoSrc: '/videos/saraswati-birthday.mp4',
  placeholderTitle: 'OUR SPECIAL VIDEO IS GETTING READY... 🎥',
  placeholderSubtitle: 'Something special is on its way!',
};

/**
 * ============================================================================
 * CREATORS / FOUR FRIENDS MESSAGES (EASY TO EDIT!)
 * ============================================================================
 * Replace the `message` string below for each friend whenever you are ready
 * with your personal birthday wish, inside joke, or savage roast.
 * ============================================================================
 */
export const CREATORS = [
  {
    id: 'akruti',
    name: 'Akruti',
    role: 'Co-Conspirator #1',
    heart: '💙',
    tag: 'Chief Drama Officer',
    // EDIT AKRUTI'S MESSAGE HERE:
    message:
      '[Placeholder — Edit Akruti’s personal message for Saraswati in src/data/birthdayConfig.js! Write your funniest roast, sweetest birthday wish, or favourite inside joke here. 💙]',
  },
  {
    id: 'tanay',
    name: 'Tanay',
    role: 'Co-Conspirator #2',
    heart: '💙',
    tag: 'Head of Bakwaas',
    // EDIT TANAY'S MESSAGE HERE:
    message:
      '[Placeholder — Edit Tanay’s personal message for Saraswati in src/data/birthdayConfig.js! Drop a savage topper joke and a heartfelt birthday note here. 💙]',
  },
  {
    id: 'shri',
    name: 'Shri',
    role: 'Co-Conspirator #3',
    heart: '💙',
    tag: 'Vibe Architect',
    // EDIT SHRI'S MESSAGE HERE:
    message:
      '[Placeholder — Edit Shri’s personal message for Saraswati in src/data/birthdayConfig.js! Add your special birthday wishes and chaos energy here. 💙]',
  },
  {
    id: 'insiyah',
    name: 'Insiyah',
    role: 'Co-Conspirator #4',
    heart: '💙',
    tag: 'Chaos Coordinator',
    // EDIT INSIYAH'S MESSAGE HERE:
    message:
      '[Placeholder — Edit Insiyah’s personal message for Saraswati in src/data/birthdayConfig.js! Leave your heartfelt note and birthday blessing here. 💙]',
  },
];

/**
 * ============================================================================
 * MEMORY LANE POLAROID GALLERY (EASY PHOTO REPLACEMENT!)
 * ============================================================================
 * HOW TO ADD YOUR REAL PHOTOS:
 * 1. Put your image files (jpg, png, webp) inside `public/photos/`
 *    For example: `public/photos/memory-1.jpg`
 * 2. Set `imageUrl: '/photos/memory-1.jpg'` on the item below!
 * 3. Keep `imageUrl: null` to show the aesthetic Polaroid placeholder frame.
 * ============================================================================
 */
export const MEMORY_PHOTOS = [
  {
    id: 'mem-1',
    label: 'MEMORY 01',
    caption: 'Iconic squad selfie 📸',
    dateTag: 'Memory #01',
    rotation: -4,
    tapeColor: 'sky',
    imageUrl: '/photos/memory-1.jpg',
    placeholderHint: 'Drop your favourite squad photo in public/photos/',
  },
  {
    id: 'mem-2',
    label: 'MEMORY 02',
    caption: 'Topper caught smiling (rare moment) 💙',
    dateTag: 'Memory #02',
    rotation: 3,
    tapeColor: 'silver',
    imageUrl: '/photos/memory-2.jpg',
    placeholderHint: 'Add a cute solo portrait of Saraswati',
  },
  {
    id: 'mem-3',
    label: 'MEMORY 03',
    caption: 'Pure chaos & zero regrets 😂',
    dateTag: 'Memory #03',
    rotation: -2.5,
    tapeColor: 'royal',
    imageUrl: '/photos/memory-3.jpg',
    placeholderHint: 'Add a candid funny moment together',
  },
  {
    id: 'mem-4',
    label: 'MEMORY 04',
    caption: 'Tamil Nadu queen serving looks ✨',
    dateTag: 'Memory #04',
    rotation: 3.5,
    tapeColor: 'sky',
    imageUrl: '/photos/memory-4.jpg',
    placeholderHint: 'Add her best aesthetic / traditional look photo',
  },
];

export const OPEN_WHEN_LETTER = {
  heading: 'OPEN WHEN YOU MISS US',
  salutation: 'Dear Saraswati,',
  paragraphs: [
    "We may roast you, tease you and annoy you, but honestly, we're lucky to have you in our lives.",
    'Stay the intelligent, patient and wonderful person you are.',
    'Never stop smiling, never stop achieving and never stop being yourself.',
  ],
  signOff: 'Lots of love,',
  signatures: 'Akruti, Tanay, Shri and Insiyah. 💙',
};

export const CAKE_MESSAGES = {
  heading: 'MAKE A WISH, BIRTHDAY GIRL 🎂',
  buttonText: 'MAKE A WISH',
  relightText: 'RELIGHT CANDLES ✨',
  revealedTitle: 'HAPPY BIRTHDAY SARASWATI!! 💙',
  revealedHeadline: 'Today is all about YOU!',
  revealedSubtitle:
    'May your life always be filled with happiness, success, laughter and beautiful memories.',
};

export const RANDOM_SURPRISE_MESSAGES = [
  'Breaking News: Google ne aaj Saraswati ko Happy Birthday wish karke salary raise offer ki hai! 💙',
  'Reminder: Aaj 11 December hai — topper ko bhi aaj padhai se chhutti leni padegi! 🎉',
  'Patience Award goes to Saraswati for surviving Akruti, Tanay, Shri & Insiyah! 🏆',
  'Fun Fact: Blue colour aaj extra glow kar raha hai kyunki Birthday Queen ka din hai! ✨',
  'Alert: Cake ke bina birthday valid nahi maana jayega. Signed, your 4 favourite headaches! 🎂',
  'Saraswati + Blue + Birthday = Pure Perfection! Ab smile karo aur treat do! 😂💙',
];

export const FINALE_CONTENT = {
  heading: 'THE WORLD IS LUCKY TO HAVE YOU, SARASWATI!',
  text: 'Stay blessed, stay happy and keep being our favourite topper and professional headache!',
  credit: 'Made with 💙 by Akruti, Tanay, Shri & Insiyah.',
};
