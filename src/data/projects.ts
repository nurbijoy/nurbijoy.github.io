export type ProjectCategory = 'Reference' | 'Education' | 'Security' | 'Productivity' | 'Business' | 'Tools'
export type ProjectStatus = 'Live' | 'Available' | 'In development' | 'Research prototype' | 'Archived'
export type ProjectPlatform = 'Android' | 'Web' | 'Windows'

export interface CaseStudy {
  problem: string
  approach: string
  learned?: string
}

export interface ProjectDownload {
  href: string
  label: string
  version: string
  size: string
  requirements?: string
}

export interface Project {
  id: string
  title: string
  blurb: string
  category: ProjectCategory
  year: number
  stack: string[]
  platforms: ProjectPlatform[]
  highlights: string[]
  status: ProjectStatus
  icon: string
  image?: string
  imageAlt?: string
  cover: { accent: string; label: string; headline: string; detail: string; motif: 'law' | 'study' | 'dictionary' | 'archive' | 'bank' | 'controls' | 'anchor' | 'memory' | 'vocab' | 'scan' | 'ledger' | 'pdf' }
  /** Only public repositories belong here. */
  repo?: string
  live?: string
  download?: ProjectDownload
  availability?: string
  case: CaseStudy
  featured?: boolean
}

/** Product details and release provenance: docs/projects.md. */
export const projects: Project[] = [
  {
    id: 'kanun-bangladesh', title: 'Kanun Bangladesh', category: 'Reference', year: 2026,
    blurb: 'Bangladesh’s laws in one fully offline, Bangla-first Android app. A focused reference for reading, searching and returning to the provisions that matter.',
    platforms: ['Android'], status: 'In development', stack: ['Kotlin', 'Jetpack Compose', 'SQLite FTS4'],
    highlights: ['697 laws and 27,509 sections, available offline', 'Full-text search, chapters and amendment filters', 'Favourite sections, pin laws and resume reading'],
    icon: '/projects/kanun-bangladesh-icon.svg',
    cover: { accent: '#32a882', label: 'LAW, WITHIN REACH', headline: 'Know the law.', detail: 'বাংলাদেশের আইন, সহজে।', motif: 'law' },
    availability: 'Android release not yet published.', featured: true,
    case: {
      problem: 'Looking up a law should lead straight to the relevant provision, with a reading experience that works on a phone and without an internet connection.',
      approach: 'A bundled library of 697 laws and 27,509 sections pairs full-text search with chapter navigation, amendment filters, favourites and reading progress.',
    },
  },
  {
    id: 'iba-coach', title: 'IBA Coach', category: 'Education', year: 2026,
    blurb: 'A practice and mock-test platform for IBA BBA and MBA admission, with progress that follows you between web and Android.',
    platforms: ['Android', 'Web'], status: 'Available', stack: ['React', 'FastAPI', 'Kotlin', 'MySQL'],
    highlights: ['Subject practice, past papers and timed mock tests', 'Spaced vocabulary reviews and rated leaderboards', 'Study analytics and personalised AI coaching'],
    icon: '/projects/iba-coach-icon.svg', image: '/projects/iba-coach-home.webp', imageAlt: 'IBA Coach study dashboard in its dark theme',
    cover: { accent: '#5d9bdb', label: 'PREPARE WITH PURPOSE', headline: 'Practice. Review. Grow.', detail: 'Your next session starts here.', motif: 'study' },
    download: { href: '/downloads/iba-coach-0.1.5.apk', label: 'Download APK', version: 'v0.1.5', size: '12.7 MB' },
    case: {
      problem: 'Scattered study material makes it difficult to build a routine or see which topics need more work before an admission test.',
      approach: 'A shared question bank, autosaved timed tests, spaced vocabulary reviews and study analytics bring preparation together across the web and a native Android app.',
    },
  },
  {
    id: 'bangla-dictionary', title: 'Bangla Dictionary', category: 'Reference', year: 2026,
    blurb: 'An offline English–Bangla dictionary with tools to turn everyday lookups into lasting vocabulary.',
    platforms: ['Android'], status: 'Available', stack: ['Kotlin', 'Jetpack Compose', 'Room'],
    highlights: ['English/Bangla search, pronunciation and suggestions', 'CEFR levels, GRE and academic word lists', 'Spaced-repetition flashcards, quizzes and streaks'],
    icon: '/projects/bangla-dictionary-icon.svg',
    cover: { accent: '#dc7050', label: 'WORDS, WITHOUT FRICTION', headline: 'A word away.', detail: 'বাংলা ↔ English', motif: 'dictionary' },
    download: { href: '/downloads/bangla-dictionary-2.0.0.apk', label: 'Download APK', version: 'v2.0.0', size: '25.0 MB' },
    case: {
      problem: 'A dictionary should answer a quick question without a connection, then make it easy to remember the word for next time.',
      approach: 'Offline English–Bangla search is paired with pronunciation, curated word lists and spaced-repetition practice through flashcards and quizzes.',
    },
  },
  {
    id: 'buet-infosec-archive', title: 'BUET InfoSec Archive', category: 'Security', year: 2026,
    blurb: 'A searchable archive of Information Security exam papers, worked answers and revision topics, available offline on Android.',
    platforms: ['Android', 'Web'], status: 'Available', stack: ['Kotlin', 'React', 'FastAPI', 'SQLite'],
    highlights: ['Past papers grouped by course, topic and exam type', 'Worked answers, bookmarks and practice progress', 'Offline Android archive and PDF export on web'],
    icon: '/projects/buet-infosec-archive-icon.svg',
    cover: { accent: '#c86b5c', label: 'THE KNOWLEDGE ARCHIVE', headline: 'Keep knowledge close.', detail: 'Information security · Past papers · Revision', motif: 'archive' },
    download: { href: '/downloads/buet-infosec-archive-1.0.0.apk', label: 'Download APK', version: 'v1.0.0', size: '2.2 MB' },
    case: {
      problem: 'Scanned exam papers are difficult to search and revise. Useful questions need their course context, topics and worked answers close at hand.',
      approach: 'A structured, transcribed archive preserves paper context and adds topic tags, worked answers and revision progress. An Android snapshot supports offline study; the web workspace provides selectable-text PDF export.',
    },
  },
  {
    id: 'central-bank-prep', title: 'Central Bank Prep', category: 'Education', year: 2026,
    blurb: 'An offline study companion for Bangladesh Bank viva preparation, with question banks, real interview stories and personal revision tracking.',
    platforms: ['Android', 'Web'], status: 'In development', stack: ['Java', 'SQLite', 'React', 'FastAPI'],
    highlights: ['485 questions across 13 subjects', '26 viva experiences and 301 interview questions', 'Offline notes, mastery tracking and backups'],
    icon: '/projects/central-bank-prep-icon.png',
    cover: { accent: '#4fae91', label: 'A MORE FOCUSED PREPARATION', headline: 'Ready for the next step.', detail: 'Revise. Rehearse. Walk in prepared.', motif: 'bank' },
    availability: 'Android release not yet published.',
    case: {
      problem: 'Viva preparation combines broad subject revision with practical interview rehearsal. Both need a place in the same study routine.',
      approach: 'A preparation-only SQLite snapshot brings question banks and real viva experiences offline, with personal notes, mastery tracking and backup/restore kept separate from the study content.',
    },
  },
  {
    id: 'quick-control', title: 'Quick Control', category: 'Tools', year: 2026,
    blurb: 'Everyday device controls, one tap away, without wearing out your phone’s buttons.',
    platforms: ['Android'], status: 'Available', stack: ['Kotlin', 'Jetpack Compose', 'Material 3'],
    highlights: ['Screen lock, power menu, screenshots and flashlight', 'Volume, brightness and screen-timeout controls', 'Quick Settings tiles, widgets and notification deck'],
    icon: '/projects/quick-control-icon.svg',
    cover: { accent: '#53c6bb', label: 'LESS REACHING. MORE DOING.', headline: 'Within a tap.', detail: 'Small controls. Everyday convenience.', motif: 'controls' },
    download: { href: '/downloads/quick-control-1.1.0.apk', label: 'Download APK', version: 'v1.1.0', size: '1.3 MB' },
    case: {
      problem: 'Frequently used phone actions should be accessible without repeated settings navigation or relying on physical buttons.',
      approach: 'Native controls for power, screenshots, flashlight, volume and brightness are available through Quick Settings tiles, widgets and an optional notification deck.',
    },
  },
  {
    id: 'anchorage', title: 'Anchorage', category: 'Tools', year: 2026,
    blurb: 'A native Android file manager for local files, connected storage and a private vault.',
    platforms: ['Android'], status: 'In development', stack: ['Kotlin', 'Jetpack Compose', 'Room', 'WorkManager'],
    highlights: ['Local, cloud and network storage in one interface', 'Archive tools, duplicate finder and built-in viewers', 'Encrypted vault with PIN/password and biometrics'],
    icon: '/projects/anchorage-icon.svg',
    cover: { accent: '#6d9ede', label: 'A HOME FOR YOUR FILES', headline: 'Everything in its place.', detail: 'Explore. Organise. Settle in.', motif: 'anchor' },
    availability: 'Android release not yet published.',
    case: {
      problem: 'Files spread across local, cloud and network storage need clear navigation, useful tools and a protected space for private content.',
      approach: 'A native Android file manager brings storage sources, archive utilities, duplicate finding and built-in viewers together, with an encrypted vault protected by credentials and biometrics.',
    },
  },
  {
    id: 'memory-lab', title: 'Memory Lab', category: 'Productivity', year: 2026,
    blurb: 'An editorial design studio for turning photographs and stories into custom magazines, photo books and memoirs.',
    platforms: ['Web'], status: 'In development', stack: ['React', 'TypeScript', 'FastAPI', 'ReportLab'],
    highlights: ['80 editable layouts for life’s occasions', 'Drag, crop and style pages on a zoomable canvas', 'Print-ready PDFs with bleed and vector typography'],
    icon: '/projects/memory-lab-icon.svg',
    cover: { accent: '#ba94cb', label: 'MAKE ROOM FOR MEMORIES', headline: 'Give moments a page.', detail: 'Magazines. Photo books. Your story.', motif: 'memory' },
    availability: 'Public web release not yet published.',
    case: {
      problem: 'Personal stories deserve more flexibility than a static template allows, and a design needs to hold up when it leaves the screen for print.',
      approach: 'Editable multi-page layouts sit on a physically measured scene graph. Canvas and PDF rendering share a layout contract so crops, typography and print bleed stay consistent through export.',
    },
  },
  {
    id: 'vocab-champion', title: 'Vocab Champion', category: 'Education', year: 2026,
    blurb: 'Build a lasting vocabulary through focused review, quizzes and a little friendly competition.',
    platforms: ['Android'], status: 'In development', stack: ['Kotlin', 'Jetpack Compose', 'FastAPI'],
    highlights: ['Vocabulary collections and mastery-based review', 'Quizzes, friend challenges and rankings', 'Shared Circles for learning together'],
    icon: '/projects/vocab-champion-icon.svg', image: '/projects/vocab-champion-design.png', imageAlt: 'Vocab Champion interface design preview',
    cover: { accent: '#b8bf76', label: 'ONE WORD STRONGER', headline: 'Make words stick.', detail: 'Learn a little. Remember more.', motif: 'vocab' },
    availability: 'Android release not yet published.',
    case: {
      problem: 'Looking up a word is easy; remembering it is the difficult part. Consistent review and shared motivation help close that gap.',
      approach: 'Vocabulary collections and mastery-based practice are paired with quizzes, friend challenges and shared learning Circles.',
    },
  },
  {
    id: 'prep-arena', title: 'Prep Arena', category: 'Education', year: 2026,
    blurb: 'Turn exam papers into a personal question bank, with on-device Bangla and English OCR and timed practice.',
    platforms: ['Android'], status: 'In development', stack: ['Kotlin', 'Room', 'ONNX Runtime'],
    highlights: ['Extract questions from PDFs and photos offline', 'Review questions alongside the original source', 'Timed exams and subject performance reports'],
    icon: '/projects/prep-arena-icon.svg',
    cover: { accent: '#dba35b', label: 'FROM PAPER TO PRACTICE', headline: 'Your papers. Your arena.', detail: 'Scan → Review → Practise', motif: 'scan' },
    availability: 'Android release not yet published.',
    case: {
      problem: 'Past papers are valuable practice material, but a PDF or photo alone cannot provide a searchable question bank or a timed exam.',
      approach: 'On-device Bangla and English OCR extracts questions from source documents. A review step keeps the original context close before questions enter timed practice and performance reports.',
    },
  },
  {
    id: 'dokan-hisab', title: 'Dokan Hisab', category: 'Business', year: 2026,
    blurb: 'A grocery counter and back office for sales, stock and the everyday accounts of a Bangladeshi shop.',
    platforms: ['Web'], status: 'In development', stack: ['React', 'TypeScript', 'FastAPI'],
    highlights: ['Grocery checkout and inventory management', 'Khata, customer dues and ledger accounts', 'Local shop service with cloud synchronisation'],
    icon: '/projects/dokan-hisab-icon.svg',
    cover: { accent: '#dbb367', label: 'THE EVERYDAY SHOP COMPANION', headline: 'Every taka accounted for.', detail: 'বিক্রি · মজুত · বাকি · হিসাব', motif: 'ledger' },
    availability: 'Public web release not yet published.',
    case: {
      problem: 'A small shop needs the counter, stock room and credit ledger to agree, without making everyday bookkeeping a separate job.',
      approach: 'Checkout, inventory and khata accounts share one shop workspace, backed by a local service with cloud synchronisation. The app is still in development.',
    },
  },
  {
    id: 'lite-pdf', title: 'Lite PDF', category: 'Tools', year: 2026,
    blurb: 'A fast, private Windows reader for PDFs and scans, with on-device text recognition and annotations.',
    platforms: ['Windows'], status: 'Available', stack: ['C#', '.NET 10', 'WPF', 'PDFium'],
    highlights: ['Tabbed PDF reading and document search', 'On-device OCR, highlights and notes', 'Export documents to editable Word files'],
    icon: '/projects/lite-pdf-icon.png', image: '/projects/lite-pdf-cover.png', imageAlt: 'Original Lite PDF artwork with its blue page logo',
    cover: { accent: '#74a2f0', label: 'LIGHT ON FRICTION', headline: 'Read. Mark. Move on.', detail: 'Your documents stay on your device.', motif: 'pdf' },
    repo: 'LitePDF',
    download: { href: 'https://github.com/nurbijoy/LitePDF/releases/download/v1.1.0/LitePDF-1.1.0-setup.exe', label: 'Download for Windows', version: 'v1.1.0', size: '58.1 MB' },
    case: {
      problem: 'Reading a scanned document should not require uploading it to another service just to search or copy its text.',
      approach: 'A native Windows PDF reader combines tabbed reading, PDFium rendering, on-device OCR and standard annotations, with editable Word export for the next step in a document workflow.',
    },
  },
]

export const projectCategories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))] as const
