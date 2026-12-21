module.exports = {
  slug: 'index',
  titulo: 'Calculadora CLT 2026: salário líquido, rescisão, férias, 13º e hora extra',
  descricao: 'Calculadoras trabalhistas gratuitas com as tabelas de 2026: salário líquido, rescisão, férias, 13º salário e hora extra. Sem cadastro.',
  h1: 'Calculadoras trabalhistas 2026',
  sub: 'Confira seus direitos com as tabelas oficiais de INSS e Imposto de Renda de 2026, incluindo a isenção até R$ 5 mil.',
  conteudo: (calcs) => `<ul class="lista">${calcs.map((c) => `<li><a href="${c.slug}.html"><strong>${c.h1}</strong><br>${c.sub}</a></li>`).join('')}</ul>
<h2>Por que conferir</h2>
<p>Erros em holerite e em rescisão são comuns. Com estas calculadoras você compara o valor que a empresa pagou com o que a lei manda pagar, em poucos segundos. Os cálculos rodam no seu navegador: nenhum dado sai do seu aparelho.</p>`,
};
