// src/components/companies-show/companies-show.js
// JavaScript scrolls the row one logo per click, wraps at both ends, and shows
// the buttons only when the row overflows. Without it, the buttons stay hidden
// and the row remains scrollable by touch and keyboard.

const root = document.querySelector("[data-companies-show]");
const scroller = root?.querySelector(".companies-show-scroller");
const list = root?.querySelector(".companies-show-list");
const prev = root?.querySelector('[data-direction="prev"]');
const next = root?.querySelector('[data-direction="next"]');

if (root && scroller && list && prev && next) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const getPaddingStart = () => parseFloat(getComputedStyle(scroller).scrollPaddingLeft) || 0;

  // Scroll position at which each logo sits at the start of the visible area.
  const getTargets = () => {
    const origin = scroller.getBoundingClientRect().left;
    const offset = getPaddingStart();

    return [...list.querySelectorAll(".companies-show-item")].map(
      (item) => item.getBoundingClientRect().left - origin + scroller.scrollLeft - offset
    );
  };

  const move = (direction) => {
    const max = scroller.scrollWidth - scroller.clientWidth;
    const current = scroller.scrollLeft;
    const targets = getTargets();
    let left;

    if (direction > 0) {
      left = current >= max - 1 ? 0 : (targets.find((t) => t > current + 1) ?? max);
    } else {
      left = current <= 1 ? max : ([...targets].reverse().find((t) => t < current - 1) ?? 0);
    }

    scroller.scrollTo({
      left,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  };

  const updateVisibility = () => {
    const overflows = scroller.scrollWidth > scroller.clientWidth + 1;
    prev.hidden = !overflows;
    next.hidden = !overflows;
  };

  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));

  const observer = new ResizeObserver(updateVisibility);
  observer.observe(scroller);
  observer.observe(list);
  updateVisibility();
}
