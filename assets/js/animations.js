import { syncHeaderLogo } from './shell.js?v=20261126-brand-v4';
import { isReducedMotion } from './utils.js';

export function initAnimations() {
  const gsap = window.gsap;
  const motionAllowed = !isReducedMotion();
  if (!motionAllowed) {
    document.querySelectorAll('[data-reveal]').forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
  }
  if (motionAllowed && gsap && window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
    const heroLines = gsap.utils.toArray('.hero__line');
    if (heroLines.length) gsap.fromTo(heroLines, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.05, stagger: .16, delay: .25, ease: 'power4.out' });
    gsap.utils.toArray('[data-reveal]').forEach((element) => {
      gsap.fromTo(element, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
    });
    gsap.utils.toArray('[data-counter]').forEach((element) => {
      const target = Number(element.dataset.counter);
      const state = { value: 0 };
      window.ScrollTrigger.create({ trigger: element, start: 'top 88%', once: true, onEnter: () => gsap.to(state, { value: target, duration: 1.7, ease: 'power2.out', onUpdate: () => { element.textContent = `${Math.round(state.value)}${target === 100 ? '+' : ''}`; } }) });
    });
    gsap.utils.toArray('[data-zoom]').forEach((element) => {
      gsap.fromTo(element, { scale: 1.08 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: element, start: 'top 90%', end: 'bottom 10%', scrub: true } });
    });
    gsap.utils.toArray('[data-parallax]').forEach((element) => {
      const amount = Number(element.dataset.parallax || 0.1);
      gsap.to(element, { yPercent: amount * 90, ease: 'none', scrollTrigger: { trigger: element.closest('section') || element, start: 'top top', end: 'bottom top', scrub: true } });
    });
  } else if (motionAllowed) {
    document.querySelectorAll('[data-reveal]').forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
  }

  // Magnetic CTA: chuyển động nhẹ theo vị trí con trỏ, chỉ dùng transform.
  if (motionAllowed) document.querySelectorAll('.magnetic').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect();
      const dx = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const dy = (event.clientY - rect.top - rect.height / 2) / rect.height;
      element.style.transform = `translate(${dx * 7}px, ${dy * 6}px)`;
    });
    element.addEventListener('pointerleave', () => { element.style.transform = ''; });
  });

  const header = document.querySelector('.site-header');
  const updateHeader = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 35);
    syncHeaderLogo(header);
  };
  updateHeader(); window.addEventListener('scroll', updateHeader, { passive: true });

  const cursor = document.getElementById('custom-cursor');
  if (cursor && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', (event) => { cursor.style.left = `${event.clientX}px`; cursor.style.top = `${event.clientY}px`; cursor.classList.add('is-visible'); }, { passive: true });
    document.querySelectorAll('a,button').forEach((element) => {
      element.addEventListener('pointerenter', () => cursor.classList.add('is-hover'));
      element.addEventListener('pointerleave', () => cursor.classList.remove('is-hover'));
    });
  }
}
