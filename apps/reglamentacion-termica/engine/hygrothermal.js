// Motor de Cálculo Térmico (NCh 853) e Higrotérmico (NCh 1973 / Res. Ex. 1802 MINVU)
// Ingeniería inversa exacta de Analisis higrotermico v2026.07.13.xlsm (MINVU / DITEC)

import {
  NORMATIVE_META,
  U_LIMITS_MURO,
  R100_MIN_MURO,
  R_AIR_HORIZONTAL,
  DAYS_IN_MONTH,
  MONTH_NAMES,
  MOISTURE_CLASSES,
  ZONE_MONTHLY,
  MATERIALS,
  CONDICIONES_COMUNA
} from '../data/normative-data.js';

const C = NORMATIVE_META.constants;

// ─── Utilidades psicrométricas exactas (NCh 1973 / ISO 13788) ───
export function psat(tempC) {
  if (tempC >= 0) {
    return 610.5 * Math.exp((17.269 * tempC) / (237.3 + tempC));
  }
  return 610.5 * Math.exp((21.875 * tempC) / (265.5 + tempC));
}

export function dewPointFromP(pPa) {
  const p = Math.max(pPa, 1e-6);
  const lnRatio = Math.log(p / 610.5);
  if (p >= 610.5) {
    return (237.3 * lnRatio) / (17.269 - lnRatio);
  }
  return (265.5 * lnRatio) / (21.875 - lnRatio);
}

// ─── Interpolación cámara de aire horizontal NCh 853 (0 a 300 mm) ───
export function getAirCavityR(thicknessMm) {
  const mm = Math.max(0, Number(thicknessMm) || 0);
  const tbl = R_AIR_HORIZONTAL;
  if (mm >= tbl[tbl.length - 1][0]) return tbl[tbl.length - 1][1];
  for (let i = 0; i < tbl.length - 1; i++) {
    const [x0, y0] = tbl[i];
    const [x1, y1] = tbl[i + 1];
    if (mm >= x0 && mm <= x1) {
      if (x1 === x0) return y0;
      return y0 + ((mm - x0) * (y1 - y0)) / (x1 - x0);
    }
  }
  return 0;
}

// ─── Redondeo oficial NCh 853 (Cálculos!AH42) ───
export function roundUOfficial(u) {
  if (!isFinite(u) || u <= 0) return 0;
  return u < 1 ? Math.round(u * 100) / 100 : Math.round(u * 10) / 10;
}

