export type Slide =
  | { type: 'video'; src: string; caption: string }
  | { type: 'image'; src: string; caption: string; alt: string }

export interface MetaItem {
  text: string
  href?: string
}

export interface MetaRow {
  label: string
  items: MetaItem[]
}

export interface Project {
  id: string
  title: string
  slides: Slide[]
  /** Plain text, or trusted HTML for the one project with an inline link. */
  description: string
  meta: MetaRow[]
}

const video = (src: string, caption: string): Slide => ({ type: 'video', src, caption })

export const projects: Project[] = [
  {
    id: 'baseldeutsch',
    title: 'Baseldeutsch',
    slides: [
      video('/pictures/DialectApp/Timeline 9.mp4', 'Interactive Map and Level'),
      video('/pictures/DialectApp/Timeline 9 copy.mp4', 'Lexicon Search'),
      video('/pictures/DialectApp/Timeline 9 copy 1.mp4', 'Lesson Flashcards'),
    ],
    description:
      'Baseldeutsch is spoken, rarely written, and almost never taught, leaving newcomers to Basel with little material to learn it. My Bachelor Thesis addresses that gap with an app that teaches Baseldeutsch playfully, aimed at people who already speak Standard German, especially those with a migration background. Its core idea is transformation: a typography animation shows how "Nebel" becomes "Nääbel," making the dialect\'s sound shift visible and audible, while a city map, lexicon, and practice mode turn language and culture into a possible step toward belonging.',
    meta: [
      {
        label: 'Mentoring',
        items: [
          {
            text: 'Thomas Bircher',
            href: 'https://www.fhnw.ch/de/gestaltung-kunst/ueber-uns/portrait-organisation/personen/thomas-bircher',
          },
          { text: 'Viola Diehl', href: 'https://www.fhnw.ch/de/personen/viola-diehl' },
        ],
      },
      { label: 'Tool', items: [{ text: 'Figma' }, { text: 'HTML/CSS/JS' }, { text: 'Adobe After Effects' }] },
      { label: 'Role', items: [{ text: 'Concept, UX/UI Design and Development' }] },
      { label: 'Year', items: [{ text: '2026' }] },
    ],
  },
  {
    id: 'mitte-basel',
    title: 'Mitte Basel',
    slides: [
      video('/pictures/data vis/Timeline 2.mp4', 'Whole Software'),
      video('/pictures/data vis/Timeline 3.mp4', 'District Visibility'),
      video('/pictures/data vis/Timeline 4.mp4', 'Interactive With Hands'),
      video('/pictures/data vis/Timeline 6.mp4', 'Differences Between The Years'),
    ],
    description:
      "An interactive data visualization project that explores the development of the city of Basel, Switzerland, from 2012 to 2025. The project combines population data and urban data from each district to create an engaging and informative experience for users interested in the evolution of Basel's population changes.",
    meta: [
      { label: 'Mentoring', items: [{ text: 'Paulina Zybinska', href: 'https://zybinska.com/' }] },
      { label: 'Team', items: [{ text: 'Amelie Schroeder', href: 'https://amelieschroeder.ch' }] },
      { label: 'Tool', items: [{ text: 'Touchdesigner 2026', href: 'https://derivative.ca/' }] },
      { label: 'Role', items: [{ text: '3D Design and Backend Development' }] },
      { label: 'Year', items: [{ text: '2026' }] },
    ],
  },
  {
    id: 'tower-of-madness',
    title: 'Tower of Madness',
    slides: [video('/pictures/playthings/Timeline 20.mp4', 'The Rumoured Tower')],
    description:
      'Tower of Madness is a short film about lost media: games, films and recordings that vanished and were long believed to be gone for good. The film follows the search for one of these lost works and the moment it is found again, and how such a discovery can take a fun or a dark twist.',
    meta: [
      { label: 'Mentoring', items: [{ text: 'Bérénice Serra', href: 'https://berenice-serra.com' }] },
      {
        label: 'Tool',
        items: [
          { text: 'Adobe Premiere Pro', href: 'https://www.adobe.com/products/premiere.html' },
          { text: 'GameMaker', href: 'https://gamemaker.io/' },
          { text: 'Audacity', href: 'https://www.audacityteam.org/' },
        ],
      },
      { label: 'Year', items: [{ text: '2026' }] },
      { label: 'Full Film', items: [{ text: 'YouTube', href: 'https://www.youtube.com/watch?v=yQoBb1HY9pc' }] },
    ],
  },
  {
    id: 'marbelous-maze',
    title: 'Marbelous Maze',
    slides: [
      video('/pictures/marbMaze/Timeline 14.mp4', 'Final Product'),
      video('/pictures/marbMaze/Timeline 12.mp4', 'Closer Look'),
      video('/pictures/marbMaze/Timeline 12 copy.mp4', ''),
      video('/pictures/marbMaze/Timeline 11.mp4', 'First Tests'),
    ],
    description:
      'Our main idea is to make a board game digitally interactive with the help of the AprilTag Library. The board game is based on Marble Maze, in which two players must collaborate to prevent the marbles from falling out of the maze. The maze is also customizable by rearranging its sections. In the digital version, the marbles interact with an alphabet grid. If interested, the whole documentation of the project can be found <a href="https://edu.unstated.co/project/marbleous-maze" target="_blank" rel="noopener">here</a>.',
    meta: [
      { label: 'Mentoring', items: [{ text: 'Studio Unstated', href: 'https://www.unstated.co/' }] },
      { label: 'Team', items: [{ text: 'Anna Rieder', href: 'https://anna-rieder.ch/' }] },
      {
        label: 'Tool',
        items: [
          { text: 'AprilTag Library', href: 'https://april.eecs.umich.edu/software/apriltag.html' },
          { text: 'JavaScript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
        ],
      },
      { label: 'Role', items: [{ text: 'Product Design and Debugging' }] },
      { label: 'Year', items: [{ text: '2025' }] },
    ],
  },
  {
    id: 'lange-erlen',
    title: 'Digitalizing Lange Erlen',
    slides: [
      video('/pictures/digidentity/Timeline 21 copy 1.mp4', 'Overview'),
      video('/pictures/digidentity/Timeline 21 copy 2.mp4', 'AR Feature to Look at Animals'),
      {
        type: 'image',
        src: '/pictures/digidentity/Seasons.jpg',
        caption: 'Depending on the Season, Color changes',
        alt: 'Four seasonal colour variants of the Lange Erlen app interface',
      },
      video('/pictures/digidentity/Timeline 23.mp4', 'Logo Design with Subtle Animations'),
    ],
    description:
      'In this project, the goal was to digitalize the animal park Lange Erlen by developing a mobile app. The app functions as a digital lexicon, allowing visitors to collect and explore information about the animals within the park, creating an interactive and educational experience. In addition to the app development, the project also included a visual redesign, giving the animal park a modern look.',
    meta: [
      { label: 'Mentoring', items: [{ text: 'Christian Heusser', href: 'https://equipo.ch' }] },
      { label: 'Tool', items: [{ text: 'Figma', href: 'https://www.figma.com/' }] },
      { label: 'Role', items: [{ text: 'UX/UI Design' }] },
      { label: 'Year', items: [{ text: '2025' }] },
    ],
  },
  {
    id: 'real-fake',
    title: 'Real/Fake',
    slides: [
      video('/pictures/realFake/Timeline 1.mp4', 'Prototype'),
      video('/pictures/realFake/Timeline 10.mp4', 'Videos Itself'),
      video('/pictures/realFake/Timeline 9.mp4', 'First Tests'),
    ],
    description:
      'This project explores the relevance of image and video manipulation on social media, specifically focusing on beauty filters in apps. Through a series of posters, the project aims to raise awareness of how seamlessly such manipulations can alter perceptions in our digital world.',
    meta: [
      { label: 'Mentoring', items: [{ text: 'Dirk Koy', href: 'https://www.dirkkoy.com/' }] },
      { label: 'Actors', items: [{ text: 'Senem Arkaz' }, { text: 'Mikail Arkaz' }, { text: 'Turan Efe Arkaz' }] },
      { label: 'Tool', items: [{ text: 'Adobe After Effects', href: 'https://www.adobe.com/products/aftereffects.html' }] },
      { label: 'Role', items: [{ text: 'Camera Work, Animation' }] },
      { label: 'Year', items: [{ text: '2025' }] },
    ],
  },
  {
    id: 'westfeld',
    title: 'Project Westfeld',
    slides: [
      video('/pictures/ProjectWestfeld/Timeline 15.mp4', 'Sunrise'),
      video('/pictures/ProjectWestfeld/Timeline 15 copy.mp4', 'Inside Of The Building'),
      video('/pictures/ProjectWestfeld/Timeline 15 copy 1.mp4', 'Building Alive'),
    ],
    description:
      "Together, we brought the Westfeld Schiff building to life. We aimed to showcase the two sides of Westfeld Schiff: the old exterior architecture and the newly renovated interior. In our film, we animated the building's most recognizable characteristics.",
    meta: [
      { label: 'Mentoring', items: [{ text: 'Dirk Koy', href: 'https://www.dirkkoy.com/' }] },
      { label: 'Team', items: [{ text: 'Taylor Kovacevic', href: 'https://taylorkovacevic.ch/' }] },
      { label: 'Tool', items: [{ text: 'Cinema 4D', href: 'https://www.maxon.net/en/cinema-4d' }] },
      { label: 'Role', items: [{ text: '3D Modeling and Animation' }] },
      { label: 'Year', items: [{ text: '2024' }] },
    ],
  },
]

export const playthings: string[] = [
  '/pictures/playthings/Timeline 17.mp4',
  '/pictures/playthings/Timeline 18.mp4',
  '/pictures/playthings/Timeline 19.mp4',
  '/pictures/playthings/Timeline 20.mp4',
  '/pictures/playthings/Timeline 8.mp4',
]

/** Poster frame that sits next to every encoded clip (same name, .jpg). */
export const posterFor = (src: string) => src.replace(/\.mp4$/, '.jpg')
