module.exports = {
  slug: 'adicional-noturno', ordem: 6, curto: 'Adicional noturno',
  titulo: 'Calculadora de Adicional Noturno 2026: 20%, hora reduzida e rural 25%',
  descricao: 'Calcule o adicional noturno de 20% com a hora reduzida de 52min30s, ou de 25% para trabalhador rural. Grátis e sem cadastro.',
  h1: 'Calculadora de adicional noturno',
  sub: 'Descubra quanto você deve receber a mais pelas horas trabalhadas à noite, já com a hora noturna reduzida.',
  campos: [
    { nome: 'sal', rotulo: 'Salário bruto (R$)', valor: 2200, obrigatorio: true },
    { nome: 'jornada', rotulo: 'Jornada mensal (horas)', tipo: 'select', valor: '220', opcoes: [['220', '220 h (44 h/semana)'], ['200', '200 h (40 h/semana)'], ['180', '180 h (36 h/semana)'], ['150', '150 h (30 h/semana)']] },
    { nome: 'tipo', rotulo: 'Tipo de trabalho', tipo: 'select', valor: 'urbano', opcoes: [['urbano', 'Urbano ou doméstico (22h às 5h)'], ['rural', 'Rural (21h às 5h na lavoura, 20h às 4h na pecuária)']] },
    { nome: 'horas', rotulo: 'Horas noturnas no mês, contadas no relógio', valor: 154, passo: '0.01', obrigatorio: true },
    { nome: 'pct', rotulo: 'Percentual da convenção coletiva, se for maior que o da lei (%)', valor: 0 },
  ],
  calcular: function (v) {
    const r = CLT.adicionalNoturno(v.sal, Number(v.jornada), v.horas, v.tipo === 'rural', v.pct);
    const n = (x) => x.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
    return { linhas: [['Valor da hora normal', r.valorHora], ['Percentual aplicado', n(r.pct) + '%'], ['Horas noturnas a pagar', n(r.horasPagas) + ' h'], ['Adicional por hora noturna', r.porHora], ['Adicional noturno no mês', r.total, 1]],
      nota: 'Valor bruto, antes de INSS e IR, a somar ao salário. Não inclui horas extras nem o reflexo no descanso semanal (DSR).' };
  },
  conteudo: `<h2>Como calcular o adicional noturno</h2>
<ol><li>Divida o salário pela jornada mensal para achar o valor da hora normal.</li>
<li>Converta as horas do relógio em horas noturnas: multiplique por 60 e divida por 52,5. No trabalho rural, pule esta etapa.</li>
<li>Multiplique o valor da hora pelo percentual do adicional e pelo número de horas noturnas.</li></ol>
<p>Exemplo: salário de R$ 2.200 e jornada de 220 horas dão R$ 10 por hora. Quem trabalha das 22h às 5h em 22 noites soma 154 horas no relógio, que valem 176 horas noturnas. O adicional é de R$ 10 × 20% × 176 = <strong>R$ 352</strong> no mês.</p>
<h2>Horário noturno e percentual mínimo</h2>
<table><tr><th>Trabalho</th><th>Horário noturno</th><th>Adicional mínimo</th><th>Duração da hora</th></tr>
<tr><td>Urbano (CLT, art. 73)</td><td>22h às 5h</td><td>20%</td><td>52min30s</td></tr>
<tr><td>Doméstico (LC 150/2015, art. 14)</td><td>22h às 5h</td><td>20%</td><td>52min30s</td></tr>
<tr><td>Rural, lavoura (Lei 5.889/1973, art. 7º)</td><td>21h às 5h</td><td>25%</td><td>60min</td></tr>
<tr><td>Rural, pecuária (Lei 5.889/1973, art. 7º)</td><td>20h às 4h</td><td>25%</td><td>60min</td></tr></table>
<p>A convenção coletiva da categoria pode garantir um percentual maior. Nesse caso, informe o percentual na calculadora.</p>
<h2>O que é a hora noturna reduzida</h2>
<p>Para o trabalhador urbano e o doméstico, cada 52 minutos e 30 segundos de trabalho noturno contam como uma hora inteira. Por isso, as 7 horas entre 22h e 5h valem 8 horas. Se a contagem reduzida fizer você passar da sua jornada, o excedente é hora extra, que esta calculadora não soma.</p>`,
  faq: [
    ['Quem trabalha depois das 5h continua recebendo adicional noturno?', 'Sim, quando a jornada foi cumprida inteira no período noturno e continuou depois das 5h (Súmula 60, II, do TST). Some essas horas na calculadora. Na escala 12x36 da CLT, a prorrogação já é considerada compensada pelo pagamento mensal (art. 59-A).'],
    ['O adicional noturno entra no 13º e nas férias?', 'Sim, se for pago com habitualidade. Nesse caso, ele integra o salário para todos os efeitos (Súmula 60, I, do TST).'],
    ['O adicional noturno tem desconto de INSS e Imposto de Renda?', 'Sim. Ele soma ao salário do mês e entra na base de cálculo dos dois descontos.'],
  ],
};
