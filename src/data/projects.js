// ============================================================================
// PROJECTS — the only file to edit when adding or updating a project.
// Cards, filters, counts, the home carousel, detail pages and the live preview
// modal are all generated from this list.
//
//   slug          URL id → /projects/<slug>  (lowercase, unique)
//   title         Project name
//   description   { uz, ru, en } — one sentence
//   features      { uz: [], ru: [], en: [] } — optional bullet points
//   image         Preview image in /public, e.g. '/images/projects/autolab/preview.webp'
//                 ('' → typographic placeholder). `npm run capture-previews`
//                 creates real screenshots of every liveUrl.
//   liveUrl       Deployed website (https://…). '' → "Preview not available yet"
//   repoUrl       GitHub repository (https://github.com/…). '' → button disabled
//   technologies  Tech used, shown as tags
//   categories    Any of: 'web' | 'vue' | 'javascript' | '3d' | 'ai' | 'other'
//   featured      true → shown in the home carousel
//   status        optional: 'live' | 'in-progress' | 'concept'
//   year          optional number
//   coverTone     'light' | 'dark' — placeholder style when there is no image
//   embed         optional: false → never try to show the site inside the modal
//                 (otherwise decided automatically, see scripts/check-previews.mjs)
//
// Local demos live in public/demos/<name>/ (use demo('<name>')).
//
// Never put a URL here that you have not opened yourself and seen working.
// ============================================================================

const base = import.meta.env ? import.meta.env.BASE_URL : '/'
const demo = (name) => `${base}demos/${name}/index.html`
const shot = (name) => `/images/projects/${name}/preview.webp`
const repo = (name) => `https://github.com/javoxirjamshidov454-gif/${name}`

export const projectCategories = ['all', 'web', 'vue', 'javascript', '3d', 'ai', 'other']

