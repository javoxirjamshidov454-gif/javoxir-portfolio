// Technology stack, grouped by category.
//
// LEVEL — set honestly for each item:
//   'learning'   → currently studying and practising
//   'familiar'   → used in own projects
//   'proficient' → used confidently in everyday work
//
// ICON — either `logo` (official brand mark from simple-icons, CC0)
//        or `glyph` (neutral line icon for concepts / unavailable logos).
// Names stay in English; short descriptions are translated in src/i18n/locales (tech.items.<id>).

import {
  siHtml5,
  siCss,
  siJavascript,
  siVuedotjs,
  siSwiper,
  siGit,
  siGithub,
  siVite,
  siNpm,
  siThreedotjs,
  siGsap,
  siTailwindcss,
  siTypescript
} from 'simple-icons'

export const LEVELS = ['learning', 'familiar', 'proficient']

export const techStack = [
  {
    id: 'frontend',
    items: [
      { id: 'html', name: 'HTML5', logo: siHtml5, level: 'familiar' },
      { id: 'css', name: 'CSS3', logo: siCss, level: 'familiar' },
      { id: 'javascript', name: 'JavaScript', logo: siJavascript, level: 'familiar' },
      { id: 'vue', name: 'Vue.js', logo: siVuedotjs, level: 'familiar' },
      { id: 'swiper', name: 'Swiper.js', logo: siSwiper, level: 'familiar' },
      { id: 'responsive', name: 'Responsive Web Design', glyph: 'responsive', level: 'familiar' }
    ]
  },
  {
    id: 'tools',
    items: [
      { id: 'git', name: 'Git', logo: siGit, level: 'familiar' },
      { id: 'github', name: 'GitHub', logo: siGithub, level: 'familiar' },
      // The VS Code logo is not distributed by simple-icons (trademark) → neutral editor glyph
      { id: 'vscode', name: 'VS Code', glyph: 'editor', level: 'familiar' },
      { id: 'vite', name: 'Vite', logo: siVite, level: 'familiar' },
      { id: 'npm', name: 'npm', logo: siNpm, level: 'familiar' }
    ]
  },
  {
    id: 'additional',
    items: [
      { id: 'three', name: 'Three.js', logo: siThreedotjs, level: 'learning' },
      { id: 'gsap', name: 'GSAP', logo: siGsap, level: 'learning' },
      { id: 'tailwind', name: 'Tailwind CSS', logo: siTailwindcss, level: 'learning' },
      { id: 'typescript', name: 'TypeScript', logo: siTypescript, level: 'learning' }
    ]
  }
]
