let animationTimeouts = []
let isAnimating = false

export function setupShuffleText() {
  // Clear any existing animation
  animationTimeouts.forEach(timeout => clearTimeout(timeout))
  animationTimeouts = []
  isAnimating = false

  const words = ['Reusable', 'Heterogenous', 'Scalable', 'Modular', 'Researcher-friendly']
  let currentWordIndex = 0
  const typeSpeed = 80 // ms per character
  const deleteSpeed = 50 // ms per character
  const delayBetweenWords = 1000 // ms between words

  function startShuffle() {
    const spans = document.querySelectorAll('.VPHero .name')
    
    if (spans.length === 0) {
      const timeout = setTimeout(startShuffle, 100)
      animationTimeouts.push(timeout)
      return
    }

    const heroName = Array.from(spans).find(el => el.classList.contains('clip'))
    
    if (!heroName || isAnimating) {
      return
    }
    
    isAnimating = true
    
    function typeWord() {
      const word = words[currentWordIndex]
      let charIndex = 0

      function type() {
        if (charIndex < word.length) {
          heroName.textContent = word.substring(0, charIndex + 1)
          charIndex++
          const timeout = setTimeout(type, typeSpeed)
          animationTimeouts.push(timeout)
        } else {
          // Word is fully typed, wait then delete
          const timeout = setTimeout(deleteWord, delayBetweenWords)
          animationTimeouts.push(timeout)
        }
      }

      function deleteWord() {
        if (charIndex > 0) {
          charIndex--
          heroName.textContent = word.substring(0, charIndex) || '\u00A0'
          const timeout = setTimeout(deleteWord, deleteSpeed)
          animationTimeouts.push(timeout)
        } else {
          // Move to next word
          currentWordIndex = (currentWordIndex + 1) % words.length
          const timeout = setTimeout(typeWord, delayBetweenWords)
          animationTimeouts.push(timeout)
        }
      }

      type()
    }

    typeWord()
  }

  startShuffle()
}

