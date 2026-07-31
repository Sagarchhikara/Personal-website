// Our memories (scrapbook + photo gallery + modal).
// Drop matching photos in public/images/ (memory-1.jpg … memory-6.jpg).
// `size` controls the scrapbook layout: 'sm' | 'md' | 'lg' | 'tall' | 'wide'
// `rotate` is the resting tilt of the photo, in degrees.
export const memories = [
  {
    id: 1,
    image: '/images/memory-1.jpeg',
    date: 'October 12, 2025',
    location: 'Our favourite place',
    caption: 'Our first picture',
    note: 'core memory ♡',
    description:
      'I remember going home after this and smiling like an idiot.',
    size: 'lg',
    rotate: -3,
  },
  {
    id: 2,
    image: '/images/memory-2.jpeg',
    date: 'November 3, 2025',
    location: 'That little café',
    caption: 'The day I realised I was completely doomed ♡',
    note: 'doomed :)',
    description:
      'One of those days I wish I could replay forever.',
    size: 'md',
    rotate: 4,
  },
  {
    id: 3,
    image: '/images/memory-3.jpeg',
    date: 'December 25, 2025',
    location: 'Home',
    caption: 'Still one of my favourite days.',
    note: 'best day',
    description:
      'Nothing fancy happened. It was just you and me, and that was enough.',
    size: 'tall',
    rotate: -2,
  },
  {
    id: 4,
    image: '/images/memory-4.jpeg',
    date: 'January 14, 2026',
    location: 'The usual spot',
    caption: 'Look at us :)',
    note: 'us being us',
    description:
      'You made me laugh so hard I forgot to be nervous.',
    size: 'md',
    rotate: 3,
  },
  {
    id: 5,
    image: '/images/memory-5.jpeg',
    date: 'March 2, 2026',
    location: 'On an adventure',
    caption: 'Core memory.',
    note: 'favourite human ↑',
    description:
      'We got a little lost. It ended up being the best part.',
    size: 'wide',
    rotate: -4,
  },
  {
    id: 6,
    image: '/images/memory-6.jpeg',
    date: 'May 20, 2026',
    location: 'Somewhere with you',
    caption: 'My favourite view.',
    note: 'favourite view ♡',
    description:
      'Everyone else saw the scenery. I kept looking at you.',
    size: 'md',
    rotate: 2,
  },
  {
    id: 7,
    image: '/images/memory-7.jpeg',
    date: 'June 14, 2026',
    location: 'A quiet evening',
    caption: 'Pure happiness',
    note: 'so precious ✨',
    description:
      'Just another ordinary moment that turned into an unforgettable memory.',
    size: 'tall',
    rotate: -3,
  },
  {
    id: 8,
    image: '/images/memory-8.jpeg',
    date: 'July 05, 2026',
    location: 'Out and about',
    caption: 'Making memories',
    note: 'cutest smile',
    description:
      'I caught you off guard here, but it became one of my absolute favourites.',
    size: 'wide',
    rotate: 3,
  },
  {
    id: 9,
    image: '/images/memory-9.jpeg',
    date: 'July 28, 2026',
    location: 'Together',
    caption: 'Always you',
    note: 'my whole heart ♡',
    description:
      'Looking at you and knowing I found my person.',
    size: 'md',
    rotate: -2,
  },
]

// The horizontal film strip.
export const photoStrip = [
  { id: 1, image: '/images/strip-1.jpeg', date: '09.14' },
  { id: 2, image: '/images/strip-2.jpeg', date: '10.02' },
  { id: 3, image: '/images/strip-3.jpeg', date: '11.21' },
  { id: 4, image: '/images/strip-4.jpeg', date: '12.30' },
  { id: 5, image: '/images/memory-5.jpeg', date: '01.18' },
  { id: 6, image: '/images/memory-6.jpeg', date: '02.11' },
  { id: 7, image: '/images/memory-7.jpeg', date: '03.02' },
  { id: 8, image: '/images/memory-8.jpeg', date: '04.15' },
  { id: 9, image: '/images/memory-9.jpeg', date: '05.20' },
]
