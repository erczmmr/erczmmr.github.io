// node test.js — confere os cálculos contra valores conhecidos de 2026
const C = require('./assets/calc.js');
const eq = (a, b, msg) => { if (Math.abs(a - b) > 0.011) { console.error('FALHOU', msg, a, '!=', b); process.exitCode = 1; } };

eq(C.inss(1621), 121.58, 'inss minimo');
eq(C.inss(8475.55), 988.09, 'inss teto');
eq(C.inss(20000), 988.09, 'inss acima teto');
eq(C.irrf(5000, C.inss(5000)), 0, 'isento ate 5000');
eq(C.irrf(4000, C.inss(4000)), 0, 'isento 4000');
eq(C.irrf(6000, C.inss(6000)), 385.10, 'redutor 6000');
eq(C.irrf(10000, C.inss(10000)), 1569.55, 'sem redutor 10000');
eq(C.irrf(7350, C.inss(7350)) > 0 ? 1 : 0, 1, 'acima de 7350 tributa');
eq(C.salarioLiquido(3000).liquido, 3000 - C.inss(3000), 'liquido 3000');
eq(C.decimoTerceiro(3000, 12).bruto, 3000, '13 cheio');
eq(C.decimoTerceiro(3000, 6).bruto, 1500, '13 meio');
eq(C.ferias(3000).terco, 1000, 'terco ferias');
eq(C.ferias(3000, 30, true).abono, 1000, 'abono 10 dias');
eq(C.horaExtra(2200, 220, 10).extra50, 150, 'hora extra 50');

// adicional noturno
eq(C.adicionalNoturno(2200, 220, 7).horasPagas, 8, '7h no relogio = 8h noturnas');
eq(C.adicionalNoturno(2200, 220, 154).total, 352, 'noturno urbano 20%');
eq(C.adicionalNoturno(2200, 220, 154, true).total, 385, 'noturno rural 25% sem hora reduzida');
eq(C.adicionalNoturno(2200, 220, 154, false, 35).total, 616, 'noturno convencao 35%');
eq(C.adicionalNoturno(2200, 220, 154, false, 10).total, 352, 'convencao menor nao reduz o minimo legal');

// rescisão sem justa causa, aviso indenizado
const r = C.rescisao({ sal: 3000, admissao: '2023-03-10', saida: '2026-12-21', tipo: 'sem_justa', aviso: 'indenizado', fgts: 10000 });
eq(r.anos, 3, 'anos'); eq(r.diasAviso, 39, 'aviso 39 dias');
eq(r.saldo, 2100, 'saldo 21 dias');
eq(r.meses13, 13, '12 de 2026 + jan/2027 projetado');
eq(r.multaFgts, 4000, 'multa 40%');
// pedido de demissão sem cumprir aviso
const p = C.rescisao({ sal: 3000, admissao: '2026-01-05', saida: '2026-06-30', tipo: 'pedido', aviso: 'nao_cumprido' });
eq(p.meses13, 6, '13 jan-jun'); eq(p.mesesFerias, 6, 'ferias 6 meses'); eq(p.descontoAviso, 3000, 'desconto aviso'); eq(p.multaFgts, 0, 'sem multa');
// justa causa: só saldo + vencidas
const j = C.rescisao({ sal: 3000, admissao: '2020-01-01', saida: '2026-05-15', tipo: 'justa', vencidas: 1 });
eq(j.decimo, 0, 'justa sem 13'); eq(j.feriasVenc, 3000, 'vencidas pagas'); eq(j.terco, 1000, 'terco vencidas');

if (!process.exitCode) console.log('OK: todos os testes passaram');
