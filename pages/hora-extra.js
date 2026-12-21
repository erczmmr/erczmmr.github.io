module.exports = {
  slug: 'hora-extra', ordem: 5, curto: 'Hora extra',
  titulo: 'Calculadora de Hora Extra 2026: 50% e 100%',
  descricao: 'Calcule o valor da sua hora extra com adicional de 50% e de 100% a partir do salário e da jornada mensal. Grátis e sem cadastro.',
  h1: 'Calculadora de hora extra',
  sub: 'Descubra quanto vale sua hora normal e quanto você deve receber pelas horas extras.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto (R$)', valor: 2200, obrigatorio: true },
    { nome: 'jornada', rotulo: 'Jornada mensal (horas)', tipo: 'select', valor: '220', opcoes: [['220', '220 h (44 h/semana)'], ['200', '200 h (40 h/semana)'], ['180', '180 h (36 h/semana)'], ['150', '150 h (30 h/semana)']] },
    { nome: 'h50', rotulo: 'Horas extras a 50%', valor: 10, passo: '0.5' },
    { nome: 'h100', rotulo: 'Horas extras a 100%', valor: 0, passo: '0.5' },
  ],
  calcular: function (v) {
    const r = CLT.horaExtra(v.sal, Number(v.jornada), v.h50, v.h100);
    return { linhas: [['Valor da hora normal', r.valorHora], ['Horas extras a 50%', r.extra50], ['Horas extras a 100%', r.extra100], ['Total de horas extras', r.total, 1]],
      nota: 'Valor bruto, antes de INSS e IR. Horas extras habituais também geram reflexo no DSR, férias e 13º.' };
  },
  conteudo: `<h2>Como calcular a hora extra</h2>
<p>Divida o salário pela jornada mensal para achar o valor da hora normal. A hora extra vale pelo menos 50% a mais em dias comuns. Em domingos e feriados não compensados, o adicional costuma ser de 100%. Convenções coletivas podem garantir percentuais maiores.</p>
<p>Exemplo: salário de R$ 2.200 e jornada de 220 horas dão R$ 10 por hora. A hora extra a 50% vale R$ 15, e a 100% vale R$ 20.</p>
<h2>Limite de horas extras</h2>
<p>A CLT permite até 2 horas extras por dia, salvo exceções previstas em lei ou acordo.</p>`,
  faq: [
    ['Qual a jornada mensal de quem trabalha 44 horas por semana?', '220 horas por mês, número usado pela maioria das empresas para calcular o valor da hora.'],
    ['Hora extra tem desconto de INSS e IR?', 'Sim. As horas extras somam-se ao salário do mês e entram na base do INSS e do Imposto de Renda.'],
  ],
};
