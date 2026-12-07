import type { PhaseId } from '../types/curriculum';

export interface Flashcard {
  front: string;
  back: string;
  hint?: string;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  phase: PhaseId;
  description: string;
  cards: Flashcard[];
}

export const FLASHCARD_DECKS: FlashcardDeck[] = [
  {
    id: 'alphabet-az',
    title: 'Alphabet A–Z',
    phase: 1,
    description:
      'Uppercase and lowercase letter pairs with familiar anchor words for early recognition.',
    cards: [
      { front: 'A a', back: 'Apple', hint: 'Short /a/ sound' },
      { front: 'B b', back: 'Bear', hint: '/b/ as in ball' },
      { front: 'C c', back: 'Cat', hint: '/k/ as in cup' },
      { front: 'D d', back: 'Dog', hint: '/d/ as in duck' },
      { front: 'E e', back: 'Elephant', hint: 'Short /e/ sound' },
      { front: 'F f', back: 'Fish', hint: '/f/ as in frog' },
      { front: 'G g', back: 'Goat', hint: '/g/ as in grape' },
      { front: 'H h', back: 'Hat', hint: '/h/ as in house' },
      { front: 'I i', back: 'Igloo', hint: 'Short /i/ sound' },
      { front: 'J j', back: 'Jam', hint: '/j/ as in jump' },
      { front: 'K k', back: 'Kite', hint: '/k/ as in key' },
      { front: 'L l', back: 'Lion', hint: '/l/ as in leaf' },
      { front: 'M m', back: 'Moon', hint: '/m/ as in mouse' },
      { front: 'N n', back: 'Nest', hint: '/n/ as in net' },
      { front: 'O o', back: 'Octopus', hint: 'Short /o/ sound' },
      { front: 'P p', back: 'Pig', hint: '/p/ as in pear' },
      { front: 'Q q', back: 'Queen', hint: '/kw/ as in quilt' },
      { front: 'R r', back: 'Rabbit', hint: '/r/ as in rain' },
      { front: 'S s', back: 'Sun', hint: '/s/ as in star' },
      { front: 'T t', back: 'Turtle', hint: '/t/ as in tree' },
      { front: 'U u', back: 'Umbrella', hint: 'Short /u/ sound' },
      { front: 'V v', back: 'Van', hint: '/v/ as in violin' },
      { front: 'W w', back: 'Whale', hint: '/w/ as in water' },
      { front: 'X x', back: 'Fox', hint: 'Ends with /ks/' },
      { front: 'Y y', back: 'Yarn', hint: '/y/ as in yellow' },
      { front: 'Z z', back: 'Zebra', hint: '/z/ as in zoo' },
    ],
  },
  {
    id: 'sight-words',
    title: 'Pre-K & K Sight Words',
    phase: 2,
    description:
      'High-frequency words to practice reading by sight without sounding out every letter.',
    cards: [
      { front: 'the', back: 'the', hint: 'The cat sat.' },
      { front: 'and', back: 'and', hint: 'Mom and Dad' },
      { front: 'you', back: 'you', hint: 'I see you.' },
      { front: 'can', back: 'can', hint: 'We can run.' },
      { front: 'see', back: 'see', hint: 'I see a bird.' },
      { front: 'like', back: 'like', hint: 'I like apples.' },
      { front: 'play', back: 'play', hint: 'Let us play!' },
      { front: 'said', back: 'said', hint: 'She said hello.' },
      { front: 'here', back: 'here', hint: 'Come here.' },
      { front: 'look', back: 'look', hint: 'Look at the moon.' },
      { front: 'with', back: 'with', hint: 'Come with me.' },
      { front: 'this', back: 'this', hint: 'This is my book.' },
      { front: 'they', back: 'they', hint: 'They are happy.' },
      { front: 'from', back: 'from', hint: 'A gift from you.' },
      { front: 'have', back: 'have', hint: 'I have two dogs.' },
      { front: 'what', back: 'what', hint: 'What is that?' },
    ],
  },
  {
    id: 'cvc-phonics',
    title: 'CVC Phonics Families',
    phase: 2,
    description:
      'Consonant-Vowel-Consonant word families for blending short vowel sounds.',
    cards: [
      { front: '-at', back: 'cat, hat, mat, bat', hint: 'Short /a/ + t' },
      { front: '-an', back: 'can, fan, man, pan', hint: 'Short /a/ + n' },
      { front: '-ap', back: 'cap, map, nap, tap', hint: 'Short /a/ + p' },
      { front: '-et', back: 'jet, net, pet, wet', hint: 'Short /e/ + t' },
      { front: '-en', back: 'hen, men, pen, ten', hint: 'Short /e/ + n' },
      { front: '-ig', back: 'big, dig, fig, pig', hint: 'Short /i/ + g' },
      { front: '-in', back: 'bin, fin, pin, win', hint: 'Short /i/ + n' },
      { front: '-it', back: 'bit, hit, kit, sit', hint: 'Short /i/ + t' },
      { front: '-og', back: 'dog, fog, hog, log', hint: 'Short /o/ + g' },
      { front: '-op', back: 'hop, mop, pop, top', hint: 'Short /o/ + p' },
      { front: '-ug', back: 'bug, dug, hug, mug', hint: 'Short /u/ + g' },
      { front: '-un', back: 'bun, fun, run, sun', hint: 'Short /u/ + n' },
    ],
  },
  {
    id: 'shapes-colors',
    title: 'Shapes & Colors',
    phase: 1,
    description:
      'Essential 2D shapes and primary/secondary colors for early learners.',
    cards: [
      { front: 'Circle', back: 'Round with 0 corners', hint: 'Like a wheel or sun' },
      { front: 'Square', back: '4 equal sides & 4 corners', hint: 'Like a window' },
      { front: 'Triangle', back: '3 sides & 3 corners', hint: 'Like a pizza slice' },
      { front: 'Rectangle', back: '4 sides (2 long, 2 short)', hint: 'Like a door' },
      { front: 'Star', back: '5-pointed shape', hint: 'Shines in the sky' },
      { front: 'Heart', back: 'Curved top, pointed bottom', hint: 'Symbol of love' },
      { front: 'Red', back: 'Primary color', hint: 'Apple, ladybug, fire truck' },
      { front: 'Blue', back: 'Primary color', hint: 'Sky, ocean, blueberry' },
      { front: 'Yellow', back: 'Primary color', hint: 'Sun, banana, duckling' },
      { front: 'Green', back: 'Blue + Yellow', hint: 'Grass, frog, leaf' },
      { front: 'Orange', back: 'Red + Yellow', hint: 'Pumpkin, carrot, orange' },
      { front: 'Purple', back: 'Red + Blue', hint: 'Grapes, plum, violet' },
    ],
  },
];
