import { comparar } from './motor.js';
import { EXEMPLO } from './base-conhecimento.js';

const $ = id => document.getElementById(id);
const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const mostrar = (el, msg) => { el.hidden = !msg; if (msg) el.textContent = msg; };
let confirmados = new Set(), resultado = null;

/* ---------- arquivo ---------- */
let pdfjs;
async function lerPdf(dados) {
  if (!pdfjs) {
    // Carregar o leitor na própria página dispensa um processo separado
    globalThis.pdfjsWorker = await import('./lib/pdf.worker.js');
    pdfjs = await import('./lib/pdf.js');
    pdfjs.GlobalWorkerOptions.workerSrc = new URL('./lib/pdf.worker.js', import.meta.url).href;
  }
  const doc = await pdfjs.getDocument({ data: dados, isEvalSupported: false }).promise, partes = [];
  for (let n = 1; n <= Math.min(doc.numPages, 15); n++) {
    let txt = '', y = null, fimX = 0;
    for (const i of (await (await doc.getPage(n)).getTextContent()).items) {
      if (i.str === undefined) continue;
      const ny = i.transform[5], alt = Math.abs(i.transform[3]) || 10;
      if (y !== null && Math.abs(ny - y) > alt * 0.5 && !txt.endsWith('\n')) txt += '\n';
      else if (y !== null && i.str.trim() && i.transform[4] - fimX > alt * 0.2 && !/\s$/.test(txt)) txt += ' ';
      txt += i.str; if (i.hasEOL && !txt.endsWith('\n')) txt += '\n';
      if (i.str.trim()) { y = ny; fimX = i.transform[4] + i.width; }
    }
    partes.push(txt);
  }
  return partes.join('\n').replace(/^Page \d+ of \d+$/gm, '');
}
async function lerWord(dados) {
  if (!globalThis.mammoth) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'lib/mammoth.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
  return (await globalThis.mammoth.extractRawText({ arrayBuffer: dados })).value.replace(/\n{2,}/g, '\n');
}
async function receber(f) {
  if (!f) return;
  mostrar($('erroCv'), ''); $('nomeArq').textContent = 'Lendo ' + f.name + '…';
  try {
    const ext = f.name.split('.').pop().toLowerCase();
    if (ext === 'doc') throw Error('Este é o formato antigo do Word (.doc). Abra no Word, salve como .docx ou PDF e envie de novo.');
    if (!['pdf', 'docx', 'txt'].includes(ext)) throw Error('Envie um arquivo PDF, Word (.docx) ou .txt.');
    if (f.size > 15e6) throw Error('O arquivo passa de 15 MB. Salve uma versão menor em PDF.');
    const dados = await f.arrayBuffer();
    const t = ext === 'pdf' ? await lerPdf(dados) : ext === 'docx' ? await lerWord(dados) : new TextDecoder().decode(dados);
    if (t.trim().length < 80) throw Error('O arquivo não tem texto que dê para ler. Deve ser uma imagem ou foto: os sistemas das empresas também não conseguem ler. Salve o currículo em PDF direto do Word ou Google Docs.');
    $('cv').value = t.trim(); $('nomeArq').textContent = f.name + ' (trocar)';
  } catch (e) {
    $('nomeArq').textContent = 'Escolher PDF ou Word';
    mostrar($('erroCv'), /[ãéçí.]/.test(e.message) && !/^(Failed|Invalid|Can't)/.test(e.message) ? e.message : e.name === 'PasswordException' ? 'O PDF tem senha. Salve uma cópia sem senha e envie.' : 'Não consegui abrir este arquivo. Tente salvar de novo em PDF ou cole o texto.');
  }
  $('arquivo').value = '';
}
$('arquivo').onchange = e => receber(e.target.files[0]);
const solta = $('solta');
solta.ondragover = e => { e.preventDefault(); solta.classList.add('em'); };
solta.ondragleave = () => solta.classList.remove('em');
solta.ondrop = e => { e.preventDefault(); solta.classList.remove('em'); receber(e.dataTransfer.files[0]); };
$('perfil').oninput = e => { $('ajudaIn').hidden = !e.target.value.trim(); };

/* ---------- link da vaga ---------- */
export function limparPagina(md) {
  const tit = (md.match(/^Title:\s*(.+)$/m) || [])[1] || '';
  let t = md.replace(/^[\s\S]*?Markdown Content:\s*/, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '');
  t = t.split('\n').filter(l => !/^\W*(\[[^\]]*\]\([^)]*\)\W*)+$/.test(l)).join('\n'); // menus
  t = t.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^\s*#+\s*/gm, '').replace(/^[=\-*_]{3,}\s*$/gm, '').replace(/\*\*|__|\\(?=[-*_.])/g, '').replace(/^\s*[*+]\s+/gm, '- ').replace(/\n{3,}/g, '\n\n').trim();
  return (tit ? tit.split(/ \| | - (?=[^-]*$)/)[0] + '\n\n' : '') + t;
}
const COLE = ' Abra o anúncio, copie o texto e cole abaixo.';
$('buscar').onclick = async () => {
  const info = $('infoVaga'), b = $('buscar'); let u;
  info.className = 'aviso';
  try { let v = $('link').value.trim(); if (!v) throw 0; if (!/^https?:/i.test(v)) v = 'https://' + v; u = new URL(v); if (!u.hostname.includes('.')) throw 0; }
  catch { info.classList.add('erro'); return mostrar(info, 'Cole o endereço completo do anúncio, começando com https://'); }
  b.disabled = true; mostrar(info, 'Buscando o anúncio. Pode levar uns 20 segundos.');
  try {
    const r = await fetch('https://r.jina.ai/' + u.href, { signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw Error();
    const bruto = await r.text(), t = limparPagina(bruto);
    if (t.length < 350 || /Target URL returned error|authwall|verify you are human|just a moment/i.test(bruto.slice(0, 1500))) throw Error();
    $('vaga').value = t.slice(0, 20000); mostrar(info, 'Pronto. Confira o texto abaixo e apague o que não for da vaga.');
  } catch { info.classList.add('erro'); mostrar(info, 'Este site não deixou ler o anúncio pelo link.' + COLE); }
  b.disabled = false;
};
$('link').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('buscar').click(); } };

