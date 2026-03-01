export function setupShuffleText() {
  const words = ['Reusable', 'Reproducible', 'Scalable', 'Heterogenous', 'Modular', 'Researcher-friendly']
  let currentWordIndex = 0
  const typeSpeed = 80 // ms per character
  const deleteSpeed = 50 // ms per character
  const delayBetweenWords = 1000 // ms between words

  function startShuffle() {
    const spans = document.querySelectorAll('.VPHero .name')
    
    if (spans.length === 0) {
      setTimeout(startShuffle, 100)
      return
    }

    const heroName = Array.from(spans).find(el => el.classList.contains('clip'))
    
    if (!heroName) {
      return
    }
    
    function typeWord() {
      const word = words[currentWordIndex]
      let charIndex = 0

      function type() {
        if (charIndex < word.length) {
          heroName.textContent = word.substring(0, charIndex + 1)
          charIndex++
          setTimeout(type, typeSpeed)
        } else {
          // Word is fully typed, wait then delete
          setTimeout(deleteWord, delayBetweenWords)
        }
      }

      function deleteWord() {
        if (charIndex > 0) {
          charIndex--
          heroName.textContent = word.substring(0, charIndex) || '\u00A0'
          setTimeout(deleteWord, deleteSpeed)
        } else {
          // Move to next word
          currentWordIndex = (currentWordIndex + 1) % words.length
          setTimeout(typeWord, delayBetweenWords)
        }
      }

      type()
    }

    typeWord()
  }

  startShuffle()
}

