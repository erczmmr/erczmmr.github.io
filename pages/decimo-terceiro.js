module.exports = {
  slug: 'decimo-terceiro', ordem: 4, curto: '13º salário',
  titulo: 'Calculadora de 13º Salário 2026: primeira e segunda parcela',
  descricao: 'Calcule seu 13º salário: valor da 1ª e da 2ª parcela, proporcional aos meses trabalhados, com INSS e IR. Grátis e sem cadastro.',
  h1: 'Calculadora de 13º salário',
  sub: 'Saiba o valor de cada parcela do décimo terceiro, cheio ou proporcional.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto (R$)', valor: 3000, obrigatorio: true },
    { nome: 'meses', rotulo: 'Meses trabalhados no ano', valor: 12, passo: '1' },
    { nome: 'deps', rotulo: 'Dependentes no IR', valor: 0, passo: '1' },
  ],
  calcular: function (v) {
    const r = CLT.decimoTerceiro(v.sal, v.meses, v.deps);
    return { linhas: [['13º bruto', r.bruto], ['1ª parcela (até 30/11)', r.parcela1], ['INSS (na 2ª parcela)', -r.inss], ['Imposto de Renda (na 2ª parcela)', -r.irrf], ['2ª parcela (até 20/12)', r.parcela2], ['Total líquido', r.liquido, 1]] };
  },
  conteudo: `<h2>Como o 13º é calculado</h2>
<p>O 13º salário equivale a 1/12 do salário por mês trabalhado no ano. Cada mês só conta se você trabalhou pelo menos 15 dias nele. Médias de horas extras e comissões também entram.</p>
<h2>Primeira e segunda parcela</h2>
<p>A primeira parcela, paga até 30 de novembro, é metade do valor bruto, sem descontos. A segunda, paga até 20 de dezembro, traz todos os descontos: INSS e Imposto de Renda incidem sobre o valor total do 13º.</p>
<h2>13º e a isenção do IR até R$ 5 mil</h2>
<p>O 13º tem tributação exclusiva: o IR é calculado separado do salário do mês. A redução da Lei 15.270/2025 também vale para ele, então um 13º de até R$ 5.000 fica livre de imposto.</p>`,
  faq: [
    ['Quem foi demitido recebe 13º?', 'Sim, o 13º proporcional entra na rescisão, exceto na demissão por justa causa.'],
    ['A primeira parcela do 13º tem desconto?', 'Não. Os descontos de INSS e IR são todos feitos na segunda parcela.'],
    ['Quem trabalhou menos de 15 dias no mês conta aquele mês?', 'Não. Só entra no cálculo o mês com 15 dias ou mais de trabalho.'],
  ],
};
