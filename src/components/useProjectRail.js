import { useCallback, useEffect, useRef, useState } from "react";

export function useProjectRail(count) {
  const rail = useRef(null);
  const drag = useRef(null);
  const [active, setActive] = useState(0);
  const go = useCallback(index => {
    const node = rail.current;
    const target = node.children[Math.max(0, Math.min(index, count - 1))];
    node.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
  }, [count]);

  useEffect(() => {
    // Only consume a vertical wheel gesture if the gallery has another slide
    // in that direction. Native horizontal trackpad and touch scrolling stay intact.
    const node = rail.current;
    let lastStep = -Infinity;
    let distance = 0;
    let lastWheel = -Infinity;
    function wheel(event) {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      // Let the page reach the gallery before paging through the projects.
      const box = node.getBoundingClientRect();
      if (box.top > innerHeight * .4 || box.bottom < innerHeight * .6) return;
      const direction = Math.sign(event.deltaY);
      const now = performance.now();
      if (now - lastWheel > 160 || Math.sign(distance) !== direction) distance = 0;
      lastWheel = now;
      const current = Math.round(node.scrollLeft / node.children[1].offsetLeft);
      if (current + direction < 0 || current + direction >= count) return;
      event.preventDefault();
      if (now - lastStep < 520) return;
      distance += event.deltaY * (event.deltaMode ? 40 : 1);
      if (Math.abs(distance) < 32) return;
      lastStep = now;
      distance = 0;
      go(current + direction);
    }
    node.addEventListener("wheel", wheel, { passive: false });
    return () => node.removeEventListener("wheel", wheel);
  }, [count, go]);

  function endDrag(event) {
    if (!drag.current) return;
    const { start, index } = drag.current;
    drag.current = null;
    const node = event.currentTarget;
    const dx = start - event.clientX;
    delete node.dataset.dragging;
    const step = event.type === "pointerup" && Math.abs(dx) > 36 ? Math.sign(dx) : 0;
    go(index + step);
  }

  const events = {
    onScroll(event) {
      const node = event.currentTarget;
      const index = Math.round(node.scrollLeft / node.children[1].offsetLeft);
      setActive(Math.min(count - 1, Math.max(0, index)));
    },
    onKeyDown(event) {
      const next = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: count - 1 }[event.key];
      if (typeof next !== "number") return;
      event.preventDefault();
      event.currentTarget.focus({ preventScroll: true });
      go(next);
    },
    onPointerDown(event) {
      if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("a,button")) return;
      const node = event.currentTarget;
      node.setPointerCapture(event.pointerId);
      drag.current = { index: active, start: event.clientX, left: node.scrollLeft };
      node.dataset.dragging = "true";
    },
    onPointerMove(event) {
      if (!drag.current) return;
      event.currentTarget.scrollLeft = drag.current.left + drag.current.start - event.clientX;
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onLostPointerCapture: endDrag,
  };
  return { rail, active, go, events };
}
