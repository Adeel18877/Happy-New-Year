 /* ============================================
   Shared interactive behaviour for all pages
   ============================================ */

// inject the animated background blobs on every page
document.addEventListener('DOMContentLoaded', () => {
  const blobs = document.createElement('div');
  blobs.className = 'blobs';
  blobs.innerHTML = '<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><div class="blob b4"></div>';
  document.body.prepend(blobs);
});

// rainbow-ish colorful confetti, reusable everywhere
function confettiBurst(count = 60) {
  const colors = ['#FF7676', '#E63950', '#FFC94D', '#FFD3D3', '#B185DB', '#4ECDC4', '#6EC6FF'];
  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    c.style.width = (6 + Math.random() * 5) + 'px';
    c.style.height = (10 + Math.random() * 8) + 'px';
    c.style.animationDuration = (2.2 + Math.random() * 2) + 's';
    c.style.animationDelay = (Math.random() * 0.4) + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}

// cursor / touch heart trail — light-touch, throttled so it doesn't spam
(function setupHeartTrail() {
  const hearts = ['💗', '💖', '🩷', '✨'];
  let last = 0;
  function drop(x, y) {
    const now = Date.now();
    if (now - last < 120) return; // throttle
    last = now;
    const el = document.createElement('div');
    el.className = 'trail-heart';
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }
  window.addEventListener('mousemove', (e) => drop(e.clientX, e.clientY));
  window.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    if (t) drop(t.clientX, t.clientY);
  }, { passive: true });
})();

// simple typewriter effect helper: typewrite('#selector', 'text', speedMs)
function typewrite(selector, text, speed = 45) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(timer);
  }, speed);
}