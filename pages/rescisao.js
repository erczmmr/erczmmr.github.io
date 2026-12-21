module.exports = {
  slug: 'rescisao', ordem: 2, curto: 'Rescisão',
  titulo: 'Calculadora de Rescisão CLT 2026: sem justa causa, pedido de demissão e acordo',
  descricao: 'Calcule sua rescisão trabalhista 2026: saldo de salário, aviso prévio, 13º e férias proporcionais, multa de 40% do FGTS. Grátis, sem cadastro.',
  h1: 'Calculadora de rescisão trabalhista 2026',
  sub: 'Simule quanto você recebe ao sair da empresa, em qualquer tipo de demissão.',
  campos: [
    { nome: 'sal', rotulo: 'Último salário bruto (R$)', valor: 3000, obrigatorio: true },
    { nome: 'admissao', rotulo: 'Data de admissão', tipo: 'date' },
    { nome: 'saida', rotulo: 'Último dia trabalhado', tipo: 'date' },
    { nome: 'tipo', rotulo: 'Motivo da saída', tipo: 'select', valor: 'sem_justa', opcoes: [['sem_justa', 'Demissão sem justa causa'], ['pedido', 'Pedido de demissão'], ['acordo', 'Acordo (demissão consensual)'], ['justa', 'Demissão por justa causa']] },
    { nome: 'aviso', rotulo: 'Aviso prévio', tipo: 'select', valor: 'indenizado', opcoes: [['indenizado', 'Indenizado (não trabalhado)'], ['trabalhado', 'Trabalhado'], ['nao_cumprido', 'Não cumprido (pedido de demissão)']] },
    { nome: 'vencidas', rotulo: 'Períodos de férias vencidas', valor: 0, passo: '1' },
    { nome: 'fgts', rotulo: 'Saldo do FGTS (R$, opcional)', valor: '' },
    { nome: 'deps', rotulo: 'Dependentes no IR', valor: 0, passo: '1' },
  ],
  calcular: function (v) {
    const r = CLT.rescisao({ sal: v.sal, admissao: v.admissao, saida: v.saida, tipo: v.tipo, aviso: v.aviso, vencidas: v.vencidas, fgts: v.fgts > 0 ? v.fgts : null, deps: v.deps });
    const l = [['Saldo de salário (' + r.saldoDias + ' dias)', r.saldo]];
    if (r.aviso) l.push(['Aviso prévio indenizado (' + r.diasAviso + ' dias)', r.aviso]);
    if (r.decimo) l.push(['13º proporcional (' + r.meses13 + '/12)', r.decimo]);
    if (r.feriasProp) l.push(['Férias proporcionais (' + r.mesesFerias + '/12)', r.feriasProp]);
    if (r.feriasVenc) l.push(['Férias vencidas', r.feriasVenc]);
    if (r.terco) l.push(['1/3 sobre férias', r.terco]);
    l.push(['INSS', -r.inss], ['Imposto de Renda', -r.irrf]);
    if (r.descontoAviso) l.push(['Desconto do aviso não cumprido', -r.descontoAviso]);
    l.push(['Total líquido da rescisão', r.liquido, 1]);
    if (r.multaFgts) l.push(['Multa do FGTS (paga à parte)', r.multaFgts]);
    if (r.saqueFgts) l.push(['Saque do FGTS liberado', r.saqueFgts]);
    let nota = r.fgtsEstimado && r.multaFgts ? 'Saldo do FGTS estimado em 8% do salário por mês trabalhado. Informe o saldo real para um valor exato. ' : '';
    if (r.seguroDesemprego) nota += 'Você pode ter direito ao seguro-desemprego.';
    if (r.meses13 > 12) nota += ' Se o 13º deste ano já foi pago, ele não entra de novo.';
    return { linhas: l, nota };
  },
  conteudo: `<h2>O que entra na rescisão em cada caso</h2>
<table><tr><th>Verba</th><th>Sem justa causa</th><th>Pedido de demissão</th><th>Acordo</th><th>Justa causa</th></tr>
<tr><td>Saldo de salário</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Sim</td></tr>
<tr><td>Aviso prévio indenizado</td><td>Sim</td><td>Não</td><td>Metade</td><td>Não</td></tr>
<tr><td>13º proporcional</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Não</td></tr>
<tr><td>Férias proporcionais + 1/3</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Não</td></tr>
<tr><td>Férias vencidas + 1/3</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Sim</td></tr>
<tr><td>Multa do FGTS</td><td>40%</td><td>Não</td><td>20%</td><td>Não</td></tr>
<tr><td>Saque do FGTS</td><td>100%</td><td>Não</td><td>80%</td><td>Não</td></tr>
<tr><td>Seguro-desemprego</td><td>Sim</td><td>Não</td><td>Não</td><td>Não</td></tr></table>
<h2>Como funciona o aviso prévio</h2>
<p>O aviso prévio é de 30 dias, mais 3 dias por ano completo de empresa, até o máximo de 90 dias (Lei 12.506/2011). Quando é indenizado, esses dias contam como tempo de serviço: aumentam o 13º e as férias proporcionais. No acordo, o aviso indenizado cai pela metade. No pedido de demissão, quem não cumpre o aviso pode ter um salário descontado.</p>
<h2>Regra dos 15 dias</h2>
<p>Para o 13º e as férias proporcionais, cada mês só conta se você trabalhou 15 dias ou mais nele.</p>
<h2>Prazo de pagamento</h2>
<p>A empresa tem até 10 dias corridos, contados do fim do contrato, para pagar a rescisão. O atraso gera multa de um salário a favor do trabalhador (art. 477 da CLT).</p>`,
  faq: [
    ['Quanto tempo a empresa tem para pagar a rescisão?', 'Até 10 dias corridos após o fim do contrato, em qualquer tipo de demissão. Se atrasar, deve pagar multa de um salário.'],
    ['Quem pede demissão recebe o FGTS?', 'Não pode sacar nem recebe multa. O saldo continua na conta e pode ser sacado em outras situações, como compra de imóvel ou aposentadoria.'],
    ['Como funciona a demissão por acordo?', 'Na demissão consensual, o trabalhador recebe metade do aviso prévio indenizado, multa de 20% do FGTS e pode sacar 80% do saldo, mas não tem seguro-desemprego.'],
  ],
};
