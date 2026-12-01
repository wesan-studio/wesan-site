/* Shared moves. Two scenes trade places along the blade's own slant, and the last frame is the first. */
const LEAN = 0.319, AWAY = 1000;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out', duration: 0.6 } });

/** Scene `to` comes up the slant as `from` leaves by it. */
function trade(from, to, at) {
  tl.to(from, { x: AWAY * LEAN, y: -AWAY, duration: 0.9, ease: 'power3.inOut' }, at);
  tl.fromTo(to, { x: -AWAY * LEAN, y: AWAY }, { x: 0, y: 0, duration: 0.9, ease: 'power3.inOut', immediateRender: false }, at);
}
/** Parks a scene below the stage before the film starts. */
const park = (s) => gsap.set(s, { x: -AWAY * LEAN, y: AWAY });

/** The finger taps at x, y; `target` gives under it. */
function tap(x, y, at, target) {
  tl.set('.tap', { left: x, top: y, scale: 1.5, opacity: 0 }, at - 0.32);
  tl.to('.tap', { scale: 1, opacity: 1, duration: 0.28 }, at - 0.3);
  tl.to('.tap', { scale: 0.78, duration: 0.1, ease: 'power2.out' }, at);
  if (target) tl.to(target, { scale: 0.96, duration: 0.1, ease: 'power2.out' }, at).to(target, { scale: 1, duration: 0.35 }, at + 0.1);
  tl.to('.tap', { scale: 1.35, opacity: 0, duration: 0.35 }, at + 0.12);
}
/** A figure counts to its value. */
const count = (el, to, at, duration = 0.9, step = 1) => tl.to(el, { textContent: to, duration, ease: 'power2.out', snap: { textContent: step } }, at);
/** Puts a figure back at once, out of sight. */
const put = (el, value, at) => tl.set(el, { textContent: value }, at);

window.__timelines = window.__timelines || {};
window.__timelines.main = tl;
