// Liga o formulário da página à função window.calcular(valores) -> { linhas: [[rótulo, valor, destaque?]], nota? }
(function () {
  const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const form = document.getElementById('calc');
  const out = document.getElementById('resultado');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = {};
    for (const el of form.elements) {
      if (!el.name) continue;
      v[el.name] = el.type === 'checkbox' ? el.checked : el.type === 'number' ? Number(el.value || 0) : el.value;
    }
    try {
      const r = window.calcular(v);
      out.innerHTML = '<table>' + r.linhas.map(([k, x, d]) =>
        `<tr${d ? ' class="destaque"' : ''}><th scope="row">${k}</th><td>${typeof x === 'number' ? brl(x || 0) : x}</td></tr>`).join('') + '</table>' +
        (r.nota ? `<p class="nota">${r.nota}</p>` : '');
    } catch (err) {
      out.innerHTML = `<p class="erro" role="alert">${err.message}</p>`;
    }
    out.hidden = false;
    out.focus();
  });
})();
