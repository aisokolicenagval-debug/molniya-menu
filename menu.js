const nav = document.querySelector('.menu-nav');
const links = [...nav.querySelectorAll('a')];
const sections = links.map((link) => document.querySelector(link.hash));
const sectionsFromBottom = [...sections].reverse();
let activeLink = links[0];
let pendingFrame = null;

function updateCurrentSection() {
  pendingFrame = null;
  const readingLine = nav.offsetHeight + 32;
  const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
  const anchoredSection = sections.find((section) => '#' + section.id === window.location.hash);
  const anchoredTop = anchoredSection?.getBoundingClientRect().top;
  const anchoredHeadingVisible = anchoredTop >= nav.offsetHeight && anchoredTop < window.innerHeight;
  const currentSection = atBottom
    ? (anchoredHeadingVisible ? anchoredSection : sectionsFromBottom[0])
    : sectionsFromBottom.find((section) => section.getBoundingClientRect().top <= readingLine);
  const nextLink = links[Math.max(sections.indexOf(currentSection), 0)];

  if (activeLink !== nextLink) {
    activeLink.removeAttribute('aria-current');
    nextLink.setAttribute('aria-current', 'location');
    activeLink = nextLink;
  }
}

function queueUpdate() {
  pendingFrame ??= requestAnimationFrame(updateCurrentSection);
}

window.addEventListener('scroll', queueUpdate, { passive: true });
window.addEventListener('resize', queueUpdate);
window.addEventListener('pageshow', queueUpdate);
window.addEventListener('hashchange', queueUpdate);
