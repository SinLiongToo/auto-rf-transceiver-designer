/**
 * Front-end JS Mathematical Engine Verification Script
 */

const fs = require('fs');
const path = require('path');

const appJsPath = path.join(__dirname, '..', 'web', 'app.js');
const appJsContent = fs.readFileSync(appJsPath, 'utf8');

// Mock browser environment for headless verification
const mockCanvas = {
  width: 400,
  height: 260,
  getContext: () => ({
    clearRect: () => {},
    fillRect: () => {},
    beginPath: () => {},
    moveTo: () => {},
    lineTo: () => {},
    stroke: () => {},
    strokeRect: () => {},
    roundRect: () => {},
    createLinearGradient: () => ({ addColorStop: () => {} }),
    arc: () => {},
    fill: () => {},
    fillText: () => {},
    setLineDash: () => {},
    save: () => {},
    restore: () => {},
    translate: () => {},
    rotate: () => {},
    clip: () => {},
    closePath: () => {},
    quadraticCurveTo: () => {},
    bezierCurveTo: () => {}
  })
};

global.document = {
  getElementById: (id) => {
    if (id.includes('Canvas')) return mockCanvas;
    return {
      innerText: '',
      innerHTML: '',
      value: '2.4',
      className: '',
      classList: { add: () => {}, remove: () => {} },
      addEventListener: () => {}
    };
  },
  querySelectorAll: () => [],
  createElement: () => ({ href: '', download: '', click: () => {} }),
  body: { appendChild: () => {}, removeChild: () => {} },
  documentElement: { getAttribute: () => 'dark', setAttribute: () => {} }
};
global.window = { addEventListener: () => {} };
global.URL = { createObjectURL: () => 'blob:mock', revokeObjectURL: () => {} };
global.Blob = class Blob { constructor(content, opts) {} };

const vm = require('vm');

