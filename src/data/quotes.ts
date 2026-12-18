import type {
  BalloonQuote,
  FlipCardItem,
  GalleryCategoryInfo,
  MemoryEntry,
  ScratchCouponItem,
} from '../types';

export const GALLERY_CATEGORIES: GalleryCategoryInfo[] = [
  {
    id: 'little-moments',
    label: 'Little Moments',
    emoji: '📸',
    emptyHint: 'Upload snapshots of everyday magic and sweet little moments.',
  },
  {
    id: 'beautiful-memories',
    label: 'Beautiful Memories',
    emoji: '💜',
    emptyHint: 'Add cherished memories that still make your heart smile.',
  },
  {
    id: 'smiles-worth-remembering',
    label: 'Smiles Worth Remembering',
    emoji: '🥹',
    emptyHint: 'Keep your favourite candid smiles and joyful laughs safe here.',
  },
  {
    id: 'our-favourite-pictures',
    label: 'Our Favourite Pictures',
    emoji: '🐼',
    emptyHint: 'Save the most treasured pictures of Buddy & Kothi.',
  },
];

export const BALLOON_QUOTES: BalloonQuote[] = [
  {
    id: 1,
    category: 'Cute Panda 🐼',
    text: 'Osey Buddyyy 🐼❤️ Nuvvu entha cute ga untavo neeku telusa? Neeku nuvvu normal anipinchachu kani, ninnu chuse vallaki matram nuvvu oka special piece. Alane undu, ekkuva maripoku!',
    color: 'lavender',
    isHeart: false,
  },
  {
    id: 2,
    category: 'Cute and Crazy 😂',
    text: 'Nuvvu oka normal person kadhu ra, konchem cute, konchem crazy, konchem irritating, kani mothaniki chala precious combination! ❤️',
    color: 'white',
    isHeart: true,
  },
  {
    id: 3,
    category: 'Breaking News 🐒',
    text: 'Breaking news! Eeroju oka special panda birthday anta! Aa panda ni handle cheyyadaniki oka Kothi already duty lo unnadu anta! 😂🐒',
    color: 'soft-lavender',
    isHeart: false,
  },
  {
    id: 4,
    category: 'Little Secret ❤️',
    text: 'Birthday roju kabatti oka secret cheptha... Nuvvu konchem ekkuva matladathav, konchem ekkuva aluguthav, konchem ekkuva disturb chesthav... kani ivanni miss avvakudadhu anipinche vishayale! 😂❤️',
    color: 'light-purple',
    isHeart: true,
  },
  {
    id: 5,
    category: 'Birthday Wish ✨',
    text: 'Happy Birthday maa chinna panda! 🐼 Nee life oka beautiful story avvali, prathi chapter lo happiness undali, prathi page lo memories undali, last lo regret kakunda satisfaction undali!',
    color: 'lavender',
    isHeart: false,
  },
  {
    id: 6,
    category: 'Special Emotional Message From Kothi 🥹💜',
    text: 'Oyee Buddy! Enti ante, nee presence unte chalu ey babu! Nenu entha low lo unna moment ayina, nuvvu unte aa moment kuda oka sari manchiga aipothundhi. Nee presence lo edo teliyani happiness untundhi ra! Konni sarlu nuvvu em cheppakapoyina, just nee presence chaalu mood change avvadaniki. Nuvvu alaane navvuthu, happy ga undali. Nuvvu naaku entha special oo words lo cheppadam kashtam. Stay the same, maa bujji fellow! 🐼❤️',
    color: 'soft-lavender',
    isHeart: true,
  },
];

export const FINAL_HEART_TITLE =
  '6 Balloons... 6 Special Messages... But One Very Special Buddy! 🐼💜';
export const FINAL_HEART_SUBTITLE = 'Happy Birthday, Buddy!';
export const FINAL_HEART_SIGN = 'With lots of love, Your Kothi 🐒';

