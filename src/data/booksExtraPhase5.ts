import type { Book } from '../types/curriculum';

export const EXTRA_BOOKS_P5: Book[] = [
  {
    id: 'p5-internet-connects-world',
    slug: 'how-the-internet-connects-the-world',
    title: 'How the Internet Connects the World',
    subtitle: 'Packets, fiber optics, servers, and the hidden highways of data',
    phase: 5,
    readingLevel: 'Level Q',
    category: 'Nature & Science',
    ageRange: 'Ages 10–12',
    readMinutes: 9,
    description:
      'Follow a single click on its global journey through DNS directories, data-center servers, packet-switching routers, and undersea fiber-optic cables.',
    coverIllustrationKey: 'p5-internet-cover',
    accentColor: '#0284c7',
    vocabulary: [
      {
        word: 'packet',
        definition:
          'A small, labeled bundle of digital data sent across a network and reassembled at its destination.',
      },
      {
        word: 'fiber optics',
        definition:
          'Hair-thin glass or plastic strands that carry information as rapid pulses of light.',
      },
      {
        word: 'server',
        definition:
          'A powerful computer that stores websites, files, or messages and sends them when requested.',
      },
      {
        word: 'DNS',
        definition:
          'The Domain Name System, a digital directory that translates human-friendly web addresses into numeric IP addresses.',
      },
      {
        word: 'router',
        definition:
          'A network device that reads packet addresses and directs traffic along the fastest available path.',
      },
    ],
    comprehensionQuestions: [
      'Why does the internet break a large photo or message into small packets instead of sending it all in one piece?',
      'How does the Domain Name System (DNS) help your browser find a website?',
      'What makes fiber-optic cables faster and more reliable than older copper wires over long distances?',
      'What role do routers play when one cable or path on the network becomes busy?',
    ],
    pages: [
      {
        pageNumber: 1,
        text: 'Opening a web page feels instant, yet a single click launches a global relay race. Signals leap from your screen through wireless waves, underground cables, and flashing beams of light.',
        illustrationKey: 'p5-internet-1',
        caption: 'A single click starts a worldwide relay.',
        highlightWords: ['signals', 'cables'],
      },
      {
        pageNumber: 2,
        text: 'Before your browser can reach a site, it checks DNS—the Domain Name System. Like a giant digital phone book, DNS translates a readable name into a numeric address so computers know where to knock.',
        illustrationKey: 'p5-internet-2',
        caption: 'DNS matches names to numeric addresses.',
        highlightWords: ['DNS'],
      },
      {
        pageNumber: 3,
        text: 'Your request arrives at a server—a specialized computer inside a cool, humming data center. The server stores web pages, videos, and code, ready to answer millions of visitors.',
        illustrationKey: 'p5-internet-3',
        caption: 'Servers store and share information.',
        highlightWords: ['server'],
      },
      {
        pageNumber: 4,
        text: 'Instead of shipping a large file in one giant piece, the server chops it into thousands of tiny packets. Each packet carries a label with its destination address and its order number.',
        illustrationKey: 'p5-internet-4',
        caption: 'Data is split into labeled packets.',
        highlightWords: ['server', 'packet'],
      },
      {
        pageNumber: 5,
        text: 'Along the way, routers inspect every packet and steer it toward the clearest path. If one wire is crowded, a router sends the next packet down a quieter street.',
        illustrationKey: 'p5-internet-5',
        caption: 'Routers guide traffic around bottlenecks.',
        highlightWords: ['router', 'packet'],
      },
      {
        pageNumber: 6,
        text: 'To cross oceans, packets travel through fiber optics—bundles of hair-thin glass strands pulsing with laser light inside armored cables resting on the deep seafloor.',
        illustrationKey: 'p5-internet-6',
        caption: 'Undersea fiber optics carry pulses of light.',
        highlightWords: ['fiber optics', 'packet'],
      },
      {
        pageNumber: 7,
        text: 'Even when packets arrive by different routes and out of order, your device reads their sequence numbers and snaps them back into a complete picture or story.',
        illustrationKey: 'p5-internet-7',
        caption: 'Packets reassemble in the right order.',
        highlightWords: ['packet'],
      },
      {
        pageNumber: 8,
        text: 'From neighborhood Wi-Fi to transoceanic fiber optics, the internet works because millions of independent networks share common rules and pass every message forward.',
        illustrationKey: 'p5-internet-8',
        caption: 'Shared rules connect the whole planet.',
        highlightWords: ['fiber optics'],
      },
    ],
  },
  {
    id: 'p5-women-of-the-stars',
    slug: 'women-of-the-stars-trailblazers-in-astronomy',
    title: 'Women of the Stars: Trailblazers in Astronomy',
    subtitle:
      'Caroline Herschel, Henrietta Swan Leavitt, Katherine Johnson, and Vera Rubin',
    phase: 5,
    readingLevel: 'Level S',
    category: 'World & History',
    ageRange: 'Ages 10–12',
    readMinutes: 10,
    description:
      'Meet four pioneering astronomers and mathematicians whose sharp eyes, careful measurements, and bold ideas transformed how humanity understands the cosmos.',
    coverIllustrationKey: 'p5-stars-cover',
    accentColor: '#4338ca',
    vocabulary: [
      {
        word: 'comet',
        definition:
          'An icy body orbiting the Sun that grows a glowing tail of gas and dust when it warms up.',
      },
      {
        word: 'luminosity',
        definition:
          'The true brightness of a star—how much light energy it radiates into space.',
      },
      {
        word: 'trajectory',
        definition:
          'The curved path a spacecraft or moving object follows through space under gravity.',
      },
      {
        word: 'nebula',
        definition:
          'A vast cloud of glowing gas and dust in space where new stars can form.',
      },
      {
        word: 'dark matter',
        definition:
          'Invisible matter that does not emit light, yet reveals itself through its gravitational pull on galaxies.',
      },
    ],
    comprehensionQuestions: [
      'How did Caroline Herschel’s night-sky observations expand what astronomers knew in the 1700s?',
      'Why was Henrietta Swan Leavitt’s discovery about Cepheid stars so important for measuring cosmic distances?',
      'Why did astronaut John Glenn ask Katherine Johnson to double-check the computer’s trajectory numbers?',
      'What clue in spinning galaxies led Vera Rubin to conclude that dark matter exists?',
    ],
    pages: [
      {
        pageNumber: 1,
        text: 'For centuries, many observatories barred women from using their largest telescopes. Yet determined scientists still reshaped our map of the universe through curiosity and precision.',
        illustrationKey: 'p5-stars-1',
        caption: 'Mapping the night sky against the odds.',
        highlightWords: ['universe', 'telescopes'],
      },
      {
        pageNumber: 2,
        text: 'In the 1780s, Caroline Herschel swept the dark English sky with a brass reflector telescope. She cataloged thousands of stars and every glowing nebula she spotted, becoming the first woman paid as a scientist.',
        illustrationKey: 'p5-stars-2',
        caption: 'Caroline Herschel at her brass telescope.',
        highlightWords: ['nebula'],
      },
      {
        pageNumber: 3,
        text: 'Caroline also discovered eight comets of her own. Night after night, she tracked each icy comet across the constellations while grinding telescope mirrors by day.',
        illustrationKey: 'p5-stars-3',
        caption: 'Tracking a newly discovered comet.',
        highlightWords: ['comet'],
      },
      {
        pageNumber: 4,
        text: 'A century later, Henrietta Swan Leavitt examined glass photographic plates at Harvard. She noticed that pulsing Cepheid stars reveal their true luminosity through the steady rhythm of their flicker.',
        illustrationKey: 'p5-stars-4',
        caption: 'Measuring pulsing stars on glass plates.',
        highlightWords: ['luminosity'],
      },
      {
        pageNumber: 5,
        text: 'By comparing a star’s true luminosity with how faint it appeared from Earth, astronomers gained a cosmic yardstick—and finally proved that other galaxies lay far beyond the Milky Way.',
        illustrationKey: 'p5-stars-5',
        caption: 'A yardstick across distant galaxies.',
        highlightWords: ['luminosity'],
      },
      {
        pageNumber: 6,
        text: 'In the 1960s at NASA, mathematician Katherine Johnson calculated orbital trajectory paths by hand, ensuring Mercury and Apollo spacecraft could launch, orbit, and return safely.',
        illustrationKey: 'p5-stars-6',
        caption: 'Plotting spacecraft orbits with precision.',
        highlightWords: ['trajectory'],
      },
      {
        pageNumber: 7,
        text: 'Before orbiting Earth in 1962, astronaut John Glenn asked for Katherine Johnson to verify the new electronic computer’s trajectory math. Her numbers matched—and his flight succeeded.',
        illustrationKey: 'p5-stars-7',
        caption: 'Verifying John Glenn’s orbital flight.',
        highlightWords: ['trajectory'],
      },
      {
        pageNumber: 8,
        text: 'In the 1970s, Vera Rubin measured spinning spiral galaxies and found outer stars racing far too fast to stay bound by visible stars alone—clear evidence of unseen dark matter.',
        illustrationKey: 'p5-stars-8',
        caption: 'Vera Rubin’s discovery of dark matter.',
        highlightWords: ['dark matter'],
      },
    ],
  },
  {
    id: 'p5-lighthouse-storms-edge',
    slug: 'the-lighthouse-at-storms-edge',
    title: "The Lighthouse at Storm's Edge",
    subtitle: 'A coastal mystery of coded beams, rising tides, and teamwork',
    phase: 5,
    readingLevel: 'Level T',
    category: 'Stories',
    ageRange: 'Ages 10–12',
    readMinutes: 10,
    description:
      'When the beacon at Gull Point Lighthouse goes dark before an autumn squall, Maya and Leo climb the headland to decode a flashing lantern and save returning boats.',
    coverIllustrationKey: 'p5-lighthouse-cover',
    accentColor: '#b45309',
    vocabulary: [
      {
        word: 'beacon',
        definition:
          'A bright signal light or tower used to guide ships safely past coastal hazards.',
      },
      {
        word: 'Fresnel lens',
        definition:
          'A stepped, bull’s-eye glass lens designed to focus a lighthouse lamp into a powerful beam.',
      },
      {
        word: 'shoal',
        definition:
          'A shallow sandbar or rocky ridge beneath the water where ships can run aground.',
      },
      {
        word: 'barometer',
        definition:
          'An instrument that measures air pressure to help forecast approaching storms.',
      },
      {
        word: 'Morse code',
        definition:
          'A system of short dots and long dashes used to send messages by light, sound, or radio.',
      },
    ],
    comprehensionQuestions: [
      'What clues warned Maya that a dangerous storm was approaching Gull Point?',
      'Why was restoring the Fresnel lens so urgent for the fishing boats at sea?',
      'How did Maya, Leo, and Sam combine their strengths to solve the problem?',
      'What message was Sam sending with his hand lantern, and why did he use Morse code?',
    ],
    pages: [
      {
        pageNumber: 1,
        text: 'Slate-gray clouds bruised the horizon above Gull Point as Maya tapped the harbor barometer. The needle had plunged—a fierce autumn squall was racing toward the coast.',
        illustrationKey: 'p5-lighthouse-1',
        caption: 'A falling barometer warns of a squall.',
        highlightWords: ['barometer'],
      },
      {
        pageNumber: 2,
        text: 'Suddenly, the stone lighthouse on the headland blinked out. Without its sweeping beacon, fishing boats hurrying home before dark could drift onto the jagged shoals.',
        illustrationKey: 'p5-lighthouse-2',
        caption: 'The lighthouse goes dark above the shoals.',
        highlightWords: ['beacon', 'shoal'],
      },
      {
        pageNumber: 3,
        text: 'Maya grabbed a waterproof flashlight and called her cousin Leo, who knew every shortcut along the sea cliffs. Together they sprinted up the slick granite steps.',
        illustrationKey: 'p5-lighthouse-3',
        caption: 'Maya and Leo race up the cliff trail.',
        highlightWords: ['flashlight', 'cliffs'],
      },
      {
        pageNumber: 4,
        text: 'Inside the watch room, they found no keeper—only a muddy bootprint, a heavy wrench, and a sharp metallic tapping echoing down from the lantern deck above.',
        illustrationKey: 'p5-lighthouse-4',
        caption: 'Clues in the empty watch room.',
        highlightWords: ['wrench', 'lantern'],
      },
      {
        pageNumber: 5,
        text: 'Climbing the spiral iron stairs, they found Captain Hollis’s grandson, Sam, straining to steady a jammed gear beside the towering glass Fresnel lens.',
        illustrationKey: 'p5-lighthouse-5',
        caption: 'Sam beside the giant Fresnel lens.',
        highlightWords: ['Fresnel lens'],
      },
      {
        pageNumber: 6,
        text: 'A sudden gust had twisted the shutter track, and the radio was dead. Sam had been blinking a hand lamp in Morse code—three short, three long, three short—hoping someone ashore would see.',
        illustrationKey: 'p5-lighthouse-6',
        caption: 'Signaling SOS in Morse code.',
        highlightWords: ['Morse code'],
      },
      {
        pageNumber: 7,
        text: 'Moving as one team, Leo braced the heavy gear housing, Sam freed the bent latch with the wrench, and Maya centered the lamp inside the gleaming Fresnel lens.',
        illustrationKey: 'p5-lighthouse-7',
        caption: 'Teamwork brings the mechanism back to life.',
        highlightWords: ['Fresnel lens'],
      },
      {
        pageNumber: 8,
        text: 'With a steady hum, the golden beacon swept back across the foaming shoals, guiding three trawlers safely into harbor just as the first rain lashed the glass.',
        illustrationKey: 'p5-lighthouse-8',
        caption: 'The beacon guides the boats home.',
        highlightWords: ['beacon', 'shoal'],
      },
    ],
  },
];