/* ---------- resultado ---------- */
const COR = { ok: 'var(--ok)', parcial: 'var(--quase)', falta: 'var(--falta)' };
const ST = { ok: 'no currículo', parcial: 'parecido', falta: 'não encontrei' };
function evidencia(i) {
  if (i.confirmado && i.status !== 'ok') return 'Você disse que tem. Falta escrever no currículo.';
  if (i.semNivel) return 'Você cita o idioma, mas não o nível.';
  if (i.foraDaArea) return `“${i.evidencia}”. Confira se o seu curso conta como área aceita.`;
  if (i.id === 'tempo') return i.evidencia + '.';
  if (!i.evidencia) return '';
  const e = i.evidencia.length > 130 ? i.evidencia.slice(0, 130).replace(/\s+\S*$/, '') + '…' : i.evidencia;
  return (i.final === 'parcial' && i.parecida ? `Você cita ${i.parecida}: ` : '') + `“${e}”`;
}
function desenhar() {
  const r = resultado = comparar($('cv').value, $('vaga').value, confirmados);
  $('num').innerHTML = `${r.nota}<small>%</small>`;
  $('veredito').textContent = r.faixa.titulo; $('texto').textContent = r.faixa.texto;
  mostrar($('alerta'), r.poucoConfiavel ? 'Reconheci poucos requisitos neste anúncio, então a porcentagem é pouco confiável. Confira se colou o texto inteiro da vaga.' : r.teto ? 'Limitei a nota porque mais da metade dos conhecimentos obrigatórios não aparece no currículo.' : '');
  $('barras').innerHTML = r.detalhe.map(d => `<div class="bar"><span>${h(d.nome)} <span class="nota">vale ${d.peso}%</span></span><b>${d.nota}%</b><i style="--v:${d.nota}%;--c:${COR[d.nota >= 75 ? 'ok' : d.nota >= 35 ? 'parcial' : 'falta']}"></i></div>`).join('');
  let p = 0, a = ''; const t = r.vaga.texto;
  r.marcas.forEach(m => { a += h(t.slice(p, m.ini)) + `<mark class="${m.status}">${h(t.slice(m.ini, m.fim))}</mark>`; p = m.fim; });
  $('anuncio').innerHTML = a + h(t.slice(p));
  const grupo = (nome, l) => l.length ? `<h3 class="gr">${nome}</h3><ul class="req">${l.map(i => `<li><div class="cab"><strong>${h(i.rotulo)}</strong><mark class="st ${i.final}">${i.confirmado && i.status !== 'ok' ? 'falta escrever' : ST[i.final]}</mark></div>${evidencia(i) ? `<p>${h(evidencia(i))}</p>` : ''}${i.status !== 'ok' && ['tecnicas', 'comportamentais'].includes(i.grupo) ? `<label><input type="checkbox" data-id="${h(i.id)}" ${i.confirmado ? 'checked' : ''}>Tenho, só não escrevi</label>` : ''}</li>`).join('')}</ul>` : '';
  $('lista').innerHTML = grupo('Exigido', r.itens.filter(i => i.tipo === 'requisitos' || i.tipo === 'geral')) + grupo('Usado no dia a dia', r.itens.filter(i => i.tipo === 'atividades')) + grupo('Diferencial', r.itens.filter(i => i.tipo === 'desejavel'))
    + (r.condicoes.length ? `<h3 class="gr">Só você sabe</h3><ul class="req">${r.condicoes.map(c => `<li><strong>${h(c)}</strong><p>Não entra na nota. Confirme antes de se candidatar.</p></li>`).join('')}</ul>` : '');
  $('caixaModelo').hidden = !r.resumo; $('modelo').textContent = r.resumo;
  const Q = { alta: 'Faça primeiro', media: 'Melhora bastante', baixa: 'Ajuste fino' };
  $('dicas').innerHTML = r.dicas.map(d => `<div class="dica"><div><h3>${h(d.titulo)}</h3><div class="q">${Q[d.nivel]}</div></div><div><p>${h(d.texto)}</p>${d.exemplos.length ? `<ul>${d.exemplos.map(e => `<li>${h(e)}</li>`).join('')}</ul>` : ''}</div></div>`).join('');
  $('entrevista').innerHTML = r.entrevista.map(g => `<div><h3 style="margin-bottom:10px">${h(g.titulo)}</h3>${g.perguntas.map(q => q.d ? `<details><summary>${h(q.p)}</summary><p>${h(q.d)}</p></details>` : `<div class="so">${h(q.p)}</div>`).join('')}</div>`).join('');
}
$('lista').onchange = e => {
  const id = e.target.dataset.id; if (!id) return;
  e.target.checked ? confirmados.add(id) : confirmados.delete(id);
  desenhar(); $('lista').querySelector(`[data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true });
};
$('form').onsubmit = e => {
  e.preventDefault();
  const c = $('cv').value.trim(), v = $('vaga').value.trim();
  mostrar($('erroCv'), c.length < 80 ? ($('perfil').value.trim() ? 'O link do LinkedIn sozinho não basta. Envie o PDF do perfil ou cole o texto.' : 'Envie seu currículo ou cole o texto dele.') : '');
  mostrar($('erroVaga'), v.length < 80 ? ($('link').value.trim() ? 'Toque em Buscar para trazer o texto da vaga, ou cole o anúncio.' : 'Cole o texto do anúncio ou busque pelo link.') : '');
  const erro = [$('erroCv'), $('erroVaga')].find(x => !x.hidden);
  if (erro) return erro.scrollIntoView({ block: 'center' });
  confirmados = new Set(); desenhar();
  $('res').hidden = false; $('res').focus({ preventScroll: true }); $('res').scrollIntoView();
};
$('exemplo').onclick = () => { $('cv').value = EXEMPLO.curriculo; $('vaga').value = EXEMPLO.vaga; $('nomeArq').textContent = 'Escolher PDF ou Word'; $('infoVaga').className = 'aviso'; mostrar($('infoVaga'), 'Exemplo com pessoa e vaga fictícias.'); $('form').requestSubmit(); };
$('nova').onclick = () => { $('vaga').value = ''; $('link').value = ''; $('infoVaga').hidden = true; $('res').hidden = true; $('t2').scrollIntoView(); $('link').focus({ preventScroll: true }); };
async function copiar(b, t) { const o = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Copiado'; } catch { b.textContent = 'Não consegui copiar'; } setTimeout(() => b.textContent = o, 2000); }
$('copiarModelo').onclick = e => copiar(e.target, resultado.resumo);
$('copiarTudo').onclick = e => {
  const r = resultado, L = [`${r.vaga.cargo}: ${r.nota}% (${r.faixa.titulo})`, r.faixa.texto, '', 'REQUISITOS', ...r.itens.map(i => `- ${i.rotulo}: ${ST[i.final]}`), ...r.condicoes.map(c => `- ${c}: confirme você`), '', 'CURRÍCULO'];
  r.dicas.forEach(d => L.push(`- ${d.titulo}. ${d.texto}`, ...d.exemplos.map(x => '    ' + x))); L.push('', 'ENTREVISTA');
  r.entrevista.forEach(g => { L.push('', g.titulo); g.perguntas.forEach(q => L.push('- ' + q.p, ...(q.d ? ['    ' + q.d] : []))); });
  copiar(e.target, L.join('\n'));
};
// Ao publicar uma versão nova, devolve o que a pessoa já tinha preenchido
const hot = globalThis.claude?.hot;
hot?.snapshot?.(() => ({ cv: $('cv').value, vaga: $('vaga').value }));
hot?.ready?.(d => { if (d?.cv) $('cv').value = d.cv; if (d?.vaga) $('vaga').value = d.vaga; });
