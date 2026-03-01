// .vitepress/theme/index.js
// Extends the default VitePress theme with SHOWME.how branding

import DefaultTheme from 'vitepress/theme'
import './custom.css'
import { setupShuffleText } from './composables/useShuffleText'

// Initialize shuffle text on page load
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupShuffleText)
  } else {
    setupShuffleText()
  }
}

export default {
  extends: DefaultTheme
}
