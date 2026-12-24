import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isPluginRegistered = false;

export function ensureGsapRegistered() {
  if (typeof window === 'undefined') return false;
  if (!isPluginRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,resize',
    });
    isPluginRegistered = true;
  }
  return true;
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Smoothly scrolls to a selector, element, or vertical pixel position with GSAP.
 */
export function smoothScrollTo(target = 0, duration = 1.0) {
  if (typeof window === 'undefined') return;

  let targetY = 0;
  if (typeof target === 'number') {
    targetY = target;
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (!el) return;
    targetY = el.getBoundingClientRect().top + window.scrollY;
  } else if (target instanceof Element) {
    targetY = target.getBoundingClientRect().top + window.scrollY;
  }

  if (prefersReducedMotion()) {
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'auto' });
    return;
  }

  const scrollProxy = { y: window.scrollY };
  gsap.to(scrollProxy, {
    y: Math.max(0, targetY),
    duration,
    ease: 'power3.inOut',
    onUpdate: () => window.scrollTo(0, scrollProxy.y),
  });
}

/**
 * Sets up full bidirectional (Top -> Bottom and Bottom -> Top) GSAP ScrollTrigger animations:
 * - Hero mount + scrubbed vertical depth parallax
 * - Bidirectional reveal (onEnter from top->bottom, onEnterBack from bottom->top)
 * - Per-item bidirectional stagger grids (mobile & 4K safe)
 * - Architectural hairline dividers (Left->Right down, Right->Left up)
 * - Continuous scrubbed parallax frames
 * - Animated impact counters (forward & backward re-entry)
 */
