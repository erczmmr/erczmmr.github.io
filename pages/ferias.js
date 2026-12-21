module.exports = {
  slug: 'ferias', ordem: 3, curto: 'Férias',
  titulo: 'Calculadora de Férias 2026: valor líquido com 1/3 e venda de 10 dias',
  descricao: 'Calcule o valor das suas férias 2026: 1/3 constitucional, abono de 10 dias, INSS e IR com a isenção até R$ 5 mil. Grátis e sem cadastro.',
  h1: 'Calculadora de férias 2026',
  sub: 'Veja quanto você recebe de férias, com o terço constitucional e a opção de vender 10 dias.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto (R$)', valor: 3000, obrigatorio: true },
    { nome: 'dias', rotulo: 'Dias de férias', valor: 30, passo: '1' },
    { nome: 'deps', rotulo: 'Dependentes no IR', valor: 0, passo: '1' },
    { nome: 'vender', rotulo: 'Vender 10 dias (abono pecuniário)', tipo: 'checkbox' },
  ],
  calcular: function (v) {
    const r = CLT.ferias(v.sal, Math.min(30, v.dias || 30), v.vender, v.deps);
    const l = [['Férias', r.ferias], ['1/3 de férias', r.terco]];
    if (r.abono) l.push(['Abono pecuniário (10 dias)', r.abono], ['1/3 do abono', r.tercoAbono]);
    l.push(['INSS', -r.inss], ['Imposto de Renda', -r.irrf], ['Valor líquido', r.liquido, 1]);
    return { linhas: l, nota: r.abono ? 'O abono pecuniário não tem desconto de INSS nem de IR.' : '' };
  },
  conteudo: `<h2>Como calcular as férias</h2>
<p>O valor das férias é o salário proporcional aos dias de descanso, mais um terço (1/3) garantido pela Constituição. Sobre esse total incidem INSS e Imposto de Renda. Médias de horas extras e adicionais habituais também entram no cálculo.</p>
<h2>Vender 10 dias de férias</h2>
<p>Você pode converter até 1/3 das férias (10 dias) em dinheiro: é o abono pecuniário. Ele também recebe o adicional de 1/3 e não sofre desconto de INSS nem de Imposto de Renda. O pedido deve ser feito até 15 dias antes do fim do período aquisitivo.</p>
<h2>Quando as férias devem ser pagas</h2>
<p>O pagamento deve sair até 2 dias antes do início das férias (art. 145 da CLT).</p>`,
  faq: [
    ['Vender 10 dias de férias vale a pena?', 'Financeiramente, sim: o abono e seu terço não têm desconto de INSS nem de Imposto de Renda. Em troca, você descansa 20 dias em vez de 30.'],
    ['Férias têm desconto de Imposto de Renda em 2026?', 'Têm, mas quem recebe até R$ 5.000 por mês fica isento pela nova regra da Lei 15.270/2025.'],
    ['Posso dividir as férias?', 'Sim, em até três períodos, se o empregado concordar: um deles com pelo menos 14 dias e os outros com pelo menos 5 dias cada.'],
  ],
};
