'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { drive } from './live/drive';

/*
 * The home page told as one story (GSAP and ScrollTrigger). Everything is scrubbed to the scroll and moves
 * transform and opacity only; the ground's canvas is the one live surface.
 *
 * full  (wide screen, motion allowed): the hero pins while its title settles and the proof arrives, the
 *       products run sideways in one pinned sequence with their screens on depth layers, the band follows
 *       the scroll's speed, the manifesto lights word by word, the thread draws down the left rail.
 * lite  (phone, motion allowed): no pins; the frames stack, their layers drift a little, the band, the
 *       manifesto and the thread as above.
 * none  (reduced motion): nothing runs; the page is static and whole.
 *
 * The hero's first state is drawn by CSS under `.js` (home.css), so the first paint and the first frame
 * of the scrub are the same picture. Everything is reverted on unmount (matchMedia.revert).
 */

const FULL = '(min-width: 861px) and (prefers-reduced-motion: no-preference)';
const LITE = '(max-width: 860px) and (prefers-reduced-motion: no-preference)';

const $ = <T extends Element = HTMLElement>(root: ParentNode, s: string) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(root: ParentNode, s: string) => Array.from(root.querySelectorAll<T>(s));
// Where the page starts under the sticky nav (its height and its hairline): a pinned chapter stops there.
const navHeight = () => (document.getElementById('main')?.getBoundingClientRect().top ?? 0) + window.scrollY;

/** 1 · The hero pins for about half a screen: the title scales down from its giant first size and the
    kicker over it follows, the proof row rises under it, the ground calms (fainter, slower). */
function hero(home: HTMLElement, ground: HTMLElement | null) {
  const section = $(home, '.hero');
  const title = $(home, '.hero-title');
  const kick = $(home, '.hero-head .kick');
  const proof = $$(home, '.proof-row > div');
  if (!section || !title) return;
  // The title's first scale lives in home.css (--hero-s), which also draws the first frame before script.
  const start = parseFloat(getComputedStyle(section).getPropertyValue('--hero-s')) || 1;
  const lift = () => (start - 1) * title.offsetHeight;
  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut', duration: 1 },
    scrollTrigger: { trigger: section, start: () => `top ${navHeight()}`, end: '+=55%', pin: true, scrub: 0.6, invalidateOnRefresh: true },
  });
  tl.fromTo(title, { scale: start, force3D: false }, { scale: 1, force3D: false }, 0);
  if (kick) tl.fromTo(kick, { y: () => -lift() }, { y: 0 }, 0);
  tl.fromTo(proof, { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: 'power3.out', duration: 0.5, stagger: 0.08 }, 0.3);
  if (ground) tl.fromTo(ground, { opacity: 1 }, { opacity: 0.55, ease: 'none' }, 0);
  tl.fromTo(drive, { speed: 1 }, { speed: 0.35, ease: 'none' }, 0);
}

/** 2 · The products: the track slides sideways while the reel is pinned (scrubbed, linear, so the hand sets
    the pace) and comes to rest with a frame centred: it snaps to the nearest frame (not projected by speed), 0.25 to 0.6s on
    power2.inOut, after a 0.1s pause. Each screen moves against its frame by its depth, at most 6vw, inside
    the frame's own clip, so the layers part as they pass and never leave their product. */
function reel(home: HTMLElement) {
  const section = $(home, '.reel');
  const track = $(home, '.reel-track');
  const bar = $(home, '.reel-progress');
  if (!section || !track) return;
  const frames = $$(track, '.rf');
  const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
  const range = { trigger: section, start: () => `top ${navHeight()}`, end: () => `+=${distance() * 0.7}`, invalidateOnRefresh: true };
  const snap = frames.length > 1 ? { snapTo: 1 / (frames.length - 1), duration: { min: 0.25, max: 0.6 }, delay: 0.1, ease: 'power2.inOut', inertia: false } : undefined;
  const move = gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { ...range, pin: true, scrub: 0.8, anticipatePin: 1, snap } });
  if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { ...range, scrub: 0.8 } });
  for (const frame of frames) {
    for (const layer of $$(frame, '[data-depth]')) {
      const travel = () => (Number(layer.dataset.depth) - 1) * window.innerWidth * 0.13;
      gsap.fromTo(layer, { x: () => travel() }, {
        x: () => -travel(), ease: 'none',
        scrollTrigger: { trigger: frame, containerAnimation: move, start: 'left right', end: 'right left', scrub: true, invalidateOnRefresh: true },
      });
    }
  }
}

