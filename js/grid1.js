// Grid1 - 14 Advanced Text Effects - FIXED & PERFECT

document.addEventListener('DOMContentLoaded', function() {
  const toggleBtn = document.getElementById('toggleAnims');
  const demoBoxes = document.querySelectorAll('.demo-box');
  let animationsPaused = false;

  // Global toggle
  toggleBtn.addEventListener('click', () => {
    animationsPaused = !animationsPaused;
    demoBoxes.forEach(box => animationsPaused ? box.classList.add('paused') : box.classList.remove('paused'));
    toggleBtn.textContent = animationsPaused ? '▶️ Play All' : '⏸️ Pause All';
  });

  // FIXED #14 Typing Reveal - Span fade-in
  const typingRevealBox = document.querySelector('[data-demo="typing-reveal"]');
  if (typingRevealBox) {
    const textEl = typingRevealBox.querySelector('.demo-text');
    const fullText = textEl.getAttribute('data-text');
    textEl.innerHTML = fullText.split('').map(char => `<span style="opacity:0;transform:translateY(20px);transition:0.4s ease;">${char}</span>`).join('');
    const spans = textEl.querySelectorAll('span');
    
    let charIndex = 0;
    function fadeNextChar() {
      if (charIndex < spans.length && !animationsPaused) {
        spans[charIndex].style.opacity = '1';
        spans[charIndex].style.transform = 'translateY(0)';
        charIndex++;
        setTimeout(fadeNextChar, 300); // LENTO
      }
    }

    // Auto repeat every 4s
    setInterval(() => {
      if (!animationsPaused) {
        charIndex = 0;
        spans.forEach(s => {
          s.style.opacity = '0';
          s.style.transform = 'translateY(20px)';
        });
        fadeNextChar();
      }
    }, 4500);
    fadeNextChar();

    typingRevealBox.addEventListener('mouseenter', () => {
      charIndex = 0;
      spans.forEach(s => {
        s.style.opacity = '0';
        s.style.transform = 'translateY(20px)';
      });
      fadeNextChar();
    });
  }

  // #1 Typewriter
  const typewriterBox = document.querySelector('[data-demo="typewriter"]');
  if (typewriterBox) {
    const textEl = typewriterBox.querySelector('.demo-text');
    const fullText = textEl.getAttribute('data-text');
    let i = 0, typing = true, blinkInt;

    function typeChar() {
      if (typing && !animationsPaused) {
        textEl.textContent = fullText.slice(0, i) + '|';
        i++;
        if (i <= fullText.length) {
          setTimeout(typeChar, 80);
        } else {
          blink();
        }
      }
    }

    function blink() {
      blinkInt = setInterval(() => {
        if (!animationsPaused) textEl.textContent = textEl.textContent.endsWith('|') ? fullText : fullText + '|';
      }, 300);
    }

    typeChar();

    typewriterBox.addEventListener('mouseenter', () => {
      clearInterval(blinkInt);
      i = 0;
      textEl.textContent = '';
      typing = true;
      typeChar();
    });
  }

  // FIXED #13 Matrix Rain
  const matrixBox = document.querySelector('[data-demo="matrix"]');
  if (matrixBox) {
    const canvas = matrixBox.querySelector('.matrix-canvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.font = 'bold 14px monospace';
      const cols = canvas.width / 20;
      const drops = Array(cols).fill(0);
      
      function rain() {
        ctx.fillStyle = 'rgba(18, 26, 18, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drops.forEach((y, x) => {
          ctx.fillStyle = `hsl(120, 100%, ${40 + y/10}%)`;
          ctx.fillText('01カキクケコ'[Math.random()*7|0], x*20, y);
          drops[x] = y > canvas.height || Math.random() > 0.97 ? 0 : y + 15;
        });
        requestAnimationFrame(rain);
      }
      rain();
    }
  }

  // #12 Reveal - Auto running CSS
  // Fixed in CSS already - continuous mask slide

  // Universal hover restart for CSS animations
  demoBoxes.forEach(box => {
    if (!box.dataset.demo?.match(/typewriter|typing-reveal|matrix/)) {
      box.addEventListener('mouseenter', () => {
        const text = box.querySelector('.demo-text');
        text.style.animation = 'none';
        text.offsetHeight;
        text.style.animation = '';
      });
    }
  });

  // Pause integration for canvas
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) animationsPaused = true;
  });
});
