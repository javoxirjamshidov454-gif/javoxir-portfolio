import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Self-hosted fonts (no third-party requests). unicode-range ensures only the
// subsets a page actually uses are downloaded.
import '@fontsource-variable/inter'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource/jetbrains-mono/400.css'

import './styles/main.css'

createApp(App).use(router).mount('#app')

// The app started — remove the start-up error helper from index.html
document.getElementById('boot-error')?.remove()