/** 2, on a phone: the frames stack; their layers drift vertically by depth as each frame crosses the screen. */
function reelLite(home: HTMLElement) {
  for (const frame of $$(home, '.rf')) {
    for (const layer of $$(frame, '[data-depth]')) {
      const travel = (Number(layer.dataset.depth) - 1) * 56;
      gsap.fromTo(layer, { y: travel }, { y: -travel, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  }
}

/** 3 · The band runs on its own (70 s a loop) and takes the scroll's direction and speed: scrolling down
    pushes it on, scrolling up turns it back, and it eases to its idle pace in 1.2 s on power2.out. */
function band(home: HTMLElement) {
  const section = $(home, '.band');
  const track = $(home, '.band-track');
  if (!section || !track) return () => {};
  const loop = gsap.to(track, { xPercent: -50, duration: 70, ease: 'none', repeat: -1, paused: true });
  // Far into the repeats, so turning back never runs into the start.
  loop.totalTime(loop.duration() * 1000);
  let direction = 1;
  let held = false;
  ScrollTrigger.create({
    trigger: section, start: 'top bottom', end: 'bottom top',
    onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
    onUpdate: (self) => {
      if (held) return;
      direction = self.direction;
      const push = gsap.utils.clamp(0, 12, Math.abs(self.getVelocity()) / 160);
      gsap.timeline({ overwrite: true })
        .to(loop, { timeScale: direction * (1 + push), duration: 0.18, ease: 'power1.out' })
        .to(loop, { timeScale: direction, duration: 1.2, ease: 'power2.out' });
    },
  });
  // It stops under a pointer, as before (fine pointers only).
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const stop = () => { held = true; gsap.to(loop, { timeScale: 0, duration: 0.4, ease: 'power2.out', overwrite: true }); };
  const go = () => { held = false; gsap.to(loop, { timeScale: direction, duration: 0.6, ease: 'power2.out', overwrite: true }); };
  if (fine) { section.addEventListener('pointerenter', stop); section.addEventListener('pointerleave', go); }
  return () => { section.removeEventListener('pointerenter', stop); section.removeEventListener('pointerleave', go); };
}

/** 4 · The manifesto lights word by word (opacity 0.2 to 1, scrubbed); the ground under it fades to a
    quarter and comes back only to 0.4 for the reading that follows. */
function manifesto(home: HTMLElement, ground: HTMLElement | null) {
  const section = $(home, '.manifesto');
  const words = $$(home, '.manifesto .mw');
  if (!section || words.length === 0) return;
  gsap.fromTo(words, { opacity: 0.2 }, {
    opacity: 1, ease: 'none', stagger: 0.12,
    scrollTrigger: { trigger: $(section, '.manifesto-text'), start: 'top 80%', end: 'bottom 45%', scrub: 0.4 },
  });
  if (!ground) return;
  gsap.fromTo(ground, { opacity: 0.55 }, { opacity: 0.25, ease: 'none', immediateRender: false, scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 35%', scrub: true } });
  gsap.fromTo(ground, { opacity: 0.25 }, { opacity: 0.4, ease: 'none', immediateRender: false, scrollTrigger: { trigger: section, start: 'bottom 70%', end: 'bottom top', scrub: true } });
}

/** The thread: one bright line down the left rail, its head kept at 62% of the screen, so the page draws
    itself as it is read; each chapter's crop mark lights as the head passes it. */
function thread(home: HTMLElement) {
  const line = $(home, '.thread-line');
  const head = $(home, '.thread-head');
  const rules = $$(home, '.rule');
  if (!line || !head) return;
  let top = 0;
  let marks: { el: HTMLElement; y: number }[] = [];
  const measure = () => {
    top = home.getBoundingClientRect().top + window.scrollY;
    // A rule inside a pinned section is measured where its spacer starts: that does not move while pinned.
    marks = rules.map((el) => {
      const box = (el.closest('.pin-spacer') as HTMLElement | null) ?? el;
      return { el, y: box.getBoundingClientRect().top + window.scrollY - top };
    });
  };
  const draw = () => {
    const height = home.offsetHeight;
    const y = Math.min(height, Math.max(0, window.scrollY + window.innerHeight * 0.62 - top));
    line.style.transform = `scaleY(${y / height})`;
    head.style.transform = `translateY(${y}px)`;
    for (const m of marks) m.el.toggleAttribute('data-lit', m.y <= y);
  };
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: draw, onRefresh: () => { measure(); draw(); } });
}

export function Story() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const home = document.querySelector<HTMLElement>('.home');
    if (!home) return;
    const ground = $(home, '.ground');
    const mm = gsap.matchMedia();
    mm.add({ full: FULL, lite: LITE }, (context) => {
      const full = Boolean(context.conditions?.full);
      // The reel's sideways layout depends on this (home.css); set before anything is measured.
      home.dataset.story = full ? 'full' : 'lite';
      if (full) {
        hero(home, ground);
        reel(home);
      } else {
        if (ground) gsap.fromTo(ground, { opacity: 1 }, { opacity: 0.55, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
        reelLite(home);
      }
      const unband = band(home);
      manifesto(home, ground);
      thread(home);
      return () => {
        unband();
        delete home.dataset.story;
        for (const el of $$(home, '.rule[data-lit]')) el.removeAttribute('data-lit');
        drive.speed = 1;
      };
    });
    // Images and fonts change the page's height after load; measure again once they have.
    const settle = () => ScrollTrigger.refresh();
    window.addEventListener('load', settle);
    document.fonts?.ready.then(settle);
    return () => { window.removeEventListener('load', settle); mm.revert(); };
  }, []);
  return null;
}
