// Cálculos trabalhistas CLT. Tabelas 2026 (atualizar todo janeiro).
// Fontes: Portaria interministerial INSS 2026; Lei 15.270/2025 (redutor IRRF).
(function (root) {
  const T = {
    ano: 2026,
    minimo: 1621.0,
    inss: [[1621.0, 0.075], [2902.84, 0.09], [4354.27, 0.12], [8475.55, 0.14]],
    irrf: [[2428.8, 0, 0], [2826.65, 0.075, 182.16], [3751.05, 0.15, 394.16], [4664.68, 0.225, 675.49], [Infinity, 0.275, 908.73]],
    depIR: 189.59,
    simplificado: 607.2,
  };
  const r2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;

  function inss(base) {
    let t = 0, prev = 0;
    for (const [lim, a] of T.inss) {
      if (base > prev) t += (Math.min(base, lim) - prev) * a;
      prev = lim;
    }
    return r2(t);
  }

  // rend = rendimento tributável bruto; usaSimplificado = false para 13º (tributação exclusiva)
  function irrf(rend, inssV, deps = 0, pensao = 0, usaSimplificado = true) {
    const legal = inssV + deps * T.depIR + pensao;
    const ded = usaSimplificado ? Math.max(legal, T.simplificado) : legal;
    const base = Math.max(0, rend - ded);
    let imp = 0;
    for (const [lim, a, d] of T.irrf) if (base <= lim) { imp = base * a - d; break; }
    imp = Math.max(0, imp);
    let red = 0; // redutor Lei 15.270/2025
    if (rend <= 5000) red = Math.min(312.89, imp);
    else if (rend <= 7350) red = Math.max(0, 978.62 - 0.133145 * rend);
    return r2(Math.max(0, imp - red));
  }

  function salarioLiquido(bruto, deps = 0, outros = 0) {
    const i = inss(bruto), ir = irrf(bruto, i, deps);
    return { bruto: r2(bruto), inss: i, irrf: ir, outros: r2(outros), liquido: r2(bruto - i - ir - outros) };
  }

  function ferias(sal, dias = 30, vender = false, deps = 0) {
    const gozo = vender ? Math.min(dias, 20) : dias;
    const f = (sal / 30) * gozo, terco = f / 3;
    const abono = vender ? (sal / 30) * 10 : 0, tercoAbono = abono / 3; // abono pecuniário: sem INSS/IR
    const i = inss(f + terco), ir = irrf(f + terco, i, deps);
    return {
      ferias: r2(f), terco: r2(terco), abono: r2(abono), tercoAbono: r2(tercoAbono), inss: i, irrf: ir,
      liquido: r2(f + terco + abono + tercoAbono - i - ir),
    };
  }

  function decimoTerceiro(sal, meses = 12, deps = 0) {
    const bruto = (sal / 12) * Math.min(12, Math.max(0, meses));
    const p1 = r2(bruto / 2), i = inss(bruto), ir = irrf(bruto, i, deps, 0, false);
    return { bruto: r2(bruto), parcela1: p1, inss: i, irrf: ir, parcela2: r2(bruto - p1 - i - ir), liquido: r2(bruto - i - ir) };
  }

  function horaExtra(sal, jornada = 220, h50 = 0, h100 = 0) {
    const vh = sal / jornada;
    const v50 = vh * 1.5 * h50, v100 = vh * 2 * h100;
    return { valorHora: r2(vh), extra50: r2(v50), extra100: r2(v100), total: r2(v50 + v100) };
  }

  // horas = horas no relógio; urbano/doméstico: 20% e hora de 52min30s; rural: 25% e hora de 60min
  function adicionalNoturno(sal, jornada = 220, horas = 0, rural = false, pctConvencao = 0) {
    const pct = Math.max(rural ? 25 : 20, pctConvencao);
    const vh = sal / jornada, horasPagas = rural ? horas : horas * 60 / 52.5;
    return { valorHora: r2(vh), pct, horasPagas: r2(horasPagas), porHora: r2(vh * pct / 100), total: r2(vh * pct / 100 * horasPagas) };
  }

  // ---- rescisão ----
  const D = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const addDays = (dt, n) => new Date(dt.getTime() + n * 86400000);
  const addMonths = (dt, n) => {
    const y = dt.getUTCFullYear(), m = dt.getUTCMonth() + n, d = dt.getUTCDate();
    const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, m, Math.min(d, last)));
  };
  const daysIncl = (a, b) => Math.round((b - a) / 86400000) + 1;

  function anosCompletos(adm, fim) {
    let n = 0;
    while (addMonths(adm, 12 * (n + 1)) <= addDays(fim, 1)) n++;
    return n;
  }
  // meses do 13º no ano da data final (mês conta com 15+ dias trabalhados)
  function meses13(adm, fim) {
    let n = 0;
    for (let m = 0; m <= fim.getUTCMonth(); m++) {
      const ini = new Date(Date.UTC(fim.getUTCFullYear(), m, 1));
      const end = new Date(Date.UTC(fim.getUTCFullYear(), m + 1, 0));
      const a = adm > ini ? adm : ini, b = fim < end ? fim : end;
      if (b >= a && daysIncl(a, b) >= 15) n++;
    }
    return n;
  }
  // meses de férias proporcionais desde o último aniversário de admissão
  function mesesFerias(adm, fim) {
    const ini = addMonths(adm, 12 * anosCompletos(adm, fim));
    let n = 0, cur = ini;
    while (addMonths(cur, 1) <= addDays(fim, 1)) { n++; cur = addMonths(cur, 1); }
    if (n < 12 && cur <= fim && daysIncl(cur, fim) >= 15) n++;
    return Math.min(n, 12);
  }

  // tipo: sem_justa | pedido | acordo | justa ; aviso: indenizado | trabalhado | nao_cumprido
  function rescisao({ sal, admissao, saida, tipo, aviso = 'indenizado', vencidas = 0, fgts = null, deps = 0 }) {
    const adm = D(admissao), fim = D(saida);
    if (fim < adm) throw new Error('Data de saída antes da admissão');
    const anos = anosCompletos(adm, fim);
    const diasAviso = Math.min(90, 30 + 3 * anos);
    let diasAvisoPago = 0, descontoAviso = 0;
    if (aviso === 'indenizado') {
      if (tipo === 'sem_justa') diasAvisoPago = diasAviso;
      if (tipo === 'acordo') diasAvisoPago = Math.floor(diasAviso / 2);
    }
    if (tipo === 'pedido' && aviso === 'nao_cumprido') descontoAviso = sal;
    const proj = addDays(fim, diasAvisoPago); // aviso indenizado projeta o contrato
    const saldoDias = Math.min(30, fim.getUTCDate());
    const saldo = (sal / 30) * saldoDias;
    const avisoV = (sal / 30) * diasAvisoPago;
    const justa = tipo === 'justa';
    // projeção pode cruzar o ano ou o aniversário de admissão
    const fimAno = new Date(Date.UTC(fim.getUTCFullYear(), 11, 31));
    const m13 = justa ? 0 : proj > fimAno ? meses13(adm, fimAno) + meses13(adm, proj) : meses13(adm, proj);
    const d13 = (sal / 12) * m13;
    const mF = justa ? 0 : mesesFerias(adm, proj) + 12 * (anosCompletos(adm, proj) - anos);
    const fProp = (sal / 12) * mF, fVenc = sal * vencidas;
    const tercoF = (fProp + fVenc) / 3;
    const iSaldo = inss(saldo), irSaldo = irrf(saldo, iSaldo, deps);
    const i13 = inss(d13), ir13 = irrf(d13, i13, deps, 0, false);
    const bruto = saldo + avisoV + d13 + fProp + fVenc + tercoF;
    const descontos = iSaldo + irSaldo + i13 + ir13 + descontoAviso;
    const saldoFgts = fgts != null ? fgts : 0.08 * sal * Math.max(1, Math.round(daysIncl(adm, fim) / 30.44));
    const multa = tipo === 'sem_justa' ? 0.4 : tipo === 'acordo' ? 0.2 : 0;
    const saque = tipo === 'sem_justa' ? 1 : tipo === 'acordo' ? 0.8 : 0;
    return {
      anos, diasAviso: diasAvisoPago, saldoDias, saldo: r2(saldo), aviso: r2(avisoV), meses13: m13, decimo: r2(d13),
      mesesFerias: mF, feriasProp: r2(fProp), feriasVenc: r2(fVenc), terco: r2(tercoF),
      inss: r2(iSaldo + i13), irrf: r2(irSaldo + ir13), descontoAviso: r2(descontoAviso),
      bruto: r2(bruto), liquido: r2(Math.max(0, bruto - descontos)),
      fgtsEstimado: fgts == null, saldoFgts: r2(saldoFgts), multaFgts: r2(saldoFgts * multa), saqueFgts: r2(saldoFgts * saque),
      seguroDesemprego: tipo === 'sem_justa',
    };
  }

  const api = { T, inss, irrf, salarioLiquido, ferias, decimoTerceiro, horaExtra, adicionalNoturno, rescisao, meses13, mesesFerias, anosCompletos };
  if (typeof module !== 'undefined') module.exports = api; else root.CLT = api;
})(this);
