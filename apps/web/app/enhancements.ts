import { sendContactRequests } from './contact-form';

const pointerLogo = document.querySelector<HTMLElement>('.epicc-pointer-logo');
if (pointerLogo) {
  const hidePointerLogo = () => pointerLogo.removeAttribute('data-visible');
  const edgeMargin = 56;

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') {
      hidePointerLogo();
      return;
    }

    const { clientX, clientY } = event;
    pointerLogo.style.transform = `translate(${clientX}px, ${clientY}px)`;
    pointerLogo.toggleAttribute(
      'data-flip-x',
      clientX > innerWidth - edgeMargin,
    );
    pointerLogo.toggleAttribute(
      'data-flip-y',
      clientY > innerHeight - edgeMargin,
    );
    pointerLogo.setAttribute('data-visible', '');
  });
  window.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse') hidePointerLogo();
  });
  document.documentElement.addEventListener('pointerleave', hidePointerLogo);
  window.addEventListener('pointercancel', hidePointerLogo);
  window.addEventListener('blur', hidePointerLogo);
}

const manifesto = document.querySelector('#epicc');
const manifestoDefinition = manifesto?.querySelector(
  '.vitrine-manifesto-definition',
);
if (manifesto && manifestoDefinition && 'IntersectionObserver' in window) {
  manifestoDefinition.classList.add('vitrine-manifesto-rotation');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add(
          target === manifestoDefinition
            ? 'vitrine-manifesto-rotating'
            : 'vitrine-manifesto-animated',
        );
        observer.unobserve(target);
      }
    },
    { threshold: 0.1 },
  );
  observer.observe(manifesto);
  observer.observe(manifestoDefinition);
}

const previewMinimumSpaceAbove = 420;

const gallery = document.querySelector<HTMLElement>(
  '.vitrine-projects-collage',
);
if (gallery) {
  gallery.addEventListener(
    'pointermove',
    ({ clientX, clientY, pointerType }) => {
      if (pointerType !== 'mouse') return;
      gallery.style.setProperty('--preview-x', `${clientX}px`);
      gallery.style.setProperty('--preview-y', `${clientY}px`);
      gallery.setAttribute(
        'data-preview-pointer',
        clientY < previewMinimumSpaceAbove ? 'below' : 'above',
      );
    },
  );
}

const contactForm = document.querySelector<HTMLFormElement>(
  '.vitrine-contact-form',
);
if (contactForm) sendContactRequests(contactForm);

const menu = document.querySelector<HTMLDetailsElement>('.site-menu details');
if (menu) {
  const updatePosition = () =>
    menu.parentElement!.toggleAttribute('data-top', scrollY < 10);
  addEventListener('scroll', updatePosition, { passive: true });
  updatePosition();
  menu.addEventListener('toggle', () => {
    if (!menu.open)
      menu.querySelector<HTMLDetailsElement>('.site-menu-projects')!.open =
        false;
  });
  document.addEventListener('click', ({ target }) => {
    const inside = menu.contains(target as Node);
    if (!inside || (target as Element).closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', ({ key }) => {
    if (key === 'Escape') menu.open = false;
  });
}

const expertiseToggles = document.querySelectorAll<HTMLButtonElement>(
  '.vitrine-service-toggle',
);

const showOnlyExpertise = (selected: HTMLButtonElement) => {
  const shouldOpen = selected.getAttribute('aria-expanded') !== 'true';
  expertiseToggles.forEach((toggle) => {
    const isSelected = toggle === selected && shouldOpen;
    toggle.setAttribute('aria-expanded', String(isSelected));
    const detail = document.getElementById(
      toggle.getAttribute('aria-controls') ?? '',
    );
    if (detail) detail.hidden = !isSelected;
  });
  if (!shouldOpen) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document
    .getElementById(selected.getAttribute('aria-controls') ?? '')
    ?.scrollIntoView({
      behavior: reducedMotion ? 'instant' : 'smooth',
      block: 'nearest',
    });
};

expertiseToggles.forEach((toggle) =>
  toggle.addEventListener('click', () => showOnlyExpertise(toggle)),
);
