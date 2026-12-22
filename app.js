(() => {
  const $ = s => document.querySelector(s);
  const money = n => 'GH₵ ' + Number(n).toLocaleString('en-GB');
  const byId = id => PRODUCTS.find(p => p.id === id);
  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids); return n;
  };

  /* ── Products ── */
  document.querySelectorAll('[data-group]').forEach(list => {
    PRODUCTS.filter(p => p.group === list.dataset.group).forEach(p => {
      const img = el('img', { src: p.images[0][0], alt: p.images[0][1], loading: 'lazy', decoding: 'async' });
      const card = el('button', { type: 'button', className: 'piece' + (p.tile ? ' on-' + p.tile : '') },
        el('span', { className: 'piece-img' }, img),
        el('span', { className: 'piece-info' },
          el('span', { className: 'piece-name' }, p.name, el('small', { textContent: p.colour })),
          el('span', { className: 'piece-price', textContent: p.soldOut ? 'Sold out' : money(p.price) })));
      card.dataset.id = p.id;
      card.addEventListener('click', () => openProduct(p));
      list.append(el('li', {}, card));
    });
  });

  /* ── Dialog basics ── */
  document.querySelectorAll('dialog').forEach(d => {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  });

  /* ── Product dialog ── */
  const pd = $('#product');
  let current = null, size = null;
  function openProduct(p) {
    current = p; size = p.sizes.length === 1 ? p.sizes[0] : null;
    $('#p-name').textContent = p.name;
    $('#p-colour').textContent = p.colour;
    $('#p-price').textContent = money(p.price);
    $('#p-text').textContent = p.text;
    $('#p-stage').className = 'stage' + (p.tile ? ' on-' + p.tile : '');
    const show = i => {
      Object.assign($('#p-img'), { src: p.images[i][0], alt: p.images[i][1] });
      [...$('#p-views').children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    };
    $('#p-views').replaceChildren(...(p.images.length > 1 ? p.images : []).map(([src, alt], i) =>
      el('button', { type: 'button', ariaLabel: alt, onclick: () => show(i) }, el('img', { src, alt: '' }))));
    show(0);
    $('#p-sizes').replaceChildren(...p.sizes.map(s => {
      const input = el('input', { type: 'radio', name: 'size', value: s, checked: s === size });
      input.addEventListener('change', () => { size = s; $('#p-error').hidden = true; });
      return el('label', {}, input, el('span', { textContent: s }));
    }));
    $('#p-error').hidden = true;
    $('#p-add').disabled = p.soldOut;
    $('#p-add').textContent = p.soldOut ? 'Sold out' : 'Add to bag';
    pd.showModal();
    pd.scrollTop = 0;
  }
  $('#p-add').addEventListener('click', () => {
    if (!size) { $('#p-error').hidden = false; $('#p-sizes input').focus(); return; }
    const line = bag.find(x => x.id === current.id && x.size === size);
    line ? line.qty++ : bag.push({ id: current.id, size, qty: 1 });
    save(); pd.close(); openBag();
  });

  /* ── Bag (remembered on the customer's device) ── */
  const KEY = 'octbr-bag';
  let bag = [];
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) bag = saved.filter(x => {
      const p = x && byId(x.id);
      return p && !p.soldOut && p.sizes.includes(x.size) && Number.isInteger(x.qty) && x.qty > 0;
    });
  } catch {}
  const total = () => bag.reduce((s, x) => s + byId(x.id).price * x.qty, 0);
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch {}
    draw();
  }
  function draw() {
    const count = bag.reduce((s, x) => s + x.qty, 0);
    $('#bag-count').textContent = count;
    $('#bag-open').setAttribute('aria-label', `Open bag, ${count} ${count === 1 ? 'piece' : 'pieces'}`);
    $('#bag-empty').hidden = count > 0;
    $('#bag-foot').hidden = count === 0;
    $('#bag-total').textContent = money(total());
    $('#bag-lines').replaceChildren(...bag.map(x => {
      const p = byId(x.id);
      const step = (d, label, sign) => el('button', { type: 'button', ariaLabel: `${label} ${p.name}`, textContent: sign,
        onclick: () => { x.qty += d; if (x.qty < 1) bag = bag.filter(y => y !== x); save(); $('#bag [data-close]').focus(); } });
      return el('li', {},
        el('span', { className: 'line-img' + (p.tile ? ' on-' + p.tile : '') }, el('img', { src: p.images[0][0], alt: '' })),
        el('div', {}, el('strong', { textContent: p.name }),
          el('small', { textContent: x.size === 'One size' ? x.size : 'Size ' + x.size }),
          el('div', { className: 'qty' }, step(-1, 'Remove one', '−'), el('span', { textContent: x.qty }), step(1, 'Add one', '+'))),
        el('span', { className: 'line-price', textContent: money(p.price * x.qty) }));
    }));
  }
  function openBag() { if (!$('#bag').open) $('#bag').showModal(); }
  $('#bag-open').addEventListener('click', openBag);
  $('#bag-order').addEventListener('click', () => {
    const lines = bag.map((x, i) => {
      const p = byId(x.id);
      return `${i + 1}. ${p.name} (${p.colour}), ${x.size === 'One size' ? 'one size' : 'size ' + x.size}, x${x.qty}: ${money(p.price * x.qty)}`;
    });
    const msg = `Hello OCTBR DPT, I'd like to order:\n\n${lines.join('\n')}\n\nSubtotal: ${money(total())}\n\nPlease confirm availability, delivery and payment.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
  document.querySelectorAll('[data-whatsapp]').forEach(a => { a.href = 'https://wa.me/' + WHATSAPP; });
  draw();
})();