// Run app.js in global context
try {
  vm.runInThisContext(appJsContent);
  console.log('[PASS] app.js evaluated successfully without syntax or execution errors.');

  // Test runSynthesis across classes
  const classesToTest = ['A', 'AB', 'B', 'C', 'E', 'F'];
  classesToTest.forEach(c => {
    state.op_class = c;
    runSynthesis();
    if (!currentDesign || isNaN(currentDesign.rOpt) || isNaN(currentDesign.paePct)) {
      throw new Error(`Synthesis failed for Class ${c}`);
    }
    console.log(`[PASS] Front-end synthesis for Class ${c}: Ropt=${currentDesign.rOpt.toFixed(2)}Ω, PAE=${currentDesign.paePct.toFixed(1)}%`);
  });

  // Verify waveform rendering for all classes
  classesToTest.forEach(c => {
    state.op_class = c;
    runSynthesis();
    drawWaveforms();
    console.log(`[PASS] drawWaveforms() executed cleanly for Class ${c}`);
  });

  // Verify new PDK nodes (22nm FD-SOI & 130nm SiGe)
  ['22nm_fdsoi', '130nm_sige'].forEach(nk => {
    state.node_key = nk;
    state.vdd = PDK_LIBRARY[nk].vdd_nom;
    runSynthesis();
    console.log(`[PASS] PDK Node ${nk} (${PDK_LIBRARY[nk].name}): fT=${PDK_LIBRARY[nk].ft}GHz, PAE=${currentDesign.paePct.toFixed(1)}%`);
  });

  // Verify LNA session synthesis
  state.session = 'lna';
  state.freq_ghz = 2.4;
  state.lna_gain_db = 18.0;
  state.lna_idc_ma = 6.0;
  runSynthesis();
  if (!currentDesign || isNaN(currentDesign.nfDb) || isNaN(currentDesign.gainDb)) {
    throw new Error('Synthesis failed for LNA session');
  }
  console.log(`[PASS] LNA Session Synthesis (2.4GHz): NF=${currentDesign.nfDb.toFixed(2)}dB, Gain=${currentDesign.gainDb.toFixed(1)}dB, Ls=${currentDesign.lsNh.toFixed(3)}nH, Lg=${currentDesign.lgNh.toFixed(2)}nH`);

  drawSmithChart();
  drawWaveforms();
  drawSchematicSvg();
  console.log('[PASS] LNA Visualizations (Noise Circles, Freq Response, Schematic SVG) rendered cleanly');

  // Verify 77GHz LNA
  state.freq_ghz = 76.5;
  state.node_key = '28nm_hpc';
  runSynthesis();
  console.log(`[PASS] LNA Session Synthesis (77GHz Radar): NF=${currentDesign.nfDb.toFixed(2)}dB, Gain=${currentDesign.gainDb.toFixed(1)}dB, Ls=${(currentDesign.lsNh*1000).toFixed(1)}pH`);

  // Verify VCO session synthesis
  state.session = 'vco';
  state.freq_ghz = 76.5;
  state.node_key = '28nm_hpc';
  runSynthesis();
  if (!currentDesign || isNaN(currentDesign.pn1MDbc) || isNaN(currentDesign.lTankNh)) {
    throw new Error('Synthesis failed for VCO session');
  }
  console.log(`[PASS] VCO Session Synthesis (77GHz): PN=${currentDesign.pn1MDbc.toFixed(1)}dBc/Hz, Ltank=${currentDesign.lTankNh.toFixed(3)}nH, FOM=${currentDesign.fomDbc.toFixed(1)}dBc`);
  drawSchematicSvg();
  updateBomTable();
  console.log(`[PASS] VCO Schematic SVG and BOM rendered cleanly`);

  // Verify Mixer session synthesis
  state.session = 'mixer';
  state.freq_ghz = 76.5;
  runSynthesis();
  if (!currentDesign || isNaN(currentDesign.gainDb) || isNaN(currentDesign.iip3Dbm)) {
    throw new Error('Synthesis failed for Mixer session');
  }
  console.log(`[PASS] Mixer Session Synthesis (77GHz): Gc=${currentDesign.gainDb.toFixed(1)}dB, IIP3=${currentDesign.iip3Dbm.toFixed(1)}dBm, NF=${currentDesign.nfSsbDb.toFixed(1)}dB`);
  drawSchematicSvg();
  updateBomTable();
  console.log(`[PASS] Mixer Schematic SVG and BOM rendered cleanly`);

  // Verify Switch session synthesis
  state.session = 'switch';
  state.freq_ghz = 76.5;
  state.switch_p1db_dbm = 24.0;
  runSynthesis();
  if (!currentDesign || isNaN(currentDesign.ilDb) || isNaN(currentDesign.isoDb)) {
    throw new Error('Synthesis failed for Switch session');
  }
  console.log(`[PASS] Switch Session Synthesis (77GHz): IL=${currentDesign.ilDb.toFixed(2)}dB, ISO=${currentDesign.isoDb.toFixed(1)}dB, Stacks=${currentDesign.numStack}`);
  drawSchematicSvg();
  updateBomTable();
  console.log(`[PASS] Switch Schematic SVG and BOM rendered cleanly`);

  // Verify Antenna session synthesis
  state.session = 'antenna';
  state.freq_ghz = 76.5;
  state.antenna_substrate = 'aip_organic';
  runSynthesis();
  if (!currentDesign || isNaN(currentDesign.gainDbi) || isNaN(currentDesign.wPatchUm)) {
    throw new Error('Synthesis failed for Antenna session');
  }
  console.log(`[PASS] Antenna Session Synthesis (77GHz): Gain=${currentDesign.gainDbi.toFixed(1)}dBi, BW=${currentDesign.bwMhz.toFixed(0)}MHz, Patch W=${currentDesign.wPatchUm.toFixed(0)}um, L=${currentDesign.lPatchUm.toFixed(0)}um`);
  drawSchematicSvg();
  updateBomTable();
  console.log(`[PASS] Antenna Schematic SVG and BOM rendered cleanly`);

  // Verify Advanced Features: Link Budget & Phased Array
  drawLinkBudget();
  console.log(`[PASS] Cascaded Link Budget & Phased Array Beamforming rendered cleanly`);

  // Verify Linearity, DPD & Thermal SOA (Tab 9)
  state.session = 'pa';
  state.modulation = '256-QAM';
  state.dpd_enabled = true;
  drawLinearityAndThermal();
  console.log(`[PASS] Linearity (AM-AM/AM-PM/DPD), Two-Tone Spectrum & Thermal SOA rendered cleanly`);

  // Verify Matching Synthesizer
  state.match_rs = 50; state.match_rl = 15.8;
  drawMatchingSynthesizer();
  console.log(`[PASS] Interactive Matching Synthesizer rendered cleanly`);

  // Verify Die Area & Floorplan
  drawDieAreaFloorplan();
  console.log(`[PASS] Die Area & Floorplan estimator rendered cleanly`);

  // Verify PVT Corners
  drawPvtCorners();
  console.log(`[PASS] PVT Corners sensitivity matrix rendered cleanly`);

  // Verify Full Engineering Spec Report
  downloadFullReport();
  console.log(`[PASS] 1-Click Full Engineering Spec Report generated cleanly`);

  // Verify RF & Analog Filter (LP / HP / BPF / BSF) & Input/Output Signal Simulator (Tab 10)
  state.session = 'filter';
  ['LP', 'HP', 'BPF', 'BSF'].forEach(ft => {
    state.filter_type = ft;
    ['lf_plus_hf', 'lf_plus_f0_plus_hf', 'lf_vs_hf_dual', 'square_pulse', 'pa_harmonics'].forEach(sm => {
      state.filter_sig_mode = sm;
      ['split', 'overlay', 'decomp'].forEach(vm => {
        state.filter_view_mode = vm;
        updateUI();
        drawFilterAndSignalSimulator();
      });
    });
    const hLf = evaluateFilterTransferJS(0.6, 2.4, ft, 'butterworth', 3, 15);
    const hHf = evaluateFilterTransferJS(7.2, 2.4, ft, 'butterworth', 3, 15);
    console.log(`[PASS] Filter & Signal I/O Simulator (${ft}, N=3): LF_Gain=${hLf.magDb.toFixed(1)}dB, HF_Gain=${hHf.magDb.toFixed(1)}dB`);
  });

  // Verify Antenna Polarization & 3D Wave Simulator (Tab 11)
  const polConfigs = [
    { name: 'RHCP', ey: 1.0, d: 90.0, expectCirc: true },
    { name: 'LHCP', ey: 1.0, d: -90.0, expectCirc: true },
    { name: 'Linear H', ey: 0.0, d: 0.0, expectLin: true },
    { name: 'Linear 45deg', ey: 1.0, d: 0.0, expectLin: true },
    { name: 'Elliptical', ey: 0.65, d: 45.0, expectCirc: false }
  ];
  polConfigs.forEach(cfg => {
    state.polar_ey_ratio = cfg.ey;
    state.polar_phase_diff = cfg.d;
    state.polar_aircraft_heading = 66.0;
    const m = calculatePolarizationMetrics(1.0, cfg.ey, cfg.d);
    if (cfg.expectCirc && !m.isCircular) throw new Error(`Expected circular for ${cfg.name}`);
    if (cfg.expectLin && !m.isLinear) throw new Error(`Expected linear for ${cfg.name}`);
    drawAntennaPolarizationSimulator();
    console.log(`[PASS] Antenna Polarization Simulator (${cfg.name}): AR=${m.arDb.toFixed(1)}dB, Class=${m.classification}`);
  });

  // Verify Base-Station Doherty PA (Tab 12)
  const close = (a, b, tol, what) => { if (Math.abs(a - b) > tol) throw new Error(`${what}: got ${a}, expected ${b}`); };
  close(dohertyIdealEff(1, 0.5), Math.PI / 4, 1e-9, 'Doherty eta at peak');
  close(dohertyIdealEff(0.5, 0.5), Math.PI / 4, 1e-9, 'Symmetric Doherty eta at -6 dB');
  close(dohertyIdealEff(1 / 3, 1 / 3), Math.PI / 4, 1e-9, 'Asymmetric 1:2 eta at -9.5 dB');
  close(dohertyIdealEff(0.25, 0.5), Math.PI / 8, 1e-9, 'Symmetric Doherty eta at -12 dB');
  ['macro', 'mmimo', 'sym'].forEach(k => {
    const pr = DOHERTY_PRESETS[k];
    Object.assign(state, { dh_peak: pr.peak, dh_papr: pr.papr, dh_ratio: pr.ratio, dh_freq: pr.freq, dh_tech: pr.tech, dh_vdd: pr.vdd, dh_preset: k });
    const m = computeDohertyMetrics(getDohertyParams());
    if (!(m.effDoh > m.effB)) throw new Error(`Doherty should beat Class B for preset ${k}`);
    if (!(m.heatDoh < m.heatB)) throw new Error(`Doherty should dissipate less heat for preset ${k}`);
    close(m.zT * m.beta, m.rL, 1e-9, 'Inverter Z_T = RL / beta');
    drawDohertySimulator();
    console.log(`[PASS] Doherty PA (${k}): backoff=-${m.backoffDb.toFixed(1)}dB, avg eta=${(m.effDoh*100).toFixed(1)}% vs ClassB ${(m.effB*100).toFixed(1)}%, RL=${m.rL.toFixed(2)}ohm, best alpha=${m.bestAlpha.toFixed(2)}`);
  });

  // Verify Doherty die-level test flow & final test
  const nomR = dohertyDieResponse(0.7, 1 / 3, 1 / 3);
  close(nomR.eta, dohertyIdealEff(0.7, 1 / 3), 1e-9, 'Die model reduces to ideal Doherty when v_on = beta');
  const late = dohertyDieMetrics(0.4, 0.5, 8), early = dohertyDieMetrics(0.4, 0.3, 8), nomM = dohertyDieMetrics(0.4, 0.4, 8);
  if (!(late.psatDb < -0.5 && late.maxGainDevDb > 1)) throw new Error('Late peak turn-on should compress gain and lower Psat');
  if (!(early.avgEff < nomM.avgEff)) throw new Error('Early peak turn-on should lower average efficiency');
  ['ldmos', 'gan'].forEach(tech => {
    state.dh_tech = tech; state._dhWafer = null;
    for (let fs = 0; fs < 5; fs++) { state.dh_flow_step = fs; drawDohertySimulator(); }
    const w = state._dhWafer;
    const total = Object.values(w.counts).reduce((a, b) => a + b, 0);
    if (total !== w.dies.length || w.counts[1] === 0) throw new Error('Wafer bin counts inconsistent');
    state.dh_bias_cal = true; drawDohertySimulator(); state.dh_bias_cal = false;
    console.log(`[PASS] Doherty die-level test (${tech}): ${w.dies.length} dies, yield ${(100 * w.counts[1] / total).toFixed(1)}%, bins ${JSON.stringify(w.counts)}`);
  });

  // Verify advanced final test: modulated ACLR / EVM, VBW, ruggedness
  const aMin = r => Math.min(r.lower, r.upper);
  const simNom = simulateDohertyModulated({ signal: 'nr_tm31a', paprDb: 8, tech: 'ldmos', beta: 0.4, von: 0.4 });
  const simLate = simulateDohertyModulated({ signal: 'nr_tm31a', paprDb: 8, tech: 'ldmos', beta: 0.4, von: 0.6 });
  if (!(aMin(simNom.aclrDpd) > aMin(simNom.aclrNo) + 10)) throw new Error('Reference DPD should improve ACLR by >10 dB');
  if (!(aMin(simNom.aclrDpd) >= 50 && simNom.evmDpd <= 3.5)) throw new Error('Nominal LDMOS die should pass ACLR/EVM with DPD');
  if (!(aMin(simLate.aclrDpd) < 45)) throw new Error('Late peak turn-on should fail ACLR even with DPD');
  const vbwAt = dhVbwImd(400, 400), vbwLow = dhVbwImd(1, 400);
  if (!(vbwAt.upper > vbwLow.upper)) throw new Error('IMD3 should peak near the bias-network resonance');
  const rugT = dhRuggedness(28, 0.1, 10, 'ldmos');
  close(rugT.worst.vpk, 28 + 28 * 0.9 * (1 + 9 / 11), 1e-6, 'VSWR 10:1 worst-case Vds,peak');
  ['nr_tm11', 'nr_tm31', 'nr_tm31a', 'wcdma_tm1'].forEach(sg => { state.dh_signal = sg; drawDohertySimulator(); });
  console.log(`[PASS] Doherty advanced FT: ACLR noDPD ${aMin(simNom.aclrNo).toFixed(1)} dB, refDPD ${aMin(simNom.aclrDpd).toFixed(1)} dB, EVM ${simNom.evmDpd.toFixed(2)}%; late die ACLR ${aMin(simLate.aclrDpd).toFixed(1)} dB; VSWR10 Vpk ${rugT.worst.vpk.toFixed(1)} V`);

  // Verify Doherty Rth testing & assembly impact model
  const prMacro = DOHERTY_PRESETS.macro;
  Object.assign(state, { dh_peak: prMacro.peak, dh_papr: prMacro.papr, dh_ratio: prMacro.ratio, dh_freq: prMacro.freq, dh_tech: prMacro.tech, dh_vdd: prMacro.vdd, dh_preset: 'macro' });
  const pRth = getDohertyParams(), mRth = computeDohertyMetrics(pRth);
  const rSinter = computeDohertyRth(mRth, pRth, { dieAttach: 'sinter_ag', flange: 'cumocu', tim: 'solder_coin', voidPct: 0, hotspot: false, tHs: 70 });
  const rAusn0 = computeDohertyRth(mRth, pRth, { dieAttach: 'ausn', flange: 'cumocu', tim: 'grease_bolt', voidPct: 0, hotspot: false, tHs: 70 });
  const rDist15 = computeDohertyRth(mRth, pRth, { dieAttach: 'ausn', flange: 'cumocu', tim: 'grease_bolt', voidPct: 15, hotspot: false, tHs: 70 });
  const rHot15 = computeDohertyRth(mRth, pRth, { dieAttach: 'ausn', flange: 'cumocu', tim: 'grease_bolt', voidPct: 15, hotspot: true, tHs: 70 });
  const rEpoxy = computeDohertyRth(mRth, pRth, { dieAttach: 'ag_epoxy', flange: 'cumocu', tim: 'grease_bolt', voidPct: 5, hotspot: false, tHs: 70 });
  if (!(rSinter.rJc < rAusn0.rJc && rAusn0.rJc < rDist15.rJc && rDist15.rJc < rHot15.rJc)) {
    throw new Error(`Unexpected Rth ordering: sinter=${rSinter.rJc}, ausn0=${rAusn0.rJc}, dist15=${rDist15.rJc}, hot15=${rHot15.rJc}`);
  }
  if (!(rEpoxy.rDa > rAusn0.rDa * 3)) throw new Error('Ag epoxy die-attach Rth should be much higher than AuSn');
  if (!(rHot15.relMttf < rDist15.relMttf && rDist15.relMttf < 1.0)) throw new Error('Higher voiding/hotspot should reduce relative MTTF');
  // JESD51-14 dual-interface: greased and dry overlap at short time (1 ms) and diverge at steady state (100 s)
  const zShortDiff = Math.abs(rAusn0.zth(1e-3, true) - rAusn0.zth(1e-3, false));
  const zLongDiff = rAusn0.zth(100, true) - rAusn0.zth(100, false);
  if (!(zShortDiff < 0.01 * rAusn0.rJc && zLongDiff > 0.3 * rAusn0.rJc)) {
    throw new Error(`JESD51-14 divergence check failed: shortDiff=${zShortDiff}, longDiff=${zLongDiff}`);
  }
  drawDohertySimulator();
  console.log(`[PASS] Doherty Rth & Assembly: sinter Rjc=${rSinter.rJc.toFixed(2)}, AuSn0=${rAusn0.rJc.toFixed(2)}, dist15=${rDist15.rJc.toFixed(2)}, hot15=${rHot15.rJc.toFixed(2)} °C/W (Tj=${rHot15.tJ.toFixed(1)} °C, MTTF=${(rHot15.relMttf*100).toFixed(0)}%)`);

  // Electrical TSEP measurement schematic: mode selection and drawing for every method / language
  state.dh_tsep_mode = "auto";
  if (getDohertyTsepMode(false) !== "ldmos_vsd" || getDohertyTsepMode(true) !== "gan_vgs") throw new Error("TSEP auto mode should follow technology");
  ["ldmos_vsd", "gan_vgs", "gan_rds"].forEach(md => {
    state.dh_tsep_mode = md;
    if (getDohertyTsepMode(false) !== md) throw new Error(`TSEP explicit mode ${md} ignored`);
    [true, false].forEach(zh => drawDohertyTsepCircuit(md !== "ldmos_vsd", zh));
  });
  state.dh_tsep_mode = "auto";
  console.log("[PASS] Doherty TSEP circuit: auto LDMOS->VSD, GaN->VGS; 3 methods x 2 languages drawn");

  console.log('\n[ALL FRONTEND 7-SESSION & 9-ADVANCED-FEATURE CHECKS PASSED]');
} catch (e) {
  console.error('[FAIL] Frontend verification failed:', e);
  process.exit(1);
}
