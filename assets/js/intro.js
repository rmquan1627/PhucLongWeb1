import { isReducedMotion } from './utils.js';

const INTRO_SESSION_KEY = 'pl-official-logo-intro-v4';
const INTRO_DURATION = 2850;
const logoSrc = `${new URL('../img/phuc-long-brand-white-v4.png', import.meta.url).href}?v=20261126-brand-v4`;

/**
 * Intro mới dành riêng cho logo ảnh PNG chính thức.
 * Không còn SVG lá trang trí, wordmark vẽ bằng text hay màn che tách đôi cũ.
 */
export async function playIntro() {
  if (document.body.dataset.page !== 'home') return;

  let alreadyPlayed = false;
  try {
    alreadyPlayed = sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch (error) {
    console.warn('[PHUC LONG INTRO] sessionStorage unavailable:', error);
  }
  if (alreadyPlayed) return;

  // Tải và giải mã logo trước khi dựng overlay để không bao giờ hiện intro trống.
  const logoPreload = new Image();
  logoPreload.decoding = 'async';
  logoPreload.src = logoSrc;
  try {
    if (typeof logoPreload.decode === 'function') {
      await logoPreload.decode();
    } else {
      await new Promise((resolve, reject) => {
        logoPreload.onload = resolve;
        logoPreload.onerror = reject;
      });
    }
    if (!logoPreload.naturalWidth) throw new Error('Logo image has zero natural width.');
  } catch (error) {
    // Logo không tải được là lỗi asset: không che trang bằng một Intro rỗng.
    console.error('[PHUC LONG INTRO] Không tải được logo chính thức:', logoSrc, error);
    return;
  }

  try {
    sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch (error) {
    console.warn('[PHUC LONG INTRO] Không thể lưu trạng thái Intro:', error);
  }

  const intro = document.createElement('section');
  intro.className = 'intro intro--brand-v4';
  intro.setAttribute('role', 'dialog');
  intro.setAttribute('aria-modal', 'true');
  intro.setAttribute('aria-label', 'PHÚC LONG — Since 1968');
  intro.innerHTML = `
    <div class="intro__backdrop" aria-hidden="true"></div>
    <div class="intro__halo" aria-hidden="true"></div>
    <button class="intro__skip" type="button" aria-label="Bỏ qua hoạt ảnh giới thiệu">Bỏ qua</button>
    <div class="intro__stage">
      <img class="intro__logo-image" data-intro-logo="true"
        src="${logoSrc}" alt="PHÚC LONG — Since 1968"
        width="722" height="479" fetchpriority="high" decoding="async">
      <span class="intro__rule" aria-hidden="true"></span>
      <p class="intro__caption">HƯƠNG TRÀ & CÀ PHÊ VIỆT</p>
    </div>
    <div class="intro__progress" aria-hidden="true"></div>`;

  document.body.appendChild(intro);
  document.body.classList.add('is-locked');

  const logo = intro.querySelector('.intro__logo-image');
  const halo = intro.querySelector('.intro__halo');
  const rule = intro.querySelector('.intro__rule');
  const caption = intro.querySelector('.intro__caption');
  const progress = intro.querySelector('.intro__progress');
  const skip = intro.querySelector('.intro__skip');
  const reducedMotion = isReducedMotion();
  const gsap = window.gsap;
  let finished = false;
  let timer = 0;
  let timeline = null;

  const cleanup = () => {
    intro.remove();
    document.body.classList.remove('is-locked');
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(timer);
    skip.disabled = true;

    if (!reducedMotion && gsap) {
      timeline?.kill();
      gsap.to(intro, {
        autoAlpha: 0,
        yPercent: -2,
        duration: 0.48,
        ease: 'power2.inOut',
        onComplete: cleanup
      });
    } else {
      intro.classList.add('is-leaving');
      window.setTimeout(cleanup, reducedMotion ? 120 : 420);
    }
  };

  skip.addEventListener('click', finish);

  if (reducedMotion) {
    intro.classList.add('intro--static');
    timer = window.setTimeout(finish, 900);
    return;
  }

  if (gsap) {
    gsap.set([logo, halo, rule, caption], { clearProps: 'all' });
    gsap.set(logo, { autoAlpha: 0, y: 30, scale: 0.88, transformOrigin: '50% 50%' });
    gsap.set(halo, { autoAlpha: 0, scale: 0.78, transformOrigin: '50% 50%' });
    gsap.set(rule, { scaleX: 0, transformOrigin: '50% 50%' });
    gsap.set(caption, { autoAlpha: 0, y: 10 });
    gsap.set(progress, { scaleX: 0, transformOrigin: 'left center' });

    timeline = gsap.timeline({ defaults: { overwrite: 'auto' } });
    timeline
      .to(halo, { autoAlpha: 0.72, scale: 1, duration: 1.15, ease: 'power2.out' }, 0.02)
      .to(logo, { autoAlpha: 1, y: 0, scale: 1, duration: 1.12, ease: 'power3.out' }, 0.16)
      .to(rule, { scaleX: 1, duration: 0.58, ease: 'power2.out' }, 0.98)
      .to(caption, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out' }, 1.18)
      .to(progress, { scaleX: 1, duration: INTRO_DURATION / 1000, ease: 'none' }, 0);
  } else {
    intro.classList.add('intro--fallback');
  }

  timer = window.setTimeout(finish, INTRO_DURATION);
}
