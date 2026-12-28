/**
 * Everything about the New Year surprise that you are likely to change.
 * Nothing in the Christmas book reads this file.
 */
export const surpriseConfig = {
  /** The letter on the scroll. Written out exactly as typed here. */
  message: {
    title: 'Happy 2nd Monthsarry Mylove Cristine!!!',
    /** One entry per paragraph. Use \n inside an entry for a line break. */
    
lines: [
  `Hi, loovee! 😊 Happy 2nd month of love!!!

First of all, I just want to say thank you. Thank you for your love, understanding and most especially, for being patient with me. 😁🙏🥰

Loovee, this is going to be a long journey. There will be more challenges for us to face.. but kaya natin yan as long as may "Natin". Diba diba dibaaa?

Loovee, we might face challenges and struggles along the way, but always remember that your MAN will always be here for you.

I will be patient with you, understand you and continue loving you. Ill be here for you, by your side and ready to experience life with you.

You have me. 😊😁

Masanay ka na hmm! Rely on your man hmkay? You dont have to face life alone.

We are in this together hmkay?

And loooveee ☺️, let me keep you hmkay? For another month and then the next and the next!

Sooobrang mahal na mahal kita cristine.

Wag kang matakot hmkay?

I assure you that i am true to you. My love for you is real and everything i tell you comes sincerely from the bottom of my heart.

😊😁

Yan lang muna ang chika Hihi.

I love you Cristine Mae Delima. 🥰

Im looking forward to spending a lifetime with you.

Advance Happy New Year my love!

Lets end 2026 with ikaw at ako and lets start 2027 together hmkay?❤️❤️❤️`,
  'I LOVE YOU',
  '12/29/2026',
],

  },

  labels: {
    open: 'Open the Scroll',
    next: 'Happy New Year!',
    reopen: 'Open the book again',
  },

  /** Christmas → midnight. */
  transition: {
    fadeInMs: 2800,
  },

  scroll: {
    parchment: '#f1e3c2',
    parchmentShade: '#d9bf8c',
    ink: '#3b2714',
    ribbon: '#8f2430',
    wax: '#a3222c',
    gold: '#d9b25f',
    /** Opening sequence, in milliseconds. */
    sealMs: 900,
    ribbonMs: 800,
    unrollMs: 2200,
  },

  handwriting: {
    fontFamily: "'Dancing Script', 'Segoe Script', cursive",
    /** Stylesheet that provides the font. Set to '' if the font is local. */
    fontUrl: 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;700&display=swap',
    charMs: 75,
    /** Extra pause after . , ! ? */
    punctuationPauseMs: 320,
    paragraphPauseMs: 650,
  },

  fireworks: {
    colors: ['#ffd36b', '#dfe8ff', '#ff5d5d', '#59d98a', '#6fb7ff', '#d28bff', '#ff9ac1'],
    /** 1 = normal. 0.5 = calmer, 1.6 = busier. */
    intensity: 1,
    /** Seconds between launches: [shortest, longest]. */
    launchEvery: [0.35, 1.15] as [number, number],
    /** Optional words over the fireworks. Empty = fireworks only. */
    heading: '',
    /** When the "Open the book again" button appears. */
    reopenAfterMs: 6000,
  },

  animation: {
    /** Honour the "reduce motion" switch / system setting. */
    respectReducedMotion: true,
  },
};
