import type { BookConfig } from '../types/book';

/**
 * Global settings for the book: cover text, cover photo, ending, audio files.
 * Paths starting with "/" are relative to the `public/` folder (and are
 * automatically prefixed with the GitHub Pages sub-path when deployed).
 */
export const bookConfig: BookConfig = {
  title: 'The Wings We Build Together',
  author: 'Written by Andree\nfor Cristine.',
  coverMessage:
    'a collection of words\nwritten for her as each month passed.',

  // Drop your real photo at public/assets/images/cover-photo.jpg
  // and change the src below back to '/assets/images/cover-photo.jpg'.
  // Until then we use the placeholder so the cover always renders
  // (some browsers/webviews never fire onError, which would leave it blank).
  coverPhoto: {
    src: '/assets/images/cover-photo-placeholder.jpg',
    fallback: '/assets/images/cover-photo-placeholder.jpg',
  },

  // The ribbon that always sits at the end of the latest chapter.
  bookmarkLabel: 'Our story continues...',
  bookmarkNote: 'The ribbon rests here, until the next letter is written.',

  // Missing files are fine: soft synthesized sounds and music take over.
  audio: {
    music: '/assets/audio/background-music.mp3',
    pageTurn: '/assets/audio/page-turn.mp3',
    bookOpen: '/assets/audio/book-open.mp3',
    bookClose: '/assets/audio/book-close.mp3',
    magicReveal: '/assets/audio/magic-reveal.mp3',
  },
};
