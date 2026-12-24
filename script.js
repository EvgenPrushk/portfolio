// Highlights the section in view in the navigation. The page works without this script.
const links = [...document.querySelectorAll('.nav a')];
const footer = document.querySelector('.footer');
const lastSection = links.at(-1).hash.slice(1);
let sectionInView = '';
let atPageEnd = false;

const update = () => {
  const current = atPageEnd ? lastSection : sectionInView;
  for (const link of links) {
    if (link.hash === `#${current}`) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
};

// A thin line slightly above the middle of the screen: the section that crosses it is current.
const sections = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting) sectionInView = target.id;
    else if (sectionInView === target.id) sectionInView = '';
  }
  update();
}, { rootMargin: '-45% 0px -54% 0px' });

for (const link of links) sections.observe(document.querySelector(link.hash));

// On tall screens the last section never reaches that line, so the footer marks the end of the page.
new IntersectionObserver(([entry]) => {
  atPageEnd = entry.isIntersecting;
  update();
}).observe(footer);