export const DEFAULT_LETTER_TEXT = `Happiest Birthdayyyy, Buddy! ❤️🎂
Orey pilla! First of all, a very very Happy Birthday to you! 🥳❤️

I hope your special day is filled with endless happiness, beautiful memories, unexpected surprises and lots of smiles. Nee smile eppudu ilage undali buddy! No matter what happens in life, never stop smiling and never lose that crazy version of yourself.

Honestly, some people enter our lives and slowly become a beautiful part of our everyday memories. You're definitely one of those people. Mana silly conversations, random jokes, endless teasing, little fights and those unforgettable moments... everything has its own special place. Sometimes even the smallest moments become the biggest memories, and I'm really happy to have those memories with you.

You're not just a person to talk to; you're my favourite person to annoy! 😂 The way we laugh at silly things, tease each other for no reason and turn ordinary moments into funny memories is something I'll always cherish.

I don't know what the future holds, but I genuinely wish you achieve everything you've ever dreamed of. Keep growing, keep learning, keep chasing your goals and never doubt your abilities. There might be difficult days, but remember that every new day brings a new chance to do something beautiful.

And please, never change your cute smile, beautiful heart and that little craziness of yours. Stay the same happy, funny and wonderful person. Keep irritating people (especially me 😂), spreading happiness and making everyone around you smile.

Some people are blessings, you're one of them. ❤️

Life is better with you, buddy! Mana memories eppatiki special ey. I hope we create many more unforgettable memories, laugh at countless silly things and keep this beautiful friendship special forever.

Once again, Happiest Birthdayyyy, Buddy! May this year bring you endless smiles, success, peace, happiness and everything your heart wishes for.

THINK TWICE! 😂❤️

With lots of love, teasing and memories,

From your Kothi prenduu🐒🐒😇! ❤️`;

export const CUTE_CORNER_MESSAGES = [
  "You're my favourite little panda! 🐼",
  'Keep smiling, Buddy! Your smile is precious. 💜',
  'One special girl deserves a million little surprises.',
  'Your cuteness level is permanently out of control!',
  'Never change. The world needs your kind of happiness!',
];

export const SECRET_GIFT_MESSAGE = `Some surprises don't need a reason. You deserve happiness simply because you're you.

Stay cute, stay crazy, and keep shining, Buddy!

With love, your Kothi 🐒💜`;

export const DEFAULT_MEMORIES: MemoryEntry[] = [
  {
    id: 'memory-slot-1',
    slotNumber: 1,
    title: 'Memory #1 — Ready for Your Story',
    description: 'Add a real photo, title, date, and note about a special moment here.',
    date: '',
    photoBlob: null,
  },
  {
    id: 'memory-slot-2',
    slotNumber: 2,
    title: 'Memory #2 — Ready for Your Story',
    description: 'Capture a favourite laugh, hangout, or thoughtful moment.',
    date: '',
    photoBlob: null,
  },
  {
    id: 'memory-slot-3',
    slotNumber: 3,
    title: 'Memory #3 — Ready for Your Story',
    description: 'Save a sweet memory you never want Buddy to forget.',
    date: '',
    photoBlob: null,
  },
  {
    id: 'memory-slot-4',
    slotNumber: 4,
    title: 'Memory #4 — Ready for Your Story',
    description: 'Write a short heartfelt note alongside a treasured photograph.',
    date: '',
    photoBlob: null,
  },
  {
    id: 'memory-slot-5',
    slotNumber: 5,
    title: 'Memory #5 — Ready for Your Story',
    description: 'Add one more unforgettable memory to complete this chapter.',
    date: '',
    photoBlob: null,
  },
];

