{
  // Phone number is stored reversed and assembled here, so simple scrapers don't read it from the HTML.
  const nodes = document.querySelectorAll('[data-ph]');
  for (const el of nodes) {
    const digits = el.dataset.ph.split('').reverse().join('');
    const shown = '(' + digits.slice(0, 3) + ') ' + digits.slice(3, 6) + '-' + digits.slice(6);
    const a = document.createElement('a');
    a.href = 'tel:+1' + digits;
    a.textContent = shown;
    el.replaceChildren(a);
  }
  const y = document.getElementById('yr');
  if (y) y.textContent = String(new Date().getFullYear());
  // Skills filter chips
  const chips = document.querySelectorAll('.chip');
  for (const c of chips) {
    c.addEventListener('click', () => {
      const f = c.dataset.f;
      for (const o of chips) o.setAttribute('aria-pressed', String(o === c));
      for (const g of document.querySelectorAll('.sgroup')) g.hidden = !(f === 'all' || g.dataset.cat === f);
    });
  }
}