export const projects = [
  {
    slug: 'autolab',
    title: 'AutoLab Uzbekistan',
    description: {
      uz: 'O‘zbekistonda mashhur o‘nta Chevrolet modeli haqida interaktiv 3D o‘quv sayti.',
      ru: 'Интерактивный 3D-сайт о десяти популярных в Узбекистане моделях Chevrolet.',
      en: 'Interactive 3D learning site about ten Chevrolet models popular in Uzbekistan.'
    },
    features: {
      uz: ['Katalog, qidiruv va filtrlar', '3D’da qismlarni tanlash', 'Ikki til va ikki mavzu'],
      ru: ['Каталог, поиск и фильтры', 'Выбор деталей в 3D', 'Два языка и две темы'],
      en: ['Catalog, search and filters', 'Part selection in 3D', 'Two languages and two themes']
    },
    image: shot('autolab'),
    liveUrl: demo('autolab'),
    repoUrl: repo('3D-u-auto-project'),
    technologies: ['Vue 3', 'Three.js', 'Vue Router', 'Vite', 'CSS3'],
    categories: ['web', 'vue', 'javascript', '3d'],
    featured: true,
    status: '',
    year: null,
    coverTone: 'dark'
  },
  {
    slug: 'goal-academy',
    title: 'Goal Academy',
    description: {
      uz: 'O‘quv markazi sayti: kurslar, ustozlar, filtrli galereya va ariza formasi namunasi.',
      ru: 'Сайт учебного центра: курсы, преподаватели, галерея с фильтрами и пример формы заявки.',
      en: 'Learning center site: courses, teachers, a filterable gallery and a sample application form.'
    },
    features: {
      uz: ['Kurslar va ustozlar', 'Filtrli galereya'],
      ru: ['Курсы и преподаватели', 'Галерея с фильтрами'],
      en: ['Courses and teachers', 'Filterable gallery']
    },
    image: shot('goal-academy'),
    liveUrl: demo('goal-academy'),
    repoUrl: repo('goal-academy'),
    technologies: ['Vue 3', 'JavaScript', 'CSS3'],
    categories: ['web', 'vue', 'javascript'],
    featured: true,
    status: '',
    year: null,
    coverTone: 'light'
  },
  {
    slug: 'vue-cinema',
    title: 'Vue Cinema',
    description: {
      uz: 'Filmlar katalogi sahifasining turli ekranlarga moslashgan verstkasi.',
      ru: 'Адаптивная вёрстка страницы каталога фильмов.',
      en: 'Responsive layout of a movie catalog page.'
    },
    features: {
      uz: ['Moslashuvchan verstka'],
      ru: ['Адаптивная вёрстка'],
      en: ['Responsive layout']
    },
    image: shot('vue-cinema'),
    liveUrl: demo('vue-cinema'),
    repoUrl: repo('VUE-CINEMA.'),
    technologies: ['HTML5', 'CSS3'],
    categories: ['web'],
    featured: true,
    status: '',
    year: null,
    coverTone: 'dark'
  },
  {
    slug: 'business-landing',
    title: 'Business Landing',
    description: {
      uz: 'Xalqaro biznes xizmatlari mavzusidagi moslashuvchan landing sahifa.',
      ru: 'Адаптивный лендинг на тему международных бизнес-услуг.',
      en: 'Responsive landing page about international business services.'
    },
    features: {
      uz: ['Moslashuvchan verstka'],
      ru: ['Адаптивная вёрстка'],
      en: ['Responsive layout']
    },
    image: shot('business-landing'),
    liveUrl: demo('business-landing'),
    repoUrl: repo('vue-cinema'),
    technologies: ['HTML5', 'CSS3'],
    categories: ['web'],
    featured: true,
    status: '',
    year: null,
    coverTone: 'light'
  },
  {
    slug: 'vue-chat',
    title: 'Vue Chat',
    description: {
      uz: 'Ikki foydalanuvchi o‘rtasida matn va rasm yuborishni ko‘rsatuvchi demo.',
      ru: 'Демо обмена текстом и изображениями между двумя пользователями.',
      en: 'Demo of sending text and images between two users.'
    },
    features: {
      uz: ['Matnli xabarlar', 'Rasm yuborish'],
      ru: ['Текстовые сообщения', 'Отправка изображений'],
      en: ['Text messages', 'Image sending']
    },
    image: shot('vue-chat'),
    liveUrl: demo('vue-chat'),
    repoUrl: repo('vue-chat'),
    technologies: ['Vue 3', 'JavaScript', 'CSS3'],
    categories: ['web', 'vue', 'javascript'],
    featured: true,
    status: '',
    year: null,
    coverTone: 'dark'
  },
  {
    slug: 'muammobor',
    title: 'MuammoBor',
    description: {
      uz: 'Foydalanuvchilarga muammolarni boshqarish va hal qilishda yordam beruvchi AI’ga asoslangan loyiha konsepsiyasi.',
      ru: 'Концепция проекта на основе ИИ, помогающая пользователям управлять проблемами и решать их.',
      en: 'AI-powered project concept designed to help users manage and solve problems.'
    },
    features: {
      uz: ['AI yordamida muammolarni boshqarish', 'Yechim topishda yordam'],
      ru: ['Управление проблемами с помощью ИИ', 'Помощь в поиске решений'],
      en: ['AI-assisted problem management', 'Help with finding solutions']
    },
    image: '',
    liveUrl: '', // TODO
    repoUrl: '', // TODO
    technologies: ['AI', 'Concept'], // TODO: add stack
    categories: ['ai'],
    featured: false,
    status: 'concept',
    year: null,
    coverTone: 'dark'
  },
  {
    slug: 'kontentusta-ai',
    title: 'KontentUsta AI',
    description: {
      uz: 'O‘quv markazlari uchun kontent yaratish va lidlarni boshqarishga yordam beruvchi SaaS konsepsiyasi.',
      ru: 'SaaS-концепция для учебных центров: помогает создавать контент и управлять лидами.',
      en: 'SaaS concept for educational centers, helping generate content and manage leads.'
    },
    features: {
      uz: ['O‘quv markazlari uchun kontent yaratish', 'Lidlarni boshqarish'],
      ru: ['Создание контента для учебных центров', 'Управление лидами'],
      en: ['Content generation for educational centers', 'Lead management']
    },
    image: '',
    liveUrl: '', // TODO
    repoUrl: '', // TODO
    technologies: ['AI', 'SaaS', 'Concept'], // TODO: add stack
    categories: ['ai'],
    featured: false,
    status: 'concept',
    year: null,
    coverTone: 'light'
  },
  {
    slug: 'davomat-tolov',
    title: 'Davomat va to‘lov nazorati',
    description: {
      uz: 'O‘quv markazida davomat va to‘lovlarni yuritish sayti konsepsiyasi.',
      ru: 'Концепция сайта для учёта посещаемости и оплат в учебном центре.',
      en: 'Concept of a site for tracking attendance and payments at a learning center.'
    },
    features: {
      uz: [],
      ru: [],
      en: []
    },
    image: '',
    liveUrl: '',
    repoUrl: '',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js'],
    categories: ['web', 'javascript'],
    featured: false,
    status: 'concept',
    year: null,
    coverTone: 'dark'
  },
  {
    slug: 'ai-service-bot',
    title: 'AI Service Bot',
    description: {
      uz: 'Xizmat ko‘rsatuvchi bizneslar uchun Telegram bot konsepsiyasi.',
      ru: 'Концепция Telegram-бота для сервисных компаний.',
      en: 'Concept of a Telegram bot for service businesses.'
    },
    features: {
      uz: [],
      ru: [],
      en: []
    },
    image: '',
    liveUrl: '',
    repoUrl: '',
    technologies: ['Node.js', 'Telegraf', 'OpenAI API', 'PostgreSQL'],
    categories: ['ai'],
    featured: false,
    status: 'concept',
    year: null,
    coverTone: 'light'
  },
  {
    slug: 'hujjatai',
    title: 'HujjatAI',
    description: {
      uz: 'Sun’iy intellekt yordamida hujjat tayyorlash platformasi konsepsiyasi.',
      ru: 'Концепция платформы для подготовки документов с помощью ИИ.',
      en: 'Concept of an AI-assisted document creation platform.'
    },
    features: {
      uz: [],
      ru: [],
      en: []
    },
    image: '',
    liveUrl: '',
    repoUrl: '',
    technologies: ['Vue 3', 'Node.js', 'Express'],
    categories: ['ai', 'vue'],
    featured: false,
    status: 'concept',
    year: null,
    coverTone: 'dark'
  }
]

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug)
export const featuredProjects = projects.filter((p) => p.featured)
