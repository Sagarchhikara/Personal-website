// ─────────────────────────────────────────────────────────────
//  💗  EDIT ME  💗
//  This is the ONE place to personalise the whole website.
//  Change her name, the date, the messages and the song here.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  // Her name (used in the hero + final message)
  girlfriendName: 'Chakshita',

  // A sweet nickname (used in a few small places)
  nickname: 'Bubu',

  // The day it all began — format: YYYY-MM-DD
  // Used to auto-count the days in the "Us in numbers" section.
  relationshipStartDate: '2024-09-15',

  // The little date label shown in the hero
  occasionLabel: 'August 1 • Girlfriend\'s Day',

  // Hero subheading
  heroMessage:
    "If I could choose again,\nI'd still choose you.\nEvery single time.",

  // The closing line of the whole site
  finalMessage:
    'Thank you for making ordinary days feel like memories.',

  // Background song. Drop an mp3 at: public/music/song.mp3
  // If the file is missing, the site still works — the button just
  // won't play anything.
  musicPath: '/music/song.mp3',

  // Starting volume for the music (0 = silent, 1 = full)
  musicVolume: 0.35,
}

// ─── "Us in numbers" stats ───────────────────────────────────
export const stats = [
  { value: null, auto: true, suffix: '', label: 'days of us' },
  { value: 10000, suffix: '+', label: 'messages' },
  { value: '∞', suffix: '', label: 'stupid jokes' },
  { value: 1, suffix: '', label: 'favourite person' },
]

// ─── The love letter ─────────────────────────────────────────
// Each string is its own paragraph and animates in one by one.
export const loveLetter = [
  'Hey love,',
  "I don't think I say this enough, but having you in my life makes ordinary days feel special.",
  'Thank you for being the person I can laugh with, annoy endlessly, talk to about absolutely nothing, and somehow still never get bored of.',
  "There are thousands of little moments with you that probably look completely ordinary to everyone else...",
  "but they're some of my favourite memories.",
  "Happy Girlfriend's Day.",
  'I love you. More than this website can fit. ♡',
]

// ─── "Little things" floating cards ──────────────────────────
export const littleThings = [
  'the way you say my name',
  'the way you take care of me ',
  'your random pictures',
  'the way you get excited while telling stories',
  'your cute expressions',
]

// ─── The big quote break ─────────────────────────────────────
export const quoteLines = ['In every universe,', "I'd still find you."]

// ─── The secret message (hidden little heart) ────────────────
export const secretMessage = {
  title: 'You found the secret message.',
  body:
    "If you're reading this, I just want you to know that meeting you was one of the best things that happened to me.\n\nAnd yes... I still get happy when I see your name pop up on my phone. ♡",
  button: 'keep this forever ♡',
}