export function setupBidirectionalAnimations(scopeEl) {
  if (!scopeEl || !ensureGsapRegistered()) return () => {};

  if (prefersReducedMotion()) {
    const nodes = scopeEl.querySelectorAll('[data-gsap]');
    nodes.forEach((node) => {
      node.style.opacity = '1';
      node.style.transform = 'none';
      node.style.clipPath = 'none';
    });
    return () => {};
  }

  const ctx = gsap.context(() => {
    const viewportHeight = window.innerHeight || 900;

    // 1. Hero entrance timeline
    const heroWordmark = scopeEl.querySelector('[data-gsap="hero-title"]');
    const heroItems = scopeEl.querySelectorAll('[data-gsap="hero-item"]');
    const heroTitleWrap = scopeEl.querySelector('[data-gsap="hero-title-wrap"]');
    const heroSection = scopeEl.querySelector('[data-gsap="hero-section"]');
    const heroBg = scopeEl.querySelector('[data-gsap="hero-bg"]');

    if (heroWordmark || heroItems.length > 0) {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (heroWordmark) {
        heroTl.fromTo(
          heroWordmark,
          { yPercent: 18, opacity: 0, letterSpacing: '0.06em' },
          { yPercent: 0, opacity: 1, letterSpacing: '0.015em', duration: 1.15 },
          0.06
        );
      }

      if (heroItems.length > 0) {
        heroTl.fromTo(
          heroItems,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.78, stagger: 0.08 },
          0.22
        );
      }
    }

    // 2. Scrubbed hero parallax (smooth 1:1 reversible top <-> bottom)
    if (heroSection && heroBg) {
      gsap.fromTo(
        heroBg,
        { scale: 1.0, yPercent: 0 },
        {
          scale: 1.09,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        }
      );
    }

    if (heroSection && heroTitleWrap) {
      gsap.fromTo(
        heroTitleWrap,
        { yPercent: 0, opacity: 1 },
        {
          yPercent: -12,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        }
      );
    }

    // 3. Bidirectional Reveals (Top -> Bottom and Bottom -> Top)
    const revealEls = gsap.utils.toArray(scopeEl.querySelectorAll('[data-gsap="reveal"]'));
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const isAlreadyVisible = rect.top < viewportHeight * 0.96 && rect.bottom > 0;

      if (!isAlreadyVisible) {
        gsap.set(el, { y: 28, opacity: 0, willChange: 'transform, opacity' });
      }

      ScrollTrigger.create({
        trigger: el,
        start: 'top 93%',
        end: 'bottom top',
        onEnter: () => {
          gsap.fromTo(
            el,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.62, ease: 'power3.out', overwrite: 'auto' }
          );
        },
        onLeave: () => {
          gsap.set(el, { y: -20, opacity: 0 });
        },
        onEnterBack: () => {
          gsap.fromTo(
            el,
            { y: -28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.62, ease: 'power3.out', overwrite: 'auto' }
          );
        },
        onLeaveBack: () => {
          gsap.set(el, { y: 24, opacity: 0 });
        },
      });
    });

    // 4. Footer & bottom CTA bidirectional reveal (safe at page floor)
    const bottomEls = gsap.utils.toArray(scopeEl.querySelectorAll('[data-gsap="bottom-reveal"]'));
    bottomEls.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 98%',
        end: 'bottom top',
        onEnter: () => {
          gsap.fromTo(
            el,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.58, ease: 'power3.out', overwrite: 'auto' }
          );
        },
        onEnterBack: () => {
          gsap.fromTo(
            el,
            { y: -18, opacity: 0.25 },
            { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', overwrite: 'auto' }
          );
        },
        onLeaveBack: () => {
          gsap.set(el, { y: 22, opacity: 0 });
        },
      });
    });

    // 5. Bidirectional Stagger Grids
    const staggerGroups = gsap.utils.toArray(scopeEl.querySelectorAll('[data-gsap="stagger-group"]'));
    staggerGroups.forEach((group) => {
      const items = gsap.utils.toArray(group.querySelectorAll('[data-gsap="stagger-item"]'));
      items.forEach((item, idx) => {
        const rect = item.getBoundingClientRect();
        const isAlreadyVisible = rect.top < viewportHeight * 0.96 && rect.bottom > 0;
        if (!isAlreadyVisible) {
          gsap.set(item, { y: 26, opacity: 0, willChange: 'transform, opacity' });
        }

        const cascadeDelay = (idx % 4) * 0.055;

        ScrollTrigger.create({
          trigger: item,
          start: 'top 94%',
          end: 'bottom top',
          onEnter: () => {
            gsap.fromTo(
              item,
              { y: 26, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.56,
                delay: cascadeDelay,
                ease: 'power3.out',
                overwrite: 'auto',
              }
            );
          },
          onLeave: () => {
            gsap.set(item, { y: -20, opacity: 0 });
          },
          onEnterBack: () => {
            gsap.fromTo(
              item,
              { y: -26, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.56,
                delay: cascadeDelay,
                ease: 'power3.out',
                overwrite: 'auto',
              }
            );
          },
          onLeaveBack: () => {
            gsap.set(item, { y: 22, opacity: 0 });
          },
        });
      });
    });

    // 6. Architectural Hairline Dividers (Left -> Right down, Right -> Left up)
    const lines = gsap.utils.toArray(scopeEl.querySelectorAll('[data-gsap="line"]'));
    lines.forEach((line) => {
      ScrollTrigger.create({
        trigger: line,
        start: 'top 94%',
        end: 'bottom 8%',
        onEnter: () => {
          gsap.set(line, { transformOrigin: 'left center' });
          gsap.fromTo(
            line,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.85, ease: 'power3.out', overwrite: 'auto' }
          );
        },
        onLeave: () => {
          gsap.set(line, { transformOrigin: 'right center' });
          gsap.to(line, { scaleX: 0.25, duration: 0.35, ease: 'power2.in', overwrite: 'auto' });
        },
        onEnterBack: () => {
          gsap.set(line, { transformOrigin: 'right center' });
          gsap.fromTo(
            line,
            { scaleX: 0.2 },
            { scaleX: 1, duration: 0.85, ease: 'power3.out', overwrite: 'auto' }
          );
        },
        onLeaveBack: () => {
          gsap.set(line, { transformOrigin: 'left center' });
          gsap.to(line, { scaleX: 0, duration: 0.35, ease: 'power2.in', overwrite: 'auto' });
        },
      });
    });

    // 7. Continuous Scrub Parallax Media (1:1 Bidirectional Scroll Depth)
    const parallaxEls = gsap.utils.toArray(scopeEl.querySelectorAll('[data-gsap="parallax"]'));
    parallaxEls.forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -5, scale: 1.06 },
        {
          yPercent: 5,
          scale: 1.01,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    });

    // 8. Bidirectional Stat Counters (e.g., 450+, 1,200, 2,800+)
    const counterEls = gsap.utils.toArray(scopeEl.querySelectorAll('[data-gsap="counter"]'));
    counterEls.forEach((el) => {
      const targetVal = Number(el.getAttribute('data-count-target') || 0);
      const suffix = el.getAttribute('data-count-suffix') || '';

      const runCounter = (fromRatio = 0) => {
        const proxy = { val: Math.round(targetVal * fromRatio) };
        gsap.to(proxy, {
          val: targetVal,
          duration: 1.05,
          ease: 'power2.out',
          overwrite: 'auto',
          onUpdate: () => {
            el.textContent = `${Math.round(proxy.val).toLocaleString('en-US')}${suffix}`;
          },
        });
      };

      ScrollTrigger.create({
        trigger: el,
        start: 'top 92%',
        end: 'bottom 8%',
        onEnter: () => runCounter(0.15),
        onEnterBack: () => runCounter(0.45),
      });
    });
  }, scopeEl);

  let refreshTimer = null;
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

  return () => {
    if (refreshTimer) window.clearTimeout(refreshTimer);
    ctx.revert();
  };
}