// ─── Búsqueda de clima oficial Res. Ex. 1802 por comuna y zona ───
export function findComunaClimate(comunaName, zoneLetter) {
  const norm = s =>
    String(s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

  const targetCom = norm(comunaName);
  const z = String(zoneLetter || 'D').trim().toUpperCase();

  // 1. Exact match zone + comuna
  let found = CONDICIONES_COMUNA.find(
    x => x.z === z && norm(x.loc) === targetCom
  );
  // 2. Partial match zone + comuna (e.g. "Santiago (..." or "Comuna - ...")
  if (!found && targetCom) {
    found = CONDICIONES_COMUNA.find(
      x => x.z === z && (norm(x.loc).includes(targetCom) || targetCom.includes(norm(x.loc)))
    );
  }
  // 3. Fallback "Todas las comunas..." in that zone
  if (!found) {
    found = CONDICIONES_COMUNA.find(
      x => x.z === z && norm(x.loc).startsWith('todas las comunas')
    );
  }
  // 4. First entry in that zone
  if (!found) {
    found = CONDICIONES_COMUNA.find(x => x.z === z);
  }
  if (found) {
    return {
      zone: z,
      label: found.loc,
      source: found.src || `Res. Ex. 1802 (Zona ${z})`,
      Te_julio: found.t,
      HRe_julio: found.hr
    };
  }
  const zm = ZONE_MONTHLY[z] || ZONE_MONTHLY.D;
  return {
    zone: z,
    label: comunaName || `Zona ${z}`,
    source: `NCh 1079 (${zm.stationT})`,
    Te_julio: zm.temp[6],
    HRe_julio: zm.hr[6]
  };
}

// ─── Cálculo de propiedades de una capa individual en una sección ───
export function resolveLayerProps(material, thicknessMm) {
  const d = Math.max(0, Number(thicknessMm) || 0) / 1000; // metros
  if (!material) {
    return { d, R: 0, lambda: 0, Sd: 0, mu: 0, isInsulation: false, isAirCavity: false, muInf: false };
  }

  let R = 0;
  let lambda = 0;
  let isAirCavity = false;

  if (material.thermalType === 'air_cavity') {
    isAirCavity = true;
    R = getAirCavityR(thicknessMm);
    lambda = R > 0 && d > 0 ? d / R : 0;
  } else if (material.thermalType === 'R') {
    R = Number(material.thermalVal) || 0;
    lambda = R > 0 && d > 0 ? d / R : 0;
  } else {
    lambda = Number(material.thermalVal) || 0;
    R = lambda > 0 ? d / lambda : 0;
  }

  const isInsulation = !isAirCavity && lambda > 0 && lambda < 0.1;

  let Sd = 0;
  let mu = 0;
  const muInf = Boolean(material.muInf) || Number(material.vaporVal) >= C.muInf;
  if (material.vaporType === 'Sd') {
    Sd = Number(material.vaporVal) || 0;
    mu = d > 0 ? Sd / d : 0;
  } else {
    mu = Number(material.vaporVal) || 0;
    Sd = d * mu;
  }

  return { d, R, lambda, Sd, mu, isInsulation, isAirCavity, muInf };
}

// ─── Helper de fracción de área de estructura (Anexo de la planilla) ───
export function calcFramingFraction({ wallWidthM = 2.4, wallHeightM = 2.4, studWidthMm = 41, studSpacingMm = 600, topPlates = 2, bottomPlates = 1, noggingsRows = 1 }) {
  const A_tot = wallWidthM * wallHeightM;
  if (A_tot <= 0) return 0.16;
  const w = studWidthMm / 1000;
  const sp = Math.max(0.2, studSpacingMm / 1000);
  const nStuds = Math.ceil(wallWidthM / sp) + 1;
  const platesHeight = (topPlates + bottomPlates) * w;
  const studClearH = Math.max(0, wallHeightM - platesHeight);
  const A_plates = wallWidthM * platesHeight;
  const A_studs = nStuds * w * studClearH;
  const A_noggings = noggingsRows * Math.max(0, wallWidthM - nStuds * w) * w;
  const frac = Math.min(0.45, Math.max(0.02, (A_plates + A_studs + A_noggings) / A_tot));
  return +frac.toFixed(4);
}

// ─── Glaser (NCh 1973 / Res. Ex. 1802) para 1 mes y 1 sección ───
function evaluateGlaserMonth(sectionLayers, climate, Rt_cond, Rse, prevMaCond, prevMaEv, daysInMonth) {
  const N = sectionLayers.length;
  const { Te, Ti, Pe, Pi } = climate;
  const SdT = sectionLayers.reduce((acc, l) => acc + l.Sd, 0);

  // Interfaces k = 0 (superficie exterior tras Rse), k = 1..N (tras cada capa desde exterior a interior)
  const interfaces = [];
  let accR = Rse;
  let accSd = 0;

  // Punto 0 (cara exterior del muro)
  const theta0 = Te + (accR / Rt_cond) * (Ti - Te);
  interfaces.push({
    k: 0,
    label: 'Cara Ext.',
    Rn: accR,
    SdAcc: 0,
    theta: theta0,
    Psat: psat(theta0),
    Pn: Pe,
    dewPoint: dewPointFromP(Pe),
    condenses: false,
    evaporates: false,
    gc: 0,
    gev: 0,
    Ma: 0,
    liquidWater: false,
    PnGraph: Pe
  });

  for (let i = 0; i < N; i++) {
    const l = sectionLayers[i];
    accR += l.R;
    accSd += l.Sd;
    const theta = Te + (accR / Rt_cond) * (Ti - Te);
    const Ps = psat(theta);
    const Pn = SdT > 0 ? Pe + (accSd / SdT) * (Pi - Pe) : Pe;
    const condenses = Pn >= Ps - 1e-9;
    interfaces.push({
      k: i + 1,
      label: i === N - 1 ? 'Cara Int.' : `Entre C${i + 1} y C${i + 2}`,
      layerIndex: i,
      layerName: l.name,
      Rn: accR,
      SdAcc: accSd,
      theta,
      Psat: Ps,
      Pn,
      dewPoint: dewPointFromP(Pn),
      condenses,
      evaporates: false,
      gc: 0,
      gev: 0,
      Ma: 0,
      liquidWater: false,
      PnGraph: Pn
    });
  }

  // Cálculo de tramos de condensación (exacto a COND_INTERSTICIAL[DH:DP])
  const condIndices = [];
  for (let k = 1; k <= N; k++) {
    if (interfaces[k].condenses) condIndices.push(k);
  }

  // Construimos la envolvente inferior convexa / tramos entre fronteras (0, ...condIndices, N)
  const knotsCond = [0, ...condIndices, N].filter((v, idx, arr) => idx === 0 || v !== arr[idx - 1]);
  const getPBoundCond = k => {
    if (k === 0) return Pe;
    if (interfaces[k].condenses) return interfaces[k].Psat;
    return interfaces[k].Pn; // at k=N if not condensing, Pn == Pi
  };

  const secFactor = C.delta0 * 86400 * daysInMonth;
  const newMaCond = new Array(N + 1).fill(0);
  const newMaEv = new Array(N + 1).fill(0);

  for (let k = 1; k <= N; k++) {
    const prevC = prevMaCond[k] || 0;
    if (interfaces[k].condenses) {
      // Find segment before k and after k in knotsCond
      const pos = knotsCond.indexOf(k);
      const kPrev = knotsCond[Math.max(0, pos - 1)];
      const kNext = knotsCond[Math.min(knotsCond.length - 1, pos + 1)];
      const dSdIn = interfaces[kNext].SdAcc - interfaces[k].SdAcc;
      const dSdOut = interfaces[k].SdAcc - interfaces[kPrev].SdAcc;
      const slopeIn = dSdIn > 1e-12 ? (getPBoundCond(kNext) - getPBoundCond(k)) / dSdIn : 0;
      const slopeOut = dSdOut > 1e-12 ? (getPBoundCond(k) - getPBoundCond(kPrev)) / dSdOut : 0;
      const gc = (slopeIn - slopeOut) * secFactor; // kg/m² (>0 acumula)
      interfaces[k].gc = gc;
      newMaCond[k] = prevC + gc;
    } else {
      newMaCond[k] = prevC;
    }
  }

  // Evaporación (exacto a COND_INTERSTICIAL[DQ:DZ])
  const evapIndices = [];
  for (let k = 1; k <= N; k++) {
    if ((prevMaCond[k] || 0) > 0 && !interfaces[k].condenses) {
      interfaces[k].evaporates = true;
      evapIndices.push(k);
    }
  }
  const knotsEv = [0, ...evapIndices, N].filter((v, idx, arr) => idx === 0 || v !== arr[idx - 1]);
  const getPBoundEv = k => {
    if (k === 0) return Pe;
    if (interfaces[k].evaporates) return interfaces[k].Psat;
    return interfaces[k].Pn;
  };

  for (let k = 1; k <= N; k++) {
    const prevE = prevMaEv[k] || 0;
    if (interfaces[k].evaporates) {
      const pos = knotsEv.indexOf(k);
      const kPrev = knotsEv[Math.max(0, pos - 1)];
      const kNext = knotsEv[Math.min(knotsEv.length - 1, pos + 1)];
      const dSdIn = interfaces[kNext].SdAcc - interfaces[k].SdAcc;
      const dSdOut = interfaces[k].SdAcc - interfaces[kPrev].SdAcc;
      const slopeIn = dSdIn > 1e-12 ? (getPBoundEv(kNext) - getPBoundEv(k)) / dSdIn : 0;
      const slopeOut = dSdOut > 1e-12 ? (getPBoundEv(k) - getPBoundEv(kPrev)) / dSdOut : 0;
      const gev = (slopeIn - slopeOut) * secFactor; // negativo cuando evapora
      interfaces[k].gev = gev;
      newMaEv[k] = prevE + gev;
    } else {
      newMaEv[k] = prevE;
    }
    const Ma = Math.max(0, newMaCond[k] + newMaEv[k]);
    interfaces[k].Ma = Ma;
    interfaces[k].liquidWater = Ma > 0 || interfaces[k].condenses;
  }

  // Perfil Pn gráfico corregido (no excede Psat en interfases con condensación)
  const activeKnots = [0];
  for (let k = 1; k <= N; k++) {
    if (interfaces[k].condenses || interfaces[k].evaporates) activeKnots.push(k);
  }
  if (activeKnots[activeKnots.length - 1] !== N) activeKnots.push(N);

  for (let s = 0; s < activeKnots.length - 1; s++) {
    const a = activeKnots[s];
    const b = activeKnots[s + 1];
    const pA = a === 0 ? Pe : (interfaces[a].condenses || interfaces[a].evaporates ? interfaces[a].Psat : interfaces[a].Pn);
    const pB = b === N && !interfaces[b].condenses && !interfaces[b].evaporates ? Pi : interfaces[b].Psat;
    const dSd = interfaces[b].SdAcc - interfaces[a].SdAcc;
    for (let k = a; k <= b; k++) {
      if (dSd > 1e-12) {
        interfaces[k].PnGraph = pA + ((interfaces[k].SdAcc - interfaces[a].SdAcc) / dSd) * (pB - pA);
      } else {
        interfaces[k].PnGraph = pA;
      }
    }
  }

  const totalWater = interfaces.reduce((acc, it) => acc + it.Ma, 0);
  const condensingInterfaces = interfaces.filter(it => it.k > 0 && it.condenses).length;
  const liquidInterfaces = interfaces.filter(it => it.k > 0 && it.liquidWater).length;

  return {
    interfaces,
    SdT,
    totalWater,
    condensingInterfaces,
    liquidInterfaces,
    newMaCond,
    newMaEv
  };
}

// ─── Función principal: Calcula TODO (NCh 853 + NCh 1973 / Res. Ex. 1802) ───
export function evaluateWall(config, materialsMap = null) {
  const matLookup = materialsMap || new Map(MATERIALS.map(m => [m.id, m]));
  const zone = String(config.zone || 'D').toUpperCase();
  const comuna = config.comuna || 'Santiago';
  const method = config.method || 'res1802'; // 'res1802' (Julio por comuna) | 'nch1973' (12 meses zona)
  const phiSiCr = Number(config.phiSiCr) || 1.0; // 1.0 condensación (Res.1802) o 0.8 riesgo moho
  const moistureClassId = Number(config.moistureClass) || 3;
  const customTint = config.customTint !== undefined ? Number(config.customTint) : C.fixedTint;
  const customHRint = config.customHRint !== undefined ? Number(config.customHRint) : C.fixedHRint;

  // Correcciones Anexo F (opcionales)
  const corrGaps = Number(config.corrGapsDeltaUg2) || 0; // 0, 0.01, 0.04
  const fasteners = config.fasteners || null; // { nf, lambdaF, Af, d0, d1 }

  const layersInput = (config.layers || []).filter(l => l && l.matA && Number(l.mm) >= 0);
  const hasHeterogeneous = layersInput.some(l => l.matB && l.matB !== l.matA) && Number(config.frameFraction) > 0;
  const fB = hasHeterogeneous ? Math.min(0.49, Math.max(0.01, Number(config.frameFraction))) : 0;
  const fA = hasHeterogeneous ? +(1 - fB).toFixed(4) : 1;

  const sectionsMeta = hasHeterogeneous
    ? [
        { id: 'A', name: 'Alma / Aislación', f: fA },
        { id: 'B', name: 'Estructura / Puente térmico', f: fB }
      ]
    : [{ id: 'A', name: 'Sección única (homogénea)', f: 1 }];

  const Rsi = C.Rsi_wall; // 0.13
  const Rse = C.Rse_wall; // 0.04

  // Construir matriz sección × capa
  const sections = sectionsMeta.map(sm => {
    const secLayers = layersInput.map((l, idx) => {
      const matId = sm.id === 'B' && l.matB ? l.matB : l.matA;
      const mat = matLookup.get(matId);
      const props = resolveLayerProps(mat, l.mm);
      return {
        index: idx,
        num: idx + 1,
        role: l.role || `Capa ${idx + 1}`,
        matId,
        name: mat ? mat.name : 'Material desconocido',
        lib: mat ? mat.lib : '',
        cat: mat ? mat.cat : 'otros',
        tex: mat ? mat.tex : 'concrete',
        color: mat ? mat.color : '#cbd5e1',
        mm: Number(l.mm),
        ...props
      };
    });

    const sumR = secLayers.reduce((acc, x) => acc + x.R, 0);
    const Rt = Rsi + sumR + Rse;
    const U = Rt > 0 ? 1 / Rt : 0;
    const fRsi = Rt > 0 ? 1 - Rsi / Rt : 0;
    const R_ins = secLayers.filter(x => x.isInsulation).reduce((acc, x) => acc + x.R, 0);
    const R100 = Math.round(R_ins * 100);
    const SdT = secLayers.reduce((acc, x) => acc + x.Sd, 0);

    return {
      ...sm,
      layers: secLayers,
      sumR,
      Rt,
      U,
      fRsi,
      R_ins,
      R100,
      SdT
    };
  });

  // ─── NCh 853: Límite superior (RT') y Límite inferior (RT'') ───
  const sumFoverRt = sections.reduce((acc, s) => acc + (s.Rt > 0 ? s.f / s.Rt : 0), 0);
  const Rt_sup = sumFoverRt > 0 ? 1 / sumFoverRt : 0; // RT'

  const layerSummary = layersInput.map((l, j) => {
    // Capa j: suma(f_m / R_m,j)
    let sumFoverR = 0;
    let zeroR = false;
    for (const s of sections) {
      const rj = s.layers[j].R;
      if (rj <= 0) {
        zeroR = true;
      } else {
        sumFoverR += s.f / rj;
      }
    }
    const R_eq_layer = zeroR || sumFoverR <= 0 ? 0 : 1 / sumFoverR;
    const matA = matLookup.get(l.matA);
    const matB = l.matB ? matLookup.get(l.matB) : null;
    return {
      num: j + 1,
      role: l.role || `Capa ${j + 1}`,
      mm: Number(l.mm),
      matAName: matA ? matA.name : '',
      matBName: matB && matB.id !== matA?.id ? matB.name : null,
      R_A: sections[0].layers[j].R,
      R_B: sections[1] ? sections[1].layers[j].R : sections[0].layers[j].R,
      R_eq: R_eq_layer,
      Sd_A: sections[0].layers[j].Sd,
      Sd_B: sections[1] ? sections[1].layers[j].Sd : sections[0].layers[j].Sd
    };
  });

  const Rt_inf = Rsi + layerSummary.reduce((acc, x) => acc + x.R_eq, 0) + Rse; // RT''
  const Rt_tot = (Rt_sup + Rt_inf) / 2;
  const relErrorPct = Rt_tot > 0 ? (100 * (Rt_sup - Rt_inf)) / (2 * Rt_tot) : 0;
  const relErrorOk = relErrorPct <= C.maxRelErrorPct;
  const U_raw = Rt_tot > 0 ? 1 / Rt_tot : 0;

  // Correcciones Anexo F
  const R1_ins = Math.max(...sections.map(s => s.R_ins), 0);
  const deltaUg = Rt_tot > 0 ? corrGaps * Math.pow(R1_ins / Rt_tot, 2) : 0;
  let deltaUf = 0;
  if (fasteners && fasteners.nf > 0 && fasteners.d1 > 0 && fasteners.d0 > 0 && Rt_tot > 0) {
    const alpha = 0.8 * (fasteners.d1 / fasteners.d0);
    deltaUf = (alpha * fasteners.lambdaF * fasteners.Af * fasteners.nf * Math.pow(R1_ins / Rt_tot, 2)) / fasteners.d1;
  }
  const deltaU = deltaUg + deltaUf;
  const deltaUPct = U_raw > 0 ? (100 * deltaU) / U_raw : 0;
  const deltaUApplied = deltaUPct > 3 ? deltaU : 0;
  const U_final = roundUOfficial(U_raw + deltaUApplied);

  const U_max = U_LIMITS_MURO[zone] ?? 0.80;
  const R100_max_section = Math.max(...sections.map(s => s.R100), 0);
  const R100_req = R100_MIN_MURO[zone] ?? 125;
  const totalThicknessMm = +layersInput.reduce((acc, l) => acc + Number(l.mm || 0), 0).toFixed(1);

  const thermalPass = U_final <= U_max && relErrorOk;

  // ─── Clima e Higrotérmico (NCh 1973 / Res. Ex. 1802) ───
  const comunaClim = findComunaClimate(comuna, zone);
  const zm = ZONE_MONTHLY[zone] || ZONE_MONTHLY.D;
  const mClass = MOISTURE_CLASSES.find(x => x.id === moistureClassId) || MOISTURE_CLASSES[2];

  // Rsi de condensación: en Res. Ex. 1802 (por comuna julio) se usa Rsi = 0.13 (Cálculos!SECCIONES[BK]),
  // en método anual NCh 1973 se usa Rsi_mobiliario = 0.25.
  const Rsi_cond = method === 'res1802' ? Rsi : C.Rsi_mobiliario;

  // Preparar clima para los meses evaluados
  const monthsClimate = [];
  for (let mIdx = 0; mIdx < 12; mIdx++) {
    const isRes = method === 'res1802';
    const Te = isRes ? comunaClim.Te_julio : zm.temp[mIdx];
    const HRe = isRes ? comunaClim.HRe_julio : zm.hr[mIdx];
    const Psat_e = psat(Te);
    const Pe = HRe * Psat_e;

    let Ti, Pi, HRi;
    if (isRes) {
      Ti = customTint;
      HRi = customHRint;
      Pi = HRi * psat(Ti);
    } else {
      // NCh 1973 por defecto: Ti según Te, clima marítimo según clase de humedad
      Ti = Te <= 10 ? 20 : Te >= 20 ? 25 : 0.5 * (Te - 10) + 20;
      const dP = Te <= 0 ? mClass.y0 : Te <= 20 ? mClass.m * Te + mClass.y0 : mClass.y1;
      Pi = Math.min(psat(Ti), Pe + dP);
      HRi = Pi / psat(Ti);
    }

    // Condiciones de condensación superficial (COND_SUPERFICIAL_CONDICIONES)
    const Psat_si_req = Pi / phiSiCr;
    const theta_si_min = dewPointFromP(Psat_si_req);
    const fRsi_min = Ti > Te ? (theta_si_min - Te) / (Ti - Te) : 0;
    const Rt_min = fRsi_min < 1 ? Rsi_cond / (1 - fRsi_min) : 99;
    const U_max_surf = Rt_min > 0 ? 1 / Rt_min : 0;

    monthsClimate.push({
      monthNum: mIdx + 1,
      monthName: MONTH_NAMES[mIdx],
      days: DAYS_IN_MONTH[mIdx],
      Te,
      HRe,
      Psat_e,
      Pe,
      Ti,
      HRi,
      Psat_i: psat(Ti),
      Pi,
      Psat_si_req,
      theta_si_min,
      fRsi_min,
      Rt_min,
      U_max_surf
    });
  }

  // Evaluar cada sección en condensación superficial e intersticial
  const hygroSections = sections.map(sec => {
    const Rt_cond = sec.Rt - Rsi + Rsi_cond;
    const fRsi_sec = Rt_cond > 0 ? 1 - Rsi_cond / Rt_cond : 0;

    // 1. Condensación superficial
    const monthsToEval = method === 'res1802' ? [6] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    let worstSurfMonth = monthsClimate[6];
    let surfaceCondenses = false;

    for (const mi of monthsToEval) {
      const mc = monthsClimate[mi];
      if (mc.Rt_min > worstSurfMonth.Rt_min) worstSurfMonth = mc;
      if (Rt_cond <= mc.Rt_min) surfaceCondenses = true;
    }
    const theta_si_actual = worstSurfMonth.Ti - (Rsi_cond / Rt_cond) * (worstSurfMonth.Ti - worstSurfMonth.Te);

    // 2. Condensación intersticial (Glaser)
    const monthlyGlaser = new Array(12).fill(null);
    let maxWater = 0;
    let maxWaterMonth = null;
    let monthsWithWater = 0;
    let maxCondInterfaces = 0;

    if (method === 'res1802') {
      const N = sec.layers.length;
      const gJul = evaluateGlaserMonth(
        sec.layers,
        monthsClimate[6],
        Rt_cond,
        Rse,
        new Array(N + 1).fill(0),
        new Array(N + 1).fill(0),
        DAYS_IN_MONTH[6]
      );
      monthlyGlaser[6] = gJul;
      maxWater = gJul.totalWater;
      maxCondInterfaces = gJul.condensingInterfaces;
      if (gJul.condensingInterfaces > 0) {
        monthsWithWater = 1;
        maxWaterMonth = 'Jul';
      }
    } else {
      // NCh 1973 anual (iniciando desde Abril = mes 4 o primer mes con condensación)
      const N = sec.layers.length;
      let prevC = new Array(N + 1).fill(0);
      let prevE = new Array(N + 1).fill(0);
      const order = [3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2]; // Abr -> Mar (ciclo invierno-verano Chile)
      for (const mi of order) {
        const g = evaluateGlaserMonth(sec.layers, monthsClimate[mi], Rt_cond, Rse, prevC, prevE, DAYS_IN_MONTH[mi]);
        monthlyGlaser[mi] = g;
        prevC = g.newMaCond;
        prevE = g.newMaEv;
        if (g.totalWater > maxWater) {
          maxWater = g.totalWater;
          maxWaterMonth = MONTH_NAMES[mi];
        }
        if (g.condensingInterfaces > maxCondInterfaces) maxCondInterfaces = g.condensingInterfaces;
        if (g.liquidInterfaces > 0) monthsWithWater++;
      }
    }

    // Criterio intersticial (exacto a SECCIONES[BU] y [BW])
    let criterion = 1;
    let criterionText = 'No se predice condensación en ninguna interfaz.';
    if (method === 'res1802') {
      if (maxCondInterfaces > 0) {
        criterion = 3;
        criterionText = `Se predice condensación intersticial en ${maxCondInterfaces} interfaz(ces) en julio (${maxWater.toFixed(3)} kg/m²).`;
      }
    } else {
      if (monthsWithWater === 0) {
        criterion = 1;
        criterionText = 'No se predice condensación en ninguna interfaz durante el año.';
      } else if (monthsWithWater < 12 && maxWater < C.maxWaterAccum) {
        criterion = 2;
        criterionText = `Condensación durante ${monthsWithWater} mes(es) que logra evaporarse (máx. ${maxWater.toFixed(3)} kg/m² en ${maxWaterMonth}, < 0,20 kg/m²). Existe riesgo moderado.`;
      } else if (maxWater >= C.maxWaterAccum) {
        criterion = 3;
        criterionText = `Alta acumulación de agua condensada (${maxWater.toFixed(3)} kg/m² ≥ 0,20 kg/m² en ${maxWaterMonth}). Riesgo muy alto de deterioro.`;
      } else {
        criterion = 4;
        criterionText = 'Condensación los 12 meses del año: el agua acumulada NO logra evaporarse.';
      }
    }

    const interstitialPass = method === 'res1802' ? maxCondInterfaces === 0 : criterion < 2;

    return {
      id: sec.id,
      name: sec.name,
      f: sec.f,
      Rt_cond,
      fRsi_sec,
      theta_si_actual,
      theta_si_min: worstSurfMonth.theta_si_min,
      fRsi_min: worstSurfMonth.fRsi_min,
      Rt_min: worstSurfMonth.Rt_min,
      worstSurfMonth: worstSurfMonth.monthName,
      surfacePass: !surfaceCondenses,
      interstitialPass,
      criterion,
      criterionText,
      maxWater,
      maxWaterMonth,
      monthsWithWater,
      maxCondInterfaces,
      julyGlaser: monthlyGlaser[6],
      monthlyGlaser
    };
  });

  const surfacePass = hygroSections.every(s => s.surfacePass);
  const interstitialPass = hygroSections.every(s => s.interstitialPass);
  const allPass = thermalPass && surfacePass && interstitialPass;

  // Diagnóstico claro de causas de falla
  const issues = [];
  if (U_final > U_max) {
    issues.push({
      type: 'thermal_u',
      severity: 'error',
      title: `Transmitancia U excede el máximo (U = ${U_final} > ${U_max} W/m²K)`,
      detail: `Para Zona Térmica ${zone} (DS N° 15 / OGUC Art. 4.1.10), tu muro necesita una resistencia térmica total de al menos ${(1 / U_max).toFixed(2)} m²K/W y actualmente tiene ${Rt_tot.toFixed(2)} m²K/W.`
    });
  }
  if (!relErrorOk) {
    issues.push({
      type: 'thermal_bridge',
      severity: 'error',
      title: `Puente térmico excesivo (error relativo ${relErrorPct.toFixed(1)}% > 20%)`,
      detail: `La diferencia entre el límite superior (RT' = ${Rt_sup.toFixed(2)}) e inferior (RT'' = ${Rt_inf.toFixed(2)}) supera el 20% admisible de la NCh 853. Esto ocurre típicamente con perfiles metálicos (Metalcon) o pilares sin aislación continua exterior.`
    });
  }
  for (const hs of hygroSections) {
    if (!hs.surfacePass) {
      issues.push({
        type: 'surface_cond',
        severity: 'error',
        section: hs.id,
        title: `Riesgo de condensación superficial en Sección ${hs.id} (${hs.name})`,
        detail: `Rt de cálculo (${hs.Rt_cond.toFixed(2)} m²K/W) es menor al mínimo requerido (${hs.Rt_min.toFixed(2)} m²K/W). La cara interior bajaría a ${hs.theta_si_actual.toFixed(1)} °C (rocío crítico: ${hs.theta_si_min.toFixed(1)} °C).`
      });
    }
    if (!hs.interstitialPass) {
      const badIfaces = (hs.julyGlaser?.interfaces || []).filter(i => i.k > 0 && i.condenses).map(i => i.label);
      issues.push({
        type: 'interstitial_cond',
        severity: 'error',
        section: hs.id,
        title: `Condensación intersticial en Sección ${hs.id} (${hs.name})`,
        detail: `${hs.criterionText}${badIfaces.length ? ' Zonas críticas: ' + badIfaces.join(', ') + '.' : ''}`
      });
    }
  }

  return {
    meta: {
      zone,
      comuna,
      method,
      phiSiCr,
      comunaClim,
      Rsi,
      Rse,
      Rsi_cond
    },
    thermal: {
      sections,
      layerSummary,
      Rt_sup,
      Rt_inf,
      Rt_tot,
      relErrorPct,
      relErrorOk,
      U_raw,
      deltaUg,
      deltaUf,
      deltaU,
      deltaUPct,
      deltaUApplied,
      U_final,
      U_max,
      R100: R100_max_section,
      R100_req,
      totalThicknessMm,
      pass: thermalPass
    },
    hygro: {
      monthsClimate,
      julyClimate: monthsClimate[6],
      sections: hygroSections,
      surfacePass,
      interstitialPass
    },
    allPass,
    issues
  };
}

// ─── Motor de Propuestas de Mejoras Constructivas Reales ───
export function suggestImprovements(config, baseResult) {
  if (baseResult.allPass) return [];

  const matLookup = new Map(MATERIALS.map(m => [m.id, m]));
  const findMat = regex => MATERIALS.find(m => regex.test(m.name));

  const matPolietileno = findMat(/^Polietileno$/i);
  const matPolietileno100 = findMat(/Polietileno 0,25 mm/i) || matPolietileno;
  const matTyvek = findMat(/Tyvek homewrap/i);
  const matEps20 = findMat(/EPS ρ = 20/i);
  const matEstucoEifs = findMat(/Estuco EIFS/i);
  const matLana32 = findMat(/Aislanglass.*32/i);

  const cloneConfig = cfg => ({
    ...cfg,
    layers: cfg.layers.map(l => ({ ...l }))
  });

  const candidates = [];

  const addCandidate = (id, title, rationale, tag, extraCostLevel, mutateFn) => {
    const nextCfg = cloneConfig(config);
    const applied = mutateFn(nextCfg);
    if (!applied) return;
    const res = evaluateWall(nextCfg, matLookup);
    const improves =
      (res.allPass && !baseResult.allPass) ||
      (res.thermal.pass && !baseResult.thermal.pass) ||
      (res.hygro.interstitialPass && !baseResult.hygro.interstitialPass) ||
      (res.hygro.surfacePass && !baseResult.hygro.surfacePass) ||
      res.thermal.U_final < baseResult.thermal.U_final - 0.03;

    if (!improves) return;
    candidates.push({
      id,
      title,
      rationale,
      tag,
      extraCostLevel,
      extraMm: +(res.thermal.totalThicknessMm - baseResult.thermal.totalThicknessMm).toFixed(1),
      beforeU: baseResult.thermal.U_final,
      afterU: res.thermal.U_final,
      fixesThermal: res.thermal.pass,
      fixesSurface: res.hygro.surfacePass,
      fixesInterstitial: res.hygro.interstitialPass,
      allPass: res.allPass,
      nextConfig: nextCfg
    });
  };

  // Helper: detectar si ya existe barrera de vapor en el lado cálido (últimas 2 capas interiores)
  const hasWarmVaporBarrier = cfg => {
    const len = cfg.layers.length;
    for (let i = Math.max(0, len - 2); i < len; i++) {
      const m = matLookup.get(cfg.layers[i].matA);
      if (m && (m.cat === 'barrera_vapor' || resolveLayerProps(m, cfg.layers[i].mm).Sd >= 10)) return true;
    }
    return false;
  };

  // 1. Agregar barrera de vapor de alta resistencia (Sd = 100 m) en el lado cálido
  if (!baseResult.hygro.interstitialPass && matPolietileno100 && !hasWarmVaporBarrier(config)) {
    addCandidate(
      'add_vapor_barrier',
      'Incorporar Barrera de Vapor (Polietileno 0,25 mm · Sd = 100 m) en el lado cálido',
      'Se instala inmediatamente detrás del revestimiento interior (yeso-cartón) para frenar la migración de vapor desde el interior calefaccionado hacia las capas frías del muro.',
      'Control de condensación',
      'Bajo',
      cfg => {
        const insertIdx = Math.max(1, cfg.layers.length - 1);
        cfg.layers.splice(insertIdx, 0, {
          matA: matPolietileno100.id,
          matB: null,
          mm: 0.25,
          role: 'Barrera de vapor (lado cálido)'
        });
        return true;
      }
    );
  }

  // 1b. Si ya tiene barrera de vapor débil y sigue condensando, subir a Sd = 100 m
  if (!baseResult.hygro.interstitialPass && matPolietileno100 && hasWarmVaporBarrier(config)) {
    const vbIdx = config.layers.findIndex((l, i) => {
      if (i < config.layers.length - 2) return false;
      const m = matLookup.get(l.matA);
      return m && (m.cat === 'barrera_vapor' || resolveLayerProps(m, l.mm).Sd >= 10) && m.id !== matPolietileno100.id;
    });
    if (vbIdx >= 0) {
      addCandidate(
        'upgrade_vapor_barrier',
        'Mejorar Barrera de Vapor a Polietileno 0,25 mm (Sd = 100 m)',
        'Tu barrera actual tiene un Sd insuficiente para frenar el paso de vapor hacia capas exteriores frías (como OSB). Subir a Sd = 100 m elimina la condensación intersticial sin aumentar el espesor.',
        'Mismo espesor',
        'Bajo',
        cfg => {
          cfg.layers[vbIdx].matA = matPolietileno100.id;
          cfg.layers[vbIdx].mm = 0.25;
          return true;
        }
      );
    }
  }

  // 2. Reemplazar membrana exterior poco permeable por Tyvek respirable + barrera de vapor interior
  if (!baseResult.hygro.interstitialPass && matTyvek) {
    const extMemIdx = config.layers.findIndex((l, idx) => {
      if (idx > 2) return false;
      const m = matLookup.get(l.matA);
      return m && (m.cat === 'membrana' || /fieltro/i.test(m.name)) && m.id !== matTyvek.id;
    });
    if (extMemIdx >= 0) {
      addCandidate(
        'swap_breathable_membrane',
        'Cambiar fieltro exterior por membrana hidrófuga respirable (Tyvek) + barrera de vapor interior',
        'El principio "cerrado por dentro, respirable por fuera" permite que el muro evacúe humedad hacia el exterior sin atrapar vapor tras el revestimiento.',
        'Diseño higrotérmico óptimo',
        'Bajo',
        cfg => {
          cfg.layers[extMemIdx].matA = matTyvek.id;
          cfg.layers[extMemIdx].mm = 0.12;
          cfg.layers[extMemIdx].role = 'Membrana hidrófuga respirable';
          if (matPolietileno && !hasWarmVaporBarrier(cfg)) {
            cfg.layers.splice(Math.max(1, cfg.layers.length - 1), 0, {
              matA: matPolietileno.id,
              matB: null,
              mm: 0.2,
              role: 'Barrera de vapor (lado cálido)'
            });
          }
          return true;
        }
      );
    }
  }

  // 3. Aumentar espesor del aislante existente (y opcionalmente mejorar lambda)
  const insIdx = config.layers.findIndex(l => {
    const m = matLookup.get(l.matA);
    return m && m.cat === 'aislante';
  });
  if (insIdx >= 0 && (!baseResult.thermal.pass || !baseResult.hygro.surfacePass)) {
    const curMm = Number(config.layers[insIdx].mm);
    const steps = [60, 80, 90, 100, 120, 140, 160].filter(mm => mm > curMm);
    for (const targetMm of steps) {
      const testCfg = cloneConfig(config);
      testCfg.layers[insIdx].mm = targetMm;
      if (!baseResult.hygro.interstitialPass && matPolietileno100 && !hasWarmVaporBarrier(testCfg)) {
        testCfg.layers.splice(Math.max(1, testCfg.layers.length - 1), 0, {
          matA: matPolietileno100.id,
          matB: null,
          mm: 0.25,
          role: 'Barrera de vapor (Sd = 100 m)'
        });
      }
      const r = evaluateWall(testCfg, matLookup);
      if (r.allPass) {
        addCandidate(
          `increase_ins_${targetMm}`,
          `Aumentar espesor de aislación de ${curMm} mm a ${targetMm} mm${!baseResult.hygro.interstitialPass && !hasWarmVaporBarrier(config) ? ' + Barrera de vapor' : ''}`,
          `Aumentar la cavidad aislante a ${targetMm} mm (escuadría comercial equivalente) reduce U de ${baseResult.thermal.U_final} a ${r.thermal.U_final} W/m²K cumpliendo la Zona ${config.zone}.`,
          'Menor intervención',
          'Bajo-Medio',
          cfg => {
            cfg.layers[insIdx].mm = targetMm;
            if (!baseResult.hygro.interstitialPass && matPolietileno100 && !hasWarmVaporBarrier(cfg)) {
              cfg.layers.splice(Math.max(1, cfg.layers.length - 1), 0, {
                matA: matPolietileno100.id,
                matB: null,
                mm: 0.25,
                role: 'Barrera de vapor (Sd = 100 m)'
              });
            }
            return true;
          }
        );
        break;
      }
    }

    // 3b. Mejorar densidad/lambda del aislante sin subir espesor (ej. Aislanglass 32 kg/m³)
    if (matLana32 && config.layers[insIdx].matA !== matLana32.id) {
      addCandidate(
        'upgrade_ins_lambda',
        `Cambiar aislante por Lana de Vidrio alta densidad (λ = 0,036 W/mK)${!baseResult.hygro.interstitialPass && !hasWarmVaporBarrier(config) ? ' + Barrera de vapor' : ''}`,
        'Manteniendo el mismo espesor de tabique, un aislante con menor conductividad térmica λ mejora el desempeño térmico sin perder metros cuadrados útiles.',
        'Mismo espesor',
        'Medio',
        cfg => {
          cfg.layers[insIdx].matA = matLana32.id;
          if (!baseResult.hygro.interstitialPass && matPolietileno && !hasWarmVaporBarrier(cfg)) {
            cfg.layers.splice(Math.max(1, cfg.layers.length - 1), 0, {
              matA: matPolietileno.id,
              matB: null,
              mm: 0.2,
              role: 'Barrera de vapor'
            });
          }
          return true;
        }
      );
    }
  }

  // 4. Agregar aislación continua exterior (Sistema EIFS: EPS 20 kg/m³ + Estuco EIFS)
  // Ideal para cortar puentes térmicos (Metalcon, Hormigón, Albañilería, Zonas frías F–I)
  if (matEps20 && matEstucoEifs) {
    const eifsThicknesses = [30, 40, 50, 60, 80, 100, 120];
    let pickedMm = null;
    for (const mm of eifsThicknesses) {
      const testCfg = cloneConfig(config);
      testCfg.layers.unshift(
        { matA: matEstucoEifs.id, matB: null, mm: 3, role: 'Terminación EIFS' },
        { matA: matEps20.id, matB: null, mm, role: `Aislación continua exterior EIFS ${mm} mm` }
      );
      if (!baseResult.hygro.interstitialPass && matPolietileno && !hasWarmVaporBarrier(testCfg)) {
        testCfg.layers.splice(Math.max(1, testCfg.layers.length - 1), 0, {
          matA: matPolietileno.id,
          matB: null,
          mm: 0.2,
          role: 'Barrera de vapor'
        });
      }
      const r = evaluateWall(testCfg, matLookup);
      if (r.allPass) {
        pickedMm = mm;
        break;
      }
    }
    if (pickedMm) {
      addCandidate(
        `add_eifs_${pickedMm}`,
        `Agregar aislación continua exterior EIFS (EPS 20 kg/m³ de ${pickedMm} mm)`,
        'Envolver el muro por fuera elimina los puentes térmicos de la estructura (madera, Metalcon, hormigón o pilares), eleva la temperatura de las capas estructurales y evita condensación superficial e intersticial.',
        'Recomendada · Sin puente térmico',
        'Medio-Alto',
        cfg => {
          cfg.layers.unshift(
            { matA: matEstucoEifs.id, matB: null, mm: 3, role: 'Terminación EIFS' },
            { matA: matEps20.id, matB: null, mm: pickedMm, role: `Aislación continua EIFS ${pickedMm} mm` }
          );
          if (!baseResult.hygro.interstitialPass && matPolietileno && !hasWarmVaporBarrier(cfg)) {
            const checkWithoutVb = evaluateWall(cfg, matLookup);
            if (!checkWithoutVb.hygro.interstitialPass) {
              cfg.layers.splice(Math.max(1, cfg.layers.length - 1), 0, {
                matA: matPolietileno.id,
                matB: null,
                mm: 0.2,
                role: 'Barrera de vapor'
              });
            }
          }
          return true;
        }
      );
    }
  }

  // 5. Trasdosado interior aislado (para muros de hormigón/albañilería sin intervención exterior posible)
  const isMassive = config.layers.some(l => {
    const m = matLookup.get(l.matA);
    return m && (m.cat === 'hormigon' || m.cat === 'albanileria');
  });
  if (isMassive && matLana32 && matPolietileno100) {
    const matYeso = findMat(/Yeso Cartón ST/i);
    for (const mm of [40, 50, 60, 80, 100]) {
      const testCfg = cloneConfig(config);
      const insertAt = Math.max(1, testCfg.layers.length - 1);
      testCfg.layers.splice(
        insertAt,
        0,
        { matA: matLana32.id, matB: null, mm, role: `Trasdosado aislante interior ${mm} mm` },
        { matA: matPolietileno100.id, matB: null, mm: 0.25, role: 'Barrera de vapor (Sd = 100 m)' }
      );
      const r = evaluateWall(testCfg, matLookup);
      if (r.allPass) {
        addCandidate(
          `add_interior_lining_${mm}`,
          `Trasdosado aislante interior (${mm} mm Lana alta densidad + Barrera de vapor Sd 100 m)`,
          'Alternativa práctica en remodelaciones o edificios donde no se puede intervenir la fachada exterior. La barrera de vapor continua en el lado cálido evita que el vapor condense en la cara fría del hormigón.',
          'Intervención interior',
          'Medio',
          cfg => {
            const idx = Math.max(1, cfg.layers.length - 1);
            cfg.layers.splice(
              idx,
              0,
              { matA: matLana32.id, matB: null, mm, role: `Trasdosado aislante interior ${mm} mm` },
              { matA: matPolietileno100.id, matB: null, mm: 0.25, role: 'Barrera de vapor (Sd = 100 m)' }
            );
            return true;
          }
        );
        break;
      }
    }
  }

  // Ordenar: primero las que hacen cumplir TODO, luego por menor espesor adicional
  candidates.sort((a, b) => {
    if (a.allPass !== b.allPass) return a.allPass ? -1 : 1;
    return a.extraMm - b.extraMm;
  });

  return candidates.slice(0, 4);
}
