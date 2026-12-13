import {
  PERSONAL_PHOTO_CONFIG,
  type PersonalPhotoConfig,
} from './personalPhotoConfig';

export interface WishItem {
  id: string;
  title: string;
  detail: string;
  motif: 'sun' | 'star' | 'cloud' | 'flower' | 'sparkle';
  accentBg: string;
}

export type FinalePhotoConfig = PersonalPhotoConfig;

export const BIRTHDAY_CONTENT = {
  pinScreen: {
    greeting: 'Heyy, Sonakshi! ♡',
    subtitle: 'I ha something special for you...',
    prompt: 'Your birthday surprise awaits.',
    hint: 'Enter the 6-digit secret code to open your gift',
    wrongPinMessage: "Not quite that one — give it another try, birthday girl!",
    unlockingMessages: {
      react: 'Yay, you got it!',
      envelope: 'A little birthday note is opening for you...',
    },
  },

  slides: {
    welcome: {
      kicker: 'Chapter One · Welcome',
      heading: 'A little something for you...',
      recipient: 'Sonakshi',
      note: 'Take a slow breath, tap through at your own pace, and enjoy a small corner of the internet made just to celebrate you today.',
      ctaLabel: 'Open your birthday surprise.',
    },

    birthday: {
      kicker: 'Chapter Two · Birthday Wish',
      heading: 'Happiest Birthday, Sonakshi!',
      lead: 'May this brand-new year wrap you in quiet mornings, loud laughter, and the kind of joy that stays long after the candles go out.',
      body: 'Wishing you boundless happiness, genuine success in everything you set your heart on, exciting opportunities that light you up, and beautiful experiences waiting around every corner.',
      signature: 'Make a wish and blow out the candles',
    },

    friendship: {
      kicker: 'Chapter Three · Our Friendship',
      heading: 'Glad we became friends',
      lead: 'Some friendships just feel natural right from the start — and I am genuinely so glad we became friends.',
      paragraphs: [
        'It is the simple everyday things that make it mean so much, random midnight conversations that go everywhere and nowhere maybe figuring out something, silly moments that easily turn a dull night around, and all the little memories quietly adding up.',
        'Thank you for being so easy to talk to, fun to laugh with, and genuinely such a great friend to have around.',
      ],
      moments: [
        'Random conversations',
        'Silly moments',
        'Little memories',
      ] as readonly string[],
      handwrittenNote: 'Here is to many more random chats & silly laughs',
    },

    appreciation: {
      kicker: 'Chapter Four · A Little Appreciation',
      heading: 'Never stop being you',
      lead: 'There is something effortlessly warm about the personality and positive energy you bring around you.',
      paragraphs: [
        'Your easygoing warmth, your sense of humor, and the way you stay genuinely yourself are wonderful qualities. Even on ordinary days, your presence makes things feel a little lighter and brighter.',
        'Keep growing, keep exploring the things that excite you, and never stop being yourself — who you are is already more than enough.',
      ],
      highlights: [
        { label: 'Warmth', text: 'The Feeling You Create During Conversations A Sense Of Respect And Understanding.' },
        { label: 'Positive energy', text: 'To Be True You Create a Sense Of Joy And Playful Vibe Even I Learned From You That Everything Isn\'t. Made To Feel Serious' },
        { label: 'Being yourself', text: 'Loved Your Uniqueness And The Way You Style The Vibe.' },
      ],
    },

    letter: {
      kicker: 'Chapter Five · A Letter For You',
      heading: 'A little note from me',
      closedPrompt: 'A little letter for you...',
      closedSubtleHint: 'Click the envelope or heart seal to open',
      openButtonLabel: 'Open your letter',
      closeButtonLabel: 'Replay envelope',
      letter: {
        salutation: 'Heyy Sonakshi!',
        paragraphs: [
          "Just wanted to take a moment to tell you how glad I am that we became friends. It's genuinely nice having someone to share random conversations, silly moments and little everyday doomscrolling acheivements.",
          'I hope you always keep that lovely energy of yours. Keep growing, keep exploring and never stop being yourself.',
          "And whenever life gets difficult, remember that you don't have to figure everything out alone. You've got a friend who is always ready to listen and support you.",
          'Wishing you so many beautiful things ahead!',
        ],
        closing: '',
        signoff: 'Happy Birthday once again! ♡',
      },
    },

    support: {
      kicker: 'Chapter Six · Always Here',
      heading: "You've got a friend in me",
      promiseTag: 'A quiet friendship promise',
      message:
        "Never feel like you have to deal with your problems all alone. Whenever things get difficult or life feels a little too much, don't hesitate to reach out. I'm always here to listen, help you out and support you whenever you need it. No matter what life throws your way, remember you've got a friend in me.",
      closingWhisper: 'Always here to listen — no occasion needed.',
    },

    wishes: {
      kicker: 'Chapter Seven · Little Wishes',
      heading: 'A year full of beautiful things',
      subtitle: 'Five little wishes tucked into the clouds for your year ahead.',
      items: [
        {
          id: 'happiness',
          title: 'Happiness',
          detail: 'Warm, steady joy in the big milestones and in the quiet everyday moments.',
          motif: 'sun',
          accentBg: 'bg-[#FFE5EC]/75',
        },
        {
          id: 'success',
          title: 'Success',
          detail: 'Watching your hard work bloom into proud moments you truly earned.',
          motif: 'star',
          accentBg: 'bg-[#FFF3E6]/90',
        },
        {
          id: 'new-experiences',
          title: 'New experiences',
          detail: 'Fresh places, unexpected delights, and stories you cannot wait to tell.',
          motif: 'cloud',
          accentBg: 'bg-[#EAE2FF]/65',
        },
        {
          id: 'beautiful-memories',
          title: 'Beautiful memories',
          detail: 'Days so good you wish you could press pause and keep them forever.',
          motif: 'flower',
          accentBg: 'bg-[#FFDCCB]/65',
        },
        {
          id: 'exciting-opportunities',
          title: 'Exciting opportunities',
          detail: 'Open doors that match your curiosity, courage, and big dreams.',
          motif: 'sparkle',
          accentBg: 'bg-[#F8C8D8]/55',
        },
      ] as WishItem[],
    },

    finale: {
      kicker: 'Chapter Eight · The Grand Birthday Finale',
      heading: 'HAPPIEST BIRTHDAY, SONAKSHI!',
      supportingLine: 'Today is all about celebrating you!',
      message:
        'Keep smiling, keep growing and never lose that lovely energy of yours. I hope this year brings you happiness, success, exciting opportunities and countless beautiful memories.',
      handwrittenClosing: 'Have the most amazing birthday ever!! ♡',
      wishButtonLabel: 'Make a birthday wish ✨',
      replayLabel: 'Experience it again ↻',
      photo: PERSONAL_PHOTO_CONFIG,
    },
  },
} as const;
