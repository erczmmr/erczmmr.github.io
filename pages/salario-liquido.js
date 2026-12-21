module.exports = {
  slug: 'salario-liquido', ordem: 1, curto: 'Salário líquido',
  titulo: 'Calculadora de Salário Líquido 2026 (com nova isenção do IR até R$ 5 mil)',
  descricao: 'Calcule seu salário líquido 2026: desconto de INSS, IRRF com a isenção até R$ 5.000 da Lei 15.270/2025 e dependentes. Grátis e sem cadastro.',
  h1: 'Calculadora de salário líquido 2026',
  sub: 'Descubra quanto cai na conta depois do INSS e do Imposto de Renda, já com a isenção até R$ 5.000.',
  campos: [
    { nome: 'bruto', rotulo: 'Salário bruto (R$)', valor: 3000, obrigatorio: true },
    { nome: 'deps', rotulo: 'Dependentes no IR', valor: 0, passo: '1' },
    { nome: 'outros', rotulo: 'Outros descontos (R$)', valor: 0 },
  ],
  calcular: function (v) {
    const r = CLT.salarioLiquido(v.bruto, v.deps, v.outros);
    return { linhas: [['Salário bruto', r.bruto], ['INSS', -r.inss], ['Imposto de Renda', -r.irrf], ['Outros descontos', -r.outros], ['Salário líquido', r.liquido, 1]],
      nota: r.irrf === 0 && v.bruto <= 5000 ? 'Isento de IR: salário até R$ 5.000 (Lei 15.270/2025).' : '' };
  },
  conteudo: `<h2>Como o salário líquido é calculado</h2>
<p>O salário líquido é o bruto menos três descontos principais: <strong>INSS</strong>, <strong>Imposto de Renda retido na fonte (IRRF)</strong> e outros descontos (vale-transporte, plano de saúde, pensão). A ordem importa: primeiro sai o INSS, e o IR é calculado sobre o que sobra.</p>
<h2>Tabela do INSS 2026 (empregado CLT)</h2>
<p>O desconto é progressivo: cada alíquota vale só para a parte do salário dentro da faixa.</p>
<table><tr><th>Faixa de salário</th><th>Alíquota</th></tr>
<tr><td>Até R$ 1.621,00</td><td>7,5%</td></tr><tr><td>R$ 1.621,01 a R$ 2.902,84</td><td>9%</td></tr>
<tr><td>R$ 2.902,85 a R$ 4.354,27</td><td>12%</td></tr><tr><td>R$ 4.354,28 a R$ 8.475,55</td><td>14%</td></tr></table>
<p>Acima do teto de R$ 8.475,55, o desconto para em R$ 988,09.</p>
<h2>Imposto de Renda 2026: isenção até R$ 5.000</h2>
<p>Desde janeiro de 2026, a Lei 15.270/2025 criou um redutor que zera o IR de quem recebe até R$ 5.000 por mês. Entre R$ 5.000,01 e R$ 7.350, o imposto cai de forma gradual (redução de R$ 978,62 − 0,133145 × salário). Acima de R$ 7.350, vale a tabela progressiva normal:</p>
<table><tr><th>Base de cálculo</th><th>Alíquota</th><th>Dedução</th></tr>
<tr><td>Até R$ 2.428,80</td><td>isento</td><td>—</td></tr><tr><td>R$ 2.428,81 a R$ 2.826,65</td><td>7,5%</td><td>R$ 182,16</td></tr>
<tr><td>R$ 2.826,66 a R$ 3.751,05</td><td>15%</td><td>R$ 394,16</td></tr><tr><td>R$ 3.751,06 a R$ 4.664,68</td><td>22,5%</td><td>R$ 675,49</td></tr>
<tr><td>Acima de R$ 4.664,68</td><td>27,5%</td><td>R$ 908,73</td></tr></table>
<p>A base é o salário menos o INSS e R$ 189,59 por dependente, ou o desconto simplificado de R$ 607,20, o que for melhor para você.</p>`,
  faq: [
    ['Quem ganha R$ 5.000 paga Imposto de Renda em 2026?', 'Não. Com a Lei 15.270/2025, quem recebe até R$ 5.000 por mês tem o imposto retido zerado a partir de janeiro de 2026.'],
    ['O INSS é descontado antes do Imposto de Renda?', 'Sim. O INSS é calculado sobre o salário bruto e depois abatido da base de cálculo do Imposto de Renda.'],
    ['Quanto desconta de INSS quem ganha um salário mínimo?', 'Em 2026, o desconto sobre o salário mínimo de R$ 1.621,00 é de R$ 121,58 (7,5%).'],
  ],
};
