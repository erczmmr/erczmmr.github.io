/* Motor de comparação. Não conhece nenhuma profissão: tudo vem de base-conhecimento.js */
import * as B from './base-conhecimento.js';

/* ---------- texto ---------- */
// Troca cada letra por uma sem acento, mantendo o tamanho: as posições batem com o original.
export const dobrar = t => Array.from({ length: t.length }, (_, i) => {
  const c = t[i].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return c.length === 1 ? c : c ? c[0] : ' ';
}).join('');
const arrumar = t => t.normalize('NFC').replace(/\r\n?/g, '\n').replace(/[\u00a0\t]/g, ' ').replace(/ {2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
const esc = s => s.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
const cortar = (t, n = 150) => t.length <= n ? t : t.slice(0, n).replace(/\s+\S*$/, '') + '…';
const limparMarcador = l => l.replace(/^[^\p{L}\p{N}(]+/u, '').trim();
const listar = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a.at(-1);
const temTermo = (dob, termos) => termos.some(t => new RegExp(`(^|[^a-z0-9])${esc(t)}(?![a-z0-9])`).test(dob));

/* ---------- índice de competências ---------- */
const COMP = new Map(), TERMOS = [];
const ler = (texto, area, comportamental) => texto.trim().split('\n').forEach(l => {
  const [nome, sin, par] = l.split('|').map(x => x.trim());
  COMP.set(nome, { nome, area, comportamental, parecidas: (par || '').split(';').map(x => x.trim()).filter(Boolean) });
  sin.split(';').map(x => x.trim()).filter(Boolean).forEach(s => {
    const exato = s[0] === '!', ferramenta = s[0] === '~', aberto = s.endsWith('*');
    const t = s.replace(/^[!~]/, '').replace(/\*$/, '');
    TERMOS.push({
      nome, exato, ferramenta: ferramenta ? (B.EQUIVALENTES[t] || t) : null,
      re: new RegExp(`(?<![A-Za-z0-9${t[0] === '.' ? '' : '@'}])${esc(t)}${aberto ? '[a-z]*' : ''}(?![A-Za-z0-9+#$&])`, 'g'),
    });
  });
});
Object.entries(B.AREAS).forEach(([id, a]) => ler(a.itens, id, false));
ler(B.COMPORTAMENTAIS, 'comportamental', true);

// Acha competências no texto. Se um termo está dentro de outro maior, fica o maior.
function achar(texto) {
  const dob = dobrar(texto), r = [];
  for (const t of TERMOS) {
    t.re.lastIndex = 0;
    for (const m of (t.exato ? texto : dob).matchAll(t.re)) r.push({ nome: t.nome, ferramenta: t.ferramenta, ini: m.index, fim: m.index + m[0].length });
  }
  r.sort((a, b) => (b.fim - b.ini) - (a.fim - a.ini));
  const ok = [];
  for (const x of r) if (!ok.some(y => x.ini < y.fim && y.ini < x.fim)) ok.push(x);
  return ok.sort((a, b) => a.ini - b.ini);
}

const VAZIAS = new Set('a o as os de do da dos das e em no na nos nas um uma para por com sem que se ou ao aos sua seu suas seus como mais ser ter voce nossa nosso area areas empresa trabalho trabalhar experiencia conhecimento conhecimentos boa bom realizar atuar garantir apoiar junto demais entre sobre todo toda todos ate anos ano vaga atividades equipe time clientes cliente desejavel obrigatorio diferencial afins disponibilidade'.split(' '));
const raizes = t => [...new Set((dobrar(t).match(/[a-z]{3,}/g) || []).filter(w => !VAZIAS.has(w)).map(w => w.length > 6 ? w.slice(0, 6) : w.replace(/s$/, '')))];

/* ---------- seções ---------- */
function titulo(linha, secoes) {
  const l = dobrar(limparMarcador(linha)).replace(/[:.\-–—!?\s]+$/, '').trim();
  if (!l || l.length > 60) return null;
  let melhor = null;
  for (const s of secoes) for (const t of s.termos) {
    const igual = l === t, comeca = l.startsWith(t + ' ') && l.split(' ').length <= t.split(' ').length + 3 && /[:?]\s*$/.test(linha);
    if ((igual || comeca) && (!melhor || t.length > melhor.t.length)) melhor = { s, t };
  }
  return melhor && melhor.s;
}
function linhas(texto) { let p = 0; return texto.split('\n').map(t => { const o = { t, ini: p }; p += t.length + 1; return o; }); }

/* ---------- currículo ---------- */
const MESES = { jan: 0, fev: 1, feb: 1, mar: 2, abr: 3, apr: 3, mai: 4, may: 4, jun: 5, jul: 6, ago: 7, aug: 7, set: 8, sep: 8, out: 9, oct: 9, nov: 10, dez: 11, dec: 11 };
const DATA = `(?:(${Object.keys(MESES).join('|')})[a-z]*\\.?\\s*(?:de|/|-)?\\s*|(\\d{1,2})\\s*/\\s*)?((?:19|20)\\d\\d)`;
const PERIODO = new RegExp(`${DATA}\\s*(?:-|–|—|\\ba\\b|\\bate\\b|\\bto\\b)\\s*(?:(?:o\\s+)?(atual\\w*|presente?|hoje|momento|current|now)|${DATA})`, 'g');
function periodos(texto, hoje) {
  const agora = hoje.getFullYear() * 12 + hoje.getMonth() + 1, r = [];
  for (const m of dobrar(texto).matchAll(PERIODO)) {
    const mes = (a, n, pad) => a ? MESES[a] : n && +n <= 12 ? +n - 1 : pad;
    const ini = +m[3] * 12 + mes(m[1], m[2], 0);
    const fim = m[4] ? agora : +m[7] * 12 + (m[5] || m[6] ? mes(m[5], m[6], 0) + 1 : m[3] === m[7] ? 12 : 0);
    if (fim > ini && fim <= agora + 1 && ini > 1960 * 12) r.push({ ini, fim, atual: !!m[4] });
  }
  return r.sort((a, b) => a.ini - b.ini);
}
function nivelFormacao(dob, vaga) {
  const andamento = /cursando|em andamento|incomplet|previsao|em curso|trancad|\bestudantes? de\b/.test(dob);
  let achados = B.FORMACAO.filter(f => temTermo(dob, f.termos));
  if (temTermo(dob, B.FORMACAO[2].termos) && !/(^|[^-\s])\s*(ensino superior|bacharel|superior completo|graduacao (completa|em))/.test(dob.replace(/pos[- ]graduacao/g, '')))
    achados = achados.filter(f => f.nivel !== 5);
  if (vaga && !/curso|formacao|ensino|complet|^\W*tecnico/.test(dob)) achados = achados.filter(f => f.nivel !== 3);
  if (andamento) achados = achados.map(f => f.nivel === 5 ? B.FORMACAO.find(x => x.nivel === 4) : f);
  return achados;
}
function idiomasDe(texto) {
  const r = {};
  for (const l of texto.split('\n')) {
    const d = dobrar(l), pos = [];
    for (const [nome, ts] of Object.entries(B.IDIOMAS)) for (const t of ts) {
      const m = d.match(new RegExp(`(?<![a-z])${t}(?![a-z])`)); if (m) pos.push({ nome, i: m.index, f: m.index + t.length });
    }
    pos.sort((a, b) => a.i - b.i).forEach((p, k) => {
      const depois = d.slice(p.f, pos[k + 1]?.i ?? p.f + 60), antes = d.slice(k ? pos[k - 1].f : Math.max(0, p.i - 25), p.i);
      const nv = B.NIVEIS_IDIOMA.find(n => temTermo(depois, n.termos)) || B.NIVEIS_IDIOMA.find(n => temTermo(antes, n.termos));
      if (!r[p.nome] || (nv && nv.nivel > (r[p.nome].nivel || 0))) r[p.nome] = { nivel: nv?.nivel || 0, nomeNivel: nv?.nome || '', linha: l.trim() };
    });
  }
  return r;
}
export function lerCurriculo(bruto, hoje = new Date()) {
  const texto = arrumar(bruto), ls = linhas(texto), sec = {};
  let atual = 'topo';
  for (const l of ls) {
    const s = titulo(l.t, B.SECOES_CURRICULO);
    if (s) { atual = s.id; sec[atual] ??= []; } else (sec[atual] ??= []).push(l.t);
  }
  const semEstudo = Object.entries(sec).filter(([k]) => k !== 'formacao' && k !== 'outros').map(([, v]) => v.join('\n')).join('\n');
  const per = periodos(semEstudo, hoje);
  let meses = 0, fim = 0; const lacunas = [];
  for (const p of per) {
    if (fim && p.ini - fim > 6) lacunas.push(p.ini - fim);
    meses += Math.max(0, p.fim - Math.max(p.ini, fim)); fim = Math.max(fim, p.fim);
  }
  const agora = hoje.getFullYear() * 12 + hoje.getMonth() + 1;
  if (fim && agora - fim > 6) lacunas.push(agora - fim);
  if (!per.length) { const m = dobrar(texto).match(/(\d{1,2})\s*\+?\s*anos de (experiencia|atuacao|carreira)/); if (m) meses = +m[1] * 12; }
  const comp = new Map();
  for (const a of achar(texto)) {
    const i = texto.lastIndexOf('\n', a.ini) + 1, f = texto.indexOf('\n', a.fim);
    const linha = limparMarcador(texto.slice(i, f < 0 ? undefined : f));
    const c = comp.get(a.nome) || { ferramentas: new Set(), termos: new Set(), linha: '' };
    if (a.ferramenta) c.ferramentas.add(a.ferramenta);
    c.termos.add(texto.slice(a.ini, a.fim));
    if (!c.linha || (linha.length > c.linha.length && linha.length < 220)) c.linha = linha;
    comp.set(a.nome, c);
  }
  for (let v = 0; v < 2; v++) for (const [n, c] of [...comp]) for (const x of B.IMPLICA[n] || []) if (!comp.has(x)) comp.set(x, { ferramentas: new Set(), termos: new Set(), linha: c.linha, por: n });
  const form = ls.flatMap(l => nivelFormacao(dobrar(l.t)).map(f => ({ ...f, linha: l.t.trim() }))).sort((a, b) => b.nivel - a.nivel)[0];
  return { texto, dob: dobrar(texto), sec, meses, temDatas: per.length > 0, periodos: per, lacunas, comp, formacao: form, idiomas: idiomasDe(texto), raizes: new Set(raizes(texto)) };
}

/* ---------- vaga ---------- */
const NUM = { um: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, dez: 10 };
export function lerVaga(bruto) {
  let texto = arrumar(bruto);
  // Anúncio colado sem quebras de linha: separa por marcador, ponto e vírgula ou frase
  if (texto.split('\n').length < 5) texto = texto.replace(/\s*[•●▪·]\s*/g, '\n- ').replace(/;\s+/g, ';\n').replace(/([.!?])\s+(?=[A-ZÀ-Ú])/g, '$1\n').trim();
  const ls = linhas(texto), itens = [];
  let sec = { tipo: 'geral', peso: 0.8 };
  const cargo = limparMarcador((ls.find(l => limparMarcador(l.t).length > 2) || { t: '' }).t).replace(/^(vaga|cargo|título|titulo)( de| para)?\s*[:\-–]?\s*/i, '');
  ls.forEach((l, n) => {
    const s = titulo(l.t, B.SECOES_VAGA);
    if (s) { sec = s; return; }
    let t = l.t, ini = l.ini;
    const dp = t.indexOf(':');
    if (dp > 0 && dp < 45) { const s2 = titulo(t.slice(0, dp + 1), B.SECOES_VAGA); if (s2) { sec = s2; t = t.slice(dp + 1); ini += dp + 1; } }
    if (!t.trim() || !sec.peso || limparMarcador(l.t) === cargo && n < 3) return;
    const d = dobrar(t);
    let tipo = sec.tipo, peso = sec.peso;
    if (temTermo(d, B.MARCA_DESEJAVEL)) { tipo = 'desejavel'; peso = 0.35; } else if (temTermo(d, B.MARCA_OBRIGATORIO)) { tipo = 'requisitos'; peso = 1; }
    itens.push({ t, d, ini, tipo, peso });
  });
  return { texto, cargo: cortar(cargo, 90), itens };
}

/* ---------- comparação ---------- */
const OBRIG = t => t === 'requisitos' || t === 'geral';
export function comparar(textoCurriculo, textoVaga, confirmados = new Set(), hoje = new Date()) {
  const cv = lerCurriculo(textoCurriculo, hoje), vaga = lerVaga(textoVaga);
  const itens = new Map(), marcas = [], atividades = [], condicoes = [];
  const juntar = i => { const a = itens.get(i.id); if (!a) itens.set(i.id, i); else if (i.peso > a.peso) { a.peso = i.peso; a.tipo = i.tipo; } return itens.get(i.id); };

  const avaliar = a => {
    const c = cv.comp.get(a.nome);
    if (c && (!a.ferramenta || c.ferramentas.has(a.ferramenta))) return { status: 'ok', evidencia: c.linha, termosCv: [...c.termos], por: c.por };
    if (c) return { status: 'parcial', evidencia: c.linha, parecida: [...c.termos][0] || c.por };
    const p = COMP.get(a.nome).parecidas.find(x => cv.comp.has(x));
    return p ? { status: 'parcial', evidencia: cv.comp.get(p).linha, parecida: [...cv.comp.get(p).termos][0] || p } : { status: 'falta' };
  };

  for (const l of vaga.itens) {
    // Turno, mudança, viagem: só a pessoa sabe. Aparece, mas não entra na nota.
    if (/\b(disponibilidade|residir|morar|reside|turnos?|escala \d|viagens|viajar)\b/.test(l.d) && l.tipo !== 'atividades') {
      const c = limparMarcador(l.t), o = l.t.indexOf(c); condicoes.push(c);
      marcas.push({ ini: l.ini + o, fim: l.ini + o + c.length, id: 'condicao' }); continue;
    }
    const ach = achar(l.t), regs = [];
    ach.forEach(a => {
      const rotulo = l.t.slice(a.ini, a.fim), c = COMP.get(a.nome);
      const id = a.nome + (a.ferramenta ? ':' + a.ferramenta : '');
      const it = juntar({ id, grupo: c.comportamental ? 'comportamentais' : 'tecnicas', nome: a.nome, rotulo: a.ferramenta ? rotulo : a.nome, termo: rotulo, area: c.area, tipo: l.tipo, peso: l.peso, ...avaliar(a) });
      regs.push({ a, it });
      marcas.push({ ini: l.ini + a.ini, fim: l.ini + a.fim, id });
    });
    // "X, Y ou Z": basta ter um
    let g = [];
    const fechar = () => { if (g.length > 1 && g.ou) { const bom = g.find(r => r.it.status === 'ok') || g.find(r => confirmados.has(r.it.id)); if (bom) g.forEach(r => { if (r.it !== bom.it && r.it.status !== 'ok') r.it.dispensado = bom.it.rotulo; }); } };
    regs.forEach((r, k) => {
      const entre = k ? l.d.slice(regs[k - 1].a.fim, r.a.ini) : null;
      if (entre !== null && /^\s*(,|\/|\(|,?\s*ou( em| com)?)\s*$/.test(entre)) { g.push(r); if (/ou/.test(entre)) g.ou = true; } else { fechar(); g = [r]; }
    });
    fechar();

    // Idiomas
    for (const [nome, x] of Object.entries(idiomasDe(l.t))) {
      const pede = x.nivel || 2, tem = cv.idiomas[nome], nv = tem ? tem.nivel || 2 : 0;
      const nm = B.NIVEIS_IDIOMA.find(n => n.nivel === pede).nome, id = 'idioma:' + nome;
      juntar({ id, grupo: 'idiomas', nome, rotulo: x.nivel ? `${nome} ${nm}` : nome, tipo: l.tipo, peso: l.peso, nota: Math.min(1, nv / pede), status: nv >= pede ? 'ok' : nv ? 'parcial' : 'falta', evidencia: tem?.linha, semNivel: tem && !tem.nivel });
      const m = l.d.match(new RegExp(B.IDIOMAS[nome].join('|'))); marcas.push({ ini: l.ini + m.index, fim: l.ini + m.index + m[0].length, id });
    }
    // Tempo de experiência
    const me = l.d.match(/(\d{1,2}|um|dois|duas|tres|quatro|cinco|seis|sete|oito|dez)\s*(?:\(\w+\)\s*)?(?:\+|ou mais|a \d+)?\s*(anos?|meses)/);
    if (me && /experiencia|atuacao|vivencia|atuando/.test(l.d)) {
      const q = (NUM[me[1]] || +me[1]) * (me[2] === 'meses' ? 1 : 12), nota = Math.min(1, cv.meses / q);
      juntar({ id: 'tempo', grupo: 'experiencia', nome: 'Tempo de experiência', rotulo: `${me[0].trim()} de experiência`, tipo: l.tipo, peso: l.peso, pede: q, nota, status: nota >= 1 ? 'ok' : nota >= 0.5 ? 'parcial' : 'falta', evidencia: cv.meses ? `Somei ${tempo(cv.meses)} pelas datas do currículo` : 'Não achei datas de início e fim no currículo' });
      marcas.push({ ini: l.ini + me.index, fim: l.ini + me.index + me[0].length, id: 'tempo' });
    }
    // Formação
    const f = nivelFormacao(l.d, true).sort((a, b) => a.nivel - b.nivel)[0];
    if (f && l.tipo !== 'atividades') {
      const tem = cv.formacao?.nivel || 0;
      let nota = tem >= f.nivel ? 1 : tem === f.nivel - 1 ? 0.5 : 0, foraDaArea = false;
      const area = l.d.match(/\bem ([^.;(]{4,120})/);
      if (nota === 1 && f.nivel >= 3 && area && !/andamento|qualquer area/.test(l.d)) {
        const estudo = new Set(raizes((cv.sec.formacao || [cv.formacao.linha]).join(' ')));
        const pede = raizes(area[1].replace(/ensino|superior|completo|cursos?|correlat\w*|formacao|graduacao/g, ' '));
        if (pede.length && !pede.some(x => estudo.has(x))) { nota = 0.6; foraDaArea = true; }
      }
      juntar({ id: 'formacao', grupo: 'formacao', nome: 'Formação', rotulo: cortar(limparMarcador(l.t), 80), tipo: l.tipo, peso: l.peso, nota, foraDaArea, status: nota >= 1 ? 'ok' : nota >= 0.5 ? 'parcial' : 'falta', evidencia: cv.formacao?.linha });
      const tm = f.termos.map(x => [l.d.indexOf(x), x]).find(x => x[0] >= 0); if (tm) marcas.push({ ini: l.ini + tm[0], fim: l.ini + tm[0] + tm[1].length, id: 'formacao' });
    }
    // Linha que a base não conhece: compara as palavras
    const rz = raizes(l.t), sobre = rz.length ? rz.filter(x => cv.raizes.has(x)).length / rz.length : 0;
    const conhecida = regs.length || itens.has('tempo') && me || f || Object.keys(idiomasDe(l.t)).length;
    if (!conhecida && rz.length >= 2 && (l.tipo === 'requisitos' || l.tipo === 'desejavel')) {
      const id = 'texto:' + l.ini, corpo = limparMarcador(l.t), st = sobre >= 0.6 ? 'ok' : sobre >= 0.3 ? 'parcial' : 'falta';
      juntar({ id, grupo: 'tecnicas', texto: true, nome: corpo, rotulo: cortar(corpo, 90), tipo: l.tipo, peso: l.peso * 0.5, status: st });
      const o = l.t.indexOf(corpo); marcas.push({ ini: l.ini + o, fim: l.ini + o + corpo.length, id });
    }
    if (l.tipo === 'atividades' && rz.length >= 2) atividades.push({ regs, sobre });
  }

  const valor = i => confirmados.has(i.id) ? 1 : i.nota ?? { ok: 1, parcial: B.LIMITES.valorParecido, falta: 0 }[i.status];
  const lista = [...itens.values()].filter(i => !i.dispensado || i.status === 'ok');
  lista.forEach(i => { i.confirmado = confirmados.has(i.id); i.final = i.confirmado ? 'ok' : i.status; });

  // Sem tempo pedido no texto, usa o nível do cargo
  const dc = dobrar(vaga.cargo), sen = [...B.SENIORIDADE].reverse().find(s => temTermo(dc, s.termos));
  const media = l => { const p = l.reduce((s, i) => s + i.peso, 0); return p ? l.reduce((s, i) => s + i.peso * valor(i), 0) / p : null; };
  const partes = {};
  for (const g of ['tecnicas', 'comportamentais', 'idiomas', 'experiencia', 'formacao']) partes[g] = media(lista.filter(i => i.grupo === g));
  if (partes.experiencia === null && sen && sen.anos) partes.experiencia = Math.min(1, cv.meses / (sen.anos * 12));
  // Tempo em outra área conta pouco
  if (partes.tecnicas !== null && partes.tecnicas < 0.5 && partes.experiencia) {
    partes.experiencia *= Math.max(0.2, partes.tecnicas / 0.5);
    const t = lista.find(i => i.id === 'tempo');
    if (t && t.status === 'ok' && partes.tecnicas < 0.25) { t.final = 'parcial'; t.evidencia += ', mas em atividades diferentes das desta vaga'; }
  }
  if (atividades.length) partes.atividades = atividades.reduce((s, a) => s + Math.max(a.regs.length ? a.regs.reduce((x, r) => x + valor(r.it), 0) / a.regs.length : 0, Math.min(1, a.sobre * 1.3)), 0) / atividades.length;
  // Grupo só com itens desejáveis pesa menos
  const forca = g => { const l = lista.filter(i => i.grupo === g); return l.length && l.every(i => i.tipo === 'desejavel') ? 0.35 : 1; };
  const detalhe = Object.keys(B.PESOS).filter(g => partes[g] !== null && partes[g] !== undefined).map(g => ({ id: g, nome: B.NOMES_PESOS[g], nota: Math.round(partes[g] * 100), peso: B.PESOS[g] * forca(g) }));
  const total = detalhe.reduce((s, d) => s + d.peso, 0);
  let nota = total ? detalhe.reduce((s, d) => s + d.peso * partes[d.id], 0) / total * 100 : 0;
  detalhe.forEach(d => d.peso = Math.round(d.peso / total * 100));

  const obrig = lista.filter(i => i.grupo === 'tecnicas' && !i.texto && OBRIG(i.tipo));
  let teto = false;
  if (obrig.length >= 3 && obrig.filter(i => i.final === 'falta').length > obrig.length / 2 && nota > B.LIMITES.tetoFaltandoMetadeObrigatorios) { nota = B.LIMITES.tetoFaltandoMetadeObrigatorios; teto = true; }
  nota = Math.round(nota);

  const criterios = lista.filter(i => i.grupo !== 'comportamentais').length;
  const ordem = { requisitos: 0, geral: 0, atividades: 1, desejavel: 2 }, st = { falta: 0, parcial: 1, ok: 2 };
  lista.sort((a, b) => ordem[a.tipo] - ordem[b.tipo] || (a.grupo === 'comportamentais') - (b.grupo === 'comportamentais') || st[a.status] - st[b.status]);
  const r = { nota, faixa: B.FAIXAS.find(f => nota >= f.min), teto, detalhe, condicoes, itens: lista, marcas: limparMarcas(marcas, itens, confirmados), vaga, cv, sen, poucoConfiavel: criterios < B.LIMITES.minimoCriterios };
  r.dicas = dicasCurriculo(r); r.entrevista = dicasEntrevista(r); r.resumo = modeloResumo(r);
  return r;
}
function limparMarcas(ms, itens, conf) {
  const r = [];
  ms.sort((a, b) => a.ini - b.ini || b.fim - a.fim).forEach(m => { const i = itens.get(m.id); if (!r.length || m.ini >= r.at(-1).fim) r.push({ ...m, status: !i ? 'condicao' : conf.has(m.id) || i.dispensado ? 'ok' : i.status }); });
  return r;
}
export function tempo(m) { const a = Math.floor(m / 12), r = m % 12, p = []; if (a) p.push(a + (a > 1 ? ' anos' : ' ano')); if (r) p.push(r + (r > 1 ? ' meses' : ' mês')); return p.join(' e ') || 'menos de 1 mês'; }

/* ---------- dicas para o currículo ---------- */
function dicasCurriculo({ itens, vaga, cv }) {
  const D = [], add = (nivel, titulo, texto, exemplos) => D.push({ nivel, titulo, texto, exemplos: exemplos || [] });
  const tec = itens.filter(i => i.grupo === 'tecnicas');
  const conf = itens.filter(i => i.confirmado && i.status !== 'ok');
  if (conf.length) add('alta', 'Escreva no currículo o que você disse que tem', 'Coloque cada item em Competências e também dentro de um emprego, contando onde usou.', conf.map(i => `${i.rotulo}: em qual trabalho, para fazer o quê e com que resultado`));
  const falta = tec.filter(i => i.final === 'falta' && OBRIG(i.tipo));
  if (falta.length) add('alta', 'Inclua o que a vaga exige, se você tem', 'Estes pedidos não aparecem no currículo. Só escreva o que é verdade: na entrevista vão perguntar. Se não tem, um curso curto já em andamento pode entrar em Cursos.', falta.slice(0, 8).map(i => i.rotulo));
  const parc = tec.filter(i => i.final === 'parcial' && i.parecida && i.tipo !== 'desejavel');
  if (parc.length) add('alta', 'Aproxime o que você já faz do que a vaga pede', 'Você tem experiência parecida. Deixe a ligação clara no texto.', parc.slice(0, 6).map(i => `A vaga pede ${i.rotulo}. Você cita ${i.parecida}.`));
  const troca = tec.filter(i => i.status === 'ok' && !i.texto && i.termosCv && !i.termosCv.some(t => dobrar(t) === dobrar(i.termo)) && !cv.dob.includes(dobrar(i.termo)));
  if (troca.length) add('media', 'Use as mesmas palavras da vaga', 'Sistemas de triagem e recrutadores procuram o termo do anúncio.', troca.slice(0, 6).map(i => i.termosCv.length ? `Você escreveu “${i.termosCv[0]}”. A vaga diz “${i.termo}”.` : `Você cita ${i.por}. Escreva também “${i.termo}”.`));
  const nucleo = raizes(vaga.cargo.replace(/pleno|s[êe]nior|j[úu]nior|\bjr\b|\bpl\b|\bsr\b/gi, '')), topo = new Set(raizes([...(cv.sec.topo || []), ...(cv.sec.resumo || [])].join(' ')));
  if (nucleo.length && nucleo.filter(x => topo.has(x)).length / nucleo.length < 0.6) add('media', 'Coloque o cargo da vaga no começo', `Quem lê decide em segundos. Escreva “${vaga.cargo}” como objetivo, logo abaixo do seu nome.`);

  const tex = [...(cv.sec.experiencia || []), ...(cv.sec.resumo || [])].map(limparMarcador).filter(l => l.length > 15);
  const fr = [];
  for (const l of tex) for (const [v, n] of Object.entries(B.VERBOS_FRACOS)) if (temTermo(dobrar(l), [v]) && !fr.some(x => x.includes(cortar(l, 80)))) fr.push(`“${cortar(l, 80)}” Comece por: ${n}.`);
  if (fr.length) add('media', 'Troque frases passivas por ações', 'Diga o que você fez, não o que estava sob sua responsabilidade.', fr.slice(0, 4));
  const ativ = (cv.sec.experiencia || []).map(limparMarcador).filter(l => l.length > 35 && !/\d/.test(l));
  const rel = ativ.map(l => ({ l, n: achar(l).filter(a => itens.some(i => i.nome === a.nome)).length })).sort((a, b) => b.n - a.n);
  if (rel.length) add('media', 'Ponha números nos resultados', 'Quantidade, prazo, dinheiro ou porcentagem. Estimativa honesta vale.', rel.slice(0, 3).map(x => `“${cortar(x.l, 90)}” Quanto? Com que frequência? O que melhorou?`));
  const cl = Object.entries(B.CLICHES).filter(([c]) => temTermo(cv.dob, [c]));
  if (cl.length) add('baixa', 'Corte frases prontas', 'Todo currículo diz isso. Use o espaço para uma prova.', cl.slice(0, 4).map(([c, d]) => { const i = cv.dob.indexOf(c); return `“${cv.texto.slice(i, i + c.length)}”: ${d}`; }));
  const des = itens.filter(i => i.final === 'falta' && i.tipo === 'desejavel');
  if (des.length) add('baixa', 'Diferenciais que somam pontos', 'Não eliminam ninguém, mas desempatam. Cite se tiver algum contato.', des.slice(0, 6).map(i => i.rotulo));
  if (Object.values(cv.idiomas).some(x => !x.nivel)) add('baixa', 'Informe o nível de cada idioma', 'Sem nível, quem lê supõe o básico.');
  const dados = B.DADOS_DESNECESSARIOS.filter(d => d.re.test(cv.texto)).map(d => d.nome);
  if (dados.length) add('media', 'Tire dados pessoais que ninguém precisa', `Encontrei: ${listar(dados)}. Não ajudam na seleção e expõem você.`);
  const sem = [];
  if (!/[\w.+-]+@[\w-]+\.\w+/.test(cv.texto)) sem.push('e-mail');
  if (!/\(?\d{2}\)?\s*9?\d{4}[\s-]?\d{4}/.test(cv.texto)) sem.push('telefone com DDD');
  if (!/linkedin\.com/i.test(cv.texto)) sem.push('link do LinkedIn');
  if (sem.length) add(sem.length > 1 ? 'media' : 'baixa', 'Complete seus contatos', `Não encontrei: ${listar(sem)}.`);
  const secs = ['resumo', 'experiencia', 'formacao', 'competencias'].filter(s => !cv.sec[s]).map(s => B.SECOES_CURRICULO.find(x => x.id === s).nome);
  if (secs.length) add(secs.length > 2 ? 'media' : 'baixa', 'Separe o currículo com títulos comuns', `Sistemas de triagem procuram seções com nome conhecido. Não reconheci: ${listar(secs)}.`);
  if (!cv.temDatas) add('media', 'Coloque mês e ano em cada emprego', 'Use o formato “mar/2021 - fev/2023”. Sem data, não dá para somar sua experiência.');
  const n = cv.texto.split(/\s+/).length;
  if (n > 1100) add('baixa', 'Encurte para até duas páginas', `São cerca de ${n} palavras. Reduza os empregos antigos a uma linha.`);
  if (n < 120) add('media', 'Conte mais sobre o que você fez', `São só ${n} palavras. Descreva de três a cinco atividades por emprego.`);
  const o = { alta: 0, media: 1, baixa: 2 };
  return D.sort((a, b) => o[a.nivel] - o[b.nivel]);
}
function modeloResumo({ itens, vaga, cv }) {
  const tem = itens.filter(i => i.final === 'ok' && i.grupo === 'tecnicas' && !i.texto).slice(0, 4).map(i => i.rotulo);
  if (!tem.length) return '';
  return `${vaga.cargo}\n\nProfissional com ${cv.meses >= 12 ? tempo(Math.floor(cv.meses / 12) * 12) + ' de experiência' : 'experiência'} em ${listar(tem)}. Na [empresa], [o que você fez], com [resultado em número]. [Uma frase sobre o que você pode entregar nesta vaga.]`;
}

/* ---------- entrevista ---------- */
function dicasEntrevista({ itens, vaga, cv, sen }) {
  const E = [], tec = itens.filter(i => i.grupo === 'tecnicas' && !i.texto);
  const perg = (i, k) => { const l = B.PERGUNTAS_TECNICAS[i.area] || B.PERGUNTAS_TECNICAS.gestao; return l[k % l.length].replace('{x}', i.rotulo); };
  const vistos = {}, usadas = new Set(), fortes = [];
  for (const i of tec.filter(i => i.final === 'ok')) {
    const k = vistos[i.area] = (vistos[i.area] ?? -1) + 1; if (k > 1 || usadas.has(i.evidencia) && i.evidencia) { continue; }
    usadas.add(i.evidencia);
    fortes.push({ p: perg(i, k), d: i.confirmado && i.status !== 'ok' ? 'Você disse que tem isso, mas não está no currículo. Prepare um caso real, com contexto, o que fez e resultado.' : `Conte a partir do que está no seu currículo: “${cortar(i.evidencia, 120)}”. Diga o contexto, o que você fez e o resultado.` });
    if (fortes.length === 4) break;
  }
  if (fortes.length) E.push({ titulo: 'Onde você é forte', perguntas: fortes });
  const fracos = tec.filter(i => i.final !== 'ok' && i.tipo !== 'desejavel').sort((a, b) => b.peso - a.peso).slice(0, 4).map(i => i.final === 'parcial' && i.parecida
    ? { p: `Você tem experiência com ${i.rotulo}?`, d: `Diga que seu contato é com ${i.parecida}, o que há em comum e em quanto tempo você se adapta.` }
    : { p: `A vaga pede ${i.rotulo}. Como você lidaria com isso?`, d: 'Não invente. Admita, conte algo que você aprendeu rápido e diga o que já começou a estudar sobre o assunto.' });
  const t = itens.find(i => i.id === 'tempo');
  if (t && t.final !== 'ok') fracos.push({ p: 'Seu tempo de experiência é menor que o pedido. Por que devemos chamar você?', d: 'Fale de entregas, não de tempo: um resultado que alguém mais experiente teria orgulho de mostrar.' });
  itens.filter(i => i.grupo === 'idiomas' && i.final !== 'ok').forEach(i => fracos.push({ p: `Podemos fazer uma parte da conversa em ${i.nome.toLowerCase()}?`, d: 'Treine em voz alta uma apresentação de um minuto. Se o nível for básico, diga antes.' }));
  if (fracos.length) E.push({ titulo: 'Onde vão apertar', perguntas: fracos });
  const outras = [];
  if (sen) outras.push(...B.PERGUNTAS_SENIORIDADE[sen.nivel]);
  itens.filter(i => i.grupo === 'comportamentais').slice(0, 4).forEach(i => outras.push({ p: B.PERGUNTAS_COMPORTAMENTAIS[i.nome], d: `A vaga cita “${i.termo}”. Escolha um caso real: a situação, o que cabia a você, o que fez e como terminou.` }));
  const lac = Math.max(0, ...cv.lacunas);
  if (lac > 6) outras.push({ p: 'O que você fez no período sem emprego registrado?', d: `Há um intervalo de cerca de ${tempo(lac)} nas datas. Responda em uma frase, sem se desculpar, e volte para o que você oferece hoje.` });
  if (outras.length) E.push({ titulo: 'Seu jeito de trabalhar', perguntas: outras });
  E.push({ titulo: 'As que sempre aparecem', perguntas: B.PERGUNTAS_GERAIS });
  E.push({ titulo: 'Pergunte você também', perguntas: B.PERGUNTAS_PARA_FAZER.map(p => ({ p, d: '' })) });
  return E;
}
export { dicasCurriculo, dicasEntrevista };
