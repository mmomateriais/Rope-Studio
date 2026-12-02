/* ROPE Studio · "puxa a corda"
   The page is a gift opened in layers. Each layer has its own surprise:
   wrap → hero → sticker wall → project deck → client belts → duo flipbook → sideways steps → prints → chat → contato.
   Troque o número abaixo se o WhatsApp mudar (DDI + DDD + número, só dígitos). */
const WHATSAPP = '5511970871162';

/* ---------------- always on: links, builder, clock ---------------- */
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.href = waLink(a.dataset.msg || 'Oi, ROPE!');
  a.target = '_blank';
  a.rel = 'noopener';
});

const boxes = [...document.querySelectorAll('.builder input[type=checkbox]')];
const msgEl = document.getElementById('msg');
const send = document.getElementById('send');
const listPt = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
function updateMsg() {
  const picked = boxes.filter((b) => b.checked).map((b) => b.value);
  const msg = picked.length
    ? `Oi, ROPE! Quero ajuda com ${listPt(picked)} pro meu negócio.`
    : 'Oi, ROPE! Quero conversar sobre o meu negócio.';
  msgEl.textContent = msg;
  send.href = waLink(msg);
}
boxes.forEach((b) => b.addEventListener('change', updateMsg));

const clock = document.getElementById('clock');
const tick = () => {
  clock.textContent = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' }).format(new Date());
};
tick(); setInterval(tick, 30000);

const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------------- motion layer ---------------- */
const root = document.documentElement;
if (!window.gsap || !window.ScrollTrigger) root.classList.remove('motion');

