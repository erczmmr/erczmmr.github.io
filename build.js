// node build.js — gera as páginas HTML, sitemap.xml e robots.txt a partir de pages/*.js
const fs = require('fs');
const path = require('path');
const BASE = 'https://erczmmr.github.io';
const SITE = 'Calculadora CLT';
const hoje = new Date().toISOString().slice(0, 10);

const pages = fs.readdirSync(path.join(__dirname, 'pages')).filter((f) => f.endsWith('.js')).sort()
  .map((f) => require('./pages/' + f));
const calcs = pages.filter((p) => p.campos).sort((a, b) => a.ordem - b.ordem);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const url = (p) => BASE + '/' + (p.slug === 'index' ? '' : p.slug + '.html');

function campo(c) {
  if (c.tipo === 'select') return `<label>${c.rotulo}<select name="${c.nome}">${c.opcoes.map(([v, t]) => `<option value="${v}"${v === c.valor ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;
  if (c.tipo === 'checkbox') return `<label class="check"><input type="checkbox" name="${c.nome}"${c.valor ? ' checked' : ''}> ${c.rotulo}</label>`;
  if (c.tipo === 'date') return `<label>${c.rotulo}<input type="date" name="${c.nome}" required${c.valor ? ` value="${c.valor}"` : ''}></label>`;
  return `<label>${c.rotulo}<input type="number" name="${c.nome}" inputmode="decimal" step="${c.passo || '0.01'}" min="0" value="${c.valor ?? ''}"${c.obrigatorio ? ' required' : ''}></label>`;
}

function render(p) {
  const nav = calcs.map((c) => `<a href="${c.slug}.html">${c.curto}</a>`).join('');
  const faq = p.faq ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  })}</script>` : '';
  const faqHtml = p.faq ? '<h2>Perguntas frequentes</h2>' + p.faq.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('') : '';
  const form = p.campos ? `<section class="card" aria-label="Calculadora">
<form id="calc">${p.campos.map(campo).join('\n')}<button type="submit">Calcular</button></form>
<div id="resultado" tabindex="-1" aria-live="polite" hidden></div>
<p class="aviso">Estimativa com as tabelas oficiais de ${2026}. Não substitui o cálculo do RH ou de um contador.</p></section>
<p class="cta">Quer conferir tudo com calma? O <a href="guia.html">Guia do Trabalhador CLT 2026</a> explica cada linha do holerite e da rescisão, com modelos de mensagem para o RH.</p>
<script src="assets/calc.js"></script><script>window.calcular=${p.calcular.toString()};</script><script src="assets/app.js"></script>` : '';
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.titulo)}</title><meta name="description" content="${esc(p.descricao)}">
<link rel="canonical" href="${url(p)}"><link rel="stylesheet" href="assets/style.css">
<meta property="og:title" content="${esc(p.titulo)}"><meta property="og:description" content="${esc(p.descricao)}"><meta property="og:type" content="website"><meta property="og:url" content="${url(p)}">
${faq}</head><body>
<header><a class="logo" href="./">${SITE}</a><nav aria-label="Calculadoras">${nav}</nav></header>
<main><h1>${p.h1}</h1><p class="sub">${p.sub}</p>
${form}
${typeof p.conteudo === 'function' ? p.conteudo(calcs) : p.conteudo || ''}
${faqHtml}</main>
<footer><p>${SITE} · cálculos feitos no seu navegador, nada é enviado. Tabelas atualizadas em ${hoje}.</p>
<p><a href="guia.html">Guia em PDF</a> · <a href="sobre.html">Sobre</a> · <a href="privacidade.html">Privacidade</a></p></footer>
</body></html>`;
}

for (const p of pages) fs.writeFileSync(path.join(__dirname, p.slug + '.html'), render(p));
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `<url><loc>${url(p)}</loc><lastmod>${hoje}</lastmod></url>`).join('\n')}
</urlset>`);
fs.writeFileSync(path.join(__dirname, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${BASE}/sitemap.xml\n`);
console.log('Geradas', pages.length, 'páginas');
