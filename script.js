(() => {
  'use strict';
  const bird = document.getElementById('birby');
  const wish = document.getElementById('celebrate');
  const message = document.getElementById('bird-message');
  const container = document.getElementById('confetti');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const notes = [
    'birthday mail delivered. nailed it.',
    'hotpot counts as birthday cake, right?',
    'birby + minion say happy birthday!',
    'wishing you a very good next adventure.',
    'okay, a little more confetti.'
  ];
  let count = 0;
  let cleanup;
  function celebrate() {
    message.textContent = notes[count % notes.length];
    count += 1;
    container.replaceChildren();
    window.clearTimeout(cleanup);
    if (reducedMotion.matches) return;
    const colors = ['#df633f', '#f2c84d', '#315647', '#83aaa1', '#fff9e9'];
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 65; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.borderRadius = i % 3 === 0 ? '50%' : '1px';
      piece.style.setProperty('--duration', 2.1 + Math.random() * 1.5 + 's');
      piece.style.setProperty('--delay', Math.random() * 0.35 + 's');
      piece.style.setProperty('--drift', (Math.random() - 0.5) * 220 + 'px');
      piece.style.setProperty('--spin', (Math.random() - 0.5) * 1000 + 'deg');
      fragment.appendChild(piece);
    }
    container.appendChild(fragment);
    cleanup = window.setTimeout(() => container.replaceChildren(), 4300);
  }
  bird.addEventListener('click', celebrate);
  wish.addEventListener('click', () => {
    celebrate();
    wish.textContent = ['another wish? birby has plenty ♡', 'more confetti? of course ✦'][count % 2];
  });
})();