export const FLIP_CARDS: FlipCardItem[] = [
  {
    id: 1,
    frontTitle: 'Cute Panda Vibes 🐼',
    frontHint: 'Tap to flip',
    backTitle: 'Zero Effort Cuteness',
    backMessage:
      'Even when you are half asleep or pretending to be serious, you somehow look endlessly adorable, Buddy!',
    accentBg: 'from-[#F8EAF3] to-[#E9E1F5]',
  },
  {
    id: 2,
    frontTitle: 'Moon & Quiet Smiles 🌙',
    frontHint: 'Tap to flip',
    backTitle: 'Peace in One Voice',
    backMessage:
      'Just talking to you turns the heaviest, most tiring day into something calm, light, and warm.',
    accentBg: 'from-[#E9E1F5] to-[#FFFFFF]',
  },
  {
    id: 3,
    frontTitle: 'Teddy Bear Comfort 🧸',
    frontHint: 'Tap to flip',
    backTitle: 'Safe Place Always',
    backMessage:
      'With you, there is zero pretending. Every weird joke, random rant, and honest smile feels effortless.',
    accentBg: 'from-[#FFFFFF] to-[#F8EAF3]',
  },
  {
    id: 4,
    frontTitle: 'Kothi Duty Alert 🐒',
    frontHint: 'Tap to flip',
    backTitle: 'Chief Annoyer Forever',
    backMessage:
      'No matter how busy life gets, one Kothi is permanently assigned to tease you, cheer you up, and have your back!',
    accentBg: 'from-[#E9E1F5] to-[#C8B6E2]/55',
  },
  {
    id: 5,
    frontTitle: 'Butterfly Moments 🦋',
    frontHint: 'Tap to flip',
    backTitle: 'Little Magic Everywhere',
    backMessage:
      'You notice small details everyone else misses and somehow make ordinary minutes feel like core memories.',
    accentBg: 'from-[#F8EAF3] to-[#FFFFFF]',
  },
  {
    id: 6,
    frontTitle: 'Panda & Kothi Bond 💜',
    frontHint: 'Tap to flip',
    backTitle: 'Irreplaceable Friendship',
    backMessage:
      'More laughs, more silly fights, more unforgettable memories ahead—this team never goes out of style!',
    accentBg: 'from-[#C8B6E2]/45 to-[#F8EAF3]',
  },
];

export const SCRATCH_COUPONS: ScratchCouponItem[] = [
  {
    id: 1,
    code: 'PANDA-TREAT-01',
    title: 'Sweet Treat Pass 🍨',
    reward: 'Any Dessert or Ice Cream on Kothi!',
    note: 'Redeemable whenever Buddy has a sweet craving—no excuses allowed.',
  },
  {
    id: 2,
    code: 'NIGHT-SKY-02',
    title: 'Late-Night Drive & Songs 🌙',
    reward: 'Full Playlist Control + Midnight Breeze',
    note: 'Buddy picks 100% of the music; Kothi handles the driving & bad jokes.',
  },
  {
    id: 3,
    code: 'POPCORN-VIP-03',
    title: 'Movie & Snacks Date 🍿',
    reward: 'Your Choice of Movie + Extra Caramel Popcorn',
    note: 'Zero complaints even if Buddy picks a 3-hour emotional drama!',
  },
  {
    id: 4,
    code: 'TEASE-SHIELD-04',
    title: 'No-Teasing Immunity 🐒',
    reward: '24 Hours of Pure Sweet Compliments Only',
    note: 'Use this rare golden pass whenever Kothi teases too much (valid once a week 😂).',
  },
  {
    id: 5,
    code: 'COFFEE-TALK-05',
    title: 'Boba / Coffee Catch-Up ☕',
    reward: 'Uninterrupted Gossip & Laugh Session',
    note: 'Guaranteed 2+ hours of listening to every story Buddy wants to share.',
  },
  {
    id: 6,
    code: 'BIRTHDAY-WISH-06',
    title: 'Special Birthday Wish 🎁',
    reward: 'One Surprise Gift or Favour of Your Choice',
    note: 'Good for any day of the year—because maa bujji fellow deserves the best!',
  },
];
