const tabs = [...document.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
function activate(tab: HTMLButtonElement, focus = false) {
  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !active;
  });
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => activate(tab));
  tab.addEventListener('keydown', (e) => {
    let index;
    if (e.key === 'ArrowRight') index = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') index = (i + tabs.length - 1) % tabs.length;
    else if (e.key === 'Home') index = 0;
    else if (e.key === 'End') index = tabs.length - 1;
    else return;
    e.preventDefault();
    activate(tabs[index]!, true);
  });
});
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.08 },
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

const progress = document.querySelector<HTMLElement>('.reading-progress i')!;
let scrollQueued = false;
function updateProgress() {
  const height = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0) + ')';
  scrollQueued = false;
}
addEventListener(
  'scroll',
  () => {
    if (!scrollQueued) {
      requestAnimationFrame(updateProgress);
      scrollQueued = true;
    }
  },
  { passive: true },
);
addEventListener('resize', updateProgress);
updateProgress();
if ('IntersectionObserver' in window) {
  const signupObserver = new IntersectionObserver(
    (entries) => {
      document.body.classList.toggle('signup-in-view', entries[0]?.isIntersecting ?? false);
    },
    { threshold: 0 },
  );
  signupObserver.observe(document.getElementById('signup')!);
}

const benefitNumber = document.querySelector('[data-benefit-count]');
if (benefitNumber && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const benefitObserver = new IntersectionObserver(
    (entries) => {
      if (!entries[0]?.isIntersecting) return;
      benefitObserver.disconnect();
      const counter = entries[0].target;
      const total = Number(counter.textContent);
      let started: number;
      function tick(time: number) {
        if (!started) started = time;
        const p = Math.min(1, (time - started) / 650);
        counter.textContent = String(Math.round(total * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    },
    { threshold: 0.8 },
  );
  benefitObserver.observe(benefitNumber);
}

export {};
