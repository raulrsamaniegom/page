// Lámina 04: selector de edición (tabs accesibles) e interruptor Render / Ingeniería ↔ Premiación.
export default function premios(root: HTMLElement) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')!)!);

  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const n = tabs.length;
      const k = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
      if (k >= 0) { e.preventDefault(); select(k, true); }
    });
  });

  panels.forEach((panel) => {
    const btns = [...panel.querySelectorAll<HTMLButtonElement>('.award__switch button')];
    btns.forEach((b) => b.addEventListener('click', () => {
      panel.dataset.view = b.dataset.v!;
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    }));
  });
}
