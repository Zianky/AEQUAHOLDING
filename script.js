const year = document.querySelector('#copyright-year');
if (year) year.textContent = String(new Date().getFullYear());

const sections = document.querySelectorAll('main section[id]');
const navigation = document.querySelector('.site-header nav');
const sectionLinks = new Map(
  [...navigation.querySelectorAll('a[href^="#"]')].map(link => [link.hash.slice(1), link])
);

const oldFragments = new Map([
  ['chi-siamo', 'main'], ['attivita', 'focus'], ['approccio', 'approach'], ['contatti', 'contact']
]);
const replacement = oldFragments.get(location.hash.slice(1));
if (sectionLinks.size && replacement) location.replace('#' + replacement);

if (sectionLinks.size && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => !entry.isIntersecting).forEach(entry => {
      sectionLinks.get(entry.target.id)?.removeAttribute('aria-current');
    });
    entries.filter(entry => entry.isIntersecting).forEach(entry => {
      sectionLinks.forEach(link => link.removeAttribute('aria-current'));
      sectionLinks.get(entry.target.id)?.setAttribute('aria-current', 'location');
    });
  }, { rootMargin: '-22% 0px -55% 0px' });
  sections.forEach(section => {
    if (sectionLinks.has(section.id)) observer.observe(section);
  });
}

const gallery = document.querySelector('[data-gallery]');
if (gallery) {
  const slides = [...gallery.querySelectorAll('[data-slide]')];
  const controls = gallery.querySelector('[data-gallery-controls]');
  const playback = gallery.querySelector('[data-playback]');
  const status = gallery.querySelector('[data-gallery-status]');
  const positionControls = gallery.querySelector('[data-gallery-positions]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playing = !motion.matches;
  let hovered = false;
  let focused = false;
  let timer;

  const captions = slides.map(slide => slide.querySelector('figcaption').textContent);
  const positions = captions.map((caption, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', caption);
    button.setAttribute('aria-pressed', String(index === current));
    button.addEventListener('click', () => showPhoto(index, true));
    positionControls.append(button);
    return button;
  });

  function showPhoto(index, announce = false) {
    if (index === current) return;
    slides[current].hidden = true;
    positions[current].setAttribute('aria-pressed', 'false');
    current = index;
    slides[current].hidden = false;
    positions[current].setAttribute('aria-pressed', 'true');
    if (announce) status.textContent = captions[current];
  }

  function changePhoto(direction, announce = false) {
    showPhoto((current + direction + slides.length) % slides.length, announce);
  }

  function updateTimer() {
    window.clearInterval(timer);
    if (playing && !hovered && !focused && !document.hidden) {
      timer = window.setInterval(() => changePhoto(1), 7000);
    }
  }

  function updatePlayback() {
    playback.textContent = playing ? 'Pause' : 'Play';
    playback.setAttribute('aria-label', playing ? 'Pause photo rotation' : 'Play photo rotation');
    updateTimer();
  }

  gallery.querySelector('[data-prev]').addEventListener('click', () => changePhoto(-1, true));
  gallery.querySelector('[data-next]').addEventListener('click', () => changePhoto(1, true));
  playback.addEventListener('click', () => {
    playing = !playing;
    updatePlayback();
  });
  gallery.addEventListener('mouseenter', () => { hovered = true; updateTimer(); });
  gallery.addEventListener('mouseleave', () => { hovered = false; updateTimer(); });
  gallery.addEventListener('focusin', () => { focused = true; updateTimer(); });
  gallery.addEventListener('focusout', event => {
    focused = gallery.contains(event.relatedTarget);
    updateTimer();
  });
  document.addEventListener('visibilitychange', updateTimer);
  motion.addEventListener('change', event => {
    if (event.matches) {
      playing = false;
      updatePlayback();
    }
  });
  controls.hidden = false;
  positionControls.hidden = false;
  updatePlayback();
}
