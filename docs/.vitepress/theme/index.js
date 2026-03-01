// .vitepress/theme/index.js
// Extends the default VitePress theme with SHOWME.how branding

import DefaultTheme from 'vitepress/theme'
import './custom.css'
import { setupShuffleText } from './composables/useShuffleText'

export default {
  extends: DefaultTheme,
  enhanceApp({ router }) {
    if (typeof window !== 'undefined') {
      // Initial setup
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupShuffleText)
      } else {
        setupShuffleText()
      }
      
      // Restart animation on route change to home
      router.onAfterRouteChanged = (to) => {
        if (to === '/' || to === '/showmehow/') {
          setupShuffleText()
        }
      }
    }
  }
}
