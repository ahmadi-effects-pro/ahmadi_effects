export function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]')!;
  const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]')!;
  const menu = header.querySelector<HTMLElement>('[data-menu]')!;
  const main = document.querySelector<HTMLElement>('main')!;

  const setMenu = (open: boolean) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('[data-menu-label]')!.textContent = (open ? toggle.dataset.close : toggle.dataset.open)!;
    main.inert = open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  // Hides while reading down, returns on the way up.
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - last) < 6) return;
    header.classList.toggle('is-hidden', y > last && y > innerHeight * 0.5);
    header.classList.toggle('is-solid', y > innerHeight * 0.9);
    last = y;
  }, { passive: true });

  // The floating button waits until the hero buttons are gone and leaves when the contact section arrives.
  const float = document.querySelector('[data-float]')!;
  let heroVisible = true, contactVisible = false;
  const update = () => float.classList.toggle('is-away', heroVisible || contactVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }, { rootMargin: '0px 0px -40% 0px' })
    .observe(document.querySelector('[data-hero]')!);
  new IntersectionObserver(([e]) => { contactVisible = e.isIntersecting; update(); }, { rootMargin: '0px 0px -30% 0px' })
    .observe(document.querySelector('[data-contact]')!);
}
