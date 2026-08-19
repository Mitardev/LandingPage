const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const motionStyle = document.createElement('style');

motionStyle.textContent = `
  :root {
    --camouflage-base: #0b0c10;
    --camouflage-dark: #101218;
    --camouflage-mid: #151821;
    --camouflage-light: #1b1e28;
  }

  body {
    background-color: var(--camouflage-base);
    background-image:
      radial-gradient(
        ellipse 44% 28% at 8% 12%,
        #1b1e28 0%,
        transparent 70%
      ),
      radial-gradient(
        ellipse 38% 30% at 92% 18%,
        #151821 0%,
        transparent 72%
      ),
      radial-gradient(
        ellipse 46% 32% at 72% 58%,
        #191c25 0%,
        transparent 70%
      ),
      radial-gradient(
        ellipse 42% 30% at 20% 82%,
        #141720 0%,
        transparent 72%
      ),
      linear-gradient(
        135deg,
        #090a0e 0%,
        #12141b 52%,
        #0a0b0f 100%
      );
    background-attachment: fixed;
  }

  body::before {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: -2;
    opacity: 0.12;
    background:
      radial-gradient(
        ellipse at 30% 35%,
        transparent 0 22%,
        #343846 23% 24%,
        transparent 25% 42%
      ),
      radial-gradient(
        ellipse at 75% 70%,
        transparent 0 25%,
        #303440 26% 27%,
        transparent 28% 46%
      );
    mix-blend-mode: soft-light;
  }

  .hero {
    isolation: isolate;
  }

  .hero::after {
    content: '';
    position: absolute;
    width: 180px;
    height: 180px;
    right: 3%;
    bottom: 10%;
    border-radius: 50%;
    filter: blur(2px);
    pointer-events: none;
    z-index: -1;
    opacity: 0.7;
    background: radial-gradient(
      circle,
      #ff5c8a44,
      transparent 68%
    );
    animation: metaFloat 7s ease-in-out infinite reverse;
  }

  .hero-art::before {
    content: '';
    position: absolute;
    width: 120px;
    height: 120px;
    left: 8%;
    top: 8%;
    border-radius: 35% 65% 62% 38%;
    background: #ffcf5638;
    animation: metaOrbit 12s ease-in-out infinite;
  }

  .art-card-main {
    animation: metaCardFloat 6s cubic-bezier(.45, .05, .55, .95) infinite;
  }

  .art-card-back {
    animation: metaBackFloat 8s cubic-bezier(.45, .05, .55, .95) infinite;
  }

  .floating-tag {
    animation: metaTagFloat 5s ease-in-out infinite;
  }

  .project-visual::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      115deg,
      transparent 25%,
      #ffffff55 45%,
      transparent 64%
    );
    transform: translateX(-120%);
    transition: transform 0.8s ease;
    pointer-events: none;
  }

  .project:hover .project-visual::before {
    transform: translateX(120%);
  }

  .button-primary,
  .nav-cta {
    transition:
      transform 0.3s cubic-bezier(.2, .8, .2, 1),
      box-shadow 0.3s ease;
  }

  .button-primary:hover,
  .nav-cta:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 28px #ff5c8a35;
  }

  .cursor-glow {
    position: fixed;
    z-index: 9999;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    pointer-events: none;
    opacity: 0;
    filter: blur(28px);
    background: radial-gradient(
      circle,
      #7b3cffaa 0%,
      #5d2df255 36%,
      transparent 72%
    );
    transform: translate3d(-50%, -50%, 0);
    transition: opacity 0.25s ease;
    will-change: left, top;
  }

  @keyframes metaFloat {
    0%,
    100% {
      transform: translate3d(0, 0, 0) scale(1);
    }

    50% {
      transform: translate3d(24px, -22px, 0) scale(1.12);
    }
  }

  @keyframes metaOrbit {
    0%,
    100% {
      transform: translate(0, 0) rotate(0deg);
      border-radius: 35% 65% 62% 38%;
    }

    50% {
      transform: translate(34px, 26px) rotate(90deg);
      border-radius: 62% 38% 35% 65%;
    }
  }

  @keyframes metaCardFloat {
    0%,
    100% {
      transform: rotate(8deg) translate3d(0, 0, 0);
    }

    50% {
      transform: rotate(3deg) translate3d(-8px, -18px, 0);
    }
  }

  @keyframes metaBackFloat {
    0%,
    100% {
      transform: rotate(-8deg) translate3d(0, 0, 0);
    }

    50% {
      transform: rotate(-13deg) translate3d(13px, 18px, 0);
    }
  }

  @keyframes metaTagFloat {
    0%,
    100% {
      transform: rotate(-7deg) translateY(0);
    }

    50% {
      transform: rotate(-3deg) translateY(-14px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

document.head.appendChild(motionStyle);

// One soft purple glow follows the pointer.
// The browser's normal cursor remains visible.
const cursorGlow = document.createElement('div');

cursorGlow.className = 'cursor-glow';
cursorGlow.setAttribute('aria-hidden', 'true');

document.body.appendChild(cursorGlow);

window.addEventListener('pointermove', event => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
  cursorGlow.style.opacity = '0.5';
});

window.addEventListener('pointerleave', () => {
  cursorGlow.style.opacity = '0';
});