if (root.classList.contains('motion')) {
  gsap.registerPlugin(ScrollTrigger);
  const R = gsap.utils.random;

  // smooth, weighted scroll on desktop pointers only
  if (window.Lenis && matchMedia('(pointer: fine)').matches) {
    const lenis = new Lenis({ lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) =>
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: 0 }); }
      }));
  }

  const mm = gsap.matchMedia();

  /* ---- LAYER 0 → 1: pull the rope, tear the paper, the duo slaps in ---- */
  nav.classList.add('is-hidden');
  gsap.set('.hero__title .w', { yPercent: 110, opacity: 0, rotate: () => R(-14, 14) });
  gsap.set(['.hero__lead', '.hero__btn'], { y: 30, opacity: 0 });
  gsap.set('.hero__art .art__shape', { scale: 0.3, opacity: 0, transformOrigin: '50% 50%' });
  gsap.set('.hero__corner', { yPercent: 100 });
  gsap.set('.slap', { scale: 1.9, opacity: 0, rotate: (i) => (i ? 24 : -24) });

  const gift = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: '.gift', start: 'top top', end: '+=190%', scrub: 0.8, pin: true,
      onUpdate: (s) => nav.classList.toggle('is-hidden', s.progress < 0.7),
    },
  });
  gift
    .to('.wrap__hint', { opacity: 0, y: -24, duration: 0.3 }, 0)
    .to('.bow', { scale: 1.12, rotate: 8, duration: 0.25, ease: 'power1.out' }, 0)
    .to('.bow', { x: '-70vw', y: '-90vh', rotate: 260, scale: 0.18, duration: 1, ease: 'power3.in' }, 0.45)
    .to('.bow', { opacity: 0, duration: 0.25, ease: 'none' }, 1.2)
    .set('.wrap', { backgroundColor: 'transparent' }, 1.24)
    .to('.wrap__paper--l', { xPercent: -135, rotate: -9, duration: 1.2 }, 1.25)
    .to('.wrap__paper--r', { xPercent: 135, rotate: 9, duration: 1.2 }, 1.25)
    .to('.hero__art .art__shape', { scale: 1, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'back.out(1.6)' }, 1.5)
    .to('.hero__corner', { yPercent: 0, duration: 0.6, ease: 'power3.out' }, 1.7)
    .to('.hero__title .w', { yPercent: 0, opacity: 1, rotate: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(2)' }, 1.7)
    .to('.slap', { scale: 1, opacity: 1, rotate: 0, duration: 0.5, stagger: 0.25, ease: 'back.out(2.2)' }, 2.05)
    .to(['.hero__lead', '.hero__btn'], { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, 2.4)
    .to({}, { duration: 0.4 });

  /* ---- headings that are not part of a pinned scene rise into place ---- */
  gsap.utils.toArray('.clients__title, .chat__title, .prints__title, .cta__title').forEach((h) => {
    gsap.from(h, { yPercent: 40, opacity: 0, rotate: -3, duration: 0.9, ease: 'back.out(1.6)', scrollTrigger: { trigger: h, start: 'top 85%', once: true } });
  });

  mm.add({ desk: '(min-width: 721px)', phone: '(max-width: 720px)' }, (ctx) => {
    const { desk } = ctx.conditions;

    /* ---- LAYER 2: stickers fly in from everywhere and stick ---- */
    if (desk) {
      gsap.timeline({ scrollTrigger: { trigger: '.wall', start: 'top top', end: '+=150%', scrub: 0.7, pin: true } })
        .from('.wall__title', { scale: 0.6, opacity: 0, duration: 0.4, ease: 'back.out(2)' }, 0)
        .from('.wall__lead', { opacity: 0, y: 20, duration: 0.3 }, 0.2)
        .from('.stk', {
          x: () => R(-80, 80) + 'vw', y: () => R(50, 110) + 'vh', rotate: () => R(-140, 140), scale: 1.8, opacity: 0,
          duration: 0.6, stagger: 0.18, ease: 'back.out(1.3)',
        }, 0.25)
        .to({}, { duration: 0.3 });
    } else {
      gsap.from('.wall__title', { scale: 0.6, opacity: 0, duration: 0.7, ease: 'back.out(2)', scrollTrigger: { trigger: '.wall', start: 'top 70%', once: true } });
      ScrollTrigger.batch('.stk', {
        start: 'top 92%', once: true,
        onEnter: (els) => gsap.from(els, { scale: 1.8, rotate: () => R(-40, 40), opacity: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(2)' }),
      });
    }

    /* ---- LAYER 3: the deck — each project is thrown off the pile ---- */
    const cards = gsap.utils.toArray('.card').reverse(); // top of the pile first
    // the pile is dealt while the section scrolls in; once pinned, cards are thrown off one by one
    gsap.timeline({ scrollTrigger: { trigger: '.deck', start: 'top 75%', once: true } })
      .from('.deck__head', { x: -60, opacity: 0, duration: 0.6, ease: 'power3.out' })
      .from(cards.slice().reverse(), { y: '50vh', rotate: () => R(-40, 40), opacity: 0, duration: 0.7, stagger: 0.06, ease: 'back.out(1.4)' }, '-=0.4');
    const deck = gsap.timeline({ scrollTrigger: { trigger: '.deck', start: 'top top', end: `+=${cards.length * (desk ? 32 : 26)}%`, scrub: 0.6, pin: true } });
    cards.slice(0, -1).forEach((c, i) => {
      // desktop: always thrown to the right so a card never crosses the heading on the left
      const side = desk ? 1 : (i % 2 ? 1 : -1);
      const lift = desk ? (i % 2 ? -1 : 1) * R(12, 40) : R(-40, -10);
      deck.to(c, { x: side * (desk ? 75 : 110) + 'vw', y: lift + 'vh', rotate: side * R(25, 55), duration: 1, ease: 'power2.in' }, 0.8 + i * 0.75);
    });
    deck.to({}, { duration: 0.6 });

    /* ---- LAYER 5: the duo flipbook — poses swap like stickers being replaced ---- */
    const flips = gsap.utils.toArray('.flip');
    flips.forEach((f) => {
      gsap.set(f.querySelectorAll('.flip__f:not(:first-of-type), .flip__b:not(:first-of-type)'), { opacity: 0, scale: 0.6 });
    });
    // the duo arrives while the section scrolls in, so the screen is never empty when it pins
    gsap.timeline({ scrollTrigger: { trigger: '.duo', start: 'top 70%', once: true } })
      .from('.duo__title', { y: 60, opacity: 0, duration: 0.6, ease: 'back.out(2)' })
      .from('.flip', { scale: 0.5, opacity: 0, rotate: (i) => (i ? 12 : -12), duration: 0.7, stagger: 0.15, ease: 'back.out(1.8)' }, '-=0.3')
      .from('.duo__text', { y: 30, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.4');
    const duo = gsap.timeline({ scrollTrigger: { trigger: '.duo', start: 'top top', end: '+=220%', scrub: 0.6, pin: true } });
    duo.to({}, { duration: 0.5 });
    for (let k = 1; k < 4; k++) {
      const t = 0.9 + (k - 1) * 1.1;
      flips.forEach((f, side) => {
        const fr = f.querySelectorAll('.flip__f'), bb = f.querySelectorAll('.flip__b');
        const at = t + side * 0.12;
        duo.to([fr[k - 1], bb[k - 1]], { opacity: 0, scale: 0.55, rotate: side ? 18 : -18, duration: 0.3, ease: 'power2.in' }, at)
          .fromTo(fr[k], { opacity: 0, scale: 1.5, rotate: side ? -16 : 16 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.45, ease: 'back.out(2.2)' }, at + 0.25)
          .fromTo(bb[k], { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, rotate: side ? 5 : -5, duration: 0.35, ease: 'back.out(3)' }, at + 0.45);
      });
    }
    duo.fromTo('.duo__btn', { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(2)' }, 3.2).to({}, { duration: 0.3 });

    /* ---- LAYER 6: sideways steps, pulling the rope ---- */
    const track = document.querySelector('.how__track');
    const dist = () => track.scrollWidth - innerWidth;
    const how = gsap.timeline({ scrollTrigger: { trigger: '.how', start: 'top top', end: () => '+=' + dist(), scrub: 0.6, pin: true, invalidateOnRefresh: true } });
    how.to(track, { x: () => -dist(), ease: 'none', duration: 1 }, 0)
      .fromTo(['.how__rope-out', '.how__rope-fg'], { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
    gsap.utils.toArray('.how__panel:not(.how__panel--intro)').forEach((p) => {
      gsap.from(p.querySelector('img'), { scale: 0.4, rotate: R(-30, 30), opacity: 0, ease: 'back.out(1.8)', scrollTrigger: { trigger: p, containerAnimation: how, start: 'left 75%', end: 'left 30%', scrub: 0.5 } });
      gsap.from(p.querySelector('h3'), { yPercent: 60, opacity: 0, ease: 'back.out(2)', scrollTrigger: { trigger: p, containerAnimation: how, start: 'left 65%', end: 'left 25%', scrub: 0.5 } });
    });

    /* ---- LAYER 7: prints are thrown on the table ---- */
    gsap.utils.toArray('.print').forEach((p, i) => {
      gsap.from(p, {
        y: desk ? '-110vh' : 120, x: desk ? R(-20, 20) + 'vw' : 0, rotate: R(-60, 60), scale: desk ? 1.4 : 1, opacity: desk ? 1 : 0,
        ease: 'power3.out', scrollTrigger: { trigger: '.prints', start: `top ${70 - i * 8}%`, end: `top ${10 - i * 6}%`, scrub: 0.8 },
      });
    });
  });

  /* ---- LAYER 4: client belts run forever, faster when you scroll ---- */
  const belts = gsap.utils.toArray('.belt__row').map((row, i) => {
    [...row.children].forEach((li) => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelector('img').alt = ''; row.appendChild(c); });
    return i === 0
      ? gsap.to(row, { xPercent: -50, duration: 46, ease: 'none', repeat: -1 })
      : gsap.fromTo(row, { xPercent: -50 }, { xPercent: 0, duration: 46, ease: 'none', repeat: -1 });
  });
  ScrollTrigger.create({
    trigger: '.clients', start: 'top bottom', end: 'bottom top',
    onUpdate: (s) => {
      const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(s.getVelocity()) / 350);
      belts.forEach((b) => gsap.to(b, { timeScale: boost, duration: 0.2, overwrite: true, onComplete: () => gsap.to(b, { timeScale: 1, duration: 1.2 }) }));
    },
  });
  document.querySelectorAll('.belt').forEach((b, i) => {
    b.addEventListener('mouseenter', () => gsap.to(belts[i], { timeScale: 0.15, duration: 0.4 }));
    b.addEventListener('mouseleave', () => gsap.to(belts[i], { timeScale: 1, duration: 0.6 }));
  });

  /* ---- LAYER 8: the chat — questions pop, answers type first ---- */
  gsap.utils.toArray('.msg').forEach((m) => {
    const isA = m.classList.contains('msg--a');
    const p = m.querySelector('p');
    gsap.set(m, { opacity: 0, x: isA ? -30 : 30, scale: 0.9 });
    let dots;
    if (isA) {
      dots = document.createElement('span');
      dots.className = 'typing'; dots.setAttribute('aria-hidden', 'true');
      dots.innerHTML = '<i></i><i></i><i></i>';
      p.before(dots); gsap.set(p, { display: 'none' });
    }
    ScrollTrigger.create({
      trigger: m, start: 'top 94%', once: true,
      onEnter: () => {
        const tl = gsap.timeline();
        tl.to(m, { opacity: 1, x: 0, scale: 1, duration: 0.45, ease: 'back.out(2)' });
        if (isA) {
          tl.to({}, { duration: 0.75 })
            .add(() => { dots.remove(); gsap.set(p, { display: 'block' }); })
            .from(p, { scale: 0.7, opacity: 0, duration: 0.4, ease: 'back.out(2.4)', transformOrigin: '0% 100%' });
        }
      },
    });
  });

  /* ---- LAYER 9: the rope reaches the visitor, the duo grabs it, stickers fly ---- */
  gsap.timeline({ scrollTrigger: { trigger: '.cta__scene', start: 'top 85%', end: 'bottom 60%', scrub: 0.8 } })
    .fromTo('.cta__rope path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
    .from('.cta__duo img', { y: 120, rotate: (i) => (i ? 14 : -14), opacity: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(1.8)' }, 0.45)
    .from('.cta__bubble', { scale: 0, opacity: 0, duration: 0.25, ease: 'back.out(3)' }, 0.85);

  addEventListener('load', () => ScrollTrigger.refresh());
}
