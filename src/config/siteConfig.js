/**
 * =========================================================================
 *  FOR ARIANHA — EASY CUSTOMIZATION FILE
 * =========================================================================
 *  Every message, photo slot, promise, and optional song on this website
 *  lives right here. Edit the text below, save, and refresh to see updates.
 *
 *  Colors & fonts can be adjusted in: src/styles/theme.css
 *  Photos go inside:                  public/photos/  (e.g. "./photos/us-1.jpg")
 *  Optional song goes inside:         public/music/   (e.g. "./music/our-song.mp3")
 * =========================================================================
 */

export const siteConfig = {
  brand: {
    label: 'For Arianha',
    shortMark: 'Five Months',
  },

  /**
   * OPTIONAL BACKGROUND MUSIC
   * Leave `src` empty ("") to keep the music button completely hidden.
   * When you add a song file (for example: public/music/our-song.mp3),
   * set `src: "./music/our-song.mp3"` and the play/pause button will appear.
   */
  music: {
    src: '',
    title: 'Our Song',
    artist: 'For Arianha & Me',
    volume: 0.45,
  },

  /**
   * SECTION 1 — OPENING SURPRISE SCREEN
   */
  opening: {
    eyebrow: 'New Year’s Eve · Five Months of Us',
    heading: 'To my favorite person, Arianha ♡',
    message:
      'Before this year ends, I made something special just for you. A little reminder of how much you mean to me.',
    buttonLabel: 'Open your little surprise ♡',
    note: 'Take your time reading this, babhiee.',
  },

  /**
   * SECTION 2 — MAIN NEW YEAR'S LOVE LETTER
   */
  letter: {
    dateLabel: 'December 31, 2026',
    chapterTag: 'Five months together · Miles apart, heart close',
    headline: 'Happy New Year, My Babhiee! ♡',
    salutation: 'My dearest Arianha,',
    openingParagraphs: [
      "I still can't quite believe how much a year can change when the right person walks into it. Out of all the things that happened to me in 2026, meeting you and getting to call you mine is easily the thing I'm most thankful for. You genuinely became one of the most wonderful women I have ever known — kind in ways you don't even notice, funny without trying, and somehow always able to make my heaviest days feel lighter.",
      "These past five months have meant more to me than I can ever really put into words. Every check-in, every random update about your day, every laugh we shared over a call, and even the quiet moments where we didn't have to say anything at all — I hold all of them so close. Thank you for being so patient with me, for trying to understand me even when I'm not the best at explaining what I feel, and for putting so much love and effort into us.",
      "I won't pretend that being in a long-distance relationship is always easy. There are days when I miss you so much it actually hurts, when a text isn't enough and all I want is to reach out and hold your hand or pull you into a real hug. It's tough not being in the same room as you. Still, if I'm being honest, loving you from afar has only made me more sure about one thing: no matter how hard the distance gets, I'm going to keep choosing you.",
    ],
    featuredQuote:
      'To my ig bab, thank you for being my safe place, my happiness, and one of the best things that ever happened to me. I may not always be beside you, but please know that my heart is always with you. No matter how many kilometers are between us, you will always have someone who loves you, misses you, and chooses you every single day.',
    closingParagraphs: [
      "I'm really looking forward to everything still waiting for us — more inside jokes, more shared meals on video call, more sleepy midnight conversations where neither of us wants to hang up first, and more memories we get to look back on and smile about. And most of all, I'm looking forward to the day when the distance finally disappears and I don't have to miss you through a screen anymore.",
      "As this year wraps up and a new one begins, I don't need a bunch of big wishes. I just want more months and more years with you, growing side by side and learning how to love you better every single time.",
    ],
    endingLine:
      "Here's to more months, more memories, more midnight calls, and more reasons to fall in love with you all over again. I love you so much, Arianha. Happy New Year, babhiee! ♡",
    signaturePrefix: 'Always yours,',
    signatureName: 'your ig bab ♡',
  },

  /**
   * DISTANCE MOTIF — A small reminder placed gently between sections
   */
  distanceNote: {
    leftPlace: 'Where I am',
    rightPlace: 'Where you are',
    caption: 'Different places tonight, same heart every single day.',
  },

  /**
   * SECTION 3 — OUR FIVE MONTHS TOGETHER
   * General, heartfelt reflections — no invented dates or specific events.
   */
  fiveMonths: {
    sectionTitle: 'Five Months of Us ♡',
    sectionSubtitle:
      'Five little chapters of getting to know you, missing you, and falling for you a bit more every day.',
    milestones: [
      {
        month: 'Month 01',
        roman: 'I',
        title: 'The Beginning That Felt Easy',
        message:
          'When talking to you stopped feeling like just passing time and started becoming the part of my day I looked forward to the most. I started smiling at my phone a lot more than I used to, babhiee.',
        whisper: 'Where "hello" turned into my favorite habit.',
      },
      {
        month: 'Month 02',
        roman: 'II',
        title: 'Learning All the Little Things',
        message:
          'Getting to know your habits, your laugh, the way you tell stories, and the things that matter to you. Every small detail made me realize how lucky I was to really know you.',
        whisper: 'Falling in love with who you genuinely are.',
      },
      {
        month: 'Month 03',
        roman: 'III',
        title: 'Missing You Across the Miles',
        message:
          'The point where distance started feeling a little heavier — because you meant so much more. Even on days we wished we could just sit beside each other, we kept showing up for one another.',
        whisper: 'Learning that love reaches farther than kilometers.',
      },
      {
        month: 'Month 04',
        roman: 'IV',
        title: 'Growing Stronger Together',
        message:
          'Through busy weeks, quiet moods, and honest talks, we learned how to understand each other better and be softer with each other. You taught me what real patience and teamwork feel like, ig bab.',
        whisper: 'Not always perfect, always worth it.',
      },
      {
        month: 'Month 05',
        roman: 'V',
        title: 'Still Choosing You Today',
        message:
          'Five months in, and my favorite notification is still your name. Reaching the end of the year with you by my side — even across screens — makes me so excited for every month we have left to build.',
        whisper: 'Just getting started, my babhiee.',
      },
    ],
  },

  /**
   * SECTION 4 — INTERACTIVE LOVE REMINDERS
   */
  reminders: {
    sectionTitle: 'A Little Something Just for You',
    sectionSubtitle:
      'Whenever you miss me, feel tired, or just want a small smile at 2 AM — tap below and keep this close.',
    buttonLabel: 'Click if you need a reminder that I love you ♡',
    emptyHint: 'Tap the button whenever you need me close, babhiee.',
    notes: [
      "You're still my favorite notification.",
      'Distance means so little when someone means so much.',
      'I wish I could hug you right now, babhiee.',
      "You're my favorite person to annoy and love.",
      "No matter how busy life gets, I'll always make time for you.",
      "If I could choose again, I'd still choose you, Arianha.",
      'Sending you the biggest virtual hug, my ig bab.',
      'Thank you for being so patient with me and with us.',
      "You're honestly prettier and sweeter than you ever give yourself credit for.",
      'Even on quiet days, just knowing I have you makes everything feel okay.',
      "One day, I'm going to look back at these late-night calls and smile while sitting right next to you.",
      'I hope you know how proud I am of you, always.',
      'Drink some water and take care of yourself for me, okay, babhiee?',
      "You don't have to be strong all the time — you can always rest with me.",
      'Good morning, good night, and every little thought in between — it is always you, ig bab.',
      'Five months down, and I still get butterflies talking to you.',
    ],
  },

  /**
   * SECTION 5 — OUR LITTLE LOVE GALLERY
   * Replace `src: ""` with your photo path inside `public/photos/`
   * Example: src: "./photos/our-first-photo.jpg"
   * Leave `src: ""` to show the tasteful placeholder frame.
   */
  gallery: {
    sectionTitle: 'Our Little Love Gallery',
    sectionSubtitle:
      'A few frames I saved just for us — ready to be filled with our favorite screenshots, selfies, and the memories still ahead.',
    placeholderTag: 'A frame saved for us',
    items: [
      {
        id: 'memory-1',
        src: '',
        alt: 'A favorite photo of us to be added',
        caption: 'My favorite smile in the whole world',
        note: 'A little space saved for my favorite photo of you.',
        tilt: -1.8,
        motif: 'heart',
      },
      {
        id: 'memory-2',
        src: '',
        alt: 'A late-night video call screenshot to be added',
        caption: 'Those late-night calls we never wanted to end',
        note: 'Saved for one of our favorite midnight call moments.',
        tilt: 1.5,
        motif: 'moon',
      },
      {
        id: 'memory-3',
        src: '',
        alt: 'A funny or candid moment to be added',
        caption: 'The moment that always makes me laugh',
        note: 'Saved for the sillier side of us that I adore.',
        tilt: -1.2,
        motif: 'sparkles',
      },
      {
        id: 'memory-4',
        src: '',
        alt: 'A sweet memory from our first five months',
        caption: 'Five months of choosing each other',
        note: 'Saved for a reminder of how far we have come.',
        tilt: 2.0,
        motif: 'stars',
      },
      {
        id: 'memory-5',
        src: '',
        alt: 'A picture representing our closeness despite distance',
        caption: 'Miles apart, still my favorite person',
        note: 'Saved for two skies, one sunset, and one heart.',
        tilt: -1.6,
        motif: 'horizon',
      },
      {
        id: 'memory-6',
        src: '',
        alt: 'A frame waiting for our next chapter in person',
        caption: 'Saved for the day we finally take one side by side',
        note: 'Keeping this frame open until I can hold you close.',
        tilt: 1.3,
        motif: 'infinity',
      },
    ],
  },

  /**
   * SECTION 6 — NEW YEAR PROMISES
   */
  promises: {
    sectionTitle: 'My Promise to You This Year ♡',
    sectionSubtitle:
      'Tap any promise to keep its light glowing — every single one of these is meant with my whole heart.',
    keptLabel: 'Held close ♡',
    items: [
      {
        roman: 'I',
        text: 'I promise to keep choosing you.',
        sub: 'On the easy days, on the hard days, and on every ordinary day in between.',
      },
      {
        roman: 'II',
        text: 'I promise to communicate and understand you better.',
        sub: 'To listen gently, speak honestly, and never let silence build between us.',
      },
      {
        roman: 'III',
        text: 'I promise to be patient with the distance.',
        sub: 'To remind you that waiting for you is never a burden — it is always worth it.',
      },
      {
        roman: 'IV',
        text: 'I promise to support your dreams and happiness.',
        sub: 'To be your loudest cheerleader and your quiet comfort whenever you need one.',
      },
      {
        roman: 'V',
        text: 'I promise to make more beautiful memories with you.',
        sub: 'More laughter, more stories, more little traditions that belong only to us.',
      },
      {
        roman: 'VI',
        text: 'I promise to keep working toward the day we no longer have to say goodbye through a screen.',
        sub: 'Until "goodnight" means turning off the lamp right beside you.',
      },
    ],
  },

  /**
   * SECTION 7 — FINAL MIDNIGHT SURPRISE
   */
  finale: {
    headline:
      'Different places, one heart. Different screens, one love. Always you, Arianha. ♡',
    thankYou:
      'Thank you for being my 2026 and the person I want beside me in every year that comes.',
    signoffLine1: 'Forever your ig bab,',
    signoffLine2: 'With all my love. ♡',
    wishButtonLabel: 'Send a little starlight into our 2027 ✦',
    wishSentLabel: 'Wish sent straight to you, babhiee ♡',
    replayLabel: 'Open the surprise again',
    topLabel: 'Back to the letter',
  },
};

/**
 * Resolves local public asset paths cleanly for both Vercel (/)
 * and GitHub Pages (/<repo-name>/) deployments.
 */
export function resolveAsset(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const cleanPath = path.replace(/^(\.\/|\/)/, '');
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}${cleanPath}`;
}
