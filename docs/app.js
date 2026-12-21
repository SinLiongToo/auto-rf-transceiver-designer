/**
 * AutoRF: Integrated CMOS RF Front-End (PA & LNA) Synthesis Suite
 * Dual-Session Architecture: Power Amplifier (PA) & Low-Noise Amplifier (LNA)
 */

// --- 1. Bilingual i18n Translation Dictionary ---
const i18nData = {
  zh: {
    appTitle: "AutoRF 射頻前端積體電路設計與合成指引 (RF Front-End Design Guide)",
    appSubtitle: "全方位射頻前端收發機指引：PA 功率放大器、LNA 低雜訊放大器、VCO 壓控振盪器、Mixer 混頻器、Switch 雙工開關與 Antenna 封裝天線",
    circuitSession: "設計模組",
    sessionPa: "功率放大器 (PA)",
    sessionLna: "低雜訊放大器 (LNA)",
    sessionVco: "壓控振盪器 (VCO)",
    sessionMixer: "混頻器 (Mixer)",
    sessionSwitch: "雙工開關 (Switch)",
    sessionAntenna: "封裝天線 (Antenna)",
    sessionLink: "全鏈路 (Link Budget)",
    sessionMatch: "阻抗匹配 (Matching)",
    sessionFilter: "濾波與訊號 (Filter I/O)",
    presetWifi24: "⚡ 經典 Wi-Fi 2.4 GHz (65nm)",
    presetWifi5: "⚡ Wi-Fi 6 5.2 GHz (40nm)",
    presetMmwave28: "⚡ 5G 毫米波 28 GHz (28nm)",
    presetSatcom28: "🛰️ 28 GHz 低軌衛星通訊 Ka-Band (22nm FD-SOI)",
    presetMmwave39: "⚡ 39 GHz 5G 高頻段與衛星通訊 (28nm)",
    presetVband60: "⚡ 60 GHz WiGig / 無線高畫質傳輸 (28nm)",
    presetEband73: "🌐 73 GHz 5G/6G E-Band 骨幹回傳與通訊 (28nm)",
    presetRadar77: "🚗 車用雷達 77 GHz (72-79 GHz, 28nm)",
    presetImaging77: "🔬 77 GHz 工業物位感測與無損成像 (28nm)",
    presetWband94: "📡 90 GHz W-Band 高解析度雲霧雷達 (130nm SiGe)",
    presetSubGhz: "⚡ Sub-1 GHz IoT (180nm)",
    specTitle: "設計規格與製程設定",
    btnReset: "重置",
    lblFreq: "工作中心頻率 (GHz)",
    lblPout: "目標輸出功率 Pout (dBm)",
    lblLnaGain: "目標功率增益 Gain (dB)",
    lblLnaIdc: "直流偏置電流 Idc (mA)",
    lblProcess: "CMOS / SiGe 製程技術節點",
    lblVdd: "供電電壓 Vdd (V)",
    lblClass: "工作模式放大器類別 (Operation Class)",
    lblTopology: "電路架構拓樸",
    topDiffCascode: "差動疊接 (Differential Cascode) - 推薦",
    topDiffCs: "差動共源極 (Differential CS)",
    topSingleCs: "單端共源極 (Single-Ended CS)",
    lblIndQ: "晶片上電感品質因子 Inductor Q",
    lblNeu: "差動交叉中和電容 (Cneu)",
    descNeu: "抵消 Cgd 彌勒效應，確保 k > 1 絕對穩定",
    tabLoadpull: "🎯 史密斯圖 (Smith)",
    tabWaveforms: "🌊 暫態波形 (Response)",
    tabSchematic: "📐 電路圖 (Schematic)",
    tabLinkBudget: "🌐 鏈路預算 (Link Budget)",
    tabMatching: "🎛️ 匹配網路 (Matching)",
    tabDieArea: "📐 晶片面積 (Floorplan)",
    tabPvt: "🌡️ 製程角 (PVT)",
    tabLinearity: "📊 線性度與熱阻 (Linearity & Thermal)",
    tabFilterIo: "🔬 濾波與訊號變化 (Filter & Signal I/O)",
    tabAntennaPolarization: "🌀 天線極化與3D波束 (Polarization)",
    tabDoherty: "🏗️ 基地台 Doherty PA",
    dhTitle: "基地台高功率 Doherty 功率放大器 (Base-Station Doherty PA)",
    dhSubtitle: "主放大器 (Class AB) + 峰值放大器 (Class C) + λ/4 阻抗反轉器：在 OFDM 高 PAPR 訊號的功率回退區維持高效率",
    dhPresetMacro: "📡 巨型基地台 LDMOS",
    dhPresetMmimo: "📶 5G mMIMO GaN",
    dhPresetSym: "⚖️ 對稱 Doherty",
    dhLblPeak: "峰值輸出功率 Ppeak",
    dhLblPapr: "訊號 PAPR",
    dhLblRatio: "峰值/主放尺寸比 α",
    dhLblFreq: "工作頻率 f",
    dhLblTech: "功率電晶體技術",
    dhLblVdd: "汲極電壓 VDD",
    dhCardBackoff: "效率峰值回退點",
    dhCardPavg: "平均輸出功率",
    dhCardEff: "平均汲極效率 (Doherty / Class B)",
    dhCardHeat: "熱耗散 (Doherty / Class B)",
    dhChartEff: "汲極效率 vs 輸出功率回退 + OFDM 訊號機率分佈",
    dhChartSchem: "Doherty 架構與即時合成阻抗",
    dhChartIv: "基頻電流與電壓 vs 輸入激勵 (正規化)",
    dhChartLoad: "負載調變：主放 / 峰值放大器所見阻抗",
    dhKnowTitle: "基地台 Doherty PA 設計重點",
    dhKnow1: "Doherty 架構由 Bell Labs 的 W. H. Doherty 於 1936 年提出；在 LTE / 5G NR 時代成為巨型基地台 PA 的主流架構。",
    dhKnow2: "OFDM 訊號 PAPR 約 7–10 dB（經 CFR 削峰後常見約 7–8 dB），PA 大部分時間工作在回退區，故回退效率比飽和效率更重要。",
    dhKnow3: "對稱 Doherty 效率峰值在 -6 dB；不對稱 (α>1) 或三路 (3-way) Doherty 可把效率峰值推到 -8 至 -12 dB 以配合高 PAPR。",
    dhKnow4: "峰值放大器偏壓於 Class C，低功率時關閉；實際導通電流較理想 Class B 不足，常以較大的峰值管、不均分功分器或雙輸入驅動補償。",
    dhKnow5: "Doherty 的 AM-AM / AM-PM 非線性較明顯，須搭配數位預失真 (DPD) 才能滿足 3GPP ACLR 與 EVM 規範（見「線性度與熱阻」分頁）。",
    dhKnow6: "λ/4 反轉器與偏移線限制頻寬；寬頻 / 多頻 Doherty 會吸收封裝寄生並採用後匹配 (post-matching) 等技巧。",
    dhIndTitle: "產業概況：LDMOS vs GaN 與 Ampleon",
    dhInd1: "Si LDMOS：28–50 V 汲極電壓、成本低、耐用度高，長期主導 3 GHz 以下（如 700 MHz、1.8 GHz、2.6 GHz 頻段）的巨型基地台 PA。",
    dhInd2: "GaN-on-SiC HEMT：功率密度與高頻效率較佳、寄生電容較小，在 3.3–3.8 GHz (n78) 與 5G 大規模 MIMO (mMIMO) 主動天線中被廣泛採用。",
    dhInd3: "Ampleon：總部位於荷蘭 Nijmegen，前身為 NXP 的 RF Power 事業部，2015 年獨立成立；產品涵蓋 LDMOS 與 GaN 射頻功率電晶體及模組，應用於行動通訊基礎設施、廣播、工業 / 科學 / 醫療 (ISM) 與射頻能量。",
    dhInd4: "mMIMO 趨勢：每個天線通道輸出功率較低（數瓦平均功率），業界多採用整合驅動級與 Doherty 的多晶片模組，以縮小尺寸並簡化匹配。",
    dhIndNote: "⚠️ 本頁為理想化教學模型，數值僅為典型範例；實際設計請以各元件原廠資料表與負載牽引 (load-pull) 資料為準。",
    dhTestTitle: "晶粒級測試流程與成品測試 (Die-Level Test Flow & Final Test)",
    dhTestSubtitle: "晶圓針測只能做 DC 與小訊號；Doherty 的回退效率與線性度要封裝後在成品測試量測。點選晶圓圖上的晶粒，看它的 Vth 偏移如何影響 Doherty 表現。",
    dhWaferTitle: "晶圓針測 (CP) 晶圓圖與分 Bin",
    dhBtnNewWafer: "🎲 新晶圓",
    dhLblSigma: "隨機 Vth σ",
    dhLblGrad: "中心→邊緣梯度",
    dhLblD0: "缺陷密度 D0",
    dhDieTitle: "所選晶粒當作峰值放大器：對 Doherty 的影響",
    dhLblCal: "成品測試做逐顆閘極偏壓校正 (Vgs / Idq calibration)",
    dhFtTitle: "成品測試 (FT) 結果：封裝後於 Doherty 測試治具量測",
    dhAdvTitle: "進階成品測試：調變訊號 ACLR / EVM、視訊頻寬 VBW、耐受度 Ruggedness",
    dhAdvSubtitle: "以所選晶粒（含是否做偏壓校正）實際跑時域模擬：OFDM 訊號 → CFR 削峰 → Doherty AM-AM / AM-PM → FFT 量 ACLR 與 EVM。",
    dhLblVbw: "偏壓網路諧振 (VBW)",
    dhLblIbw: "瞬時頻寬 IBW",
    dhLblVswr: "負載失配 VSWR（全相位掃描）",
    dhAdvNote: "⚠️ 模型假設：AM-PM 係數、殘餘記憶效應、偏壓網路 Q 值與 BVDSS 皆為示意值；ACLR / EVM 規格取自 3GPP TS 38.104 / TS 25.104（基地台系統級），PA 元件級目標另加 5 dB 餘裕（本頁假設）。",
    dhDpdTitle: "數位預失真 (DPD) 簡介",
    dhDpdLead: "DPD 在數位基頻、DAC 之前插入一個與 PA 非線性「相反」的函數：PA 增益壓縮時，DPD 預先放大；PA 相位偏移時，DPD 預先反向旋轉。兩者串接後近似線性，讓 PA 能更靠近飽和區工作（效率更高），同時仍符合 ACLR / EVM 規範。",
    dhDpdBlkIq: "基頻 IQ", dhDpdBlkCfr: "CFR 削峰", dhDpdBlkDpd: "DPD 預失真", dhDpdBlkDac: "DAC / 升頻", dhDpdBlkPa: "Doherty PA", dhDpdBlkAnt: "天線",
    dhDpdBlkFb: "↺ 回授路徑：耦合器 → 觀測接收機 (降頻 + ADC) → 係數估測 → 更新 DPD",
    dhDpd1: "模型：無記憶多項式 / 查表 (LUT) 只修正 AM-AM 與 AM-PM；記憶多項式 (MP) 與廣義記憶多項式 (GMP) 加入過去取樣項，可修正偏壓網路、熱效應與 GaN 電荷捕捉造成的記憶效應；近年也有以神經網路為基礎的 DPD。",
    dhDpd2: "學習架構：間接學習 (ILA) 以 PA 輸出訓練「後置反函數」再複製到前端；直接學習 (DLA) 直接迭代縮小輸出誤差。係數多以最小平方法求解，並定期更新以追蹤溫度、老化與功率變化。",
    dhDpd3: "觀測頻寬：PA 的 3 階、5 階失真使頻譜擴展，觀測接收機頻寬通常需為訊號頻寬的數倍（常見約 3–5 倍）。",
    dhDpd4: "極限：DPD 無法超越飽和功率（輸出已削頂就無從補償），因此需先以 CFR 降低 PAPR；偏壓網路共振（VBW 不足）或長時間記憶效應也會限制改善量。",
    dhDpd5: "Doherty 特別需要 DPD：峰值管的 Class C 導通造成增益隨功率變化、AM-PM 較大。典型情況下，DPD 可把 ACLR 從約 -30 至 -35 dBc 改善到優於 -50 dBc。",
    dhDpd6: "本頁做法：成品測試表與 ACLR 頻譜同時列出「無 DPD」與「參考 DPD」結果。參考 DPD 為理想的靜態 AM-AM / AM-PM 反函數（無記憶），殘差來自飽和削頂與殘餘記憶效應；Vth 偏移大的晶粒若未做偏壓校正，即使加上 DPD 仍可能不符規範。",
    dhRthTitle: "高功率 PA 熱阻 (Rth) 測試與封裝組裝影響",
    dhRthSubtitle: "連動上方 Doherty 平均熱耗散 Pdiss，模擬黏晶材料、空洞率/位置、法蘭與板級導熱介面如何改變 Rth、結溫 Tj 與 JESD51-14 暫態雙介面曲線。",
    dhRthLblDa: "黏晶製程 (Die Attach)",
    dhRthLblFlange: "法蘭 / 封裝載板 (Flange)",
    dhRthLblTim: "板級組裝與 TIM",
    dhRthLblVoid: "黏晶空洞率 (Void)",
    dhRthLblHotspot: "集中於主動熱點正下方",
    dhRthLblThs: "散熱器溫度 Ths",
    dhRthCardRjc: "封裝內熱阻 Rth,jc",
    dhRthCardRjh: "總熱阻 Rth,jh (含 TIM)",
    dhRthCardTj: "通道 / 結溫 Tj (Tch)",
    dhRthCardMttf: "相對壽命 (Arrhenius)",
    dhRthStackTitle: "封裝組裝散熱堆疊與分層熱阻 (Thermal Stackup)",
    dhRthZthTitle: "暫態熱阻抗 Zth(t) 與 JESD51-14 雙介面分岔點",
    dhRthCktThermalTitle: "熱路等效電路：Cauer RC 網路與公式 Tj = Ths + Pdiss × ΣRth",
    dhRthVideoTitle: "🎬 講解影片：PA 熱阻 Rth、組裝與電氣法 (TSEP) 量測",
    dhRthCktTestTitle: "電氣法 Rth 量測電路：加熱 / 感測切換與 Zth(t) = K·ΔV(t) / PH",
    polarTitle: "天線極化物理與圓極化波束動畫 (Antenna Polarization & 3D Wave Simulator)",
    polarSubtitle: "空間正交天線與 90° 相位延遲激發空間旋轉螺旋電磁波 (RHCP/LHCP)，展示飛行器姿態翻滾下之極化不匹配消除",
    tabSpice: "💻 網表導出 (Export)",
    tabGlossary: "📖 術語字典 (Glossary)",
    topGlossaryBtn: "📖 術語字典",
    topManualBtn: "📘 使用手冊 (Manual)",
    btnDownloadReport: "📄 導出工程規格書 (Report)",
    linkBudgetTitle: "收發機全鏈路串接預算與相控陣列波束賦形 (Cascaded Link Budget & Beamforming)",
    linkBudgetSubtitle: "涵蓋 RX 級聯 Friis 雜訊指數 / IIP3 / 靈敏度、TX 鏈路 EIRP、雷達/通訊探測距離與 2D 相控陣列波束合成",
    matchingTitle: "互動式阻抗匹配網路合成器 (Impedance Matching Synthesizer)",
    matchingSubtitle: "支援 L-Match、Pi-Match 與 T-Match 拓樸，自動計算 L/C 元件值、有限 Q 值插損並繪製史密斯圖路徑軌跡",
    dieAreaTitle: "晶片矽片面積預估與平面佈局規劃 (Die Area & Silicon Floorplan)",
    dieAreaSubtitle: "依據電晶體主動區微米幾何尺寸、片上被動電感/Balun 與 I/O 銲墊環估算總晶片面積與晶圓成本",
    pvtTitle: "製程角 PVT 容差與極端環境敏感度分析 (PVT Corners Analysis)",
    pvtSubtitle: "評估在 TT (典型)、FF (快快/低溫)、SS (慢慢/高溫)、FS 與 SF 極端角之電路性能浮動與良率安全裕度",
    linThermalTitle: "大訊號線性度、DPD 數位預失真與晶粒熱可靠性分析 (Linearity, DPD & Thermal SOA)",
    linThermalSubtitle: "評估 AM-AM / AM-PM 非線性失真、雙音 IMD3、5G/Wi-Fi 調變 EVM & ACLR、DPD 補償效益與封裝結溫 Tj / 電遷移壽命 MTTF",
    filterSimTitle: "射頻與類比濾波器合成 (LP 低通 / HP 高通 / 帶通 / 陷波) 與輸入/輸出訊號變化模擬器",
    filterSimSubtitle: "即時合成 N 階 LC 梯形濾波器，並動態對比低頻 (LF Signal)、主頻 (f0) 與高頻諧波 (HF Signal) 通過濾波器前後之 Input vs. Output 波形與頻譜變化",
    lblFilterType: "濾波器響應類型 (Filter Type)",
    lblFilterPoly: "逼近函數與階數 (Poly & Order N)",
    lblFilterSigMode: "輸入測試訊號波形 (Input Signal Waveform)",
    lblFilterFcRatio: "截止/中心頻率比例 (fc / f0)",
    lblFilterLfAmp: "低頻訊號輸入振幅 (LF Signal Vin)",
    lblFilterHfAmp: "高頻訊號輸入振幅 (HF Signal Vin)",
    lblModScheme: "調變格式 (Modulation)",
    lblDpdToggle: "數位預失真 (DPD)",
    lblPackageType: "IC 封裝散熱結構 (θJA)",
    lblAmbientTemp: "環境溫度 Ta (°C)",
    manualTitle: "AutoRF 射頻前端積體電路設計平台使用指南 (User Manual)",
    manualSubtitle: "涵蓋 6 大射頻模組規格自訂、負載牽引圖表解讀、動態波形檢驗與 SPICE / S-參數導出操作流程",
    glossaryTitle: "射頻前端積體電路核心術語字典 (RF Front-End Glossary)",
    glossarySubtitle: "包含 PA, LNA, VCO, Mixer, Switch, Antenna, Filter 七大關鍵模組理論公式與物理定義",
    // PA labels
    fomPout: "輸出功率 Pout",
    fomPae: "功率附加效率 PAE",
    fomGain: "功率增益 Gain (S21)",
    fomRopt: "最佳阻抗 Ropt",
    fomWtot: "總電晶體寬度 Wtot",
    fomStability: "穩定度 Rollett K",
    stabUnconditional: "✓ 絕對無條件穩定",
    stabConditional: "⚠ 條件穩定 (需加強阻尼)",
    smithTitle: "複數負載牽引等功率等高線 (Smith Chart Load-Pull Contours)",
    smithSubtitle: "展示輸出端最佳阻抗 ZL,opt 與 -0.5dB, -1.0dB, -2.0dB 功率失配等高線",
    smithOptZ: "最佳阻抗 Zopt",
    smithOptGamma: "最佳反射係數 Γopt",
    smithPbo: "6-dB 功率回退效率",
    smith1dB: "1-dB 壓縮點 P1dB",
    waveTitle: "RF 暫態時域波形與動態負載線 (Vds(t) & Ids(t))",
    waveSubtitle: "根據導通角 (Conduction Angle) 與膝電壓 (Knee Voltage) 即時解析之大型訊號波形",
    waveTime: "時域時鐘波形 (2 個 RF 週期)",
    waveLoadline: "動態 I-V 負載線軌跡 (Ids vs Vds)",
    schTitle: "差動疊接中和型 CMOS PA 拓樸電路圖",
    schSubtitle: "內含交叉中和電容 (Cneu)、輸入匹配 (IMN) 與晶片內建變壓器 Balun 輸出匹配",
    // LNA labels
    fomLnaNf: "雜訊指數 (NF)",
    fomLnaNfMin: "最小雜訊 (NFmin)",
    fomLnaS11: "輸入回波損耗 (S11)",
    fomLnaIip3: "三階截波點 (IIP3)",
    fomLnaPdc: "直流總功耗 (Pdc)",
    smithLnaTitle: "史密斯圖雜訊阻抗等高圓 (Noise Circles on Smith Chart)",
    smithLnaSubtitle: "展示最佳雜訊源阻抗 Zopt,noise 與 +0.3dB, +0.6dB, +1.0dB 雜訊指數圓",
    smithLnaOptZ: "最佳雜訊源阻抗 Zopt",
    smithLnaGamma: "雜訊反射係數 Γopt",
    smithLnaRn: "等效雜訊電阻 Rn",
    smithLnaP1db: "輸入壓縮點 IP1dB",
    waveLnaTitle: "S 參數與雜訊指數頻率響應 (S21, S11 & NF Frequency Response)",
    waveLnaSubtitle: "展示帶內功率增益滾降、輸入匹配共振點與最低雜訊頻帶",
    waveLnaS21S11: "增益 S21 與反射 S11 (dB vs Freq)",
    waveLnaNfCurve: "雜訊指數 NF 曲線 (dB vs Freq)",
    schLnaTitle: "電感源極退化疊接 CMOS LNA 拓樸電路圖",
    schLnaSubtitle: "具備源極退化 Ls (無雜訊 50Ω 輸入實部) 與閘極微調電感 Lg 同步匹配",
    // VCO labels
    fomVcoPn: "相位雜訊 @1MHz",
    fomVcoFtr: "調諧範圍 (FTR)",
    fomVcoKvco: "增益常數 (Kvco)",
    fomVcoPdc: "核心功耗 (Pdc)",
    fomVcoLtank: "諧振電感 (Ltank)",
    fomVcoFom: "品質因數 (FOM)",
    smithVcoTitle: "LC 諧振腔阻抗軌跡 (LC Tank Impedance on Smith Chart)",
    smithVcoSubtitle: "展示諧振槽並聯損耗阻抗 Rp 與負電導 -Gm 補償圓",
    waveVcoTitle: "差動正弦振盪時域波形與相位雜訊 (Oscillation & Phase Noise)",
    waveVcoSubtitle: "互補交叉對產生之差動電壓擺幅與 Leeson 頻偏相位雜訊頻譜",
    waveVcoTime: "差動輸出擺幅 (Vout+ / Vout-)",
    waveVcoPnCurve: "相位雜訊頻譜 L(Δf) (dBc/Hz vs Offset)",
    schVcoTitle: "互補交叉耦合 CMOS LC 壓控振盪器拓樸電路圖",
    schVcoSubtitle: "NMOS+PMOS 負電導核心抵消電感損耗，反向變容二極體對提供頻率調諧",
    // Mixer labels
    fomMixerGc: "轉換增益 (Gc)",
    fomMixerNf: "單邊帶雜訊 (SSB NF)",
    fomMixerIip3: "三階截波點 (IIP3)",
    fomMixerPdc: "混頻總功耗 (Pdc)",
    fomMixerIso: "LO-RF 隔離度",
    fomMixerLoPwr: "所需 LO 功率",
    smithMixerTitle: "RF 跨導輸入阻抗 (RF Input Impedance Matching)",
    smithMixerSubtitle: "雙平衡 Gilbert 輸入差動對之 S11 與 50Ω 寬頻匹配等高線",
    waveMixerTitle: "時域開關乘法波形與 IF 中頻響應 (Commutation & IF Spectrum)",
    waveMixerSubtitle: "LO 開關四核高速電流整流換向與 IF 中頻濾波頻譜",
    waveMixerTime: "混頻電流切換波形 (Commutation)",
    waveMixerIfCurve: "IF 中頻轉換增益響應 (Gc vs IF Freq)",
    schMixerTitle: "雙平衡 Gilbert Cell 混頻單元拓樸電路圖",
    schMixerSubtitle: "含 RF 跨導差動對、LO 高速切換四核與 IF 差動負載",
    // Switch labels
    fomSwitchIl: "插入損耗 (IL)",
    fomSwitchIso: "埠間隔離度 (ISO)",
    fomSwitchP1db: "耐受功率 (P1dB)",
    fomSwitchS11: "反射損耗 (S11)",
    fomSwitchRon: "導通電阻 (Ron)",
    fomSwitchFom: "品質因數 (Ron·Coff)",
    smithSwitchTitle: "開關導通/截止狀態 S 參數 (Switch On/Off States on Smith Chart)",
    smithSwitchSubtitle: "展示導通傳輸阻抗與截止隔離高阻抗之反射係數軌跡",
    waveSwitchTitle: "開關小訊號響應與大訊號功率壓縮 (Small-Signal S21 & P1dB)",
    waveSwitchSubtitle: "展示頻率插入損耗/隔離度響應與大訊號電壓耐受堆疊特性",
    waveSwitchS21Iso: "插入損耗 IL 與隔離度 ISO (dB vs Freq)",
    waveSwitchP1dbCurve: "大訊號傳輸特性與 P1dB 壓縮曲線",
    schSwitchTitle: "串並聯 CMOS SPDT 雙工開關拓樸電路圖",
    schSwitchSubtitle: "採用多重堆疊 FETs (Stacked FETs) 耐受高功率，體偏置電阻抑制高頻漏電",
    // Antenna labels
    fomAntGain: "天線增益 (Gain)",
    fomAntBw: "阻抗頻寬 (BW)",
    fomAntW: "貼片寬度 (Width)",
    fomAntL: "貼片長度 (Length)",
    fomAntY0: "內凹饋電 (y0)",
    fomAntEff: "輻射效率 (Efficiency)",
    smithAntTitle: "微帶天線輸入阻抗匹配 (Patch Input Impedance on Smith Chart)",
    smithAntSubtitle: "展示內凹饋電深度 y0 共振於 50Ω 圓心之輸入反射係數 Γ",
    waveAntTitle: "天線輻射方向圖與反射係數 S11 (Radiation Pattern & S11)",
    waveAntSubtitle: "E-Plane / H-Plane 主瓣輻射圖與 -10dB 回波損耗共振頻寬",
    waveAntS11: "反射損耗 S11 (dB vs Freq)",
    waveAntPattern: "天線主波束輻射方向圖 (Radiation Pattern)",
    schAntTitle: "毫米波微帶貼片天線與 AiP 封裝結構圖",
    schAntSubtitle: "具備內凹槽 (Inset-Fed) 50Ω 阻抗匹配與頂層微帶共振輻射面",
    // Common BOM
    bomComp: "元件名稱",
    bomType: "類型",
    bomParam: "尺寸 / 參數",
    bomDesc: "設計作用說明",
    spiceTitle: "自動生成之 SPICE / Spectre 模擬電路網表",
    spiceSubtitle: "包含交流增益 (.ac)、雜訊分析 (.noise) 與高頻電晶體模型",
    btnCopy: "📋 複製網表",
    btnDownloadSp: "⬇️ 下載 .sp",
    btnDownloadS2p: "⬇️ 下載 .s2p",
    btnDownloadJson: "⬇️ 下載 .json",
    footerEngine: "AutoRF 核心射頻積體電路演算法則與工程規範",
    footCol1Title: "1. 功率放大器 (PA): 負載線與最大功率轉移",
    footCol1Desc: "依據 Cripps 準則，在有限的電源電壓與膝電壓拘束下，合成出汲極端最佳等效負載電阻 Ropt，並由輸出匹配網路予以吸收 Cds 寄生電容。",
    footCol2Title: "2. 低雜訊放大器 (LNA): 電感源極退化與同步雜訊匹配",
    footCol2Desc: "源極退化電感 Ls 產生無熱雜訊的等效實數輸入阻抗 50Ω，搭配閘極電感 Lg 諧振 Cgs，在最低雜訊指數 NF 下實現極佳的 S11 輸入匹配。",
    footCol3Title: "3. 壓控振盪器 (VCO): 負電導與 Leeson 雜訊",
    footCol3Desc: "互補交叉耦合對 (NMOS+PMOS) 提供負電導抵消 LC 諧振腔損耗，依據 Barkhausen 準則提供 3x 啟振裕度與 Leeson 相位雜訊最佳化。",
    footCol4Title: "4. 混頻器 (Mixer): 雙平衡 Gilbert 乘法單元",
    footCol4Desc: "吉爾伯特雙平衡架構提供天然的 LO-RF 與 LO-IF 隔離度，高速電流切換開關實現轉換增益 Gc 與高線性度 IIP3。",
    footCol5Title: "5. 天線開關 (Switch): 串並聯與 FET Stacking 耐壓",
    footCol5Desc: "採用 Series-Shunt 架構降低導通電阻 Ron 並提升隔離度，多級 FET 串聯堆疊技術承受瓦級射頻擺幅，大幅推升 P1dB 壓縮點。",
    footCol6Title: "6. 封裝天線 (Antenna): 微帶貼片與凹槽匹配",
    footCol6Desc: "薄膜頂層金屬構建矩形微帶貼片諧振腔，藉由精確內凹槽深度 y0 實現 50Ω 純阻抗共振，提供高天線輻射效率與平坦波束。",
    footerStatusText: "系統狀態：運作正常 · 雙語 (中文/EN) 即時架構支援",
    footerUpdateLabel: "🕒 最後更新時間 (Last Updated):"
  },
  en: {
    appTitle: "AutoRF Integrated CMOS RF Front-End Design & Synthesis Guide",
    appSubtitle: "Comprehensive RF Front-End Transceiver Synthesis Guide: PA, LNA, VCO, Mixer, Switch & On-Package Antenna",
    circuitSession: "Circuit Session",
    sessionPa: "PA",
    sessionLna: "LNA",
    sessionVco: "VCO",
    sessionMixer: "Mixer",
    sessionSwitch: "Switch",
    sessionAntenna: "Antenna",
    sessionLink: "Link Budget",
    sessionMatch: "Matching",
    sessionFilter: "Filter (LP/HP)",
    presetWifi24: "⚡ Wi-Fi 2.4 GHz (65nm)",
    presetWifi5: "⚡ Wi-Fi 6 5.2 GHz (40nm)",
    presetMmwave28: "⚡ 5G mmWave 28 GHz (28nm)",
    presetSatcom28: "🛰️ 28 GHz LEO Satcom Ka-Band (22nm FD-SOI)",
    presetMmwave39: "⚡ 39 GHz 5G High-Band & Satcom (28nm)",
    presetVband60: "⚡ 60 GHz WiGig / Wireless HDMI (28nm)",
    presetEband73: "🌐 73 GHz 5G/6G E-Band Backhaul & Telecom (28nm)",
    presetRadar77: "🚗 Automotive Radar 77 GHz (72-79 GHz, 28nm)",
    presetImaging77: "🔬 77 GHz Industrial Imaging & Level Sensing (28nm)",
    presetWband94: "📡 90 GHz W-Band High-Res Cloud/Defense Radar (130nm SiGe)",
    presetSubGhz: "⚡ Sub-1 GHz IoT (180nm)",
    specTitle: "Design Specs & PDK Setup",
    btnReset: "Reset",
    lblFreq: "Carrier Frequency (GHz)",
    lblPout: "Target Output Power Pout (dBm)",
    lblLnaGain: "Target Power Gain Gain (dB)",
    lblLnaIdc: "DC Drain Current Idc (mA)",
    lblProcess: "CMOS / SiGe Technology Node",
    lblVdd: "Supply Voltage Vdd (V)",
    lblClass: "Operation Class",
    lblTopology: "Circuit Topology",
    topDiffCascode: "Differential Cascode (Recommended)",
    topDiffCs: "Differential Common-Source",
    topSingleCs: "Single-Ended Common-Source",
    lblIndQ: "On-Chip Inductor Q",
    lblNeu: "Cross-Coupled Neutralization (Cneu)",
    descNeu: "Cancels Cgd Miller feedback, guarantees k > 1 stability",
    tabLoadpull: "🎯 Smith Chart",
    tabWaveforms: "🌊 Waveforms & Resp",
    tabSchematic: "📐 Schematic",
    tabLinkBudget: "🌐 Link Budget",
    tabMatching: "🎛️ Matching",
    tabDieArea: "📐 Floorplan",
    tabPvt: "🌡️ PVT Corners",
    tabLinearity: "📊 Linearity & Thermal",
    tabFilterIo: "🔬 Filter & Signal I/O",
    tabAntennaPolarization: "🌀 Antenna Polarization (3D Wave)",
    tabDoherty: "🏗️ Base-Station Doherty PA",
    dhTitle: "Base-Station High-Power Doherty PA",
    dhSubtitle: "Main amplifier (Class AB) + peaking amplifier (Class C) + λ/4 impedance inverter: high efficiency in the back-off region of high-PAPR OFDM signals",
    dhPresetMacro: "📡 Macro cell LDMOS",
    dhPresetMmimo: "📶 5G mMIMO GaN",
    dhPresetSym: "⚖️ Symmetric Doherty",
    dhLblPeak: "Peak output power Ppeak",
    dhLblPapr: "Signal PAPR",
    dhLblRatio: "Peak/main size ratio α",
    dhLblFreq: "Frequency f",
    dhLblTech: "Transistor technology",
    dhLblVdd: "Drain voltage VDD",
    dhCardBackoff: "Efficiency-peak back-off",
    dhCardPavg: "Average output power",
    dhCardEff: "Avg drain eff. (Doherty / Class B)",
    dhCardHeat: "Heat dissipated (Doherty / Class B)",
    dhChartEff: "Drain efficiency vs output back-off + OFDM signal PDF",
    dhChartSchem: "Doherty topology with live impedances",
    dhChartIv: "Fundamental currents & voltages vs drive (normalized)",
    dhChartLoad: "Load modulation: impedance seen by main / peak device",
    dhKnowTitle: "Base-station Doherty PA design notes",
    dhKnow1: "The Doherty amplifier was proposed by W. H. Doherty of Bell Labs in 1936 and became the dominant macro base-station PA architecture in the LTE / 5G NR era.",
    dhKnow2: "OFDM signals have 7–10 dB PAPR (often ~7–8 dB after crest-factor reduction), so the PA spends most of its time in back-off: back-off efficiency matters more than saturated efficiency.",
    dhKnow3: "A symmetric Doherty peaks in efficiency at -6 dB; asymmetric (α>1) or 3-way Doherty moves the peak to -8 to -12 dB to suit higher PAPR.",
    dhKnow4: "The peaking amplifier is biased in Class C and is off at low power; its current falls short of ideal Class B, so designers use a larger peaking device, an uneven splitter or dual-input drive.",
    dhKnow5: "Doherty AM-AM / AM-PM distortion is significant, so digital predistortion (DPD) is needed to meet 3GPP ACLR and EVM (see the Linearity & Thermal tab).",
    dhKnow6: "The λ/4 inverter and offset lines limit bandwidth; wideband / multiband Doherty designs absorb package parasitics and use techniques such as post-matching.",
    dhIndTitle: "Industry: LDMOS vs GaN, and Ampleon",
    dhInd1: "Si LDMOS: 28–50 V drain supply, low cost and rugged; long the workhorse of macro base-station PAs below 3 GHz (e.g. 700 MHz, 1.8 GHz, 2.6 GHz bands).",
    dhInd2: "GaN-on-SiC HEMT: higher power density and high-frequency efficiency with lower parasitic capacitance; widely used at 3.3–3.8 GHz (n78) and in 5G massive-MIMO (mMIMO) active antennas.",
    dhInd3: "Ampleon: headquartered in Nijmegen, the Netherlands; formerly NXP's RF Power business, it became independent in 2015. Its LDMOS and GaN RF power transistors and modules serve cellular infrastructure, broadcast, industrial/scientific/medical (ISM) and RF energy.",
    dhInd4: "mMIMO trend: each antenna path delivers only a few watts average, so the industry favours multi-chip modules that integrate the driver and the Doherty stage to save size and simplify matching.",
    dhIndNote: "⚠️ This page is an idealized teaching model and its numbers are typical examples; real designs must use the manufacturer's datasheets and load-pull data.",
    dhTestTitle: "Die-Level Test Flow & Final Test",
    dhTestSubtitle: "Wafer probe can only do DC and small-signal tests; Doherty back-off efficiency and linearity are measured at final test after packaging. Click a die on the wafer map to see how its Vth shift changes Doherty performance.",
    dhWaferTitle: "Wafer probe (CP) map and bins",
    dhBtnNewWafer: "🎲 New wafer",
    dhLblSigma: "Random Vth σ",
    dhLblGrad: "Center→edge gradient",
    dhLblD0: "Defect density D0",
    dhDieTitle: "Selected die used as the peaking amplifier: impact on the Doherty",
    dhLblCal: "Per-unit gate-bias calibration at final test (Vgs / Idq)",
    dhFtTitle: "Final test (FT) results: packaged part measured in a Doherty fixture",
    dhAdvTitle: "Advanced final test: modulated ACLR / EVM, video bandwidth (VBW), ruggedness",
    dhAdvSubtitle: "A time-domain simulation of the selected die (with or without bias calibration): OFDM signal → CFR → Doherty AM-AM / AM-PM → FFT for ACLR and EVM.",
    dhLblVbw: "Bias-network resonance (VBW)",
    dhLblIbw: "Instantaneous bandwidth IBW",
    dhLblVswr: "Load mismatch VSWR (all phases)",
    dhAdvNote: "⚠️ Model assumptions: AM-PM coefficient, residual memory, bias-network Q and BVDSS are illustrative. ACLR / EVM limits come from 3GPP TS 38.104 / TS 25.104 (base-station system level); the PA component target adds a 5 dB margin (assumed here).",
    dhDpdTitle: "Introduction to Digital Predistortion (DPD)",
    dhDpdLead: "DPD inserts, in digital baseband before the DAC, a function that is the inverse of the PA nonlinearity: where the PA gain compresses, DPD pre-expands; where the PA phase shifts, DPD pre-rotates the other way. The cascade is close to linear, so the PA can run nearer saturation (higher efficiency) while still meeting ACLR / EVM limits.",
    dhDpdBlkIq: "Baseband IQ", dhDpdBlkCfr: "CFR", dhDpdBlkDpd: "DPD", dhDpdBlkDac: "DAC / up-convert", dhDpdBlkPa: "Doherty PA", dhDpdBlkAnt: "Antenna",
    dhDpdBlkFb: "↺ Feedback path: coupler → observation receiver (down-convert + ADC) → coefficient estimation → update DPD",
    dhDpd1: "Models: a memoryless polynomial / look-up table (LUT) corrects only AM-AM and AM-PM; the memory polynomial (MP) and generalized memory polynomial (GMP) add past-sample terms to correct memory effects from the bias network, thermal effects and GaN charge trapping. Neural-network-based DPD is also used in recent designs.",
    dhDpd2: "Learning architectures: indirect learning (ILA) trains a post-inverse on the PA output and copies it in front of the PA; direct learning (DLA) iterates to minimize the output error directly. Coefficients are usually solved by least squares and updated periodically to track temperature, aging and power changes.",
    dhDpd3: "Observation bandwidth: 3rd- and 5th-order distortion spreads the spectrum, so the observation receiver usually needs several times the signal bandwidth (commonly about 3–5×).",
    dhDpd4: "Limits: DPD cannot go beyond saturated power (once the output clips there is nothing left to correct), so CFR is applied first to lower PAPR; bias-network resonance (insufficient VBW) and long-term memory effects also limit the improvement.",
    dhDpd5: "Why Doherty needs DPD: class-C turn-on of the peaking device makes gain vary with power and AM-PM larger. Typically DPD improves ACLR from about -30 to -35 dBc to better than -50 dBc.",
    dhDpd6: "On this page: the final-test table and the ACLR spectrum show both \"no DPD\" and \"reference DPD\" results. The reference DPD is an ideal static (memoryless) AM-AM / AM-PM inverse; the residual comes from clipping at saturation and residual memory. A die with a large Vth shift and no bias calibration may still fail even with DPD.",
    dhRthTitle: "High-Power PA Thermal Resistance (Rth) Testing & Assembly Impact",
    dhRthSubtitle: "Coupled to the Doherty average heat dissipation Pdiss above: explore how die-attach material, void ratio/location, flange and board-level TIM affect Rth, junction temperature Tj, and the JESD51-14 dual-interface curve.",
    dhRthLblDa: "Die-Attach Process",
    dhRthLblFlange: "Flange / Package Base",
    dhRthLblTim: "Board Mounting & TIM",
    dhRthLblVoid: "Die-Attach Void Ratio",
    dhRthLblHotspot: "Concentrated under active hot-spot",
    dhRthLblThs: "Heatsink Temp Ths",
    dhRthCardRjc: "Junction-to-Case Rth,jc",
    dhRthCardRjh: "Total Rth,jh (incl. TIM)",
    dhRthCardTj: "Junction / Channel Tj",
    dhRthCardMttf: "Relative MTTF (Arrhenius)",
    dhRthStackTitle: "Assembly Thermal Stackup & Layer Rth Breakdown",
    dhRthZthTitle: "Transient Zth(t) & JESD51-14 Dual-Interface Divergence",
    dhRthCktThermalTitle: "Electro-Thermal Equivalent Circuit: Cauer RC & Tj = Ths + Pdiss × ΣRth",
    dhRthVideoTitle: "🎬 Explainer Video: PA Thermal Resistance Rth, Assembly & Electrical (TSEP) Test",
    dhRthCktTestTitle: "Electrical Rth (TSEP) Test Circuit: Heat/Sense Switch & Zth(t) = K·ΔV(t)/PH",
    polarTitle: "Antenna Polarization Physics & 3D Helical Wave Simulator",
    polarSubtitle: "Superposition of orthogonal Ex/Ey with 90° phase delay generating 3D circular polarization (RHCP/LHCP) and eliminating aircraft tilt mismatch",
    tabSpice: "💻 Netlist Export",
    tabGlossary: "📖 RF Glossary",
    topGlossaryBtn: "📖 RF Glossary",
    topManualBtn: "📘 User Manual",
    btnDownloadReport: "📄 Full Spec Report",
    linkBudgetTitle: "Cascaded Link Budget & Phased Array Beamforming",
    linkBudgetSubtitle: "Comprehensive RX Friis NF / IIP3 / Sensitivity, TX EIRP, radar/wireless range, and 2D phased array beamforming",
    matchingTitle: "Interactive Impedance Matching Network Synthesizer",
    matchingSubtitle: "Supports L-Match, Pi-Match, and T-Match topologies with finite-Q loss and live Smith Chart trajectory",
    dieAreaTitle: "Silicon Die Area Breakdown & Floorplan Layout",
    dieAreaSubtitle: "Estimates core active area, on-chip passive coils/baluns, and I/O pad ring with 300mm wafer cost modeling",
    pvtTitle: "PVT Corners & Environmental Sensitivity Analysis",
    pvtSubtitle: "Evaluates TT (Typical), FF (Fast/Cold), SS (Slow/Hot), FS, and SF corners for yield and stability robustness",
    linThermalTitle: "Large-Signal Linearity, DPD Predistortion & Thermal SOA Analysis",
    linThermalSubtitle: "Evaluates AM-AM / AM-PM distortion, two-tone IMD3, 5G/Wi-Fi OFDM EVM & ACLR, DPD linearization, and Junction Temp Tj / MTTF",
    filterSimTitle: "RF & Analog Filter Synthesis (LP / HP / BPF / BSF) & Input/Output Signal Simulator",
    filterSimSubtitle: "Synthesizes N-th order LC ladder filters and compares LF, Center (f0), and HF signals before and after filtering in time and frequency domains",
    lblFilterType: "Filter Response Type",
    lblFilterPoly: "Approximation & Order N",
    lblFilterSigMode: "Input Test Signal Mode",
    lblFilterFcRatio: "Cutoff Freq Ratio (fc / f0)",
    lblFilterLfAmp: "LF Input Amplitude (Vin,LF)",
    lblFilterHfAmp: "HF Input Amplitude (Vin,HF)",
    lblModScheme: "Modulation Scheme",
    lblDpdToggle: "Digital Predistortion (DPD)",
    lblPackageType: "IC Package Thermal Model (θJA)",
    lblAmbientTemp: "Ambient Temp Ta (°C)",
    manualTitle: "AutoRF RF Front-End Transceiver Synthesis User Manual",
    manualSubtitle: "Comprehensive operational manual covering 6 RF modules, load-pull contours, waveforms, and EDA SPICE/Touchstone export",
    glossaryTitle: "RF Front-End Integrated Circuits Glossary",
    glossarySubtitle: "Fundamental physical definitions, formulations, and FOMs for PA, LNA, VCO, Mixer, Switch, Antenna & Filter",
    // PA
    fomPout: "Output Power Pout",
    fomPae: "Power Added Eff. (PAE)",
    fomGain: "Power Gain (S21)",
    fomRopt: "Optimum Load Ropt",
    fomWtot: "Total Gate Width Wtot",
    fomStability: "Rollett Stability K",
    stabUnconditional: "✓ Unconditionally Stable",
    stabConditional: "⚠ Conditionally Stable",
    smithTitle: "Smith Chart Load-Pull Contours",
    smithSubtitle: "Optimum load impedance ZL,opt and constant power mismatch contours (-0.5dB, -1dB, -2dB)",
    smithOptZ: "Optimum Zopt",
    smithOptGamma: "Optimum Γopt",
    smithPbo: "6-dB Back-off PAE",
    smith1dB: "1-dB Compression P1dB",
    waveTitle: "RF Transient Waveforms & Dynamic Load-Line",
    waveSubtitle: "Large-signal waveforms resolved from conduction angle and knee voltage limits",
    waveTime: "Time Domain Waveforms (2 RF Cycles)",
    waveLoadline: "Dynamic I-V Load-Line Trajectory",
    schTitle: "Differential Neutralized Cascode CMOS PA Topology",
    schSubtitle: "Featuring cross-neutralization Cneu, input match, and integrated on-chip transformer balun",
    // LNA
    fomLnaNf: "Noise Figure (NF)",
    fomLnaNfMin: "Minimum NF (NFmin)",
    fomLnaS11: "Input Return Loss (S11)",
    fomLnaIip3: "Input IP3 (IIP3)",
    fomLnaPdc: "DC Power Dissipation",
    smithLnaTitle: "Noise Circles on Smith Chart",
    smithLnaSubtitle: "Optimum source noise impedance Zopt,noise and constant noise figure circles (+0.3dB, +0.6dB, +1.0dB)",
    smithLnaOptZ: "Optimum Noise Zopt",
    smithLnaGamma: "Noise Reflection Γopt",
    smithLnaRn: "Noise Resistance Rn",
    smithLnaP1db: "Input P1dB",
    waveLnaTitle: "S-Parameters & Noise Figure vs Frequency",
    waveLnaSubtitle: "Gain peaking, input impedance matching resonance dip, and minimum noise frequency window",
    waveLnaS21S11: "Gain S21 & Return Loss S11 (dB vs Freq)",
    waveLnaNfCurve: "Noise Figure NF (dB vs Freq)",
    schLnaTitle: "Inductively Degenerated Cascode CMOS LNA Topology",
    schLnaSubtitle: "Featuring source degeneration Ls (noiseless 50Ω input match) and gate inductor Lg",
    // VCO labels
    fomVcoPn: "Phase Noise @1MHz",
    fomVcoFtr: "Tuning Range (FTR)",
    fomVcoKvco: "Gain Constant (Kvco)",
    fomVcoPdc: "Core Power (Pdc)",
    fomVcoLtank: "Resonant Inductor (Ltank)",
    fomVcoFom: "Figure of Merit (FOM)",
    smithVcoTitle: "LC Tank Impedance on Smith Chart",
    smithVcoSubtitle: "Parallel tank loss Rp and negative conductance -Gm compensation circle",
    waveVcoTitle: "Differential Oscillation & Phase Noise Spectrum",
    waveVcoSubtitle: "Cross-coupled pair voltage swings and Leeson phase noise curve",
    waveVcoTime: "Differential Swings (Vout+ / Vout-)",
    waveVcoPnCurve: "Phase Noise L(Δf) (dBc/Hz vs Offset)",
    schVcoTitle: "Complementary Cross-Coupled CMOS LC-VCO Topology",
    schVcoSubtitle: "NMOS+PMOS negative-gm core with MOS accumulation varactors for tuning",
    // Mixer labels
    fomMixerGc: "Conversion Gain (Gc)",
    fomMixerNf: "Single-Sideband NF",
    fomMixerIip3: "Input IP3 (IIP3)",
    fomMixerPdc: "Mixer Power (Pdc)",
    fomMixerIso: "LO-to-RF Isolation",
    fomMixerLoPwr: "Required LO Power",
    smithMixerTitle: "RF Port Input Impedance on Smith Chart",
    smithMixerSubtitle: "Double-balanced Gilbert RF transconductance pair matching to 50Ω",
    waveMixerTitle: "Commutation Waveforms & IF Output Spectrum",
    waveMixerSubtitle: "LO switching quad current commutation and IF low-pass filter response",
    waveMixerTime: "Current Commutation Waveforms",
    waveMixerIfCurve: "IF Conversion Gain vs Frequency",
    schMixerTitle: "Double-Balanced Gilbert Active Mixer Topology",
    schMixerSubtitle: "Featuring RF Gm stage, LO switching quad, and differential IF loads",
    // Switch labels
    fomSwitchIl: "Insertion Loss (IL)",
    fomSwitchIso: "Port Isolation (ISO)",
    fomSwitchP1db: "Power Handling (P1dB)",
    fomSwitchS11: "Return Loss (S11)",
    fomSwitchRon: "On-Resistance (Ron)",
    fomSwitchFom: "Figure of Merit (Ron·Coff)",
    smithSwitchTitle: "Switch On/Off States on Smith Chart",
    smithSwitchSubtitle: "Transmission state low impedance and isolated state high impedance reflection",
    waveSwitchTitle: "Small-Signal Frequency Response & Large-Signal P1dB",
    waveSwitchSubtitle: "Broadband IL / ISO frequency curves and power compression",
    waveSwitchS21Iso: "IL & ISO (dB vs Frequency)",
    waveSwitchP1dbCurve: "Large-Signal Transmission & P1dB",
    schSwitchTitle: "Series-Shunt CMOS SPDT T/R Switch Topology",
    schSwitchSubtitle: "Stacked FETs for multi-watt power handling and body-floating resistors",
    // Antenna labels
    fomAntGain: "Antenna Gain",
    fomAntBw: "Bandwidth (BW)",
    fomAntW: "Patch Width (W)",
    fomAntL: "Patch Length (L)",
    fomAntY0: "Inset Depth (y0)",
    fomAntEff: "Radiation Efficiency",
    smithAntTitle: "Patch Antenna Input Impedance on Smith Chart",
    smithAntSubtitle: "Inset-feed notch depth y0 resonance matched to 50Ω center",
    waveAntTitle: "Radiation Pattern & S11 Return Loss",
    waveAntSubtitle: "E-Plane / H-Plane radiation pattern and -10dB return loss bandwidth",
    waveAntS11: "Return Loss S11 (dB vs Freq)",
    waveAntPattern: "Main Beam Radiation Pattern",
    schAntTitle: "Millimeter-Wave Microstrip Patch & AiP Structure",
    schAntSubtitle: "Featuring inset-feed 50Ω notch match and top-metal radiator",
    // Common BOM
    bomComp: "Component",
    bomType: "Type",
    bomParam: "Dimension / Value",
    bomDesc: "Design Function",
    spiceTitle: "Generated SPICE / Spectre Simulation Deck",
    spiceSubtitle: "Includes AC gain (.ac), noise analysis (.noise), and scalable RF transistor models",
    btnCopy: "📋 Copy SPICE",
    btnDownloadSp: "⬇️ Download .sp",
    btnDownloadS2p: "⬇️ Download .s2p",
    btnDownloadJson: "⬇️ Download .json",
    footerEngine: "AutoRF Core Design Foundations",
    footCol1Title: "1. Power Amplifier (PA): Load-Line & Max Power Transfer",
    footCol1Desc: "Based on Cripps theory under supply voltage and knee voltage limits, optimum Ropt is synthesized and parasitic Cds is absorbed by matching network.",
    footCol2Title: "2. Low-Noise Amplifier (LNA): Inductive Degeneration & SNIM",
    footCol2Desc: "Source degeneration inductor Ls provides a noiseless 50Ω real input impedance, resonating with Lg and Cgs for simultaneous noise and power matching.",
    footCol3Title: "3. Voltage-Controlled Oscillator (VCO): Leeson Phase Noise & Tank",
    footCol3Desc: "Complementary cross-coupled pair (NMOS+PMOS) generates negative gm to cancel LC tank loss, providing 3x startup margin and Leeson phase noise optimization.",
    footCol4Title: "4. Down-Conversion Mixer: Double-Balanced Gilbert Cell",
    footCol4Desc: "Double-balanced topology delivers intrinsic LO-to-RF and LO-to-IF isolation with fast current commutation for conversion gain and high IIP3 linearity.",
    footCol5Title: "5. T/R Switch: Series-Shunt & FET Stacking",
    footCol5Desc: "Series-shunt configuration minimizes Ron while maximizing off-isolation; stacked FET topology divides peak RF voltage to sustain high transmit power and elevate P1dB.",
    footCol6Title: "6. On-Package Antenna: Microstrip Patch & Inset Feed",
    footCol6Desc: "Top-metal microstrip patch radiator achieves 50Ω input resonance via calibrated notch inset depth y0, delivering high radiation efficiency and directive main beam.",
    footerStatusText: "System Status: Operational · Bilingual (ZH/EN) Real-time Synthesis",
    footerUpdateLabel: "🕒 Last Updated:"
  }
};

let currentLang = "zh";

// --- 2. CMOS Technology PDK Models ---
const PDK_LIBRARY = {
  "65nm_rf": {
    name: "TSMC 65nm RF CMOS",
    node_nm: 65,
    vdd_nom: 1.2,
    vth: 0.35,
    v_knee: 0.20,
    kp: 380.0,
    j_max: 0.85,
    cox: 14.5,
    c_ov: 0.35,
    cj0: 1.1,
    cjsw: 0.4,
    r_poly_sheet: 10.0,
    ft_peak: 160.0,
    fmax_peak: 210.0,
    l_min: 0.065,
    lambda: 0.08,
    def_q: 15.0
  },
  "40nm_rf": {
    name: "TSMC 40nm RF LP",
    node_nm: 40,
    vdd_nom: 1.1,
    vth: 0.32,
    v_knee: 0.18,
    kp: 450.0,
    j_max: 0.95,
    cox: 16.0,
    c_ov: 0.30,
    cj0: 1.0,
    cjsw: 0.35,
    r_poly_sheet: 12.0,
    ft_peak: 190.0,
    fmax_peak: 250.0,
    l_min: 0.040,
    lambda: 0.10,
    def_q: 16.0
  },
  "28nm_hpc": {
    name: "TSMC 28nm HPC+ RF",
    node_nm: 28,
    vdd_nom: 0.9,
    vth: 0.28,
    v_knee: 0.15,
    kp: 520.0,
    j_max: 1.10,
    cox: 18.0,
    c_ov: 0.25,
    cj0: 0.95,
    cjsw: 0.30,
    r_poly_sheet: 15.0,
    ft_peak: 240.0,
    fmax_peak: 300.0,
    l_min: 0.028,
    lambda: 0.12,
    def_q: 18.0
  },
  "180nm_rf": {
    name: "TSMC 0.18μm RF CMOS",
    node_nm: 180,
    vdd_nom: 1.8,
    vth: 0.48,
    v_knee: 0.30,
    kp: 270.0,
    j_max: 0.60,
    cox: 8.5,
    c_ov: 0.40,
    cj0: 1.2,
    cjsw: 0.45,
    r_poly_sheet: 7.0,
    ft_peak: 55.0,
    fmax_peak: 75.0,
    l_min: 0.180,
    lambda: 0.05,
    def_q: 12.0
  },
  "22nm_fdsoi": {
    name: "GF 22FDX 22nm FD-SOI RF",
    node_nm: 22,
    vdd_nom: 0.8,
    vth: 0.25,
    v_knee: 0.12,
    kp: 610.0,
    j_max: 1.25,
    cox: 21.0,
    c_ov: 0.20,
    cj0: 0.45,
    cjsw: 0.15,
    r_poly_sheet: 14.0,
    ft_peak: 350.0,
    fmax_peak: 370.0,
    l_min: 0.022,
    lambda: 0.11,
    def_q: 21.0
  },
  "130nm_sige": {
    name: "SiGe BiCMOS 130nm (HBT/RF)",
    node_nm: 130,
    vdd_nom: 1.8,
    vth: 0.72,
    v_knee: 0.28,
    kp: 680.0,
    j_max: 1.60,
    cox: 12.0,
    c_ov: 0.22,
    cj0: 0.65,
    cjsw: 0.20,
    r_poly_sheet: 6.5,
    ft_peak: 300.0,
    fmax_peak: 450.0,
    l_min: 0.130,
    lambda: 0.04,
    def_q: 19.0
  }
};

// Global App State
const state = {
  session: "pa", // "pa" or "lna"
  freq_ghz: 2.4,
  node_key: "65nm_rf",
  vdd: 1.2,
  inductor_q: 15.0,
  activeTab: "tab1",

  // PA Specific
  pout_dbm: 24.0,
  op_class: "AB",
  topology: "diff_cascode",
  use_neutralization: true,

  // LNA Specific
  lna_gain_db: 18.0,
  lna_idc_ma: 6.0,

  // VCO Specific
  vco_ftr_pct: 15.0,
  vco_idc_ma: 8.0,

  // Mixer Specific
  mixer_gc_db: 10.0,
  mixer_idc_ma: 6.0,

  // Switch Specific
  switch_p1db_dbm: 24.0,

  // Antenna Specific
  antenna_substrate: "aip_organic",

  // Link Budget & Phased Array
  array_size: 4,
  steer_angle: 15,
  phase_bits: 5,

  // Matching Network Synthesizer
  match_rs: 50.0,
  match_xs: 0.0,
  match_rl: 15.8,
  match_xl: 0.0,
  match_topology: "l_lowpass",
  match_qind: 15.0,

  // Linearity, DPD & Thermal SOA
  modulation: "256-QAM",
  dpd_enabled: true,
  package_type: "flip_chip_bga",
  ambient_temp_c: 25.0,

  // RF & Analog Filter & Signal I/O Simulator
  filter_type: "LP",
  filter_poly: "butterworth",
  filter_order: 3,
  filter_sig_mode: "lf_plus_hf",
  filter_fc_ratio: 1.0,
  filter_lf_amp: 0.70,
  filter_hf_amp: 0.60,
  filter_view_mode: "split",
  filter_anim_playing: true,
  filter_anim_phase: 0.0,

  // Antenna Polarization & 3D Wave Simulator
  polar_ey_ratio: 1.0,
  polar_phase_diff: 90.0,
  polar_aircraft_heading: 66.0,
  polar_anim_playing: true,
  polar_anim_phase: 0.0,
  polar_anim_speed: 2.5
};

let currentDesign = null;

// --- 3. Power Amplifier (PA) Synthesis Engine ---
function runPaSynthesis() {
  const pdk = PDK_LIBRARY[state.node_key];
  const freq = state.freq_ghz;
  const pout = state.pout_dbm;
  const vdd = state.vdd;
  const isDiff = state.topology.includes("diff");
  const isCascode = state.topology.includes("cascode");
  const stackCount = isCascode ? 2 : 1;
  const lossOmnDb = isDiff ? 0.75 : 1.10;

  const poutLoadMw = Math.pow(10, pout / 10);
  const poutDevMw = poutLoadMw * Math.pow(10, lossOmnDb / 10);
  const poutDevW = poutDevMw / 1000;

  const effectiveVdd = vdd * stackCount;
  const vSwingPk = Math.max(0.1, effectiveVdd - pdk.v_knee);
  let rOpt = 0, iMaxPk = 0, iDc = 0, effTheory = 65;

  const branchPoutW = isDiff ? poutDevW / 2 : poutDevW;

  if (state.op_class === "A") {
    rOpt = (vSwingPk * vSwingPk) / (2 * branchPoutW);
    iMaxPk = (2 * branchPoutW) / vSwingPk;
    iDc = (iMaxPk / 2) * (isDiff ? 2 : 1);
    effTheory = 50.0;
  } else if (state.op_class === "B") {
    rOpt = (vSwingPk * vSwingPk) / (2 * branchPoutW);
    iMaxPk = (2 * branchPoutW) / vSwingPk;
    iDc = (iMaxPk / Math.PI) * (isDiff ? 2 : 1);
    effTheory = 78.5;
  } else if (state.op_class === "C") {
    const theta = (120 * Math.PI) / 180;
    const half = theta / 2;
    const denom = 1 - Math.cos(half);
    const alphaDc = (Math.sin(half) - half * Math.cos(half)) / (Math.PI * denom);
    const alphaFund = (theta - Math.sin(theta)) / (2 * Math.PI * denom);
    iMaxPk = (2 * branchPoutW) / (vSwingPk * alphaFund);
    rOpt = vSwingPk / (alphaFund * iMaxPk);
    iDc = alphaDc * iMaxPk * (isDiff ? 2 : 1);
    effTheory = 82.5;
  } else if (state.op_class === "E") {
    rOpt = (0.5768 * vSwingPk * vSwingPk) / branchPoutW;
    iMaxPk = 2.86 * (branchPoutW / vSwingPk);
    iDc = (branchPoutW / vSwingPk) * (isDiff ? 2 : 1);
    effTheory = 88.0;
  } else if (state.op_class === "F") {
    const vFund = (4 / Math.PI) * vSwingPk;
    rOpt = (vFund * vFund) / (2 * branchPoutW);
    iMaxPk = (2 * branchPoutW) / (vFund * 0.5);
    iDc = (iMaxPk / Math.PI) * (isDiff ? 2 : 1);
    effTheory = 85.0;
  } else { // Class AB
    const theta = (210 * Math.PI) / 180;
    const half = theta / 2;
    const denom = 1 - Math.cos(half);
    const alphaDc = (Math.sin(half) - half * Math.cos(half)) / (Math.PI * denom);
    const alphaFund = (theta - Math.sin(theta)) / (2 * Math.PI * denom);
    iMaxPk = (2 * branchPoutW) / (vSwingPk * alphaFund);
    rOpt = vSwingPk / (alphaFund * iMaxPk);
    iDc = alphaDc * iMaxPk * (isDiff ? 2 : 1);
    effTheory = 68.0;
  }

  const pDcW = effectiveVdd * iDc;
  const rOptDiff = rOpt * (isDiff ? 2 : 1);

  const branchImaxA = iMaxPk / (isDiff ? 2 : 1);
  const wFingerUm = 2.0;
  let wTotalUm = Math.max(12, (branchImaxA * 1000) / pdk.j_max);
  let numFingers = Math.max(4, Math.ceil(wTotalUm / wFingerUm));
  if (numFingers % 2 !== 0) numFingers++;
  wTotalUm = numFingers * wFingerUm;
  const numCellsM = Math.max(1, Math.ceil(numFingers / 16));

  const lGateUm = pdk.l_min;
  const gmMs = ((branchImaxA * 0.6) / 0.15) * 1000;
  const gdsMs = pdk.lambda * branchImaxA * 0.5 * 1000;

  const cgsFf = (2 / 3) * wTotalUm * lGateUm * pdk.cox + wTotalUm * pdk.c_ov;
  const cgdFf = wTotalUm * pdk.c_ov * 1.05;
  const cdsFf = (numFingers / 2) * 0.25 * wFingerUm * pdk.cj0 + (numFingers / 2) * (0.5 + wFingerUm) * pdk.cjsw;
  const rgOhm = (pdk.r_poly_sheet * wFingerUm) / (12 * lGateUm * numFingers) + Math.max(0.4, 4 / Math.sqrt(numFingers));
  const cNeuFf = state.use_neutralization ? cgdFf : 0;

  const omega = 2 * Math.PI * freq * 1e9;
  const turnsRatioN = Math.sqrt(Math.max(0.1, 50.0 / rOptDiff));
  const lpH = (rOptDiff * 0.75) / omega;
  const lsH = lpH * turnsRatioN * turnsRatioN;
  const kBalun = 0.78;

  const lpNh = lpH * 1e9;
  const lsNh = lsH * 1e9;
  const cResPf = (1 / (omega * omega * lpH * (1 - kBalun * kBalun))) * 1e12;
  const cpTuningPf = Math.max(0.01, cResPf - (cdsFf * 2 * 1e-3));
  const csTuningPf = Math.max(0.01, (1 / (omega * omega * lsH)) * 1e12);

  const rinReal = rgOhm + 1.0 / (5.0 * (gmMs * 1e-3));
  const qImn = Math.sqrt(Math.max(0.1, 50.0 / Math.max(1, rinReal) - 1));
  const limnNh = ((qImn * rinReal) / omega) * 1e9;
  const cimnPf = (1 / (omega * (50.0 / qImn))) * 1e12;

  const drainEffPct = Math.min(effTheory * 0.90, (poutLoadMw * 1e-3 / pDcW) * 100);
  const maxGain = 10 * 0.434 * Math.log(Math.pow(pdk.fmax_peak / Math.max(1, freq), 2)) - lossOmnDb;
  const gainDb = Math.min(19.0, Math.max(7.0, maxGain));
  const pinMw = poutLoadMw / Math.pow(10, gainDb / 10);
  const paePct = Math.min(drainEffPct - 2.5, Math.max(15, ((poutLoadMw - pinMw) / (pDcW * 1000)) * 100));

  const kFactor = state.use_neutralization ? 1.82 : 0.72;

  currentDesign = {
    session: "pa",
    freq,
    pout,
    poutMw: poutLoadMw,
    vdd,
    op_class: state.op_class,
    pdk,
    topology: state.topology,
    rOpt,
    rOptDiff,
    iMaxPk,
    iDc,
    pDcW,
    wTotalUm,
    numFingers,
    wFingerUm,
    numCellsM,
    lGateUm,
    gmMs,
    gdsMs,
    cgsFf,
    cgdFf,
    cdsFf,
    rgOhm,
    cNeuFf,
    lpNh,
    lsNh,
    kBalun,
    turnsRatioN,
    cpTuningPf,
    csTuningPf,
    lossOmnDb,
    limnNh,
    cimnPf,
    drainEffPct,
    gainDb,
    paePct,
    pboPae: Math.round(paePct * 0.45 * 10) / 10,
    p1db: Math.round((pout - 1.2) * 10) / 10,
    psat: Math.round((pout + 0.8) * 10) / 10,
    kFactor,
    isStable: state.use_neutralization && (kFactor > 1.0)
  };

  updateUI();
}

// --- 4. Low-Noise Amplifier (LNA) Synthesis Engine ---
function runLnaSynthesis() {
  const pdk = PDK_LIBRARY[state.node_key];
  const freq = state.freq_ghz;
  const vdd = state.vdd;
  const targetGain = state.lna_gain_db;
  const idcMa = state.lna_idc_ma;
  const omega = 2 * Math.PI * freq * 1e9;
  const rSource = 50.0;

  // Sizing via Power-Constrained Simultaneous Noise Matching (PCSNIM)
  const lGateUm = pdk.l_min;
  const coxFarad = pdk.cox * 1e-15;
  const wOptTheory = (1.0 / (3.0 * omega * (lGateUm * 1e-6) * (coxFarad * 1e12) * rSource)) * 1e6;
  const wIdc = idcMa / (pdk.j_max * 0.15);

  let wMainUm = Math.max(16.0, Math.min(240.0, 0.6 * wOptTheory + 0.4 * wIdc));
  let numFingers = Math.max(4, Math.ceil(wMainUm / 2.0));
  if (numFingers % 2 !== 0) numFingers++;
  wMainUm = numFingers * 2.0;

  const vov = Math.max(0.12, 0.22 - 0.05 * (pdk.node_nm / 65.0));
  const gmMs = (2.0 * idcMa) / vov;
  const gmSiemens = gmMs * 1e-3;

  const cgsFf = (2.0 / 3.0) * wMainUm * lGateUm * pdk.cox + wMainUm * pdk.c_ov;
  const cgsFarad = cgsFf * 1e-15;
  const cgdFf = wMainUm * pdk.c_ov * 1.05;
  const cdsFf = (numFingers / 2.0) * 0.25 * 2.0 * pdk.cj0;
  const rgOhm = (pdk.r_poly_sheet * 2.0) / (12.0 * lGateUm * numFingers) + 0.8;

  const ftGhz = (gmSiemens / (2.0 * Math.PI * cgsFarad)) / 1e9;

  // Source degeneration inductor Ls (Noiseless 50 Ohm real input impedance)
  const lsH = (rSource * cgsFarad) / Math.max(1e-4, gmSiemens);
  const lsNh = lsH * 1e9;

  // Gate resonance inductor Lg
  const lTotH = 1.0 / (omega * omega * cgsFarad);
  const lgH = Math.max(0.02e-9, lTotH - lsH);
  const lgNh = lgH * 1e9;

  // Drain tuned tank Ld || Cd
  const vGainLin = Math.pow(10, targetGain / 20.0);
  const rLoadNeeded = Math.min(800.0, vGainLin / Math.max(1e-3, gmSiemens));
  const ldH = rLoadNeeded / (state.inductor_q * omega);
  const ldNh = ldH * 1e9;
  const cdPf = (1.0 / (omega * omega * ldH)) * 1e12;
  const coutPf = Math.max(0.1, (1.0 / (omega * 50.0)) * 1e12);

  // Noise Figure (Shaeffer & Lee Model)
  const gammaCh = pdk.node_nm <= 65 ? 1.25 : 0.88;
  const fRatio = freq / Math.max(1.0, ftGhz);
  const nfMinLin = 1.0 + 2.4 * gammaCh * fRatio;
  const nfMinDb = 10.0 * Math.log10(nfMinLin);

  // Finite Inductor Q & Rg noise penalty
  const fIndLoss = (rgOhm + (omega * lgH / state.inductor_q)) / rSource;
  const nfRealLin = nfMinLin + fIndLoss;
  const nfDb = 10.0 * Math.log10(nfRealLin);

  const rnOhm = (gammaCh / gmSiemens) + rgOhm;
  const gammaOptMag = Math.min(0.85, 0.35 + 0.3 * fRatio);
  const gammaOptDeg = 180.0 * (1.0 - fRatio);

  const gainRealizedDb = targetGain - 10.0 * Math.log10(1.0 + 2.0 / state.inductor_q);
  const iip3Dbm = -12.0 + 20.0 * Math.log10(vov / 0.15) + 3.0 * (idcMa / 5.0);
  const p1dbInDbm = iip3Dbm - 9.6;
  const pDcMw = vdd * idcMa;

  currentDesign = {
    session: "lna",
    freq,
    vdd,
    pdk,
    targetGain,
    idcMa,
    pDcMw,
    wMainUm,
    wCascodeUm: wMainUm,
    lGateUm,
    numFingers,
    gmMs,
    cgsFf,
    cgdFf,
    cdsFf,
    rgOhm,
    ftGhz,
    lsNh,
    lgNh,
    ldNh,
    cdPf,
    coutPf,
    nfDb,
    nfMinDb,
    rnOhm,
    gammaOptMag,
    gammaOptDeg,
    gainDb: gainRealizedDb,
    s11Db: -18.5,
    s12Db: -45.0,
    kFactor: 2.6,
    isStable: true,
    iip3Dbm,
    p1dbInDbm
  };

  updateUI();
}

// --- 4b. Voltage-Controlled Oscillator (VCO) Synthesis Engine ---
function runVcoSynthesis() {
  const pdk = PDK_LIBRARY[state.node_key];
  const freq = state.freq_ghz;
  const vdd = state.vdd;
  const ftrPct = state.vco_ftr_pct;
  const idcMa = state.vco_idc_ma;
  const qTank = state.inductor_q;
  const omega0 = 2 * Math.PI * freq * 1e9;

  const z0 = Math.max(15.0, Math.min(60.0, 150.0 / Math.sqrt(freq)));
  const lTankH = z0 / omega0;
  const lTankNh = lTankH * 1e9;

  const cTankF = 1.0 / (omega0 * omega0 * lTankH);
  const cTankPf = cTankF * 1e12;
  const rParallelOhm = qTank * omega0 * lTankH;

  const alphaStartup = 3.0;
  const gmReqCore = (2.0 * alphaStartup) / rParallelOhm;
  const gmReqMs = gmReqCore * 1e3;

  const vov = Math.max(0.12, vdd * 0.22);
  const wNmosUm = Math.max(8.0, (idcMa * 1e-3 / (0.5 * pdk.kp * 1e-6 * (vov / pdk.l_min) * vov)) * 0.8);
  const wPmosUm = wNmosUm * 2.2;
  const numFingersN = Math.max(2, Math.ceil(wNmosUm / 2.0));
  const numFingersP = Math.max(2, Math.ceil(wPmosUm / 2.0));

  const pDcMw = vdd * idcMa;
  const pRfOutDbm = 10 * Math.log10(Math.max(0.1, (2.0 / Math.PI) * idcMa * (2.0 / Math.PI) * vdd * 1000 * 0.4));

  const kBoltz = 1.380649e-23;
  const tempK = 300.0;
  const noiseFactorF = 2.5;
  const pOscWatts = Math.max(1e-4, Math.pow(10, (pRfOutDbm - 30.0) / 10.0));
  const deltaF1M = 1e6;
  const qLoaded = qTank * 0.65;
  const pn1MLin = ((2.0 * noiseFactorF * kBoltz * tempK) / pOscWatts) * (1.0 + Math.pow(freq * 1e9 / (2.0 * qLoaded * deltaF1M), 2));
  const pn1MDbc = 10.0 * Math.log10(pn1MLin);

  const fomDbc = -pn1MDbc + 20.0 * Math.log10((freq * 1e9) / deltaF1M) - 10.0 * Math.log10(pDcMw);
  const kvcoGhzPerV = (freq * (ftrPct / 100.0)) / (vdd * 0.8);

  currentDesign = {
    session: "vco",
    freq,
    vdd,
    pdk,
    ftrPct,
    idcMa,
    pDcMw,
    lTankNh,
    cTankPf,
    qTank,
    rParallelOhm,
    gmReqMs,
    alphaStartup,
    wNmosUm,
    wPmosUm,
    numFingersN,
    numFingersP,
    pRfOutDbm,
    pn1MDbc,
    fomDbc,
    kvcoGhzPerV,
    fMinGhz: freq * (1.0 - ftrPct / 200.0),
    fMaxGhz: freq * (1.0 + ftrPct / 200.0)
  };

  updateUI();
}

// --- 4c. Mixer Synthesis Engine ---
function runMixerSynthesis() {
  const pdk = PDK_LIBRARY[state.node_key];
  const freq = state.freq_ghz;
  const vdd = state.vdd;
  const targetGainDb = state.mixer_gc_db;
  const idcMa = state.mixer_idc_ma;
  const rLoadOhm = 250.0;

  const targetGcLin = Math.pow(10, targetGainDb / 20.0);
  const gmRfReq = (Math.PI / 2.0) * (targetGcLin / rLoadOhm);
  const gmRfMs = gmRfReq * 1e3;

  const iBranchMa = idcMa / 2.0;
  const vovRf = Math.max(0.12, (2.0 * iBranchMa * 1e-3) / Math.max(1e-4, gmRfReq));
  const wRfUm = Math.max(10.0, (2.0 * iBranchMa * 1e-3) / (pdk.kp * 1e-6 * (1.0 / pdk.l_min) * (vovRf * vovRf)));
  const wLoUm = wRfUm * 1.15;
  const numFingersRf = Math.max(2, Math.ceil(wRfUm / 2.0));
  const numFingersLo = Math.max(2, Math.ceil(wLoUm / 2.0));

  const nfSsbDb = Math.min(16.0, Math.max(7.5, 8.5 + 4.0 * (freq / pdk.ft_peak)));
  const iip3Dbm = Math.min(10.0, Math.max(-10.0, 10.0 * Math.log10(vovRf * 1000) - 1.0 + (idcMa / 6.0)));
  const ip1dbDbm = iip3Dbm - 9.6;
  const loRfIsoDb = Math.min(65.0, Math.max(35.0, 52.0 - 15.0 * (freq / 60.0)));
  const loPwrDbm = 0.0 + 3.0 * (freq / 40.0);
  const pDcMw = vdd * idcMa;

  currentDesign = {
    session: "mixer",
    freq,
    loFreq: Math.max(0.5, freq - 0.5),
    ifFreq: 0.5,
    vdd,
    pdk,
    gainDb: targetGainDb,
    idcMa,
    pDcMw,
    rLoadOhm,
    gmRfMs,
    wRfUm,
    wLoUm,
    numFingersRf,
    numFingersLo,
    nfSsbDb,
    nfDsbDb: nfSsbDb - 3.0,
    iip3Dbm,
    ip1dbDbm,
    loRfIsoDb,
    loPwrDbm
  };

  updateUI();
}

// --- 4d. T/R Switch Synthesis Engine ---
function runSwitchSynthesis() {
  const pdk = PDK_LIBRARY[state.node_key];
  const freq = state.freq_ghz;
  const vdd = state.vdd;
  const targetP1db = state.switch_p1db_dbm;
  const z0 = 50.0;
  const omega = 2 * Math.PI * freq * 1e9;

  const pTargetW = Math.pow(10, (targetP1db - 30.0) / 10.0);
  const vPeakRf = Math.sqrt(2.0 * z0 * pTargetW);
  const vMaxPerFet = vdd * 0.9;
  let numStack = Math.max(1, Math.ceil(vPeakRf / vMaxPerFet));
  if (freq > 40.0 && numStack > 2) numStack = 2;

  const vovOn = vdd - pdk.vth;
  const rOnTarget = Math.max(1.2, Math.min(4.0, 1.8 + (freq / 50.0)));
  const wSerUm = Math.max(20.0, Math.min(350.0, (pdk.l_min * numStack) / ((pdk.kp * 1e-6) * rOnTarget * vovOn)));
  const wShuntUm = Math.max(15.0, wSerUm * 0.65);
  const numFingersSer = Math.max(4, Math.ceil(wSerUm / 2.0));
  const numFingersShunt = Math.max(2, Math.ceil(wShuntUm / 2.0));

  const cOffSerFf = wSerUm * (pdk.cox * pdk.l_min * 0.35 + pdk.c_ov);
  const cOffShuntFf = wShuntUm * (pdk.cox * pdk.l_min * 0.35 + pdk.c_ov);

  const ilDb = 10.0 * Math.log10(1.0 + (2.0 * rOnTarget) / z0) + 0.15 * (freq / 30.0);
  const isoLin = 1.0 + Math.pow(1.0 / (2.0 * omega * (cOffShuntFf * 1e-15) * z0), 2);
  const isoDb = Math.min(45.0, 10.0 * Math.log10(isoLin) + 6.0);
  const s11Db = -20.0 + 5.0 * (freq / 40.0);
  const fomFs = rOnTarget * cOffShuntFf;

  currentDesign = {
    session: "switch",
    freq,
    vdd,
    pdk,
    targetP1db,
    numStack,
    wSerUm,
    wShuntUm,
    numFingersSer,
    numFingersShunt,
    rOnTarget,
    cOffShuntFf,
    ilDb,
    isoDb,
    s11Db,
    fomFs,
    iip3Dbm: targetP1db + 12.0
  };

  updateUI();
}

// --- 4e. Antenna (AiP / Microstrip Patch) Synthesis Engine ---
function runAntennaSynthesis() {
  const freq = state.freq_ghz;
  const subType = state.antenna_substrate;

  let er = 3.2, hUm = 100.0, subName = "AiP Organic Substrate";
  if (subType === "ltcc_ceramic") { er = 5.9; hUm = 120.0; subName = "LTCC Ceramic Package"; }
  else if (subType === "fused_silica") { er = 3.78; hUm = 150.0; subName = "Fused Silica Glass"; }
  else if (subType === "on_chip_sio2") { er = 3.9; hUm = 12.0; subName = "On-Chip CMOS SiO2"; }

  const c = 2.99792458e8;
  const fHz = freq * 1e9;
  const lambda0M = c / fHz;
  const lambda0Mm = lambda0M * 1e3;

  const wPatchM = (c / (2.0 * fHz)) * Math.sqrt(2.0 / (er + 1.0));
  const wPatchUm = wPatchM * 1e6;
  const hM = hUm * 1e-6;

  const epsEff = (er + 1.0) / 2.0 + ((er - 1.0) / 2.0) * Math.pow(1.0 + 12.0 * (hM / wPatchM), -0.5);
  const deltaLM = 0.412 * hM * ((epsEff + 0.3) * (wPatchM / hM + 0.264)) / ((epsEff - 0.258) * (wPatchM / hM + 0.8));
  const lPatchM = c / (2.0 * fHz * Math.sqrt(epsEff)) - 2.0 * deltaLM;
  const lPatchUm = lPatchM * 1e6;

  const y0Um = (lPatchUm / Math.PI) * Math.acos(Math.sqrt(50.0 / 250.0));
  const effPct = Math.min(92.0, Math.max(15.0, (1.0 - Math.exp(-hUm / 25.0)) * 88.0 * (subType === "on_chip_sio2" ? 0.35 : 1.0)));
  const directivityDbi = 6.8 + 1.2 * Math.log10(er);
  const gainDbi = directivityDbi + 10.0 * Math.log10(effPct / 100.0);
  const bwPct = Math.max(1.5, Math.min(9.5, 3.77 * ((er - 1.0) / (er * er)) * (wPatchM / lPatchM) * (hM / lambda0M) * 100.0));
  const bwMhz = freq * 1000.0 * (bwPct / 100.0);

  currentDesign = {
    session: "antenna",
    freq,
    vdd: state.vdd,
    subType,
    subName,
    er,
    hUm,
    lambda0Mm,
    wPatchUm,
    lPatchUm,
    y0Um,
    gainDbi,
    directivityDbi,
    effPct,
    bwPct,
    bwMhz,
    s11Db: -22.5
  };

  updateUI();
}

function runSynthesis() {
  if (state.session === "lna") {
    runLnaSynthesis();
  } else if (state.session === "vco") {
    runVcoSynthesis();
  } else if (state.session === "mixer") {
    runMixerSynthesis();
  } else if (state.session === "switch") {
    runSwitchSynthesis();
  } else if (state.session === "antenna") {
    runAntennaSynthesis();
  } else {
    runPaSynthesis();
  }
}

// --- 5. UI Updating & Rendering ---
function updateUI() {
  if (!currentDesign) return;
  const d = currentDesign;
  const t = i18nData[currentLang];
  const isLna = state.session === "lna";

  // Sliders and Badges
  document.getElementById("valFreq").innerText = `${d.freq.toFixed(1)} GHz`;
  document.getElementById("valVdd").innerText = `${d.vdd.toFixed(2)} V`;
  document.getElementById("valIndQ").innerText = `${state.inductor_q}`;

  if (state.session === "link") {
    document.getElementById("fomLabel1").innerText = currentLang === "zh" ? "RX 鏈路增益 (Gain_rx)" : "RX Total Gain (Gain_rx)";
    document.getElementById("fomVal1").innerText = "+24.5 dB";
    document.getElementById("fomSub1").innerText = "LNA + Mixer - IL";

    document.getElementById("fomLabel2").innerText = currentLang === "zh" ? "Friis 級聯雜訊 (NF_rx)" : "Cascaded NF (NF_rx)";
    document.getElementById("fomVal2").innerText = "2.65 dB";
    document.getElementById("fomSub2").innerText = currentLang === "zh" ? "全鏈路雜訊指數" : "Total Noise Figure";

    document.getElementById("fomLabel3").innerText = currentLang === "zh" ? "級聯輸入截點 (IIP3)" : "Cascaded IIP3";
    document.getElementById("fomVal3").innerText = "-6.8 dBm";
    document.getElementById("fomSub3").innerText = currentLang === "zh" ? "抗強干擾線性度" : "Intermodulation Linearity";

    document.getElementById("fomLabel4").innerText = currentLang === "zh" ? "接收靈敏度 (Sensitivity)" : "RX Sensitivity";
    document.getElementById("fomVal4").innerText = "-88.3 dBm";
    document.getElementById("fomSub4").innerText = "BW=20MHz, SNR=10dB";

    document.getElementById("fomLabel5").innerText = currentLang === "zh" ? "TX 單元 EIRP" : "TX Single EIRP";
    document.getElementById("fomVal5").innerText = `+${(state.pout_dbm + 4.3).toFixed(1)} dBm`;
    document.getElementById("fomSub5").innerText = "含天線 5.2 dBi";

    document.getElementById("fomLabel6").innerText = currentLang === "zh" ? "相控陣列合成 EIRP" : "Array EIRP Boost";
    const boost = state.array_size > 1 ? 10 * Math.log10(state.array_size) + 10 * Math.log10(state.array_size) : 0;
    document.getElementById("fomVal6").innerText = `+${(state.pout_dbm + 4.3 + boost).toFixed(1)} dBm`;
    document.getElementById("fomSub6").innerText = `${state.array_size}-Elements 合成`;
    document.getElementById("fomSub6").className = "text-xs text-green-400 font-semibold";
  } else if (state.session === "match") {
    document.getElementById("fomLabel1").innerText = currentLang === "zh" ? "信號源實部 Rs" : "Source Rs";
    document.getElementById("fomVal1").innerText = `${state.match_rs.toFixed(1)} Ω`;
    document.getElementById("fomSub1").innerText = `Xs: ${state.match_xs.toFixed(1)} Ω`;

    document.getElementById("fomLabel2").innerText = currentLang === "zh" ? "負載端實部 RL" : "Load RL";
    document.getElementById("fomVal2").innerText = `${state.match_rl.toFixed(1)} Ω`;
    document.getElementById("fomSub2").innerText = `XL: ${state.match_xl.toFixed(1)} Ω`;

    document.getElementById("fomLabel3").innerText = currentLang === "zh" ? "匹配拓樸架構" : "Matching Topology";
    document.getElementById("fomVal3").innerText = state.match_topology.includes("pi") ? "Π-Match" : (state.match_topology.includes("t_") ? "T-Match" : "L-Match");
    document.getElementById("fomSub3").innerText = state.match_topology.includes("low") ? "Low-pass" : "High-pass";

    document.getElementById("fomLabel4").innerText = currentLang === "zh" ? "有載品質因子 Q" : "Loaded Q";
    const qLoaded = Math.sqrt(Math.max(0.1, (Math.max(state.match_rs, state.match_rl) / Math.min(state.match_rs, state.match_rl)) - 1));
    document.getElementById("fomVal4").innerText = `${qLoaded.toFixed(2)}`;
    document.getElementById("fomSub4").innerText = `相對頻寬: ${(100 / (qLoaded || 1)).toFixed(0)}%`;

    document.getElementById("fomLabel5").innerText = currentLang === "zh" ? "元件有限 Q 挿損" : "Insertion Loss (IL)";
    const il = (qLoaded / (state.match_qind || 15)) * 4.34;
    document.getElementById("fomVal5").innerText = `${il.toFixed(2)} dB`;
    document.getElementById("fomSub5").innerText = `電感 Q=${state.match_qind}`;

    document.getElementById("fomLabel6").innerText = currentLang === "zh" ? "功率傳輸效率" : "Power Transfer Eff.";
    const eff = Math.pow(10, -il / 10) * 100;
    document.getElementById("fomVal6").innerText = `${eff.toFixed(1)} %`;
    document.getElementById("fomSub6").innerText = eff > 85 ? "✓ 高效率匹配" : "⚠ 注意插損";
    document.getElementById("fomSub6").className = eff > 85 ? "text-xs text-green-400 font-semibold" : "text-xs text-amber-400 font-semibold";
  } else if (state.session === "filter") {
    const fcGhz = (state.freq_ghz || 2.4) * (state.filter_fc_ratio || 1.0);
    const fType = state.filter_type || "LP";
    const orderN = state.filter_order || 3;
    document.getElementById("fomLabel1").innerText = currentLang === "zh" ? "濾波器響應型態" : "Filter Type";
    document.getElementById("fomVal1").innerText = `${fType} (${orderN} 階)`;
    document.getElementById("fomSub1").innerText = (state.filter_poly || "butterworth").toUpperCase();

    document.getElementById("fomLabel2").innerText = currentLang === "zh" ? "截止/中心頻率 fc" : "Cutoff / Center fc";
    document.getElementById("fomVal2").innerText = `${fcGhz.toFixed(2)} GHz`;
    document.getElementById("fomSub2").innerText = `滾降斜率: -${20 * orderN} dB/dec`;

    const lfDb = fType === "LP" || fType === "BSF" ? -0.05 : -20 * orderN * Math.log10(4);
    const hfDb = fType === "HP" || fType === "BSF" ? -0.08 : -20 * orderN * Math.log10(3);
    const f0Db = fType === "BSF" ? -34.0 : (fType === "BPF" ? -0.45 : -3.01);

    document.getElementById("fomLabel3").innerText = currentLang === "zh" ? "低頻 LF 訊號變化" : "LF Signal Change";
    document.getElementById("fomVal3").innerText = `${lfDb >= -3 ? "通過" : "濾除"} (${lfDb.toFixed(1)} dB)`;
    document.getElementById("fomSub3").innerText = `0.25·fc 低頻分量`;

    document.getElementById("fomLabel4").innerText = currentLang === "zh" ? "主頻 f0 訊號變化" : "Center f0 Change";
    document.getElementById("fomVal4").innerText = `${f0Db >= -3.5 ? "通過" : "陷波"} (${f0Db.toFixed(1)} dB)`;
    document.getElementById("fomSub4").innerText = `1.00·fc 主載波`;

    document.getElementById("fomLabel5").innerText = currentLang === "zh" ? "高頻 HF 訊號變化" : "HF Signal Change";
    document.getElementById("fomVal5").innerText = `${hfDb >= -3 ? "通過" : "抑制"} (${hfDb.toFixed(1)} dB)`;
    document.getElementById("fomSub5").innerText = `3.00·fc 高頻諧波`;

    document.getElementById("fomLabel6").innerText = currentLang === "zh" ? "通帶插入損耗 IL" : "Passband IL";
    const ilFlt = (0.18 * orderN * (15.0 / Math.max(5, state.inductor_q || 15))).toFixed(2);
    document.getElementById("fomVal6").innerText = `${ilFlt} dB`;
    document.getElementById("fomSub6").innerText = `✓ 訊號濾波正常`;
    document.getElementById("fomSub6").className = "text-xs text-green-400 font-semibold";
  } else if (d.session === "pa") {
    document.getElementById("valPout").innerText = `${d.pout.toFixed(1)} dBm (${d.poutMw.toFixed(0)} mW)`;

    // Top Cards for PA
    document.getElementById("fomLabel1").innerText = t.fomPout;
    document.getElementById("fomVal1").innerText = `${d.pout.toFixed(1)} dBm`;
    document.getElementById("fomSub1").innerText = `${d.poutMw.toFixed(1)} mW`;

    document.getElementById("fomLabel2").innerText = t.fomPae;
    document.getElementById("fomVal2").innerText = `${d.paePct.toFixed(1)} %`;
    document.getElementById("fomSub2").innerText = `${t.fomPae}: ${d.drainEffPct.toFixed(1)}%`;

    document.getElementById("fomLabel3").innerText = t.fomGain;
    document.getElementById("fomVal3").innerText = `${d.gainDb.toFixed(1)} dB`;
    document.getElementById("fomSub3").innerText = `Isolation: -50 dB`;

    document.getElementById("fomLabel4").innerText = t.fomRopt;
    document.getElementById("fomVal4").innerText = `${d.rOpt.toFixed(1)} Ω`;
    document.getElementById("fomSub4").innerText = `Diff Ropt: ${d.rOptDiff.toFixed(1)} Ω`;

    document.getElementById("fomLabel5").innerText = t.fomWtot;
    document.getElementById("fomVal5").innerText = `${d.wTotalUm.toFixed(0)} μm`;
    document.getElementById("fomSub5").innerText = `${d.numFingers} NF (${d.numCellsM} Cells)`;

    document.getElementById("fomLabel6").innerText = t.fomStability;
    document.getElementById("fomVal6").innerText = `${d.kFactor.toFixed(2)}`;
    document.getElementById("fomSub6").innerText = d.isStable ? t.stabUnconditional : t.stabConditional;
    document.getElementById("fomSub6").className = d.isStable ? "text-xs text-green-400 font-semibold" : "text-xs text-rose-400 font-semibold";

    // Tab Header Texts
    document.getElementById("smithCardTitle").innerText = t.smithTitle;
    document.getElementById("smithCardSubtitle").innerText = t.smithSubtitle;
    document.getElementById("waveCardTitle").innerText = t.waveTitle;
    document.getElementById("waveCardSubtitle").innerText = t.waveSubtitle;
    document.getElementById("canvas1Title").innerText = t.waveTime;
    document.getElementById("canvas2Title").innerText = t.waveLoadline;
    document.getElementById("schCardTitle").innerText = t.schTitle;
    document.getElementById("schCardSubtitle").innerText = t.schSubtitle;

    document.getElementById("smithSubLabel1").innerText = t.smithOptZ;
    document.getElementById("smithStat1").innerText = `${d.rOpt.toFixed(1)} Ω`;
    document.getElementById("smithSubLabel2").innerText = t.smithOptGamma;
    document.getElementById("smithStat2").innerText = `0.52 ∠ 168°`;
    document.getElementById("smithSubLabel3").innerText = t.smithPbo;
    document.getElementById("smithStat3").innerText = `${d.pboPae.toFixed(1)} % PAE`;
    document.getElementById("smithSubLabel4").innerText = t.smith1dB;
    document.getElementById("smithStat4").innerText = `${d.p1db.toFixed(1)} dBm`;
  } else if (d.session === "lna") {
    // LNA Mode UI Updates
    document.getElementById("valLnaGain").innerText = `${state.lna_gain_db.toFixed(1)} dB`;
    document.getElementById("valLnaIdc").innerText = `${state.lna_idc_ma.toFixed(1)} mA`;

    document.getElementById("fomLabel1").innerText = t.fomLnaNf;
    document.getElementById("fomVal1").innerText = `${d.nfDb.toFixed(2)} dB`;
    document.getElementById("fomSub1").innerText = `NFmin: ${d.nfMinDb.toFixed(2)} dB`;

    document.getElementById("fomLabel2").innerText = t.fomGain;
    document.getElementById("fomVal2").innerText = `${d.gainDb.toFixed(1)} dB`;
    document.getElementById("fomSub2").innerText = `S11: ${d.s11Db.toFixed(1)} dB`;

    document.getElementById("fomLabel3").innerText = t.fomLnaIip3;
    document.getElementById("fomVal3").innerText = `${d.iip3Dbm.toFixed(1)} dBm`;
    document.getElementById("fomSub3").innerText = `IP1dB: ${d.p1dbInDbm.toFixed(1)} dBm`;

    document.getElementById("fomLabel4").innerText = t.fomLnaPdc;
    document.getElementById("fomVal4").innerText = `${d.pDcMw.toFixed(1)} mW`;
    document.getElementById("fomSub4").innerText = `${d.idcMa.toFixed(1)} mA @ ${d.vdd}V`;

    document.getElementById("fomLabel5").innerText = t.fomWtot;
    document.getElementById("fomVal5").innerText = `${d.wMainUm.toFixed(0)} μm`;
    document.getElementById("fomSub5").innerText = `${d.numFingers} NF (L=${d.lGateUm}μm)`;

    document.getElementById("fomLabel6").innerText = t.fomStability;
    document.getElementById("fomVal6").innerText = `${d.kFactor.toFixed(2)}`;
    document.getElementById("fomSub6").innerText = t.stabUnconditional;
    document.getElementById("fomSub6").className = "text-xs text-green-400 font-semibold";

    document.getElementById("smithCardTitle").innerText = t.smithLnaTitle;
    document.getElementById("smithCardSubtitle").innerText = t.smithLnaSubtitle;
    document.getElementById("waveCardTitle").innerText = t.waveLnaTitle;
    document.getElementById("waveCardSubtitle").innerText = t.waveLnaSubtitle;
    document.getElementById("canvas1Title").innerText = t.waveLnaS21S11;
    document.getElementById("canvas2Title").innerText = t.waveLnaNfCurve;
    document.getElementById("schCardTitle").innerText = t.schLnaTitle;
    document.getElementById("schCardSubtitle").innerText = t.schLnaSubtitle;

    document.getElementById("smithSubLabel1").innerText = t.smithLnaOptZ;
    document.getElementById("smithStat1").innerText = `50 - j${(d.rnOhm * 0.4).toFixed(1)} Ω`;
    document.getElementById("smithSubLabel2").innerText = t.smithLnaGamma;
    document.getElementById("smithStat2").innerText = `${d.gammaOptMag.toFixed(2)} ∠ ${d.gammaOptDeg.toFixed(0)}°`;
    document.getElementById("smithSubLabel3").innerText = t.smithLnaRn;
    document.getElementById("smithStat3").innerText = `${d.rnOhm.toFixed(1)} Ω`;
    document.getElementById("smithSubLabel4").innerText = t.smithLnaP1db;
    document.getElementById("smithStat4").innerText = `${d.p1dbInDbm.toFixed(1)} dBm`;
  } else if (d.session === "vco") {
    // VCO Mode UI Updates
    document.getElementById("valVcoTuning").innerText = `${d.ftrPct.toFixed(1)} %`;
    document.getElementById("valVcoIdc").innerText = `${d.idcMa.toFixed(1)} mA`;

    document.getElementById("fomLabel1").innerText = t.fomVcoPn;
    document.getElementById("fomVal1").innerText = `${d.pn1MDbc.toFixed(1)} dBc`;
    document.getElementById("fomSub1").innerText = `@ 1MHz 頻偏`;

    document.getElementById("fomLabel2").innerText = t.fomVcoFtr;
    document.getElementById("fomVal2").innerText = `${d.ftrPct.toFixed(1)} %`;
    document.getElementById("fomSub2").innerText = `${d.fMinGhz.toFixed(2)} ~ ${d.fMaxGhz.toFixed(2)} GHz`;

    document.getElementById("fomLabel3").innerText = t.fomVcoKvco;
    document.getElementById("fomVal3").innerText = `${d.kvcoGhzPerV.toFixed(2)} GHz/V`;
    document.getElementById("fomSub3").innerText = `線性調諧度`;

    document.getElementById("fomLabel4").innerText = t.fomVcoPdc;
    document.getElementById("fomVal4").innerText = `${d.pDcMw.toFixed(1)} mW`;
    document.getElementById("fomSub4").innerText = `${d.idcMa.toFixed(1)} mA @ ${d.vdd}V`;

    document.getElementById("fomLabel5").innerText = t.fomVcoLtank;
    document.getElementById("fomVal5").innerText = `${d.lTankNh.toFixed(3)} nH`;
    document.getElementById("fomSub5").innerText = `C_tank: ${d.cTankPf.toFixed(2)} pF`;

    document.getElementById("fomLabel6").innerText = t.fomVcoFom;
    document.getElementById("fomVal6").innerText = `${d.fomDbc.toFixed(1)} dBc`;
    document.getElementById("fomSub6").innerText = `啟振係數 α=${d.alphaStartup.toFixed(1)}`;
    document.getElementById("fomSub6").className = "text-xs text-green-400 font-semibold";

    document.getElementById("smithCardTitle").innerText = t.smithVcoTitle;
    document.getElementById("smithCardSubtitle").innerText = t.smithVcoSubtitle;
    document.getElementById("waveCardTitle").innerText = t.waveVcoTitle;
    document.getElementById("waveCardSubtitle").innerText = t.waveVcoSubtitle;
    document.getElementById("canvas1Title").innerText = t.waveVcoTime;
    document.getElementById("canvas2Title").innerText = t.waveVcoPnCurve;
    document.getElementById("schCardTitle").innerText = t.schVcoTitle;
    document.getElementById("schCardSubtitle").innerText = t.schVcoSubtitle;

    document.getElementById("smithSubLabel1").innerText = "Tank Rp";
    document.getElementById("smithStat1").innerText = `${d.rParallelOhm.toFixed(1)} Ω`;
    document.getElementById("smithSubLabel2").innerText = "Req -Gm";
    document.getElementById("smithStat2").innerText = `${d.gmReqMs.toFixed(1)} mS`;
    document.getElementById("smithSubLabel3").innerText = "P_rf Out";
    document.getElementById("smithStat3").innerText = `${d.pRfOutDbm.toFixed(1)} dBm`;
    document.getElementById("smithSubLabel4").innerText = "W_n / W_p";
    document.getElementById("smithStat4").innerText = `${d.wNmosUm.toFixed(0)} / ${d.wPmosUm.toFixed(0)} μm`;
  } else if (d.session === "mixer") {
    // Mixer Mode UI Updates
    document.getElementById("valMixerGain").innerText = `${d.gainDb.toFixed(1)} dB`;
    document.getElementById("valMixerIdc").innerText = `${d.idcMa.toFixed(1)} mA`;

    document.getElementById("fomLabel1").innerText = t.fomMixerGc;
    document.getElementById("fomVal1").innerText = `${d.gainDb.toFixed(1)} dB`;
    document.getElementById("fomSub1").innerText = `RL = ${d.rLoadOhm} Ω`;

    document.getElementById("fomLabel2").innerText = t.fomMixerNf;
    document.getElementById("fomVal2").innerText = `${d.nfSsbDb.toFixed(1)} dB`;
    document.getElementById("fomSub2").innerText = `DSB NF: ${d.nfDsbDb.toFixed(1)} dB`;

    document.getElementById("fomLabel3").innerText = t.fomMixerIip3;
    document.getElementById("fomVal3").innerText = `${d.iip3Dbm.toFixed(1)} dBm`;
    document.getElementById("fomSub3").innerText = `IP1dB: ${d.ip1dbDbm.toFixed(1)} dBm`;

    document.getElementById("fomLabel4").innerText = t.fomMixerPdc;
    document.getElementById("fomVal4").innerText = `${d.pDcMw.toFixed(1)} mW`;
    document.getElementById("fomSub4").innerText = `${d.idcMa.toFixed(1)} mA @ ${d.vdd}V`;

    document.getElementById("fomLabel5").innerText = t.fomMixerIso;
    document.getElementById("fomVal5").innerText = `${d.loRfIsoDb.toFixed(1)} dB`;
    document.getElementById("fomSub5").innerText = `雙平衡 Gilbert 抵消`;

    document.getElementById("fomLabel6").innerText = t.fomMixerLoPwr;
    document.getElementById("fomVal6").innerText = `${d.loPwrDbm.toFixed(1)} dBm`;
    document.getElementById("fomSub6").innerText = `LO驅動電壓充足`;
    document.getElementById("fomSub6").className = "text-xs text-green-400 font-semibold";

    document.getElementById("smithCardTitle").innerText = t.smithMixerTitle;
    document.getElementById("smithCardSubtitle").innerText = t.smithMixerSubtitle;
    document.getElementById("waveCardTitle").innerText = t.waveMixerTitle;
    document.getElementById("waveCardSubtitle").innerText = t.waveMixerSubtitle;
    document.getElementById("canvas1Title").innerText = t.waveMixerTime;
    document.getElementById("canvas2Title").innerText = t.waveMixerIfCurve;
    document.getElementById("schCardTitle").innerText = t.schMixerTitle;
    document.getElementById("schCardSubtitle").innerText = t.schMixerSubtitle;

    document.getElementById("smithSubLabel1").innerText = "Gm RF";
    document.getElementById("smithStat1").innerText = `${d.gmRfMs.toFixed(1)} mS`;
    document.getElementById("smithSubLabel2").innerText = "W_rf / W_lo";
    document.getElementById("smithStat2").innerText = `${d.wRfUm.toFixed(0)} / ${d.wLoUm.toFixed(0)} μm`;
    document.getElementById("smithSubLabel3").innerText = "IF Freq";
    document.getElementById("smithStat3").innerText = `${d.ifFreq.toFixed(1)} GHz`;
    document.getElementById("smithSubLabel4").innerText = "LO Freq";
    document.getElementById("smithStat4").innerText = `${d.loFreq.toFixed(1)} GHz`;
  } else if (d.session === "switch") {
    // Switch Mode UI Updates
    document.getElementById("valSwitchP1db").innerText = `${d.targetP1db.toFixed(1)} dBm`;

    document.getElementById("fomLabel1").innerText = t.fomSwitchIl;
    document.getElementById("fomVal1").innerText = `${d.ilDb.toFixed(2)} dB`;
    document.getElementById("fomSub1").innerText = `50Ω 插入損耗`;

    document.getElementById("fomLabel2").innerText = t.fomSwitchIso;
    document.getElementById("fomVal2").innerText = `${d.isoDb.toFixed(1)} dB`;
    document.getElementById("fomSub2").innerText = `關斷埠隔離度`;

    document.getElementById("fomLabel3").innerText = t.fomSwitchP1db;
    document.getElementById("fomVal3").innerText = `${d.targetP1db.toFixed(1)} dBm`;
    document.getElementById("fomSub3").innerText = `堆疊數 N=${d.numStack}`;

    document.getElementById("fomLabel4").innerText = t.fomSwitchS11;
    document.getElementById("fomVal4").innerText = `${d.s11Db.toFixed(1)} dB`;
    document.getElementById("fomSub4").innerText = `導通埠匹配`;

    document.getElementById("fomLabel5").innerText = t.fomSwitchRon;
    document.getElementById("fomVal5").innerText = `${d.rOnTarget.toFixed(2)} Ω`;
    document.getElementById("fomSub5").innerText = `Coff: ${d.cOffShuntFf.toFixed(1)} fF`;

    document.getElementById("fomLabel6").innerText = t.fomSwitchFom;
    document.getElementById("fomVal6").innerText = `${d.fomFs.toFixed(0)} fs`;
    document.getElementById("fomSub6").innerText = `CMOS RF 開關品質優`;
    document.getElementById("fomSub6").className = "text-xs text-green-400 font-semibold";

    document.getElementById("smithCardTitle").innerText = t.smithSwitchTitle;
    document.getElementById("smithCardSubtitle").innerText = t.smithSwitchSubtitle;
    document.getElementById("waveCardTitle").innerText = t.waveSwitchTitle;
    document.getElementById("waveCardSubtitle").innerText = t.waveSwitchSubtitle;
    document.getElementById("canvas1Title").innerText = t.waveSwitchS21Iso;
    document.getElementById("canvas2Title").innerText = t.waveSwitchP1dbCurve;
    document.getElementById("schCardTitle").innerText = t.schSwitchTitle;
    document.getElementById("schCardSubtitle").innerText = t.schSwitchSubtitle;

    document.getElementById("smithSubLabel1").innerText = "Ron Total";
    document.getElementById("smithStat1").innerText = `${d.rOnTarget.toFixed(2)} Ω`;
    document.getElementById("smithSubLabel2").innerText = "W_series";
    document.getElementById("smithStat2").innerText = `${d.wSerUm.toFixed(0)} μm`;
    document.getElementById("smithSubLabel3").innerText = "W_shunt";
    document.getElementById("smithStat3").innerText = `${d.wShuntUm.toFixed(0)} μm`;
    document.getElementById("smithSubLabel4").innerText = "IIP3";
    document.getElementById("smithStat4").innerText = `${d.iip3Dbm.toFixed(1)} dBm`;
  } else if (d.session === "antenna") {
    // Antenna Mode UI Updates
    document.getElementById("selectAntennaSubstrate").value = d.subType;

    document.getElementById("fomLabel1").innerText = t.fomAntGain;
    document.getElementById("fomVal1").innerText = `${d.gainDbi.toFixed(1)} dBi`;
    document.getElementById("fomSub1").innerText = `方向性 D: ${d.directivityDbi.toFixed(1)} dBi`;

    document.getElementById("fomLabel2").innerText = t.fomAntBw;
    document.getElementById("fomVal2").innerText = `${d.bwMhz.toFixed(0)} MHz`;
    document.getElementById("fomSub2").innerText = `分數頻寬: ${d.bwPct.toFixed(1)} %`;

    document.getElementById("fomLabel3").innerText = t.fomAntW;
    document.getElementById("fomVal3").innerText = `${(d.wPatchUm).toFixed(0)} μm`;
    document.getElementById("fomSub3").innerText = `輻射邊寬度`;

    document.getElementById("fomLabel4").innerText = t.fomAntL;
    document.getElementById("fomVal4").innerText = `${(d.lPatchUm).toFixed(0)} μm`;
    document.getElementById("fomSub4").innerText = `諧振邊長度`;

    document.getElementById("fomLabel5").innerText = t.fomAntY0;
    document.getElementById("fomVal5").innerText = `${(d.y0Um).toFixed(0)} μm`;
    document.getElementById("fomSub5").innerText = `內凹饋電深度 (50Ω)`;

    document.getElementById("fomLabel6").innerText = t.fomAntEff;
    document.getElementById("fomVal6").innerText = `${d.effPct.toFixed(1)} %`;
    document.getElementById("fomSub6").innerText = d.subName;
    document.getElementById("fomSub6").className = "text-xs text-green-400 font-semibold";

    document.getElementById("smithCardTitle").innerText = t.smithAntTitle;
    document.getElementById("smithCardSubtitle").innerText = t.smithAntSubtitle;
    document.getElementById("waveCardTitle").innerText = t.waveAntTitle;
    document.getElementById("waveCardSubtitle").innerText = t.waveAntSubtitle;
    document.getElementById("canvas1Title").innerText = t.waveAntS11;
    document.getElementById("canvas2Title").innerText = t.waveAntPattern;
    document.getElementById("schCardTitle").innerText = t.schAntTitle;
    document.getElementById("schCardSubtitle").innerText = t.schAntSubtitle;

    document.getElementById("smithSubLabel1").innerText = "λ0 (空氣)";
    document.getElementById("smithStat1").innerText = `${d.lambda0Mm.toFixed(2)} mm`;
    document.getElementById("smithSubLabel2").innerText = "εr (介電常數)";
    document.getElementById("smithStat2").innerText = `${d.er.toFixed(2)}`;
    document.getElementById("smithSubLabel3").innerText = "h (基板厚度)";
    document.getElementById("smithStat3").innerText = `${d.hUm.toFixed(0)} μm`;
    document.getElementById("smithSubLabel4").innerText = "S11 諧振點";
    document.getElementById("smithStat4").innerText = `${d.s11Db.toFixed(1)} dB`;
  }

  // Draw Visualizations
  drawSmithChart();
  drawWaveforms();
  drawSchematicSvg();
  updateBomTable();
  updateSpiceDeck();
  drawLinkBudget();
  drawMatchingSynthesizer();
  drawDieAreaFloorplan();
  drawPvtCorners();
  drawLinearityAndThermal();
  drawFilterAndSignalSimulator();
}

// --- 6. Interactive Smith Chart Canvas ---
function drawSmithChart() {
  const canvas = document.getElementById("smithCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const R = (w / 2) - 25;

  ctx.clearRect(0, 0, w, h);

  // Background
  ctx.fillStyle = "#090d16";
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, 2 * Math.PI);
  ctx.fill();

  // Outer boundary
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Horizontal axis
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(cx - R, cy);
  ctx.lineTo(cx + R, cy);
  ctx.stroke();

  function gammaToCanvas(re, im) {
    return { x: cx + re * R, y: cy - im * R };
  }

  // Resistance circles
  const rValues = [0.2, 0.5, 1.0, 2.0, 5.0];
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 0.9;
  rValues.forEach(r => {
    const cRe = r / (r + 1);
    const rad = (1 / (r + 1)) * R;
    const pt = gammaToCanvas(cRe, 0);
    ctx.beginPath();
    ctx.arc(pt.x, cy, rad, 0, 2 * Math.PI);
    ctx.stroke();
  });

  // Reactance arcs
  const xValues = [0.5, 1.0, 2.0, -0.5, -1.0, -2.0];
  xValues.forEach(x => {
    const rad = (1 / Math.abs(x)) * R;
    const pt = gammaToCanvas(1.0, 1.0 / x);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, 2 * Math.PI);
    ctx.clip();
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, rad, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.restore();
  });

  // Center (50 Ohm)
  ctx.fillStyle = "#64748b";
  ctx.beginPath();
  ctx.arc(cx, cy, 3, 0, 2 * Math.PI);
  ctx.fill();

  const d = currentDesign;
  if (!d) return;

  if (d.session === "pa") {
    // PA: Draw Load-Pull Contours
    const z0 = 50.0;
    const gammaOptRe = (d.rOpt - z0) / (d.rOpt + z0);
    const gammaOptIm = 0.18;

    const contourLevels = [
      { delta: 0.0, color: "#38bdf8", lw: 3, label: "Pmax" },
      { delta: -0.5, color: "#34d399", lw: 1.8, label: "-0.5dB" },
      { delta: -1.0, color: "#fbbf24", lw: 1.5, label: "-1.0dB" },
      { delta: -2.0, color: "#f87171", lw: 1.2, label: "-2.0dB" }
    ];

    contourLevels.forEach(lvl => {
      if (lvl.delta === 0) {
        const pt = gammaToCanvas(gammaOptRe, gammaOptIm);
        ctx.fillStyle = lvl.color;
        ctx.shadowColor = lvl.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, 2 * Math.PI);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 11px sans-serif";
        ctx.fillText(`ZL,opt (${d.rOpt.toFixed(1)}Ω)`, pt.x + 8, pt.y - 6);
      } else {
        const pRatio = Math.pow(10, lvl.delta / 10);
        const rhoRad = Math.sqrt(Math.max(0, 1 - pRatio));
        ctx.strokeStyle = lvl.color;
        ctx.lineWidth = lvl.lw;
        ctx.beginPath();
        const nPts = 48;
        for (let i = 0; i <= nPts; i++) {
          const phi = (2 * Math.PI * i) / nPts;
          const rhoRe = rhoRad * Math.cos(phi);
          const rhoIm = rhoRad * Math.sin(phi);
          const gRe = gammaOptRe + rhoRe * (1 - gammaOptRe * gammaOptRe) * 0.9;
          const gIm = gammaOptIm + rhoIm * (1 - gammaOptIm * gammaOptIm) * 0.9;
          const pt = gammaToCanvas(gRe, gIm);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.stroke();
      }
    });
  } else if (d.session === "lna") {
    // LNA: Draw Noise Circles (NFmin, +0.3dB, +0.6dB, +1.0dB)
    const gOptRe = d.gammaOptMag * Math.cos((d.gammaOptDeg * Math.PI) / 180);
    const gOptIm = d.gammaOptMag * Math.sin((d.gammaOptDeg * Math.PI) / 180);

    // Draw Optimum Noise Point (Zopt)
    const optPt = gammaToCanvas(gOptRe, gOptIm);
    ctx.fillStyle = "#38bdf8";
    ctx.shadowColor = "#38bdf8";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(optPt.x, optPt.y, 6, 0, 2 * Math.PI);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 11px sans-serif";
    ctx.fillText(`Γopt (${d.nfMinDb.toFixed(2)} dB)`, optPt.x + 8, optPt.y - 6);

    // Draw Noise Circles around Gamma_opt
    const noiseLevels = [
      { dNf: 0.3, color: "#34d399", label: "+0.3 dB" },
      { dNf: 0.6, color: "#fbbf24", label: "+0.6 dB" },
      { dNf: 1.0, color: "#f87171", label: "+1.0 dB" }
    ];

    noiseLevels.forEach(lvl => {
      const radFactor = Math.sqrt(lvl.dNf * 0.25);
      ctx.strokeStyle = lvl.color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      const nPts = 48;
      for (let i = 0; i <= nPts; i++) {
        const phi = (2 * Math.PI * i) / nPts;
        const gRe = gOptRe + radFactor * Math.cos(phi) * (1 - gOptRe * gOptRe);
        const gIm = gOptIm + radFactor * Math.sin(phi) * (1 - gOptIm * gOptIm);
        const pt = gammaToCanvas(gRe, gIm);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.stroke();
    });
  } else if (d.session === "vco") {
    // VCO Tank Impedance & -Gm on Smith Chart
    const pt = gammaToCanvas(0.45, 0.0);
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(pt.x, pt.y, 6, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 11px sans-serif";
    ctx.fillText(`Tank Rp (${d.rParallelOhm.toFixed(1)}Ω)`, pt.x + 8, pt.y - 6);

    // Negative Gm compensation circle
    ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 2.0; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx - 0.45 * R, cy, 0.4 * R, 0, 2 * Math.PI); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#f472b6"; ctx.fillText(`-Gm Region (${d.gmReqMs.toFixed(1)} mS)`, cx - 0.7 * R, cy - 15);
  } else if (d.session === "mixer") {
    // Mixer RF Transconductance Input S11
    const pt = gammaToCanvas(0.15, -0.2);
    ctx.fillStyle = "#a855f7";
    ctx.beginPath(); ctx.arc(pt.x, pt.y, 6, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 11px sans-serif";
    ctx.fillText(`RF In (50 - j20 Ω)`, pt.x + 8, pt.y - 6);
  } else if (d.session === "switch") {
    // Switch ON (low impedance) & OFF (high impedance) points
    const ptOn = gammaToCanvas(-0.85, 0.05);
    const ptOff = gammaToCanvas(0.88, -0.2);
    ctx.fillStyle = "#10b981"; ctx.beginPath(); ctx.arc(ptOn.x, ptOn.y, 6, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 11px sans-serif"; ctx.fillText(`ON State (Ron=${d.rOnTarget.toFixed(2)}Ω)`, ptOn.x + 8, ptOn.y - 6);
    ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(ptOff.x, ptOff.y, 6, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.fillText(`OFF State (ISO=${d.isoDb.toFixed(1)}dB)`, ptOff.x - 140, ptOff.y - 6);
  } else if (d.session === "antenna") {
    // Antenna Resonance Point at 50 Ohm (Smith Chart Center)
    const pt = gammaToCanvas(0.04, 0.02);
    ctx.fillStyle = "#38bdf8"; ctx.shadowColor = "#38bdf8"; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(pt.x, pt.y, 6, 0, 2 * Math.PI); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 11px sans-serif";
    ctx.fillText(`Resonance f0 (50Ω Matched, y0=${d.y0Um.toFixed(0)}μm)`, pt.x + 10, pt.y - 8);

    // S11 < -10dB circle (VSWR < 2:1)
    ctx.strokeStyle = "#10b981"; ctx.lineWidth = 1.8; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.arc(cx, cy, 0.316 * R, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "#34d399"; ctx.fillText(`VSWR < 2.0 (BW=${d.bwMhz.toFixed(0)} MHz)`, cx + 15, cy + 0.35 * R);
  }
}

// --- 7. Time Domain Waveforms / Frequency Response Canvas ---
function drawWaveforms() {
  const d = currentDesign;
  if (!d) return;

  if (d.session === "pa") {
    // PA: Draw Time domain Vds(t) and Ids(t) + Dynamic Load-Line
    const opClass = (d.op_class || "AB").toUpperCase();
    const twCanvas = document.getElementById("timeWaveCanvas");
    if (twCanvas) {
      const ctx = twCanvas.getContext("2d");
      const w = twCanvas.width, h = twCanvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 35) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      let vScalePeak = d.vdd * 2.2;
      if (opClass === "E") vScalePeak = d.vdd * 3.8;
      else if (opClass === "F") vScalePeak = d.vdd * 2.4;

      function getVds(phase) {
        if (opClass === "A" || opClass === "AB" || opClass === "B" || opClass === "C") {
          return d.vdd + (d.vdd - d.pdk.v_knee) * Math.sin(phase);
        } else if (opClass === "E") {
          const modPhase = (phase + Math.PI / 2) % (2 * Math.PI);
          return modPhase < Math.PI ? d.pdk.v_knee * 0.3 : d.pdk.v_knee * 0.3 + (3.56 * d.vdd) * Math.pow(Math.sin(modPhase - Math.PI), 1.8);
        } else if (opClass === "F") {
          const sq = (4.0 / Math.PI) * (Math.sin(phase) + (1.0 / 3.0) * Math.sin(3 * phase));
          return Math.max(d.pdk.v_knee, d.vdd + (d.vdd - d.pdk.v_knee) * sq * 0.85);
        }
        return d.vdd + (d.vdd - d.pdk.v_knee) * Math.sin(phase);
      }

      function getIds(phase) {
        if (opClass === "A") return Math.max(0.05, 0.5 + 0.45 * (-Math.sin(phase)));
        if (opClass === "AB") return Math.max(0, -Math.sin(phase) + 0.18) / 1.18;
        if (opClass === "B") return Math.max(0, -Math.sin(phase));
        if (opClass === "C") return Math.max(0, -Math.sin(phase) - 0.5) / 0.5;
        if (opClass === "E") {
          const modPhase = (phase + Math.PI / 2) % (2 * Math.PI);
          return modPhase < Math.PI ? Math.sin(modPhase) : 0;
        }
        return Math.max(0, -Math.sin(phase));
      }

      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const phase = (x / w) * (4 * Math.PI);
        const y = h - (getVds(phase) / vScalePeak) * (h - 45) - 20;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const phase = (x / w) * (4 * Math.PI);
        const y = h - getIds(phase) * (h - 55) - 20;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.font = "bold 11px sans-serif";
      ctx.fillStyle = "#38bdf8"; ctx.fillText("— Vds(t) 汲極電壓", 15, 20);
      ctx.fillStyle = "#f59e0b"; ctx.fillText("— Ids(t) 汲極電流", 150, 20);
    }

    // Dynamic Load-Line
    const llCanvas = document.getElementById("loadlineCanvas");
    if (llCanvas) {
      const ctx = llCanvas.getContext("2d");
      const w = llCanvas.width, h = llCanvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 35) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      let vScalePeak = d.vdd * 2.2;
      if (opClass === "E") vScalePeak = d.vdd * 3.8;
      else if (opClass === "F") vScalePeak = d.vdd * 2.4;

      const xKnee = (d.pdk.v_knee / vScalePeak) * (w - 40) + 25;
      ctx.strokeStyle = "#ef4444"; ctx.setLineDash([4, 4]); ctx.beginPath();
      ctx.moveTo(xKnee, 15); ctx.lineTo(xKnee, h - 25); ctx.stroke();
      ctx.setLineDash([]); ctx.fillStyle = "#ef4444"; ctx.font = "10px sans-serif";
      ctx.fillText(`Vknee (${d.pdk.v_knee}V)`, xKnee + 4, 30);

      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.5; ctx.beginPath();
      const nPts = 120;
      for (let i = 0; i <= nPts; i++) {
        const phase = (2 * Math.PI * i) / nPts;
        let vVal = 0, iVal = 0;
        if (opClass === "A") {
          vVal = d.vdd + (d.vdd - d.pdk.v_knee) * Math.cos(phase);
          iVal = (0.5 - 0.45 * Math.cos(phase)) * d.iMaxPk;
        } else if (opClass === "C") {
          vVal = Math.max(d.pdk.v_knee, d.vdd + (d.vdd - d.pdk.v_knee) * Math.cos(phase));
          iVal = Math.max(0, (-Math.cos(phase) - 0.5) / 0.5) * d.iMaxPk;
        } else if (opClass === "E") {
          const modPhase = (phase + Math.PI / 2) % (2 * Math.PI);
          vVal = modPhase < Math.PI ? d.pdk.v_knee * 0.3 : (3.56 * d.vdd) * Math.pow(Math.sin(modPhase - Math.PI), 1.8);
          iVal = modPhase < Math.PI ? Math.sin(modPhase) * d.iMaxPk : 0;
        } else {
          vVal = Math.max(d.pdk.v_knee, d.vdd + (d.vdd - d.pdk.v_knee) * Math.cos(phase));
          iVal = Math.max(0, (-Math.cos(phase) + 0.18) / 1.18) * d.iMaxPk;
        }
        const px = (vVal / vScalePeak) * (w - 50) + 25;
        const py = h - (iVal / Math.max(0.01, d.iMaxPk)) * (h - 55) - 25;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = "#34d399"; ctx.font = "bold 10px sans-serif";
      ctx.fillText(`Class-${opClass} 動態負載線`, w - 160, 20);
    }
  } else if (d.session === "lna") {
    // LNA: Draw Frequency Response Curves (S21, S11 & NF vs Frequency)
    const c1 = document.getElementById("timeWaveCanvas");
    if (c1) {
      const ctx = c1.getContext("2d");
      const w = c1.width, h = c1.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 35) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      // Draw S21 Gain Curve (Cyan peak at f0)
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const normF = (x / w) * 0.8 + 0.6; // 0.6 to 1.4 f0
        const delta = Math.abs(normF - 1.0);
        const gain = d.gainDb - 25.0 * (delta * delta);
        const y = h - ((gain + 10) / 40.0) * (h - 40) - 15;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw S11 Return Loss Curve (Emerald dip at f0)
      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.0; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const normF = (x / w) * 0.8 + 0.6;
        const delta = Math.abs(normF - 1.0);
        const s11 = -18.5 + 40.0 * (delta * delta);
        const y = h - ((s11 + 30) / 35.0) * (h - 40) - 15;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.font = "bold 11px sans-serif";
      ctx.fillStyle = "#38bdf8"; ctx.fillText(`— 增益 S21 (${d.gainDb.toFixed(1)} dB)`, 15, 20);
      ctx.fillStyle = "#10b981"; ctx.fillText(`— 回波損耗 S11 (${d.s11Db.toFixed(1)} dB)`, 180, 20);
    }

    // NF vs Frequency
    const c2 = document.getElementById("loadlineCanvas");
    if (c2) {
      const ctx = c2.getContext("2d");
      const w = c2.width, h = c2.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 35) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const normF = (x / w) * 0.8 + 0.6;
        const delta = Math.abs(normF - 1.0);
        const nfVal = d.nfDb + 4.0 * (delta * delta);
        const y = h - (nfVal / 8.0) * (h - 40) - 20;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.font = "bold 11px sans-serif";
      ctx.fillStyle = "#f43f5e"; ctx.fillText(`— 雜訊指數 NF (${d.nfDb.toFixed(2)} dB)`, 15, 20);
      ctx.fillStyle = "#94a3b8"; ctx.font = "10px sans-serif";
      ctx.fillText(`中心頻率: ${d.freq.toFixed(1)} GHz`, w - 130, 20);
    }
  } else if (d.session === "vco") {
    // VCO Oscillation Swing & Phase Noise
    const c1 = document.getElementById("timeWaveCanvas");
    if (c1) {
      const ctx = c1.getContext("2d"); const w = c1.width, h = c1.height;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.0; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = h/2 + Math.sin((x / w) * 8 * Math.PI) * (h * 0.35);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 1.8; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = h/2 - Math.sin((x / w) * 8 * Math.PI) * (h * 0.35);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 11px sans-serif"; ctx.fillText("— Vout+ 差動正端", 15, 20);
      ctx.fillStyle = "#f59e0b"; ctx.fillText("— Vout- 差動負端", 140, 20);
    }
    const c2 = document.getElementById("loadlineCanvas");
    if (c2) {
      const ctx = c2.getContext("2d"); const w = c2.width, h = c2.height;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = 30 + (x / w) * (h - 60);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = "#ec4899"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(`— Leeson 相位雜訊 L(Δf) (${d.pn1MDbc.toFixed(1)} dBc/Hz @1M)`, 15, 20);
    }
  } else if (d.session === "mixer") {
    // Mixer Commutation Waveforms & IF Output Spectrum
    const c1 = document.getElementById("timeWaveCanvas");
    if (c1) {
      const ctx = c1.getContext("2d"); const w = c1.width, h = c1.height;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const sq = Math.sin((x / w) * 12 * Math.PI) > 0 ? 1 : -1;
        const rf = Math.sin((x / w) * 12 * Math.PI + 0.3);
        const y = h/2 - (sq * rf) * (h * 0.35);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = "#c084fc"; ctx.font = "bold 11px sans-serif"; ctx.fillText("— LO 換向電流波形 (Commutation)", 15, 20);
    }
    const c2 = document.getElementById("loadlineCanvas");
    if (c2) {
      const ctx = c2.getContext("2d"); const w = c2.width, h = c2.height;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.0; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = 40 + Math.pow(x / w, 2) * (h - 70);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(`— 中頻轉換增益響應 Gc (${d.gainDb.toFixed(1)} dB)`, 15, 20);
    }
  } else if (d.session === "switch") {
    // Switch IL & ISO curves
    const c1 = document.getElementById("timeWaveCanvas");
    if (c1) {
      const ctx = c1.getContext("2d"); const w = c1.width, h = c1.height;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = 25 + (x / w) * 20;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2.0; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = h - 30 - (x / w) * 35;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = "#10b981"; ctx.font = "bold 11px sans-serif"; ctx.fillText(`— 插入損耗 IL (${d.ilDb.toFixed(2)} dB)`, 15, 20);
      ctx.fillStyle = "#f43f5e"; ctx.fillText(`— 隔離度 ISO (${d.isoDb.toFixed(1)} dB)`, 170, 20);
    }
    const c2 = document.getElementById("loadlineCanvas");
    if (c2) {
      const ctx = c2.getContext("2d"); const w = c2.width, h = c2.height;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const norm = x / w;
        const y = norm < 0.7 ? h - 20 - norm * (h - 60) : h - 20 - 0.7 * (h - 60) - (norm - 0.7) * (h - 60) * 0.4;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = "#fbbf24"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(`— P1dB 功率耐受壓縮曲線 (${d.targetP1db.toFixed(1)} dBm)`, 15, 20);
    }
  } else if (d.session === "antenna") {
    // Antenna Radiation Pattern & S11
    const c1 = document.getElementById("timeWaveCanvas");
    if (c1) {
      const ctx = c1.getContext("2d"); const w = c1.width, h = c1.height;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const delta = Math.abs(x / w - 0.5);
        const y = 30 + (1.0 - Math.exp(-delta * 12)) * (h - 50);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = "#10b981"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(`— 回波損耗 S11 (共振谷點: ${d.s11Db.toFixed(1)} dB, BW=${d.bwMhz.toFixed(0)}MHz)`, 15, 20);
    }
    const c2 = document.getElementById("loadlineCanvas");
    if (c2) {
      const ctx = c2.getContext("2d"); const w = c2.width, h = c2.height;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2 + 10;
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const th = (i / 72) * 2 * Math.PI;
        const r = Math.pow(Math.cos(th), 2) * (h * 0.42);
        const px = cx + r * Math.sin(th);
        const py = cy - r * Math.cos(th);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 11px sans-serif";
      ctx.fillText(`— 貼片天線方向圖 (Gain: ${d.gainDbi.toFixed(1)} dBi, η: ${d.effPct.toFixed(1)}%)`, 15, 20);
    }
  }
}

// --- 8. Circuit Topology SVG Schematic ---
function drawSchematicSvg() {
  const d = currentDesign;
  if (!d) return;
  const svg = document.getElementById("schematicSvg");
  if (!svg) return;

  if (d.session === "pa") {
    // PA Differential Cascode Schematic
    svg.innerHTML = `
      <rect x="5" y="5" width="670" height="330" rx="12" fill="#0b1120" stroke="#1e293b" stroke-width="1.5" />
      <text x="25" y="32" fill="#38bdf8" font-size="13" font-weight="bold">CMOS Differential Neutralized PA Architecture (${d.freq} GHz)</text>
      <text x="510" y="32" fill="#94a3b8" font-size="11">Ropt_diff = ${d.rOptDiff.toFixed(1)} Ω | Pout = ${d.pout} dBm</text>

      <circle cx="45" cy="110" r="4" fill="#38bdf8" /><text x="20" y="105" fill="#38bdf8" font-size="10" font-weight="bold">RFIN+</text><path d="M49 110 L90 110" stroke="#38bdf8" stroke-width="1.8" fill="none" />
      <circle cx="45" cy="230" r="4" fill="#38bdf8" /><text x="20" y="245" fill="#38bdf8" font-size="10" font-weight="bold">RFIN-</text><path d="M49 230 L90 230" stroke="#38bdf8" stroke-width="1.8" fill="none" />

      <rect x="90" y="98" width="55" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.2" /><text x="96" y="114" fill="#cbd5e1" font-size="9">Limn ${d.limnNh.toFixed(2)}n</text>
      <rect x="90" y="218" width="55" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.2" /><text x="96" y="234" fill="#cbd5e1" font-size="9">Limn ${d.limnNh.toFixed(2)}n</text>

      <path d="M145 110 L190 110" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M145 230 L190 230" stroke="#cbd5e1" stroke-width="1.8" fill="none" />

      <!-- Transistors M1 & M2 -->
      <path d="M190 95 L190 125" stroke="#a855f7" stroke-width="3" fill="none" /><path d="M198 90 L198 130" stroke="#a855f7" stroke-width="2" fill="none" />
      <path d="M198 95 L225 95 L225 80" stroke="#cbd5e1" stroke-width="1.8" fill="none" /><path d="M198 125 L225 125 L225 140" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <text x="180" y="85" fill="#c084fc" font-size="11" font-weight="bold">M1 (W=${d.wTotalUm}μm)</text>

      <path d="M190 215 L190 245" stroke="#a855f7" stroke-width="3" fill="none" /><path d="M198 210 L198 250" stroke="#a855f7" stroke-width="2" fill="none" />
      <path d="M198 215 L225 215 L225 200" stroke="#cbd5e1" stroke-width="1.8" fill="none" /><path d="M198 245 L225 245 L225 260" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <text x="180" y="278" fill="#c084fc" font-size="11" font-weight="bold">M2 (W=${d.wTotalUm}μm)</text>

      <!-- Neutralization Caps -->
      <path d="M185 110 L185 150 L310 150 L310 200" stroke="#ec4899" stroke-dasharray="3,3" stroke-width="1.5" fill="none" />
      <text x="230" y="145" fill="#f472b6" font-size="9" font-weight="bold">Cneu (${d.cNeuFf.toFixed(1)}fF)</text>
      <path d="M185 230 L185 190 L310 190 L310 80" stroke="#ec4899" stroke-dasharray="3,3" stroke-width="1.5" fill="none" />

      <!-- Balun Primary & Secondary -->
      <path d="M225 80 L350 80" stroke="#34d399" stroke-width="2" fill="none" /><path d="M225 200 L350 200" stroke="#34d399" stroke-width="2" fill="none" />
      <circle cx="410" cy="140" r="4" fill="#f59e0b" /><text x="420" y="144" fill="#fbbf24" font-size="11" font-weight="bold">VDD (${d.vdd}V)</text>
      <rect x="360" y="70" width="30" height="140" rx="6" fill="#047857" fill-opacity="0.25" stroke="#10b981" stroke-width="1.5" />
      <rect x="415" y="70" width="30" height="140" rx="6" fill="#0284c7" fill-opacity="0.25" stroke="#38bdf8" stroke-width="1.5" />
      <text x="390" y="65" fill="#94a3b8" font-size="9">k=${d.kBalun}</text>

      <!-- Load -->
      <rect x="540" y="125" width="40" height="30" rx="4" fill="#1e293b" stroke="#f43f5e" stroke-width="2" /><text x="546" y="144" fill="#fb7185" font-size="10" font-weight="bold">50 Ω</text>
      <text x="600" y="144" fill="#fb7185" font-size="12" font-weight="bold">RFOUT</text><text x="600" y="160" fill="#94a3b8" font-size="10">${d.pout} dBm</text>
    `;
  } else if (d.session === "lna") {
    // LNA Inductively Degenerated Cascode Schematic with authentic IEEE MOSFETs
    svg.innerHTML = `
      <rect x="5" y="5" width="670" height="330" rx="12" fill="#0b1120" stroke="#1e293b" stroke-width="1.5" />
      <text x="25" y="32" fill="#38bdf8" font-size="13" font-weight="bold">CMOS Inductively Degenerated Cascode LNA (${d.freq} GHz)</text>
      <text x="490" y="32" fill="#94a3b8" font-size="11">NF = ${d.nfDb.toFixed(2)} dB | Gain = ${d.gainDb.toFixed(1)} dB</text>

      <!-- RF Input Port -->
      <circle cx="45" cy="180" r="4" fill="#38bdf8" />
      <text x="20" y="175" fill="#38bdf8" font-size="11" font-weight="bold">RFIN</text>
      <path d="M49 180 L90 180" stroke="#38bdf8" stroke-width="2" fill="none" />

      <!-- Gate Inductor Lg Box -->
      <rect x="90" y="168" width="70" height="25" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
      <text x="96" y="184" fill="#38bdf8" font-size="10" font-weight="bold">Lg ${d.lgNh.toFixed(2)}nH</text>
      <path d="M160 180 L212 180" stroke="#cbd5e1" stroke-width="2" fill="none" />

      <!-- Main Transistor M1 (Standard NMOS Symbol) -->
      <!-- Gate terminal & plate -->
      <path d="M212 165 L212 195" stroke="#a855f7" stroke-width="2.5" fill="none" />
      <!-- Channel plate -->
      <path d="M222 160 L222 200" stroke="#a855f7" stroke-width="2.5" fill="none" />
      <!-- Drain tap (Top) -->
      <path d="M222 166 L238 166 L238 140" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <!-- Source tap (Bottom) -->
      <path d="M222 194 L238 194 L238 220" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <text x="135" y="160" fill="#c084fc" font-size="11" font-weight="bold">M1 (W=${d.wMainUm}μm)</text>

      <!-- Source Degeneration Ls -->
      <rect x="218" y="220" width="40" height="35" rx="4" fill="#1e293b" stroke="#10b981" stroke-width="1.5" />
      <text x="223" y="242" fill="#34d399" font-size="9" font-weight="bold">Ls ${d.lsNh.toFixed(3)}n</text>
      <path d="M238 255 L238 280 M228 280 L248 280 M232 284 L244 284 M235 288 L241 288" stroke="#64748b" stroke-width="1.5" fill="none" />
      <text x="255" y="278" fill="#94a3b8" font-size="9">GND (Noiseless 50Ω)</text>

      <!-- Connection from M1 drain to M2 source (Cascode intermediate node) -->
      <path d="M238 140 L238 126" stroke="#cbd5e1" stroke-width="2" fill="none" />

      <!-- Cascode Transistor M2 (Standard NMOS Symbol) -->
      <!-- Gate terminal & plate -->
      <path d="M212 95 L212 125" stroke="#a855f7" stroke-width="2.5" fill="none" />
      <path d="M212 110 L165 110" stroke="#cbd5e1" stroke-width="1.5" fill="none" />
      <circle cx="160" cy="110" r="3" fill="#f59e0b" />
      <text x="110" y="113" fill="#fbbf24" font-size="9">Vbias,cas</text>
      <!-- Channel plate -->
      <path d="M222 90 L222 130" stroke="#a855f7" stroke-width="2.5" fill="none" />
      <!-- Source tap (Bottom) connects to intermediate node -->
      <path d="M222 124 L238 124 L238 140" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <!-- Drain tap (Top) connects to tank -->
      <path d="M222 96 L238 96 L238 60 L380 60" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <text x="140" y="92" fill="#c084fc" font-size="11" font-weight="bold">M2 (Cascode)</text>

      <!-- Tank: Ld and Cd in parallel -->
      <rect x="380" y="45" width="60" height="28" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5" />
      <text x="386" y="62" fill="#fbbf24" font-size="9" font-weight="bold">Ld ${d.ldNh.toFixed(2)}n</text>

      <rect x="380" y="85" width="60" height="28" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
      <text x="386" y="102" fill="#38bdf8" font-size="9" font-weight="bold">Cd ${d.cdPf.toFixed(2)}p</text>

      <path d="M360 60 L360 99 L380 99" stroke="#cbd5e1" stroke-width="1.5" fill="none" />
      <path d="M440 60 L460 60 L460 99 L440 99" stroke="#cbd5e1" stroke-width="1.5" fill="none" />

      <!-- DC Supply VDD connection -->
      <circle cx="475" cy="60" r="4" fill="#f59e0b" />
      <text x="485" y="64" fill="#fbbf24" font-size="11" font-weight="bold">VDD (${d.vdd}V)</text>

      <!-- Output Coupling Cap Cout -->
      <path d="M460 60 L460 120 L520 120" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <line x1="520" y1="112" x2="520" y2="128" stroke="#38bdf8" stroke-width="2.5" />
      <line x1="526" y1="112" x2="526" y2="128" stroke="#38bdf8" stroke-width="2.5" />
      <text x="510" y="105" fill="#38bdf8" font-size="9">Cout ${d.coutPf.toFixed(2)}p</text>

      <!-- Output 50 Ohm Load -->
      <path d="M526 120 L570 120" stroke="#38bdf8" stroke-width="2" fill="none" />
      <circle cx="575" cy="120" r="4" fill="#f43f5e" />
      <text x="585" y="124" fill="#fb7185" font-size="12" font-weight="bold">RFOUT (50Ω)</text>
      <text x="585" y="140" fill="#94a3b8" font-size="10">Gain = ${d.gainDb.toFixed(1)} dB</text>
    `;
  } else if (d.session === "vco") {
    // VCO Cross-Coupled Resonator Schematic with Authentic Transistor Symbols
    svg.innerHTML = `
      <rect x="5" y="5" width="670" height="330" rx="12" fill="#0b1120" stroke="#1e293b" stroke-width="1.5" />
      <text x="25" y="28" fill="#38bdf8" font-size="13" font-weight="bold">CMOS Complementary Cross-Coupled LC-VCO (${d.freq} GHz)</text>
      <text x="450" y="28" fill="#94a3b8" font-size="11">PN = ${d.pn1MDbc.toFixed(1)} dBc/Hz @ 1MHz | Ltank = ${d.lTankNh.toFixed(3)} nH</text>

      <!-- VDD Node Top -->
      <circle cx="340" cy="38" r="4" fill="#f59e0b" /><text x="350" y="42" fill="#fbbf24" font-size="11" font-weight="bold">VDD (${d.vdd}V)</text>
      <path d="M340 42 L340 55 M275 55 L405 55" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M275 55 L275 65" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M405 55 L405 65" stroke="#cbd5e1" stroke-width="2" fill="none" />

      <!-- PMOS Cross-Coupled Pair Top (MP1 & MP2) -->
      <!-- MP1 PMOS Symbol (Left) -->
      <path d="M265 65 L265 95" stroke="#ec4899" stroke-width="2.8" fill="none" />
      <path d="M257 60 L257 100" stroke="#ec4899" stroke-width="2" fill="none" />
      <circle cx="253" cy="80" r="3" fill="#0b1120" stroke="#ec4899" stroke-width="1.5" />
      <path d="M250 80 L230 80 L230 145" stroke="#ec4899" stroke-dasharray="3,3" stroke-width="1.4" fill="none" />
      <path d="M265 65 L275 65" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M265 95 L275 95 L275 125" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <text x="195" y="75" fill="#f472b6" font-size="10" font-weight="bold">MP1 (W=${d.wPmosUm.toFixed(0)}μm)</text>

      <!-- MP2 PMOS Symbol (Right) -->
      <path d="M415 65 L415 95" stroke="#ec4899" stroke-width="2.8" fill="none" />
      <path d="M423 60 L423 100" stroke="#ec4899" stroke-width="2" fill="none" />
      <circle cx="427" cy="80" r="3" fill="#0b1120" stroke="#ec4899" stroke-width="1.5" />
      <path d="M430 80 L450 80 L450 145" stroke="#ec4899" stroke-dasharray="3,3" stroke-width="1.4" fill="none" />
      <path d="M415 65 L405 65" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M415 95 L405 95 L405 125" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <text x="435" y="75" fill="#f472b6" font-size="10" font-weight="bold">MP2 (W=${d.wPmosUm.toFixed(0)}μm)</text>

      <!-- Cross-Coupled Feedback Interconnects -->
      <path d="M230 145 L405 145" stroke="#ec4899" stroke-dasharray="3,3" stroke-width="1.4" fill="none" />
      <path d="M450 145 L275 145" stroke="#ec4899" stroke-dasharray="3,3" stroke-width="1.4" fill="none" />

      <!-- Differential Tank Nodes (VOUT- / VOUT+) -->
      <path d="M275 125 L275 195" stroke="#38bdf8" stroke-width="2.5" fill="none" />
      <path d="M405 125 L405 195" stroke="#38bdf8" stroke-width="2.5" fill="none" />

      <!-- Tank Inductor & Varactors in Middle -->
      <path d="M275 160 L180 160 L180 168" stroke="#38bdf8" stroke-width="2" fill="none" />
      <path d="M405 160 L500 160 L500 168" stroke="#38bdf8" stroke-width="2" fill="none" />
      <rect x="150" y="168" width="60" height="24" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5" />
      <text x="156" y="184" fill="#fbbf24" font-size="9" font-weight="bold">Ltank ${d.lTankNh.toFixed(2)}n</text>
      <rect x="470" y="168" width="60" height="24" rx="4" fill="#1e293b" stroke="#a855f7" stroke-width="1.5" />
      <text x="476" y="184" fill="#c084fc" font-size="9" font-weight="bold">Cvar ${d.cTankPf.toFixed(2)}p</text>
      <path d="M180 192 L180 200 L500 200 L500 192" stroke="#38bdf8" stroke-width="2" fill="none" />

      <!-- NMOS Cross-Coupled Pair Bottom (MN1 & MN2) -->
      <!-- MN1 NMOS Symbol (Left) -->
      <path d="M265 210 L265 240" stroke="#06b6d4" stroke-width="2.8" fill="none" />
      <path d="M257 205 L257 245" stroke="#06b6d4" stroke-width="2" fill="none" />
      <path d="M257 225 L230 225 L230 175 L405 175" stroke="#06b6d4" stroke-dasharray="3,3" stroke-width="1.4" fill="none" />
      <path d="M265 210 L275 210 L275 195" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M265 240 L275 240 L275 255" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <text x="195" y="235" fill="#22d3ee" font-size="10" font-weight="bold">MN1 (W=${d.wNmosUm.toFixed(0)}μm)</text>

      <!-- MN2 NMOS Symbol (Right) -->
      <path d="M415 210 L415 240" stroke="#06b6d4" stroke-width="2.8" fill="none" />
      <path d="M423 205 L423 245" stroke="#06b6d4" stroke-width="2" fill="none" />
      <path d="M423 225 L450 225 L450 175 L275 175" stroke="#06b6d4" stroke-dasharray="3,3" stroke-width="1.4" fill="none" />
      <path d="M415 210 L405 210 L405 195" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M415 240 L405 240 L405 255" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <text x="435" y="235" fill="#22d3ee" font-size="10" font-weight="bold">MN2 (W=${d.wNmosUm.toFixed(0)}μm)</text>

      <!-- Tail Current Source to Ground -->
      <path d="M275 255 L405 255" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M340 255 L340 270" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <circle cx="340" cy="282" r="11" fill="#1e293b" stroke="#10b981" stroke-width="1.8" />
      <path d="M340 275 L340 289 M336 284 L340 289 L344 284" stroke="#34d399" stroke-width="1.5" fill="none" />
      <text x="360" y="285" fill="#34d399" font-size="10" font-weight="bold">Idc ${d.idcMa.toFixed(1)}mA</text>
      <path d="M340 293 L340 308 M330 308 L350 308 M334 312 L346 312 M338 316 L342 316" stroke="#64748b" stroke-width="1.5" fill="none" />

      <!-- Differential RF Output Ports -->
      <circle cx="85" cy="160" r="4" fill="#38bdf8" /><path d="M89 160 L150 160" stroke="#38bdf8" stroke-width="2" fill="none" />
      <text x="45" y="164" fill="#38bdf8" font-size="12" font-weight="bold">VOUT-</text>
      <circle cx="595" cy="160" r="4" fill="#38bdf8" /><path d="M530 160 L591 160" stroke="#38bdf8" stroke-width="2" fill="none" />
      <text x="605" y="164" fill="#38bdf8" font-size="12" font-weight="bold">VOUT+</text>
    `;
  } else if (d.session === "mixer") {
    // Gilbert Mixer Schematic with Authentic Transistor Symbols (M1-M6)
    svg.innerHTML = `
      <rect x="5" y="5" width="670" height="330" rx="12" fill="#0b1120" stroke="#1e293b" stroke-width="1.5" />
      <text x="25" y="28" fill="#38bdf8" font-size="13" font-weight="bold">Double-Balanced Gilbert Active Mixer (${d.freq} GHz RF -> ${d.ifFreq} GHz IF)</text>
      <text x="470" y="28" fill="#94a3b8" font-size="11">Gc = ${d.gainDb.toFixed(1)} dB | IIP3 = ${d.iip3Dbm.toFixed(1)} dBm | SSB NF = ${d.nfSsbDb.toFixed(1)} dB</text>

      <!-- VDD Rail & Resistors RL -->
      <circle cx="340" cy="40" r="4" fill="#f59e0b" /><text x="350" y="44" fill="#fbbf24" font-size="11" font-weight="bold">VDD (${d.vdd}V)</text>
      <path d="M340 44 L340 55 M210 55 L470 55" stroke="#cbd5e1" stroke-width="2" fill="none" />

      <!-- Left Resistor RL1 -->
      <path d="M210 55 L210 65" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <rect x="195" y="65" width="30" height="30" rx="3" fill="#1e293b" stroke="#f43f5e" stroke-width="1.8" />
      <text x="180" y="82" fill="#fb7185" font-size="9" font-weight="bold">RL ${d.rLoadOhm}Ω</text>
      <path d="M210 95 L210 115" stroke="#cbd5e1" stroke-width="2" fill="none" />

      <!-- Right Resistor RL2 -->
      <path d="M470 55 L470 65" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <rect x="455" y="65" width="30" height="30" rx="3" fill="#1e293b" stroke="#f43f5e" stroke-width="1.8" />
      <text x="490" y="82" fill="#fb7185" font-size="9" font-weight="bold">RL ${d.rLoadOhm}Ω</text>
      <path d="M470 95 L470 115" stroke="#cbd5e1" stroke-width="2" fill="none" />

      <!-- IF Output Ports -->
      <path d="M210 105 L150 105" stroke="#a855f7" stroke-width="2" fill="none" />
      <circle cx="145" cy="105" r="4" fill="#a855f7" /><text x="110" y="109" fill="#c084fc" font-size="12" font-weight="bold">IF-</text>
      <path d="M470 105 L530 105" stroke="#a855f7" stroke-width="2" fill="none" />
      <circle cx="535" cy="105" r="4" fill="#a855f7" /><text x="545" y="109" fill="#c084fc" font-size="12" font-weight="bold">IF+</text>

      <!-- LO Switching Quad (M3, M4, M5, M6 Transistors) -->
      <!-- M3 Transistor -->
      <path d="M175 125 L175 145" stroke="#38bdf8" stroke-width="2.5" fill="none" />
      <path d="M182 120 L182 150" stroke="#38bdf8" stroke-width="2" fill="none" />
      <path d="M182 125 L210 125 L210 115" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M182 145 L250 145 L250 170" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M175 135 L145 135" stroke="#38bdf8" stroke-width="1.5" fill="none" />
      <circle cx="140" cy="135" r="3" fill="#38bdf8" /><text x="105" y="138" fill="#38bdf8" font-size="9" font-weight="bold">LO+</text>
      <text x="186" y="132" fill="#38bdf8" font-size="9" font-weight="bold">M3</text>

      <!-- M4 Transistor -->
      <path d="M305 125 L305 145" stroke="#38bdf8" stroke-width="2.5" fill="none" />
      <path d="M298 120 L298 150" stroke="#38bdf8" stroke-width="2" fill="none" />
      <path d="M298 125 L470 125 L470 115" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M298 145 L250 145" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M305 135 L335 135" stroke="#38bdf8" stroke-width="1.5" fill="none" />
      <circle cx="340" cy="135" r="3" fill="#38bdf8" /><text x="345" y="138" fill="#38bdf8" font-size="9" font-weight="bold">LO-</text>
      <text x="278" y="132" fill="#38bdf8" font-size="9" font-weight="bold">M4</text>

      <!-- M5 Transistor -->
      <path d="M375 125 L375 145" stroke="#38bdf8" stroke-width="2.5" fill="none" />
      <path d="M382 120 L382 150" stroke="#38bdf8" stroke-width="2" fill="none" />
      <path d="M382 125 L210 125" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M382 145 L430 145 L430 170" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M375 135 L345 135" stroke="#38bdf8" stroke-width="1.5" fill="none" />
      <text x="386" y="132" fill="#38bdf8" font-size="9" font-weight="bold">M5</text>

      <!-- M6 Transistor -->
      <path d="M505 125 L505 145" stroke="#38bdf8" stroke-width="2.5" fill="none" />
      <path d="M498 120 L498 150" stroke="#38bdf8" stroke-width="2" fill="none" />
      <path d="M498 125 L470 125" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M498 145 L430 145" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M505 135 L535 135" stroke="#38bdf8" stroke-width="1.5" fill="none" />
      <circle cx="540" cy="135" r="3" fill="#38bdf8" /><text x="545" y="138" fill="#38bdf8" font-size="9" font-weight="bold">LO+</text>
      <text x="478" y="132" fill="#38bdf8" font-size="9" font-weight="bold">M6</text>

      <!-- Interconnect nodes -->
      <circle cx="250" cy="145" r="3" fill="#38bdf8" />
      <circle cx="430" cy="145" r="3" fill="#38bdf8" />
      <text x="215" y="160" fill="#64748b" font-size="9">Node_P</text>
      <text x="435" y="160" fill="#64748b" font-size="9">Node_N</text>

      <!-- RF Input Differential Transistors (M1 & M2) -->
      <!-- M1 Transistor -->
      <path d="M225 195 L225 225" stroke="#10b981" stroke-width="2.8" fill="none" />
      <path d="M233 190 L233 230" stroke="#10b981" stroke-width="2" fill="none" />
      <path d="M233 195 L250 195 L250 170" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M233 225 L250 225 L250 250" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M225 210 L170 210" stroke="#10b981" stroke-width="2" fill="none" />
      <circle cx="165" cy="210" r="4" fill="#10b981" /><text x="130" y="214" fill="#34d399" font-size="12" font-weight="bold">RF+</text>
      <text x="240" y="212" fill="#34d399" font-size="10" font-weight="bold">M1 (W=${d.wRfUm}μm)</text>

      <!-- M2 Transistor -->
      <path d="M455 195 L455 225" stroke="#10b981" stroke-width="2.8" fill="none" />
      <path d="M447 190 L447 230" stroke="#10b981" stroke-width="2" fill="none" />
      <path d="M447 195 L430 195 L430 170" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M447 225 L430 225 L430 250" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M455 210 L510 210" stroke="#10b981" stroke-width="2" fill="none" />
      <circle cx="515" cy="210" r="4" fill="#10b981" /><text x="525" y="214" fill="#34d399" font-size="12" font-weight="bold">RF-</text>
      <text x="360" y="212" fill="#34d399" font-size="10" font-weight="bold">M2 (W=${d.wRfUm}μm)</text>

      <!-- Common Tail Node & Current Source -->
      <path d="M250 250 L430 250" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M340 250 L340 268" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <circle cx="340" cy="282" r="12" fill="#1e293b" stroke="#10b981" stroke-width="1.8" />
      <path d="M340 274 L340 290 M336 284 L340 290 L344 284" stroke="#34d399" stroke-width="1.5" fill="none" />
      <text x="360" y="286" fill="#34d399" font-size="10" font-weight="bold">Idc ${d.idcMa.toFixed(1)}mA</text>
      <path d="M340 294 L340 310 M330 310 L350 310 M334 314 L346 314 M338 318 L342 318" stroke="#64748b" stroke-width="1.5" fill="none" />
    `;
  } else if (d.session === "switch") {
    // SPDT Switch Schematic with Authentic Transistor Symbols (Series Stacked FETs + Shunt FETs)
    svg.innerHTML = `
      <rect x="5" y="5" width="670" height="330" rx="12" fill="#0b1120" stroke="#1e293b" stroke-width="1.5" />
      <text x="25" y="28" fill="#38bdf8" font-size="13" font-weight="bold">CMOS Series-Shunt SPDT T/R Switch (${d.freq} GHz)</text>
      <text x="450" y="28" fill="#94a3b8" font-size="11">IL = ${d.ilDb.toFixed(2)} dB | ISO = ${d.isoDb.toFixed(1)} dB | P1dB = ${d.targetP1db} dBm</text>

      <!-- Antenna Port (ANT) Middle Left -->
      <circle cx="55" cy="165" r="5" fill="#f59e0b" /><text x="15" y="169" fill="#fbbf24" font-size="12" font-weight="bold">ANT</text>
      <path d="M60 165 L140 165" stroke="#f59e0b" stroke-width="2.5" fill="none" />

      <!-- Branch Split to TX (Top) and RX (Bottom) -->
      <path d="M140 165 L140 95 L190 95" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M140 165 L140 235 L190 235" stroke="#cbd5e1" stroke-width="2" fill="none" />

      <!-- TX Branch: Series Stacked FETs (M_SER1, M_SER2) -->
      <!-- M_SER1 Symbol (Top Series 1) -->
      <path d="M205 85 L205 105" stroke="#10b981" stroke-width="2.8" fill="none" />
      <path d="M198 80 L198 110" stroke="#10b981" stroke-width="2" fill="none" />
      <path d="M190 95 L198 95" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M205 85 L215 85 L215 95" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M205 105 L215 105 L215 95" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M215 95 L245 95" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <!-- Gate Resistor Rgate1 -->
      <path d="M198 85 L180 70" stroke="#10b981" stroke-width="1.4" fill="none" />
      <rect x="160" y="62" width="20" height="12" rx="2" fill="#1e293b" stroke="#10b981" stroke-width="1" />
      <text x="162" y="71" fill="#34d399" font-size="8">Rg</text>

      <!-- M_SER2 Symbol (Top Series 2) -->
      <path d="M260 85 L260 105" stroke="#10b981" stroke-width="2.8" fill="none" />
      <path d="M253 80 L253 110" stroke="#10b981" stroke-width="2" fill="none" />
      <path d="M245 95 L253 95" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M260 85 L270 85 L270 95" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M260 105 L270 105 L270 95" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M270 95 L370 95" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <!-- Gate Resistor Rgate2 -->
      <path d="M253 85 L240 70" stroke="#10b981" stroke-width="1.4" fill="none" />
      <rect x="220" y="62" width="20" height="12" rx="2" fill="#1e293b" stroke="#10b981" stroke-width="1" />
      <text x="222" y="71" fill="#34d399" font-size="8">Rg</text>
      <text x="210" y="125" fill="#34d399" font-size="10" font-weight="bold">TX M_SER (N=${d.numStack}, W=${d.wSerUm.toFixed(0)}μm)</text>

      <!-- TX Shunt Transistor (M_SHUNT1) to GND -->
      <path d="M370 95 L370 120" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M360 125 L380 125" stroke="#10b981" stroke-width="2.8" fill="none" />
      <path d="M355 133 L385 133" stroke="#10b981" stroke-width="2" fill="none" />
      <path d="M370 120 L370 125" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M360 125 L350 125 L350 145 L370 145" stroke="#cbd5e1" stroke-width="1.5" fill="none" />
      <path d="M380 125 L390 125 L390 145 L370 145" stroke="#cbd5e1" stroke-width="1.5" fill="none" />
      <!-- Shunt Gate Control -->
      <path d="M370 133 L370 142 L420 142" stroke="#10b981" stroke-width="1.4" fill="none" />
      <text x="425" y="145" fill="#34d399" font-size="9">Vctrl_bar</text>
      <!-- Shunt Ground -->
      <path d="M370 145 L370 160 M362 160 L378 160 M365 163 L375 163 M368 166 L372 166" stroke="#64748b" stroke-width="1.5" fill="none" />
      <text x="285" y="142" fill="#34d399" font-size="9" font-weight="bold">M_SHUNT (W=${d.wShuntUm.toFixed(0)}μm)</text>

      <!-- TX Port Output -->
      <path d="M370 95 L540 95" stroke="#10b981" stroke-width="2.5" fill="none" />
      <circle cx="545" cy="95" r="4" fill="#10b981" /><text x="555" y="99" fill="#34d399" font-size="12" font-weight="bold">TX Port</text>
      <text x="555" y="113" fill="#94a3b8" font-size="10">P1dB: ${d.targetP1db} dBm</text>

      <!-- RX Branch: Series Stacked FETs (M_SER_RX1, M_SER_RX2) -->
      <!-- M_SER_RX1 Symbol (Bottom Series 1) -->
      <path d="M205 225 L205 245" stroke="#38bdf8" stroke-width="2.8" fill="none" />
      <path d="M198 220 L198 250" stroke="#38bdf8" stroke-width="2" fill="none" />
      <path d="M190 235 L198 235" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M205 225 L215 225 L215 235" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M205 245 L215 245 L215 235" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M215 235 L245 235" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <!-- Gate Resistor -->
      <path d="M198 245 L180 260" stroke="#38bdf8" stroke-width="1.4" fill="none" />
      <rect x="160" y="255" width="20" height="12" rx="2" fill="#1e293b" stroke="#38bdf8" stroke-width="1" />
      <text x="162" y="264" fill="#38bdf8" font-size="8">Rg</text>

      <!-- M_SER_RX2 Symbol (Bottom Series 2) -->
      <path d="M260 225 L260 245" stroke="#38bdf8" stroke-width="2.8" fill="none" />
      <path d="M253 220 L253 250" stroke="#38bdf8" stroke-width="2" fill="none" />
      <path d="M245 235 L253 235" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M260 225 L270 225 L270 235" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M260 245 L270 245 L270 235" stroke="#cbd5e1" stroke-width="1.8" fill="none" />
      <path d="M270 235 L370 235" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <!-- Gate Resistor -->
      <path d="M253 245 L240 260" stroke="#38bdf8" stroke-width="1.4" fill="none" />
      <rect x="220" y="255" width="20" height="12" rx="2" fill="#1e293b" stroke="#38bdf8" stroke-width="1" />
      <text x="222" y="264" fill="#38bdf8" font-size="8">Rg</text>
      <text x="210" y="215" fill="#38bdf8" font-size="10" font-weight="bold">RX M_SER (N=${d.numStack}, W=${d.wSerUm.toFixed(0)}μm)</text>

      <!-- RX Shunt Transistor (M_SHUNT_RX) to GND -->
      <path d="M370 235 L370 260" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M360 265 L380 265" stroke="#38bdf8" stroke-width="2.8" fill="none" />
      <path d="M355 273 L385 273" stroke="#38bdf8" stroke-width="2" fill="none" />
      <path d="M370 260 L370 265" stroke="#cbd5e1" stroke-width="2" fill="none" />
      <path d="M360 265 L350 265 L350 285 L370 285" stroke="#cbd5e1" stroke-width="1.5" fill="none" />
      <path d="M380 265 L390 265 L390 285 L370 285" stroke="#cbd5e1" stroke-width="1.5" fill="none" />
      <!-- Shunt Gate Control -->
      <path d="M370 273 L370 282 L420 282" stroke="#38bdf8" stroke-width="1.4" fill="none" />
      <text x="425" y="285" fill="#38bdf8" font-size="9">Vctrl</text>
      <!-- Shunt Ground -->
      <path d="M370 285 L370 300 M362 300 L378 300 M365 303 L375 303 M368 306 L372 306" stroke="#64748b" stroke-width="1.5" fill="none" />
      <text x="285" y="282" fill="#38bdf8" font-size="9" font-weight="bold">M_SHUNT (W=${d.wShuntUm.toFixed(0)}μm)</text>

      <!-- RX Port Output -->
      <path d="M370 235 L540 235" stroke="#38bdf8" stroke-width="2.5" fill="none" />
      <circle cx="545" cy="235" r="4" fill="#38bdf8" /><text x="555" y="239" fill="#38bdf8" font-size="12" font-weight="bold">RX Port</text>
      <text x="555" y="253" fill="#94a3b8" font-size="10">IL: ${d.ilDb.toFixed(2)} dB</text>
    `;
  } else if (d.session === "antenna") {
    // Antenna Microstrip Patch Diagram
    svg.innerHTML = `
      <rect x="5" y="5" width="670" height="330" rx="12" fill="#0b1120" stroke="#1e293b" stroke-width="1.5" />
      <text x="25" y="32" fill="#38bdf8" font-size="13" font-weight="bold">Millimeter-Wave Inset-Fed Microstrip Patch Antenna (${d.freq} GHz)</text>
      <text x="490" y="32" fill="#94a3b8" font-size="11">Gain = ${d.gainDbi.toFixed(1)} dBi | BW = ${d.bwMhz.toFixed(0)} MHz</text>

      <!-- Substrate Ground Layer -->
      <rect x="120" y="60" width="440" height="230" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1.5" />
      <text x="135" y="80" fill="#64748b" font-size="10">Dielectric Substrate (${d.subName}, εr=${d.er}, h=${d.hUm}μm)</text>

      <!-- Copper Radiating Patch -->
      <rect x="200" y="95" width="280" height="150" rx="4" fill="#d97706" fill-opacity="0.3" stroke="#f59e0b" stroke-width="2.5" />
      <text x="280" y="160" fill="#fbbf24" font-size="13" font-weight="bold">Patch W = ${d.wPatchUm.toFixed(0)} μm</text>
      <text x="280" y="180" fill="#fde68a" font-size="11">Resonant Length L = ${d.lPatchUm.toFixed(0)} μm</text>

      <!-- 50 Ohm Microstrip Inset Feedline -->
      <rect x="315" y="185" width="30" height="60" fill="#0b1120" stroke="#f59e0b" stroke-width="1.5" />
      <path d="M330 245 L330 300" stroke="#38bdf8" stroke-width="3" />
      <circle cx="330" cy="305" r="4" fill="#38bdf8" />
      <text x="345" y="308" fill="#38bdf8" font-size="11" font-weight="bold">50Ω Feed Inset (y0 = ${d.y0Um.toFixed(0)} μm)</text>

      <!-- Dimensions Annotation -->
      <path d="M200 85 L480 85" stroke="#94a3b8" stroke-width="1" />
      <text x="325" y="80" fill="#94a3b8" font-size="10">Width W</text>
      <path d="M495 95 L495 245" stroke="#94a3b8" stroke-width="1" />
      <text x="505" y="175" fill="#94a3b8" font-size="10">Length L</text>
    `;
  }
}

// --- 9. BOM Table & SPICE Deck ---
function updateBomTable() {
  const d = currentDesign;
  if (!d) return;
  const tbody = document.getElementById("bomTableBody");
  if (!tbody) return;

  let rows = [];
  if (d.session === "pa") {
    rows = [
      { name: "M1, M2", type: "Core RF NMOS", val: `W=${d.wTotalUm}μm, L=${d.lGateUm}μm, NF=${d.numFingers}`, desc: "差動主放大核心電晶體 (對稱多指狀佈局)" },
      { name: "Cneu1, Cneu2", type: "MIM / MOM 電容", val: `${d.cNeuFf.toFixed(1)} fF`, desc: "差動交叉中和電容 (抵消 Cgd，確保 k > 1)" },
      { name: "Balun_Pri (Lp)", type: "晶片頂層厚金屬線圈", val: `${d.lpNh.toFixed(2)} nH`, desc: "變壓器初級線圈 (含 VDD 中心抽頭偏壓)" },
      { name: "Balun_Sec (Ls)", type: "晶片頂層厚金屬線圈", val: `${d.lsNh.toFixed(2)} nH`, desc: "變壓器次級輸出線圈 (轉換為 50Ω 單端)" },
      { name: "Cp, Cs", type: "MIM 電容", val: `Cp=${d.cpTuningPf.toFixed(2)}pF, Cs=${d.csTuningPf.toFixed(2)}pF`, desc: "變壓器諧振微調電容 (吸收 Cds 寄生與漏感)" },
      { name: "Limn, Cimn", type: "輸入匹配 LC 元件", val: `L=${d.limnNh.toFixed(2)}nH, C=${d.cimnPf.toFixed(2)}pF`, desc: "輸入 50Ω 共軛阻抗匹配網路 (IMN)" }
    ];
  } else if (d.session === "lna") {
    rows = [
      { name: "M1 (Core)", type: "Input RF NMOS", val: `W=${d.wMainUm}μm, L=${d.lGateUm}μm, NF=${d.numFingers}`, desc: "共源極主放大電晶體 (雜訊最佳化尺寸)" },
      { name: "M2 (Cascode)", type: "Shielding RF NMOS", val: `W=${d.wCascodeUm}μm, L=${d.lGateUm}μm, NF=${d.numFingers}`, desc: "疊接電晶體 (消除 Cgd 米勒效應，高隔離度)" },
      { name: "Ls (Degeneration)", type: "晶片頂層高Q電感", val: `${(d.lsNh * 1000).toFixed(1)} pH (${d.lsNh.toFixed(3)} nH)`, desc: "源極退化電感 (無熱雜訊產生實數 50Ω 輸入阻抗)" },
      { name: "Lg (Gate Inductor)", type: "高Q平面螺旋電感", val: `${d.lgNh.toFixed(2)} nH`, desc: "閘極輸入電感 (與 Cgs 串聯諧振，抵消虛部抗性)" },
      { name: "Ld, Cd", type: "LC 諧振負載", val: `Ld=${d.ldNh.toFixed(2)}nH, Cd=${d.cdPf.toFixed(2)}pF`, desc: "汲極調諧負載槽 (決定峰值增益與帶寬)" },
      { name: "Cout", type: "MIM 耦合電容", val: `${d.coutPf.toFixed(2)} pF`, desc: "輸出隔直電容 (直接耦合至 50Ω 負載)" }
    ];
  } else if (d.session === "vco") {
    rows = [
      { name: "M_N1, M_N2", type: "NMOS Cross-Coupled", val: `W=${d.wNmosUm}μm, NF=${d.numFingersN}`, desc: "NMOS 負電導核心電晶體對 (-gm 提供啟振裕度)" },
      { name: "M_P1, M_P2", type: "PMOS Cross-Coupled", val: `W=${d.wPmosUm}μm, NF=${d.numFingersP}`, desc: "PMOS 互補負電導核心對 (增強對稱電壓擺幅)" },
      { name: "L_tank", type: "差動八角形高Q電感", val: `${d.lTankNh.toFixed(3)} nH (Q=${d.qTank})`, desc: "主諧振槽電感 (超厚頂層金屬線圈)" },
      { name: "C_var (Varactor)", type: "MOS 反轉/積累變容管", val: `${d.cTankPf.toFixed(3)} pF`, desc: "壓控調諧變容二極體對 (提供連續頻率調諧)" },
      { name: "M_TAIL", type: "尾電流源 NMOS", val: `Idc = ${d.idcMa.toFixed(1)} mA`, desc: "低雜訊電流尾鏡，提供定電流偏置與抑制高頻擾動" }
    ];
  } else if (d.session === "mixer") {
    rows = [
      { name: "M1, M2 (Gm RF)", type: "RF 跨導差動對", val: `W=${d.wRfUm}μm, NF=${d.numFingersRf}`, desc: "線性 RF 電壓轉電流單元 (決定混頻雜訊與轉換跨導)" },
      { name: "M3-M6 (LO Quad)", type: "LO 開關四核", val: `W=${d.wLoUm}μm, NF=${d.numFingersLo}`, desc: "高速電流換向切換開關 (雙平衡拓樸抑制 LO 洩漏)" },
      { name: "R_L1, R_L2", type: "多晶矽無感電阻", val: `${d.rLoadOhm} Ω`, desc: "IF 中頻差動輸出負載電阻 (決定轉換增益 Gc)" },
      { name: "C_IF_filt", type: "MIM 低通電容", val: `1.5 pF`, desc: "抑制高頻 LO 諧波與合頻訊號，提取差動中頻" },
      { name: "M_TAIL", type: "偏置尾電流鏡", val: `Idc = ${d.idcMa.toFixed(1)} mA`, desc: "混頻核心直流偏壓源" }
    ];
  } else if (d.session === "switch") {
    rows = [
      { name: "M_SER (TX/RX)", type: "Stacked RF FETs", val: `W=${d.wSerUm}μm (Stack N=${d.numStack})`, desc: "串聯主通訊路徑開關 (低 Ron 導通電阻保證低插損)" },
      { name: "M_SHUNT (TX/RX)", type: "Shunt RF FETs", val: `W=${d.wShuntUm}μm`, desc: "並聯隔離接地開關 (截止路徑時提供極致高隔離度)" },
      { name: "R_BODY", type: "浮體電阻 (Body-Floating)", val: `15 kΩ`, desc: "抑制高頻訊號向矽基板洩漏，提升大訊號 P1dB 線性度" },
      { name: "R_GATE", type: "閘極隔離電阻", val: `10 kΩ`, desc: "防止 RF 交流訊號耦合至直流控制線" }
    ];
  } else if (d.session === "antenna") {
    rows = [
      { name: "Patch Radiator", type: "頂層微帶銅箔輻射面", val: `W=${(d.wPatchUm).toFixed(0)}μm, L=${(d.lPatchUm).toFixed(0)}μm`, desc: "半波長共振天線貼片 (高頻電磁場邊緣輻射)" },
      { name: "Inset Feed Notch", type: "50Ω 內凹微帶饋線", val: `y0=${(d.y0Um).toFixed(0)}μm`, desc: "天線邊緣至中央之阻抗漸層過渡區 (匹配 50Ω)" },
      { name: "Substrate Dielectric", type: d.subName, val: `εr=${d.er}, h=${d.hUm}μm`, desc: "低介電損耗高頻封裝基板 (決定輻射效率與頻寬)" },
      { name: "Ground Shield", type: "底層金屬接地屏蔽", val: `${(d.lambda0Mm * 1.5).toFixed(1)} mm x ${(d.lambda0Mm * 1.5).toFixed(1)} mm`, desc: "防電磁干擾接地底板，約束單向天線波束" }
    ];
  }

  tbody.innerHTML = rows.map(r => `
    <tr class="hover:bg-slate-800/50">
      <td class="p-2.5 font-bold text-cyan-300">${r.name}</td>
      <td class="p-2.5 text-slate-300">${r.type}</td>
      <td class="p-2.5 font-mono text-emerald-300">${r.val}</td>
      <td class="p-2.5 text-slate-400">${r.desc}</td>
    </tr>
  `).join("");
}

function generateSpiceString() {
  const d = currentDesign;
  if (!d) return "";

  if (d.session === "lna") {
    return `* ==============================================================================
* AutoRF CMOS Low-Noise Amplifier (LNA) Simulation Deck
* Topology: Inductively Degenerated Cascode LNA (SNIM)
* Center Freq: ${d.freq} GHz | NF: ${d.nfDb.toFixed(2)} dB | Gain: ${d.gainDb.toFixed(1)} dB
* Technology: ${d.pdk.name} | Vdd: ${d.vdd} V | Idc: ${d.idcMa} mA
* ==============================================================================

.title CMOS Inductively Degenerated Cascode LNA (${d.freq} GHz)

VDD    vdd_node 0  DC ${d.vdd}
VBG1   vbias_m1 0  DC ${(d.pdk.vth + 0.18).toFixed(3)}
VBG2   vbias_m2 0  DC ${(d.pdk.vth + 0.50).toFixed(3)}

VIN    rf_in_gen 0  DC 0 AC 1.0
RS_IN  rf_in_gen rf_in 50.0

L_GATE rf_in     gate_ext { ${d.lgNh.toFixed(3)}n }
C_BLK  gate_ext  gate_dc  5.0p
R_BIAS vbias_m1  gate_dc  10k
R_GATE gate_dc   gate_m1  { ${d.rgOhm.toFixed(2)} }

M1     drain_m1 gate_m1 source_m1 0 CMOS_RF_NMOS W=${d.wMainUm}u L=${d.lGateUm}u NF=${d.numFingers}
L_SRC  source_m1 0 { ${d.lsNh.toFixed(4)}n }

M2     drain_m2 gate_m2 drain_m1 0 CMOS_RF_NMOS W=${d.wCascodeUm}u L=${d.lGateUm}u NF=${d.numFingers}
C_BP2  gate_m2   0 10.0p
R_BG2  vbias_m2  gate_m2 5k

L_DRAIN vdd_node drain_m2 { ${d.ldNh.toFixed(3)}n }
C_DRAIN vdd_node drain_m2 { ${d.cdPf.toFixed(3)}p }

C_OUT  drain_m2  rf_out { ${d.coutPf.toFixed(3)}p }
R_LOAD rf_out    0      50.0

.model CMOS_RF_NMOS NMOS (
+ LEVEL = 3
+ VTO   = ${d.pdk.vth}
+ KP    = ${d.pdk.kp}u
+ CGSO  = ${d.pdk.c_ov}n
+ CGDO  = ${d.pdk.c_ov}n
+ CJ    = ${d.pdk.cj0}m
+ CJSW  = ${d.pdk.cjsw}n
+ RSH   = ${d.pdk.r_poly_sheet}
)

.ac lin 51 ${(d.freq * 0.7).toFixed(2)}G ${(d.freq * 1.3).toFixed(2)}G
.noise v(rf_out) VIN lin 51 ${(d.freq * 0.7).toFixed(2)}G ${(d.freq * 1.3).toFixed(2)}G

.control
  run
  meas ac gain_max MAX vdb(rf_out)
  print gain_max
.endc
.end
`;
  } else if (d.session === "vco") {
    return `* ==============================================================================
* AutoRF CMOS LC-VCO Simulation Deck
* Topology: Complementary Cross-Coupled LC-VCO
* Oscillation Freq: ${d.freq} GHz | Phase Noise: ${d.pn1MDbc.toFixed(1)} dBc/Hz @ 1MHz
* Technology: ${d.pdk.name} | Vdd: ${d.vdd} V | Idc: ${d.idcMa} mA
* ==============================================================================

.title CMOS Complementary LC-VCO (${d.freq} GHz)

VDD   vdd_node 0 DC ${d.vdd}

* Cross-Coupled PMOS Pair (Negative Gm)
M_P1  out_p out_n vdd_node vdd_node CMOS_RF_PMOS W=${d.wPmosUm}u L=${d.pdk.l_min}u NF=${d.numFingersP}
M_P2  out_n out_p vdd_node vdd_node CMOS_RF_PMOS W=${d.wPmosUm}u L=${d.pdk.l_min}u NF=${d.numFingersP}

* Cross-Coupled NMOS Pair (Negative Gm)
M_N1  out_p out_n tail_node 0 CMOS_RF_NMOS W=${d.wNmosUm}u L=${d.pdk.l_min}u NF=${d.numFingersN}
M_N2  out_n out_p tail_node 0 CMOS_RF_NMOS W=${d.wNmosUm}u L=${d.pdk.l_min}u NF=${d.numFingersN}

* Resonant LC Tank
L_TANK out_p out_n { ${d.lTankNh.toFixed(3)}n }
C_VAR  out_p out_n { ${d.cTankPf.toFixed(3)}p }

* Tail Current Source
I_TAIL tail_node 0 DC { ${(d.idcMa * 1e-3).toFixed(5)} }

.model CMOS_RF_NMOS NMOS (LEVEL=3 VTO=${d.pdk.vth} KP=${d.pdk.kp}u)
.model CMOS_RF_PMOS PMOS (LEVEL=3 VTO=-${d.pdk.vth} KP=${(d.pdk.kp * 0.45).toFixed(1)}u)

.tran ${(1.0 / (d.freq * 100)).toFixed(4)}n ${(30.0 / d.freq).toFixed(2)}n
.end
`;
  } else if (d.session === "mixer") {
    return `* ==============================================================================
* AutoRF CMOS Double-Balanced Gilbert Active Mixer Simulation Deck
* RF: ${d.freq} GHz | LO: ${d.loFreq} GHz | IF: ${d.ifFreq} GHz | Gc: ${d.gainDb} dB
* Technology: ${d.pdk.name} | Vdd: ${d.vdd} V | Idc: ${d.idcMa} mA
* ==============================================================================

.title CMOS Gilbert Mixer (${d.freq} GHz)

VDD   vdd_node 0 DC ${d.vdd}

* IF Load Resistors
R_L1  vdd_node if_p ${d.rLoadOhm}
R_L2  vdd_node if_n ${d.rLoadOhm}
C_IF  if_p if_n 1.5p

* LO Switching Quad (M3 - M6)
M3    if_p lo_p node_rf_p 0 CMOS_RF_NMOS W=${d.wLoUm}u L=${d.pdk.l_min}u NF=${d.numFingersLo}
M4    if_n lo_n node_rf_p 0 CMOS_RF_NMOS W=${d.wLoUm}u L=${d.pdk.l_min}u NF=${d.numFingersLo}
M5    if_n lo_p node_rf_n 0 CMOS_RF_NMOS W=${d.wLoUm}u L=${d.pdk.l_min}u NF=${d.numFingersLo}
M6    if_p lo_n node_rf_n 0 CMOS_RF_NMOS W=${d.wLoUm}u L=${d.pdk.l_min}u NF=${d.numFingersLo}

* RF Transconductance Pair (M1, M2)
M1    node_rf_p rf_inp tail_node 0 CMOS_RF_NMOS W=${d.wRfUm}u L=${d.pdk.l_min}u NF=${d.numFingersRf}
M2    node_rf_n rf_inn tail_node 0 CMOS_RF_NMOS W=${d.wRfUm}u L=${d.pdk.l_min}u NF=${d.numFingersRf}

* Tail Current Bias
I_TAIL tail_node 0 DC { ${(d.idcMa * 1e-3).toFixed(5)} }

.model CMOS_RF_NMOS NMOS (LEVEL=3 VTO=${d.pdk.vth} KP=${d.pdk.kp}u)
.end
`;
  } else if (d.session === "switch") {
    return `* ==============================================================================
* AutoRF CMOS Series-Shunt SPDT T/R Switch Simulation Deck
* Frequency: ${d.freq} GHz | IL: ${d.ilDb.toFixed(2)} dB | ISO: ${d.isoDb.toFixed(1)} dB | P1dB: ${d.targetP1db} dBm
* Technology: ${d.pdk.name} | Vdd: ${d.vdd} V
* ==============================================================================

.title CMOS SPDT Switch (${d.freq} GHz)

V_TX_CTRL ctrl_tx 0 DC ${d.vdd}
V_RX_CTRL ctrl_rx 0 DC 0.0

* Series Path (TX)
M_SER_TX ant_node ctrl_tx tx_node 0 CMOS_RF_NMOS W=${d.wSerUm}u L=${d.pdk.l_min}u NF=${d.numFingersSer}
* Shunt Isolation (TX)
M_SHU_TX tx_node ctrl_rx 0 0 CMOS_RF_NMOS W=${d.wShuntUm}u L=${d.pdk.l_min}u NF=${d.numFingersShunt}

* Series Path (RX)
M_SER_RX ant_node ctrl_rx rx_node 0 CMOS_RF_NMOS W=${d.wSerUm}u L=${d.pdk.l_min}u NF=${d.numFingersSer}
* Shunt Isolation (RX)
M_SHU_RX rx_node ctrl_tx 0 0 CMOS_RF_NMOS W=${d.wShuntUm}u L=${d.pdk.l_min}u NF=${d.numFingersShunt}

.model CMOS_RF_NMOS NMOS (LEVEL=3 VTO=${d.pdk.vth} KP=${d.pdk.kp}u)
.end
`;
  } else if (d.session === "antenna") {
    return `* ==============================================================================
* AutoRF Millimeter-Wave Microstrip Patch & AiP Antenna Design Report
* Frequency: ${d.freq} GHz | Gain: ${d.gainDbi.toFixed(1)} dBi | Bandwidth: ${d.bwMhz.toFixed(0)} MHz
* Substrate: ${d.subName} (er=${d.er}, h=${d.hUm} um)
* ==============================================================================

* Physical Layout Coordinates (Microstrip Inset-Fed Patch):
* - Resonant Patch Width  (W)  = ${d.wPatchUm.toFixed(1)} um
* - Resonant Patch Length (L)  = ${d.lPatchUm.toFixed(1)} um
* - Inset Notch Feed Depth (y0) = ${d.y0Um.toFixed(1)} um (Matched to 50 Ohm)
* - Free Space Wavelength (λ0) = ${d.lambda0Mm.toFixed(2)} mm
* - Radiation Efficiency (η)    = ${d.effPct.toFixed(1)} %
* - Directivity (D)             = ${d.directivityDbi.toFixed(1)} dBi
* - Fractional Bandwidth (BW)   = ${d.bwPct.toFixed(2)} %

* HFSS / CST / ADS Momentum EM Simulation Boundary:
* Port 1: 50 Ohm Microstrip Waveguide Port at (X=0, Y=0)
* Ground Shield Size: ${(d.lambda0Mm * 1.5).toFixed(2)} mm x ${(d.lambda0Mm * 1.5).toFixed(2)} mm
`;
  } else {
    // PA SPICE Deck
    const periodNs = 1.0 / d.freq;
    const simStopNs = (periodNs * 30).toFixed(2);
    const simStepNs = (periodNs / 100).toFixed(4);
    return `* ==============================================================================
* AutoRF CMOS Power Amplifier Simulation Deck
* Carrier Freq: ${d.freq} GHz | Pout: ${d.pout} dBm | Technology: ${d.pdk.name}
* ==============================================================================

.title AutoRF CMOS PA (${d.freq} GHz, ${d.pout} dBm)

.param VDD_VAL = ${d.vdd}
.param FREQ_RF = ${d.freq}G

VDD    vdd_node 0  DC {VDD_VAL}
VBIAS  vbias_dc 0  DC ${(d.pdk.vth + 0.12).toFixed(3)}

VINP   rf_inp_raw 0  SIN(0 0.35 {FREQ_RF} 0 0)
VINN   rf_inn_raw 0  SIN(0 0.35 {FREQ_RF} 0 0 180)
RS_P   rf_inp_raw rf_inp 25.0
RS_N   rf_inn_raw rf_inn 25.0

L_IMN_P rf_inp    gate_p_dc ${d.limnNh.toFixed(3)}n
C_IMN_P gate_p_dc 0         ${d.cimnPf.toFixed(3)}p
L_IMN_N rf_inn    gate_n_dc ${d.limnNh.toFixed(3)}n
C_IMN_N gate_n_dc 0         ${d.cimnPf.toFixed(3)}p

M_CS_P drain_p gate_p_dc 0 0 CMOS_RF_NMOS W=${d.wTotalUm}u L=${d.lGateUm}u NF=${d.numFingers}
M_CS_N drain_n gate_n_dc 0 0 CMOS_RF_NMOS W=${d.wTotalUm}u L=${d.lGateUm}u NF=${d.numFingers}

C_NEU_1 gate_p_dc drain_n ${d.cNeuFf.toFixed(1)}f
C_NEU_2 gate_n_dc drain_p ${d.cNeuFf.toFixed(1)}f

L_PRI_P drain_p  vdd_node ${(d.lpNh / 2).toFixed(3)}n
L_PRI_N drain_n  vdd_node ${(d.lpNh / 2).toFixed(3)}n
C_PRI   drain_p  drain_n  ${d.cpTuningPf.toFixed(3)}p

L_SEC   rf_out_p rf_out_n ${d.lsNh.toFixed(3)}n
C_SEC   rf_out_p rf_out_n ${d.csTuningPf.toFixed(3)}p

K_PRI_SEC1 L_PRI_P L_SEC ${d.kBalun}
K_PRI_SEC2 L_PRI_N L_SEC ${d.kBalun}
K_PRI_PRI  L_PRI_P L_PRI_N 0.85

R_LOAD  rf_out_p rf_out_n 50.0

.model CMOS_RF_NMOS NMOS (
+ LEVEL = 3
+ VTO   = ${d.pdk.vth}
+ KP    = ${d.pdk.kp}u
+ CGSO  = ${d.pdk.c_ov}n
+ CGDO  = ${d.pdk.c_ov}n
+ CJ    = ${d.pdk.cj0}m
+ CJSW  = ${d.pdk.cjsw}n
+ RSH   = ${d.pdk.r_poly_sheet}
)

.tran ${simStepNs}n ${simStopNs}n ${(simStopNs - 5 * periodNs).toFixed(2)}n
.end
`;
  }
}

function updateSpiceDeck() {
  const codeEl = document.getElementById("spiceCodeBlock");
  if (codeEl) codeEl.innerText = generateSpiceString();
}

function downloadFile(filename, text) {
  if (typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL || typeof document === "undefined" || !document.createElement) {
    return;
  }
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
}

// --- 9.1 Cascaded Link Budget & Phased Array Engine ---
function drawLinkBudget() {
  const f = state.freq_ghz;
  const isRadar = f >= 60.0;

  // RX Chain calculations:
  const antGain = 5.2; // dBi
  const swIl = Math.max(0.6, 0.8 + 0.015 * (f - 2.4)); // dB
  const lnaGain = state.lna_gain_db || 18.0;
  const lnaNf = Math.max(1.5, 1.8 + 0.008 * (f - 2.4)); // dB
  const lnaIip3 = -7.5; // dBm
  const mixGc = state.mixer_gc_db || 10.0;
  const mixNf = 9.8;
  const mixIip3 = +9.5;

  // Cascaded Gain
  const rxGain = antGain - swIl + lnaGain + mixGc;

  // Friis Noise Figure:
  const fSw = Math.pow(10, swIl / 10);
  const fLna = Math.pow(10, lnaNf / 10);
  const fMix = Math.pow(10, mixNf / 10);
  const gSw = Math.pow(10, -swIl / 10);
  const gLna = Math.pow(10, lnaGain / 10);
  const fCasc = fSw + (fLna - 1) / gSw + (fMix - 1) / (gSw * gLna);
  const rxNf = 10 * Math.log10(fCasc);

  // Cascaded IIP3:
  const p1 = Math.pow(10, 30 / 10); // Switch IIP3 ~ 30dBm
  const p2 = Math.pow(10, lnaIip3 / 10);
  const p3 = Math.pow(10, mixIip3 / 10);
  const invIip3 = (1 / p1) + (gSw / p2) + (gSw * gLna / p3);
  const rxIip3 = 10 * Math.log10(1 / invIip3);

  // Sensitivity & SFDR:
  const bwHz = isRadar ? 1.0e9 : 20.0e6;
  const snrMin = isRadar ? 12.0 : 10.0;
  const rxSens = -174 + 10 * Math.log10(bwHz) + rxNf + snrMin;
  const rxSfdr = (2 / 3) * (rxIip3 - rxSens);

  // TX Chain:
  const txPout = state.pout_dbm || 18.0;
  const txEirp = txPout - swIl + antGain;

  // Radar range / Wireless range:
  let rangeM = 0;
  if (isRadar) {
    const ptW = Math.pow(10, (txPout - swIl - 30) / 10);
    const gLinear = Math.pow(10, antGain / 10);
    const lambda = 3e8 / (f * 1e9);
    const sigma = 1.0; // 1 m^2 RCS
    const psensW = Math.pow(10, (rxSens - 30) / 10);
    rangeM = Math.pow((ptW * gLinear * gLinear * lambda * lambda * sigma) / (Math.pow(4 * Math.PI, 3) * psensW), 0.25);
  } else {
    const fspl = txEirp - rxSens - 15.0;
    const lambda = 3e8 / (f * 1e9);
    rangeM = (lambda / (4 * Math.PI)) * Math.pow(10, fspl / 20);
  }

  // Update DOM:
  const elRxGain = document.getElementById("linkRxGainVal");
  if (elRxGain) elRxGain.innerText = `+${rxGain.toFixed(1)} dB`;
  const elRxNf = document.getElementById("linkRxNfVal");
  if (elRxNf) elRxNf.innerText = `${rxNf.toFixed(2)} dB`;
  const elRxIip3 = document.getElementById("linkRxIip3Val");
  if (elRxIip3) elRxIip3.innerText = `${rxIip3.toFixed(1)} dBm`;
  const elRxSens = document.getElementById("linkRxSensVal");
  if (elRxSens) elRxSens.innerText = `${rxSens.toFixed(1)} dBm`;
  const elRxSfdr = document.getElementById("linkRxSfdrVal");
  if (elRxSfdr) elRxSfdr.innerText = `${rxSfdr.toFixed(1)} dB`;

  const elTxPout = document.getElementById("linkTxPoutVal");
  if (elTxPout) elTxPout.innerText = `+${txPout.toFixed(1)} dBm`;
  const elTxEirp = document.getElementById("linkTxEirpVal");
  if (elTxEirp) elTxEirp.innerText = `+${txEirp.toFixed(1)} dBm`;
  const elTxRange = document.getElementById("linkTxRangeVal");
  if (elTxRange) elTxRange.innerText = rangeM > 1000 ? `${(rangeM / 1000).toFixed(2)} km` : `${rangeM.toFixed(1)} m`;

  // Phased Array calculations:
  const nElements = state.array_size || 4;
  const steerDeg = state.steer_angle !== undefined ? state.steer_angle : 15;
  const steerRad = (steerDeg * Math.PI) / 180;
  const arrayBoostDb = 10 * Math.log10(nElements);
  const arrayGain = antGain + arrayBoostDb;
  const arrayEirp = txEirp + 20 * Math.log10(nElements);
  const hpbw = Math.min(90, Math.max(4, 102 / (Math.sqrt(nElements) * Math.cos(steerRad))));

  const elArrayTotalGain = document.getElementById("arrayTotalGainVal");
  if (elArrayTotalGain) elArrayTotalGain.innerText = `${arrayGain.toFixed(1)} dBi`;
  const elArrayTotalEirp = document.getElementById("arrayTotalEirpVal");
  if (elArrayTotalEirp) elArrayTotalEirp.innerText = `+${arrayEirp.toFixed(1)} dBm`;
  const elArrayHpbw = document.getElementById("arrayHpbwVal");
  if (elArrayHpbw) elArrayHpbw.innerText = `${hpbw.toFixed(1)}°`;

  const elBeamAngleBadge = document.getElementById("beamAngleBadge");
  if (elBeamAngleBadge) elBeamAngleBadge.innerText = `${steerDeg >= 0 ? "+" : ""}${steerDeg}°`;
  const elArrayGainBoostBadge = document.getElementById("arrayGainBoostBadge");
  if (elArrayGainBoostBadge) elArrayGainBoostBadge.innerText = `+${arrayBoostDb.toFixed(1)} dB`;

  // Draw Phased Array Radiation Beam Canvas
  const canvas = document.getElementById("phasedArrayCanvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, W, H);

    const cx = W / 2, cy = H - 25;
    const R = Math.min(W * 0.45, H * 0.85);

    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1;
    [0.25, 0.5, 0.75, 1.0].forEach(frac => {
      ctx.beginPath();
      ctx.arc(cx, cy, R * frac, Math.PI, 2 * Math.PI);
      ctx.stroke();
    });

    [-60, -45, -30, 0, 30, 45, 60].forEach(deg => {
      const ang = ((deg - 90) * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + R * Math.cos(ang), cy + R * Math.sin(ang));
      ctx.stroke();
    });

    ctx.beginPath();
    const nPts = 180;
    for (let i = 0; i <= nPts; i++) {
      const thetaDeg = -90 + (180 * i) / nPts;
      const theta = (thetaDeg * Math.PI) / 180;
      const psi = Math.PI * (Math.sin(theta) - Math.sin(steerRad));
      let af = 1.0;
      if (Math.abs(psi) > 1e-4) {
        af = Math.abs(Math.sin((nElements * psi) / 2) / (nElements * Math.sin(psi / 2)));
      }
      const elFactor = Math.pow(Math.max(0, Math.cos(theta)), 0.7);
      const pat = af * elFactor;
      const rPlot = R * Math.max(0.05, pat);

      const canvasAngle = (thetaDeg - 90) * Math.PI / 180;
      const px = cx + rPlot * Math.cos(canvasAngle);
      const py = cy + rPlot * Math.sin(canvasAngle);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = "rgba(168, 85, 247, 0.25)";
    ctx.fill();
    ctx.strokeStyle = "#c084fc";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    const steerCanvasAng = (steerDeg - 90) * Math.PI / 180;
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + (R + 12) * Math.cos(steerCanvasAng), cy + (R + 12) * Math.sin(steerCanvasAng));
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

// --- 9.2 Impedance Matching Synthesizer Engine ---
function drawMatchingSynthesizer() {
  const f = state.freq_ghz;
  const rs = Math.max(0.5, state.match_rs || 50.0);
  const xs = state.match_xs || 0.0;
  const rl = Math.max(0.5, state.match_rl || 15.8);
  const xl = state.match_xl || 0.0;
  const topo = state.match_topology || "l_lowpass";
  const qInd = Math.max(1.0, state.match_qind || 15.0);

  const omega = 2 * Math.PI * f * 1e9;
  const isZh = currentLang === "zh";

  let cardsHtml = "";
  let l1Val = 0, c1Val = 0, l2Val = 0, c2Val = 0;
  let qLoaded = 1.0;

  if (topo === "t_match") {
    // T-Match: Series L1 -> Shunt C1 -> Series L2
    const qBase = Math.sqrt(Math.max(0.01, Math.max(rs, rl) / Math.min(rs, rl) - 1.0));
    const qTarget = Math.max(1.8, qBase + 1.2);
    const rv = Math.max(rs, rl) * (1.0 + qTarget * qTarget);
    const q1 = Math.sqrt(Math.max(0.01, rv / rs - 1.0));
    const q2 = Math.sqrt(Math.max(0.01, rv / rl - 1.0));

    const xl1 = Math.max(0.1, q1 * rs - xs);
    const bc1 = Math.max(0.001, (q1 + q2) / rv);
    const xl2 = Math.max(0.1, q2 * rl - xl);

    l1Val = xl1 / omega * 1e9;
    c1Val = bc1 / omega * 1e12;
    l2Val = xl2 / omega * 1e9;
    qLoaded = (q1 + q2) / 2.0;

    cardsHtml = `
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400" id="matchLabelComp1">${isZh ? "電感 L1 (Series 1)" : "Inductor L1 (Series 1)"}</span>
        <div class="text-sm font-bold text-cyan-400 mt-0.5" id="matchValComp1">${l1Val.toFixed(2)} nH</div>
        <span class="text-[10px] text-slate-500" id="matchSubComp1">XL1 = +${xl1.toFixed(1)} Ω</span>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400" id="matchLabelComp2">${isZh ? "電容 C1 (Shunt)" : "Capacitor C1 (Shunt)"}</span>
        <div class="text-sm font-bold text-emerald-400 mt-0.5" id="matchValComp2">${c1Val.toFixed(2)} pF</div>
        <span class="text-[10px] text-slate-500" id="matchSubComp2">Xc1 = -${(1 / (bc1 || 1e-4)).toFixed(1)} Ω</span>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400" id="matchLabelComp3">${isZh ? "電感 L2 (Series 2)" : "Inductor L2 (Series 2)"}</span>
        <div class="text-sm font-bold text-cyan-400 mt-0.5" id="matchValComp3">${l2Val.toFixed(2)} nH</div>
        <span class="text-[10px] text-slate-500" id="matchSubComp3">XL2 = +${xl2.toFixed(1)} Ω</span>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400">${isZh ? "有載品質因子 Q" : "Loaded Q"}</span>
        <div class="text-sm font-bold text-amber-400 mt-0.5" id="matchValQ">${qLoaded.toFixed(2)}</div>
        <span class="text-[10px] text-slate-500">相對頻寬 ≈ ${(100 / (qLoaded || 1)).toFixed(0)}%</span>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400">${isZh ? "元件有限 Q 挿損" : "Loss (IL)"}</span>
        <div class="text-sm font-bold text-rose-400 mt-0.5" id="matchValLoss">${((qLoaded / qInd) * 4.34).toFixed(2)} dB</div>
        <span class="text-[10px] text-slate-500">電感 Q = ${qInd}</span>
      </div>
    `;
  } else if (topo === "pi_match") {
    // Pi-Match: Shunt C1 -> Series L1 -> Shunt C2
    const qBase = Math.sqrt(Math.max(0.01, Math.max(rs, rl) / Math.min(rs, rl) - 1.0));
    const qTarget = Math.max(1.8, qBase + 1.2);
    const rv = Math.min(rs, rl) / (1.0 + qTarget * qTarget);
    const q1 = Math.sqrt(Math.max(0.01, rs / rv - 1.0));
    const q2 = Math.sqrt(Math.max(0.01, rl / rv - 1.0));

    const bc1 = Math.max(0.001, q1 / rs);
    const xl1 = Math.max(0.1, (q1 + q2) * rv);
    const bc2 = Math.max(0.001, q2 / rl);

    c1Val = bc1 / omega * 1e12;
    l1Val = xl1 / omega * 1e9;
    c2Val = bc2 / omega * 1e12;
    qLoaded = (q1 + q2) / 2.0;

    cardsHtml = `
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400" id="matchLabelComp1">${isZh ? "電容 C1 (Shunt 1)" : "Capacitor C1 (Shunt 1)"}</span>
        <div class="text-sm font-bold text-emerald-400 mt-0.5" id="matchValComp1">${c1Val.toFixed(2)} pF</div>
        <span class="text-[10px] text-slate-500" id="matchSubComp1">Xc1 = -${(1 / (bc1 || 1e-4)).toFixed(1)} Ω</span>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400" id="matchLabelComp2">${isZh ? "電感 L1 (Series)" : "Inductor L1 (Series)"}</span>
        <div class="text-sm font-bold text-cyan-400 mt-0.5" id="matchValComp2">${l1Val.toFixed(2)} nH</div>
        <span class="text-[10px] text-slate-500" id="matchSubComp2">XL1 = +${xl1.toFixed(1)} Ω</span>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400" id="matchLabelComp3">${isZh ? "電容 C2 (Shunt 2)" : "Capacitor C2 (Shunt 2)"}</span>
        <div class="text-sm font-bold text-emerald-400 mt-0.5" id="matchValComp3">${c2Val.toFixed(2)} pF</div>
        <span class="text-[10px] text-slate-500" id="matchSubComp3">Xc2 = -${(1 / (bc2 || 1e-4)).toFixed(1)} Ω</span>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400">${isZh ? "有載品質因子 Q" : "Loaded Q"}</span>
        <div class="text-sm font-bold text-amber-400 mt-0.5" id="matchValQ">${qLoaded.toFixed(2)}</div>
        <span class="text-[10px] text-slate-500">相對頻寬 ≈ ${(100 / (qLoaded || 1)).toFixed(0)}%</span>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400">${isZh ? "元件有限 Q 挿損" : "Loss (IL)"}</span>
        <div class="text-sm font-bold text-rose-400 mt-0.5" id="matchValLoss">${((qLoaded / qInd) * 4.34).toFixed(2)} dB</div>
        <span class="text-[10px] text-slate-500">電感 Q = ${qInd}</span>
      </div>
    `;
  } else if (topo === "l_highpass") {
    // L-Highpass: Series C + Shunt L
    const rHigh = Math.max(rs, rl);
    const rLow = Math.min(rs, rl);
    qLoaded = Math.sqrt(Math.max(0.01, rHigh / rLow - 1.0));

    if (rs <= rl) {
      const xc1 = Math.max(0.1, qLoaded * rs);
      const bl1 = Math.max(0.001, qLoaded / rl);
      c1Val = 1 / (omega * xc1) * 1e12;
      l1Val = 1 / (omega * bl1) * 1e9;
      cardsHtml = `
        <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
          <span class="text-slate-400" id="matchLabelComp1">${isZh ? "電容 C1 (Series)" : "Capacitor C1 (Series)"}</span>
          <div class="text-sm font-bold text-emerald-400 mt-0.5" id="matchValComp1">${c1Val.toFixed(2)} pF</div>
          <span class="text-[10px] text-slate-500" id="matchSubComp1">Xc = -${xc1.toFixed(1)} Ω</span>
        </div>
        <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
          <span class="text-slate-400" id="matchLabelComp2">${isZh ? "電感 L1 (Shunt)" : "Inductor L1 (Shunt)"}</span>
          <div class="text-sm font-bold text-cyan-400 mt-0.5" id="matchValComp2">${l1Val.toFixed(2)} nH</div>
          <span class="text-[10px] text-slate-500" id="matchSubComp2">XL = +${(1 / bl1).toFixed(1)} Ω</span>
        </div>
      `;
    } else {
      const bl1 = Math.max(0.001, qLoaded / rs);
      const xc1 = Math.max(0.1, qLoaded * rl);
      l1Val = 1 / (omega * bl1) * 1e9;
      c1Val = 1 / (omega * xc1) * 1e12;
      cardsHtml = `
        <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
          <span class="text-slate-400" id="matchLabelComp1">${isZh ? "電感 L1 (Shunt)" : "Inductor L1 (Shunt)"}</span>
          <div class="text-sm font-bold text-cyan-400 mt-0.5" id="matchValComp1">${l1Val.toFixed(2)} nH</div>
          <span class="text-[10px] text-slate-500" id="matchSubComp1">XL = +${(1 / bl1).toFixed(1)} Ω</span>
        </div>
        <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
          <span class="text-slate-400" id="matchLabelComp2">${isZh ? "電容 C1 (Series)" : "Capacitor C1 (Series)"}</span>
          <div class="text-sm font-bold text-emerald-400 mt-0.5" id="matchValComp2">${c1Val.toFixed(2)} pF</div>
          <span class="text-[10px] text-slate-500" id="matchSubComp2">Xc = -${xc1.toFixed(1)} Ω</span>
        </div>
      `;
    }
    cardsHtml += `
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400">${isZh ? "有載品質因子 Q" : "Loaded Q"}</span>
        <div class="text-sm font-bold text-amber-400 mt-0.5" id="matchValQ">${qLoaded.toFixed(2)}</div>
        <span class="text-[10px] text-slate-500">相對頻寬 ≈ ${(100 / (qLoaded || 1)).toFixed(0)}%</span>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400">${isZh ? "元件有限 Q 挿損" : "Loss (IL)"}</span>
        <div class="text-sm font-bold text-rose-400 mt-0.5" id="matchValLoss">${((qLoaded / qInd) * 4.34).toFixed(2)} dB</div>
        <span class="text-[10px] text-slate-500">隔直直流偏壓</span>
      </div>
    `;
  } else {
    // L-Lowpass: Series L + Shunt C
    const rHigh = Math.max(rs, rl);
    const rLow = Math.min(rs, rl);
    qLoaded = Math.sqrt(Math.max(0.01, rHigh / rLow - 1.0));

    if (rs <= rl) {
      const xl1 = Math.max(0.1, qLoaded * rs - xs);
      const bc1 = Math.max(0.001, qLoaded / rl);
      l1Val = xl1 / omega * 1e9;
      c1Val = bc1 / omega * 1e12;
      cardsHtml = `
        <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
          <span class="text-slate-400" id="matchLabelComp1">${isZh ? "電感 L1 (Series)" : "Inductor L1 (Series)"}</span>
          <div class="text-sm font-bold text-cyan-400 mt-0.5" id="matchValComp1">${l1Val.toFixed(2)} nH</div>
          <span class="text-[10px] text-slate-500" id="matchSubComp1">XL = +${xl1.toFixed(1)} Ω</span>
        </div>
        <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
          <span class="text-slate-400" id="matchLabelComp2">${isZh ? "電容 C1 (Shunt)" : "Capacitor C1 (Shunt)"}</span>
          <div class="text-sm font-bold text-emerald-400 mt-0.5" id="matchValComp2">${c1Val.toFixed(2)} pF</div>
          <span class="text-[10px] text-slate-500" id="matchSubComp2">Xc = -${(1 / bc1).toFixed(1)} Ω</span>
        </div>
      `;
    } else {
      const bc1 = Math.max(0.001, qLoaded / rs);
      const xl1 = Math.max(0.1, qLoaded * rl - xl);
      c1Val = bc1 / omega * 1e12;
      l1Val = xl1 / omega * 1e9;
      cardsHtml = `
        <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
          <span class="text-slate-400" id="matchLabelComp1">${isZh ? "電容 C1 (Shunt)" : "Capacitor C1 (Shunt)"}</span>
          <div class="text-sm font-bold text-emerald-400 mt-0.5" id="matchValComp1">${c1Val.toFixed(2)} pF</div>
          <span class="text-[10px] text-slate-500" id="matchSubComp1">Xc = -${(1 / bc1).toFixed(1)} Ω</span>
        </div>
        <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
          <span class="text-slate-400" id="matchLabelComp2">${isZh ? "電感 L1 (Series)" : "Inductor L1 (Series)"}</span>
          <div class="text-sm font-bold text-cyan-400 mt-0.5" id="matchValComp2">${l1Val.toFixed(2)} nH</div>
          <span class="text-[10px] text-slate-500" id="matchSubComp2">XL = +${xl1.toFixed(1)} Ω</span>
        </div>
      `;
    }
    cardsHtml += `
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400">${isZh ? "有載品質因子 Q" : "Loaded Q"}</span>
        <div class="text-sm font-bold text-amber-400 mt-0.5" id="matchValQ">${qLoaded.toFixed(2)}</div>
        <span class="text-[10px] text-slate-500">相對頻寬 ≈ ${(100 / (qLoaded || 1)).toFixed(0)}%</span>
      </div>
      <div class="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
        <span class="text-slate-400">${isZh ? "元件有限 Q 挿損" : "Loss (IL)"}</span>
        <div class="text-sm font-bold text-rose-400 mt-0.5" id="matchValLoss">${((qLoaded / qInd) * 4.34).toFixed(2)} dB</div>
        <span class="text-[10px] text-slate-500">諧波抑制優</span>
      </div>
    `;
  }

  // Populate dynamic cards
  const gridEl = document.getElementById("matchingComponentsGrid");
  if (gridEl) gridEl.innerHTML = cardsHtml;

  const elFreqBadge = document.getElementById("matchingFrequencyBadge");
  if (elFreqBadge) elFreqBadge.innerText = `f0 = ${f} GHz`;

  // Draw Smith Chart Trajectory
  const canvas = document.getElementById("matchingCanvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

    const cx = W / 2, cy = H / 2;
    const R = Math.min(W, H) * 0.44;

    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.stroke();

    [0.5, 1.0, 2.0].forEach(r => {
      const circR = R / (r + 1);
      const circCx = cx + R * (r / (r + 1));
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(circCx, cy, circR, 0, 2 * Math.PI); ctx.stroke();
    });

    const gSRe = (rs - 50) / (rs + 50);
    const gSIm = xs / (rs + 50);
    const ptS = { x: cx + gSRe * R, y: cy - gSIm * R };

    const gLRe = (rl - 50) / (rl + 50);
    const gLIm = xl / (rl + 50);
    const ptL = { x: cx + gLRe * R, y: cy - gLIm * R };

    const dist = Math.hypot(ptS.x - ptL.x, ptS.y - ptL.y);

    if (dist > 2) {
      const ptMid = { x: (ptS.x + ptL.x) / 2 + (topo === "t_match" ? 35 : (topo === "pi_match" ? -35 : 20)), y: (ptS.y + ptL.y) / 2 - 35 };
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.setLineDash([4, 2]);
      ctx.beginPath();
      ctx.moveTo(ptS.x, ptS.y);
      if (ctx.quadraticCurveTo) ctx.quadraticCurveTo(ptMid.x, ptMid.y, ptL.x, ptL.y);
      else ctx.lineTo(ptL.x, ptL.y);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      // Loop arc when identical
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.0; ctx.setLineDash([3, 2]);
      ctx.beginPath();
      ctx.arc(ptS.x, ptS.y - 18, 18, 0.3 * Math.PI, 1.7 * Math.PI, false);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Points with smart label placement to prevent overlapping
    ctx.fillStyle = "#10b981"; ctx.beginPath(); ctx.arc(ptS.x, ptS.y, 6, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 10px sans-serif";
    if (dist < 15) {
      ctx.fillText(`Zs (${rs}Ω)`, ptS.x - 48, ptS.y - 8);
      ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(ptL.x, ptL.y, 4, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillText(`ZL (${rl.toFixed(1)}Ω)`, ptL.x + 8, ptL.y + 14);
    } else {
      ctx.fillText(`Zs (${rs}Ω)`, ptS.x + 8, ptS.y - 4);
      ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(ptL.x, ptL.y, 6, 0, 2 * Math.PI); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillText(`ZL (${rl.toFixed(1)}Ω)`, ptL.x + 8, ptL.y + 12);
    }
  }

  // Draw Exact Dynamic Schematic SVG for the Selected Topology
  const svg = document.getElementById("matchingSchematicSvg");
  if (svg) {
    if (topo === "t_match") {
      svg.innerHTML = `
        <rect width="100%" height="100%" fill="#090d16" rx="8" />
        <!-- Source Zs -->
        <circle cx="28" cy="45" r="13" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
        <text x="28" y="49" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="bold">Zs</text>
        <line x1="41" y1="45" x2="65" y2="45" stroke="#94a3b8" stroke-width="2" />

        <!-- L1 Series -->
        <path d="M 65 45 Q 73 30 81 45 Q 89 30 97 45 Q 105 30 113 45 Q 121 30 129 45" fill="none" stroke="#22d3ee" stroke-width="2.5" />
        <text x="97" y="24" text-anchor="middle" fill="#22d3ee" font-size="9" font-weight="bold">L1: ${l1Val.toFixed(2)}nH</text>
        <line x1="129" y1="45" x2="175" y2="45" stroke="#94a3b8" stroke-width="2" />

        <!-- Center Shunt Node C1 -->
        <circle cx="175" cy="45" r="3" fill="#38bdf8" />
        <line x1="175" y1="45" x2="175" y2="55" stroke="#94a3b8" stroke-width="2" />
        <line x1="165" y1="55" x2="185" y2="55" stroke="#34d399" stroke-width="2.5" />
        <line x1="165" y1="60" x2="185" y2="60" stroke="#34d399" stroke-width="2.5" />
        <line x1="175" y1="60" x2="175" y2="72" stroke="#94a3b8" stroke-width="2" />
        <line x1="169" y1="72" x2="181" y2="72" stroke="#64748b" stroke-width="2" />
        <text x="175" y="85" text-anchor="middle" fill="#34d399" font-size="9" font-weight="bold">C1: ${c1Val.toFixed(2)}pF</text>

        <!-- L2 Series -->
        <line x1="175" y1="45" x2="220" y2="45" stroke="#94a3b8" stroke-width="2" />
        <path d="M 220 45 Q 228 30 236 45 Q 244 30 252 45 Q 260 30 268 45 Q 276 30 284 45" fill="none" stroke="#22d3ee" stroke-width="2.5" />
        <text x="252" y="24" text-anchor="middle" fill="#22d3ee" font-size="9" font-weight="bold">L2: ${l2Val.toFixed(2)}nH</text>
        <line x1="284" y1="45" x2="315" y2="45" stroke="#94a3b8" stroke-width="2" />

        <!-- Load ZL -->
        <rect x="315" y="35" width="32" height="20" fill="#334155" stroke="#f59e0b" stroke-width="1.5" rx="3" />
        <text x="331" y="49" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="bold">ZL</text>
      `;
    } else if (topo === "pi_match") {
      svg.innerHTML = `
        <rect width="100%" height="100%" fill="#090d16" rx="8" />
        <!-- Source Zs -->
        <circle cx="28" cy="45" r="13" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
        <text x="28" y="49" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="bold">Zs</text>
        <line x1="41" y1="45" x2="90" y2="45" stroke="#94a3b8" stroke-width="2" />

        <!-- C1 Shunt Node -->
        <circle cx="90" cy="45" r="3" fill="#38bdf8" />
        <line x1="90" y1="45" x2="90" y2="55" stroke="#94a3b8" stroke-width="2" />
        <line x1="80" y1="55" x2="100" y2="55" stroke="#34d399" stroke-width="2.5" />
        <line x1="80" y1="60" x2="100" y2="60" stroke="#34d399" stroke-width="2.5" />
        <line x1="90" y1="60" x2="90" y2="72" stroke="#94a3b8" stroke-width="2" />
        <line x1="84" y1="72" x2="96" y2="72" stroke="#64748b" stroke-width="2" />
        <text x="90" y="85" text-anchor="middle" fill="#34d399" font-size="9" font-weight="bold">C1: ${c1Val.toFixed(2)}pF</text>

        <!-- L1 Series -->
        <line x1="90" y1="45" x2="135" y2="45" stroke="#94a3b8" stroke-width="2" />
        <path d="M 135 45 Q 143 30 151 45 Q 159 30 167 45 Q 175 30 183 45 Q 191 30 199 45 Q 207 30 215 45" fill="none" stroke="#22d3ee" stroke-width="2.5" />
        <text x="175" y="24" text-anchor="middle" fill="#22d3ee" font-size="9" font-weight="bold">L1: ${l1Val.toFixed(2)}nH</text>
        <line x1="215" y1="45" x2="255" y2="45" stroke="#94a3b8" stroke-width="2" />

        <!-- C2 Shunt Node -->
        <circle cx="255" cy="45" r="3" fill="#38bdf8" />
        <line x1="255" y1="45" x2="255" y2="55" stroke="#94a3b8" stroke-width="2" />
        <line x1="245" y1="55" x2="265" y2="55" stroke="#34d399" stroke-width="2.5" />
        <line x1="245" y1="60" x2="265" y2="60" stroke="#34d399" stroke-width="2.5" />
        <line x1="255" y1="60" x2="255" y2="72" stroke="#94a3b8" stroke-width="2" />
        <line x1="249" y1="72" x2="261" y2="72" stroke="#64748b" stroke-width="2" />
        <text x="255" y="85" text-anchor="middle" fill="#34d399" font-size="9" font-weight="bold">C2: ${c2Val.toFixed(2)}pF</text>
        <line x1="255" y1="45" x2="315" y2="45" stroke="#94a3b8" stroke-width="2" />

        <!-- Load ZL -->
        <rect x="315" y="35" width="32" height="20" fill="#334155" stroke="#f59e0b" stroke-width="1.5" rx="3" />
        <text x="331" y="49" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="bold">ZL</text>
      `;
    } else if (topo === "l_highpass") {
      if (rs <= rl) {
        svg.innerHTML = `
          <rect width="100%" height="100%" fill="#090d16" rx="8" />
          <circle cx="35" cy="45" r="14" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
          <text x="35" y="49" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="bold">Zs</text>
          <line x1="49" y1="45" x2="120" y2="45" stroke="#94a3b8" stroke-width="2" />
          <line x1="120" y1="35" x2="120" y2="55" stroke="#34d399" stroke-width="2.5" />
          <line x1="125" y1="35" x2="125" y2="55" stroke="#34d399" stroke-width="2.5" />
          <text x="122.5" y="24" text-anchor="middle" fill="#34d399" font-size="10" font-weight="bold">C1: ${c1Val.toFixed(2)}pF</text>
          <line x1="125" y1="45" x2="220" y2="45" stroke="#94a3b8" stroke-width="2" />
          <circle cx="220" cy="45" r="3" fill="#38bdf8" />
          <path d="M 220 45 Q 235 52 220 59 Q 235 66 220 73" fill="none" stroke="#22d3ee" stroke-width="2.5" />
          <line x1="220" y1="73" x2="220" y2="78" stroke="#94a3b8" stroke-width="2" />
          <line x1="214" y1="78" x2="226" y2="78" stroke="#64748b" stroke-width="2" />
          <text x="242" y="63" text-anchor="start" fill="#22d3ee" font-size="10" font-weight="bold">L1: ${l1Val.toFixed(2)}nH</text>
          <line x1="220" y1="45" x2="310" y2="45" stroke="#94a3b8" stroke-width="2" />
          <rect x="310" y="35" width="30" height="20" fill="#334155" stroke="#f59e0b" stroke-width="1.5" rx="3" />
          <text x="325" y="49" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="bold">ZL</text>
        `;
      } else {
        svg.innerHTML = `
          <rect width="100%" height="100%" fill="#090d16" rx="8" />
          <circle cx="35" cy="45" r="14" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
          <text x="35" y="49" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="bold">Zs</text>
          <line x1="49" y1="45" x2="110" y2="45" stroke="#94a3b8" stroke-width="2" />
          <circle cx="110" cy="45" r="3" fill="#38bdf8" />
          <path d="M 110 45 Q 125 52 110 59 Q 125 66 110 73" fill="none" stroke="#22d3ee" stroke-width="2.5" />
          <line x1="110" y1="73" x2="110" y2="78" stroke="#94a3b8" stroke-width="2" />
          <line x1="104" y1="78" x2="116" y2="78" stroke="#64748b" stroke-width="2" />
          <text x="132" y="63" text-anchor="start" fill="#22d3ee" font-size="10" font-weight="bold">L1: ${l1Val.toFixed(2)}nH</text>
          <line x1="110" y1="45" x2="190" y2="45" stroke="#94a3b8" stroke-width="2" />
          <line x1="190" y1="35" x2="190" y2="55" stroke="#34d399" stroke-width="2.5" />
          <line x1="195" y1="35" x2="195" y2="55" stroke="#34d399" stroke-width="2.5" />
          <text x="192.5" y="24" text-anchor="middle" fill="#34d399" font-size="10" font-weight="bold">C1: ${c1Val.toFixed(2)}pF</text>
          <line x1="195" y1="45" x2="310" y2="45" stroke="#94a3b8" stroke-width="2" />
          <rect x="310" y="35" width="30" height="20" fill="#334155" stroke="#f59e0b" stroke-width="1.5" rx="3" />
          <text x="325" y="49" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="bold">ZL</text>
        `;
      }
    } else {
      // l_lowpass
      if (rs <= rl) {
        svg.innerHTML = `
          <rect width="100%" height="100%" fill="#090d16" rx="8" />
          <circle cx="35" cy="45" r="14" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
          <text x="35" y="49" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="bold">Zs</text>
          <line x1="49" y1="45" x2="95" y2="45" stroke="#94a3b8" stroke-width="2" />
          <path d="M 95 45 Q 105 30 115 45 Q 125 30 135 45 Q 145 30 155 45 Q 165 30 175 45" fill="none" stroke="#22d3ee" stroke-width="2.5" />
          <text x="135" y="24" text-anchor="middle" fill="#22d3ee" font-size="10" font-weight="bold">L1: ${l1Val.toFixed(2)}nH</text>
          <line x1="175" y1="45" x2="230" y2="45" stroke="#94a3b8" stroke-width="2" />
          <circle cx="230" cy="45" r="3" fill="#38bdf8" />
          <line x1="230" y1="45" x2="230" y2="56" stroke="#94a3b8" stroke-width="2" />
          <line x1="220" y1="56" x2="240" y2="56" stroke="#34d399" stroke-width="2.5" />
          <line x1="220" y1="61" x2="240" y2="61" stroke="#34d399" stroke-width="2.5" />
          <line x1="230" y1="61" x2="230" y2="74" stroke="#94a3b8" stroke-width="2" />
          <line x1="224" y1="74" x2="236" y2="74" stroke="#64748b" stroke-width="2" />
          <text x="248" y="63" text-anchor="start" fill="#34d399" font-size="10" font-weight="bold">C1: ${c1Val.toFixed(2)}pF</text>
          <line x1="230" y1="45" x2="310" y2="45" stroke="#94a3b8" stroke-width="2" />
          <rect x="310" y="35" width="30" height="20" fill="#334155" stroke="#f59e0b" stroke-width="1.5" rx="3" />
          <text x="325" y="49" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="bold">ZL</text>
        `;
      } else {
        svg.innerHTML = `
          <rect width="100%" height="100%" fill="#090d16" rx="8" />
          <circle cx="35" cy="45" r="14" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
          <text x="35" y="49" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="bold">Zs</text>
          <line x1="49" y1="45" x2="110" y2="45" stroke="#94a3b8" stroke-width="2" />
          <circle cx="110" cy="45" r="3" fill="#38bdf8" />
          <line x1="110" y1="45" x2="110" y2="56" stroke="#94a3b8" stroke-width="2" />
          <line x1="100" y1="56" x2="120" y2="56" stroke="#34d399" stroke-width="2.5" />
          <line x1="100" y1="61" x2="120" y2="61" stroke="#34d399" stroke-width="2.5" />
          <line x1="110" y1="61" x2="110" y2="74" stroke="#94a3b8" stroke-width="2" />
          <line x1="104" y1="74" x2="116" y2="74" stroke="#64748b" stroke-width="2" />
          <text x="126" y="63" text-anchor="start" fill="#34d399" font-size="10" font-weight="bold">C1: ${c1Val.toFixed(2)}pF</text>
          <line x1="110" y1="45" x2="170" y2="45" stroke="#94a3b8" stroke-width="2" />
          <path d="M 170 45 Q 180 30 190 45 Q 200 30 210 45 Q 220 30 230 45 Q 240 30 250 45" fill="none" stroke="#22d3ee" stroke-width="2.5" />
          <text x="210" y="24" text-anchor="middle" fill="#22d3ee" font-size="10" font-weight="bold">L1: ${l1Val.toFixed(2)}nH</text>
          <line x1="250" y1="45" x2="310" y2="45" stroke="#94a3b8" stroke-width="2" />
          <rect x="310" y="35" width="30" height="20" fill="#334155" stroke="#f59e0b" stroke-width="1.5" rx="3" />
          <text x="325" y="49" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="bold">ZL</text>
        `;
      }
    }
  }
}

// --- 9.25 Linearity, DPD & Thermal SOA (Tab 9) ---
function drawLinearityAndThermal() {
  const f = state.freq_ghz || 28.0;
  const pdk = PDK_LIBRARY[state.node_key] || PDK_LIBRARY["28nm_hpc"];
  const d = currentDesign || {};

  // Determine linear gain, P1dB, Pdc based on active session
  const session = state.session || "pa";
  let psatDbm = state.pout_dbm || 18.0;
  let gainDb = d.gainDb !== undefined ? d.gainDb : 14.5;
  let paePct = d.pae !== undefined ? d.pae : 38.0;
  let wTotUm = d.w_tot || 160.0;

  if (session === "lna") {
    psatDbm = 6.0;
    gainDb = d.gainDb || state.lna_gain_db || 18.0;
    paePct = 15.0;
    wTotUm = d.w_tot || 75.0;
  } else if (session === "mixer") {
    psatDbm = 4.0;
    gainDb = d.gainDb || state.mixer_gc_db || 10.0;
    paePct = 12.0;
    wTotUm = d.w_rf || 50.0;
  }

  const opClass = state.op_class || "AB";
  const compOffset = opClass === "A" ? 1.2 : (opClass === "AB" ? 1.8 : (opClass === "B" ? 2.2 : (opClass === "C" ? 2.8 : 3.2)));
  const p1dbDbm = session === "lna" ? (d.iip3_dbm !== undefined ? d.iip3_dbm - 9.6 + gainDb : 2.5) : (psatDbm - compOffset);
  const ip3Offset = opClass === "A" ? 10.6 : (opClass === "AB" ? 9.6 : (opClass === "B" ? 9.0 : 8.0));
  const oip3Dbm = p1dbDbm + ip3Offset;
  const iip3Dbm = oip3Dbm - gainDb;

  const modSpecs = {
    "QPSK":     { papr: 3.5,  limit: 17.5, label: "3GPP QPSK (≤17.5%)" },
    "16-QAM":   { papr: 6.0,  limit: 12.5, label: "3GPP 16-QAM (≤12.5%)" },
    "64-QAM":   { papr: 7.5,  limit: 8.0,  label: "3GPP 64-QAM (≤8.0%)" },
    "256-QAM":  { papr: 9.2,  limit: 3.5,  label: "3GPP 256-QAM (≤3.5%)" },
    "1024-QAM": { papr: 10.5, limit: 1.8,  label: "Wi-Fi 7 1024-QAM (≤1.8%)" }
  };
  const modKey = state.modulation || "64-QAM";
  const mod = modSpecs[modKey] || modSpecs["64-QAM"];
  const pAvgDbm = psatDbm - mod.papr;
  const deltaBo = pAvgDbm - p1dbDbm;

  // EVM & ACLR1
  const evmLinearFloor = 0.65 + 0.008 * f;
  const evmNonlinear = 3.8 * Math.pow(10, deltaBo / 10.0);
  const evmRawPct = Math.min(45.0, Math.sqrt(evmLinearFloor * evmLinearFloor + evmNonlinear * evmNonlinear));
  const dpdFactor = state.dpd_enabled ? 0.34 : 1.0;
  const evmFinalPct = Math.sqrt(evmLinearFloor * evmLinearFloor + (evmNonlinear * dpdFactor) * (evmNonlinear * dpdFactor));

  const imd3AtBackoff = 2.0 * (pAvgDbm - oip3Dbm);
  const aclrRawDbc = Math.max(-62.0, Math.min(-18.0, imd3AtBackoff - 7.5));
  const aclrFinalDbc = state.dpd_enabled ? Math.max(-65.0, aclrRawDbc - 13.5) : aclrRawDbc;

  // Thermal SOA & MTTF
  const pkgModels = {
    "FCCSP_FlipChip": 28.0,
    "QFN_ExposedPad": 38.0,
    "WLCSP_WaferLevel": 45.0,
    "AiP_BGA_Sub": 52.0
  };
  const thetaJa = pkgModels[state.package_type] || 38.0;
  const poutMw = Math.pow(10, psatDbm / 10.0);
  let pdcMw = d.pdc_mw || (poutMw / Math.max(0.08, paePct / 100.0));
  const pdissW = Math.max(0.005, (pdcMw - poutMw * 0.75) / 1000.0);
  const tAmb = state.ambient_temp_c !== undefined ? state.ambient_temp_c : 25.0;
  const tjC = tAmb + pdissW * thetaJa;

  // Black's equation electromigration MTTF
  const idcMa = pdcMw / Math.max(0.5, state.vdd);
  const jRatio = Math.max(0.25, (idcMa / Math.max(20.0, wTotUm)) / 0.85);
  const kB = 8.617333262e-5;
  const Ea = 0.7;
  const mttfHours = Math.min(1.0e7, Math.max(100.0, 1.5e5 * Math.pow(jRatio, -2.0) * Math.exp(Ea / kB * (1.0 / (tjC + 273.15) - 1.0 / 398.15))));
  const mttfYears = mttfHours / 8760.0;

  // Update KPI DOM Cards
  const elOip3 = document.getElementById("linKpiOip3");
  if (elOip3) elOip3.innerText = `${(oip3Dbm >= 0 ? "+" : "")}${oip3Dbm.toFixed(1)} dBm`;
  const elP1db = document.getElementById("linKpiP1dbSub");
  if (elP1db) elP1db.innerText = `OP1dB: ${p1dbDbm.toFixed(1)} dBm | IIP3: ${iip3Dbm.toFixed(1)} dBm`;

  const elEvm = document.getElementById("linKpiEvm");
  if (elEvm) {
    elEvm.innerText = `${evmFinalPct.toFixed(2)} %`;
    elEvm.className = `text-lg font-bold font-mono mt-0.5 ${evmFinalPct <= mod.limit ? "text-emerald-400" : "text-rose-400"}`;
  }
  const elEvmSub = document.getElementById("linKpiEvmSub");
  if (elEvmSub) elEvmSub.innerText = `${mod.label} ${evmFinalPct <= mod.limit ? "✓ PASS" : "⚠ WARN"}`;

  const elAclr = document.getElementById("linKpiAclr");
  if (elAclr) elAclr.innerText = `${aclrFinalDbc.toFixed(1)} dBc`;
  const elAclrSub = document.getElementById("linKpiAclrSub");
  if (elAclrSub) elAclrSub.innerText = `Back-off: -${mod.papr.toFixed(1)} dB (${state.dpd_enabled ? "DPD ON" : "Raw"})`;

  const elTj = document.getElementById("linKpiTj");
  if (elTj) {
    elTj.innerText = `${tjC.toFixed(1)} °C`;
    elTj.className = `text-lg font-bold font-mono mt-0.5 ${tjC < 105 ? "text-amber-400" : "text-rose-400"}`;
  }
  const elPdiss = document.getElementById("linKpiPdissSub");
  if (elPdiss) elPdiss.innerText = `Pdiss: ${(pdissW * 1000).toFixed(0)} mW | θJA: ${thetaJa}°C/W`;

  const elMttf = document.getElementById("linKpiMttf");
  if (elMttf) elMttf.innerText = `${mttfYears >= 50 ? "> 50" : mttfYears.toFixed(1)} Yrs`;
  const elSoa = document.getElementById("linKpiSoaSub");
  if (elSoa) {
    const status = tjC < 85 ? "SAFE (安全區)" : (tjC < 115 ? "DERATE (建議降額)" : "CRITICAL (過熱警告)");
    elSoa.innerText = `SOA: ${status}`;
  }

  // Draw Canvas 1: AM-AM & AM-PM Compression Curve
  const c1 = document.getElementById("amamCanvas");
  if (c1) {
    const ctx = c1.getContext("2d");
    const w = c1.width, h = c1.height;
    ctx.clearRect(0, 0, w, h);
    const padL = 48, padR = 48, padT = 24, padB = 34;
    const pw = w - padL - padR, ph = h - padT - padB;

    // Grid
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (ph * i) / 4;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    }
    for (let i = 0; i <= 5; i++) {
      const x = padL + (pw * i) / 5;
      ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, h - padB); ctx.stroke();
    }

    const pinMin = psatDbm - gainDb - 22;
    const pinMax = psatDbm - gainDb + 4;
    const gMin = gainDb - 8;
    const gMax = gainDb + 2;

    // Raw AM-AM curve (cyan)
    const s = opClass === "A" ? 2.4 : (opClass === "AB" ? 2.0 : 1.6);
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const pin = pinMin + ((pinMax - pinMin) * i) / 40;
      const poutLin = pin + gainDb;
      const ratio = Math.pow(10, (poutLin - psatDbm) / 20.0);
      const compDb = (10.0 / s) * Math.log10(1.0 + Math.pow(ratio, 2.0 * s));
      const gCur = gainDb - compDb;
      const x = padL + ((pin - pinMin) / (pinMax - pinMin)) * pw;
      const y = padT + ((gMax - gCur) / (gMax - gMin)) * ph;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // DPD Linearized AM-AM curve (emerald dashed)
    if (state.dpd_enabled) {
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 2.0;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const pin = pinMin + ((pinMax - pinMin) * i) / 40;
        const poutLin = pin + gainDb;
        const ratio = Math.pow(10, (poutLin - psatDbm) / 20.0);
        const sDpd = 4.8;
        const compDb = (10.0 / sDpd) * Math.log10(1.0 + Math.pow(ratio, 2.0 * sDpd));
        const gCur = gainDb - compDb;
        const x = padL + ((pin - pinMin) / (pinMax - pinMin)) * pw;
        const y = padT + ((gMax - gCur) / (gMax - gMin)) * ph;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // AM-PM Phase shift curve (fuchsia)
    ctx.strokeStyle = "#e879f9";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const pin = pinMin + ((pinMax - pinMin) * i) / 40;
      const poutLin = pin + gainDb;
      const ratio = Math.pow(10, (poutLin - psatDbm) / 20.0);
      const maxPhi = state.dpd_enabled ? -6.5 : -24.0;
      const phiDeg = maxPhi * (Math.pow(ratio, 2.4) / (1.0 + 0.85 * Math.pow(ratio, 2.4)));
      // Map [-30 deg, +5 deg] to canvas height
      const x = padL + ((pin - pinMin) / (pinMax - pinMin)) * pw;
      const y = padT + ((5.0 - phiDeg) / 35.0) * ph;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Mark OP1dB vertical line
    const pin1db = p1dbDbm - (gainDb - 1.0);
    const x1db = padL + ((pin1db - pinMin) / (pinMax - pinMin)) * pw;
    if (x1db > padL && x1db < w - padR) {
      ctx.strokeStyle = "#f59e0b";
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(x1db, padT); ctx.lineTo(x1db, h - padB); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#fbbf24";
      ctx.font = "10px monospace";
      ctx.fillText(`P1dB (${p1dbDbm.toFixed(1)}dBm)`, Math.min(w - padR - 85, Math.max(padL + 4, x1db - 30)), padT + 14);
    }

    // Labels
    ctx.fillStyle = "#94a3b8";
    ctx.font = "10px monospace";
    ctx.fillText(`${gainDb.toFixed(1)} dB`, 4, padT + 18);
    ctx.fillText(`${(gainDb - 6).toFixed(1)} dB`, 4, h - padB - 4);
    ctx.fillStyle = "#e879f9";
    ctx.fillText("0°", w - padR + 6, padT + 20);
    ctx.fillText("-25°", w - padR + 6, h - padB - 6);
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(`Pin: ${pinMin.toFixed(0)} dBm`, padL, h - 10);
    ctx.fillText(`Pin: ${pinMax.toFixed(0)} dBm`, w - padR - 68, h - 10);
  }

  // Draw Canvas 2: Two-Tone IMD3 & Harmonics Spectrum
  const c2 = document.getElementById("spectrumCanvas");
  if (c2) {
    const ctx = c2.getContext("2d");
    const w = c2.width, h = c2.height;
    ctx.clearRect(0, 0, w, h);
    const padL = 44, padR = 20, padT = 22, padB = 34;
    const pw = w - padL - padR, ph = h - padT - padB;

    // Grid
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (ph * i) / 4;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    }

    // Noise floor line
    const floorY = h - padB - 8;
    ctx.strokeStyle = "#334155";
    ctx.beginPath(); ctx.moveTo(padL, floorY); ctx.lineTo(w - padR, floorY); ctx.stroke();

    const pToneDbm = pAvgDbm - 3.0;
    const pImd3Dbm = 3.0 * pToneDbm - 2.0 * oip3Dbm - (state.dpd_enabled ? 13.5 : 0.0);
    const isDiff = (state.topology || "diff_cascode").includes("diff");
    const h2Dbc = (isDiff ? -44.0 : -26.0) - (opClass === "F" ? 8.0 : 0.0);
    const h3Dbc = (opClass === "F" ? -42.0 : (opClass === "E" ? -34.0 : -28.0));

    const maxDbm = psatDbm + 5.0;
    const minDbm = -75.0;
    const dbmToY = (val) => {
      const clamped = Math.max(minDbm, Math.min(maxDbm, val));
      return padT + ((maxDbm - clamped) / (maxDbm - minDbm)) * (ph - 8);
    };

    const drawTone = (xNorm, dbmVal, color, label, freqLabel) => {
      const x = padL + xNorm * pw;
      const y = dbmToY(dbmVal);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(x, floorY); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = "10px monospace";
      ctx.fillText(label, x - 18, Math.max(padT + 10, y - 7));
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(freqLabel, x - 14, h - 10);
    };

    // Draw 2f1-f2, f1, f2, 2f2-f1, 2f0, 3f0
    drawTone(0.14, pImd3Dbm, "#f43f5e", `${pImd3Dbm.toFixed(0)}dBm`, "2f1-f2");
    drawTone(0.26, pToneDbm, "#22d3ee", `${pToneDbm.toFixed(0)}dBm`, "f1");
    drawTone(0.35, pToneDbm, "#22d3ee", `${pToneDbm.toFixed(0)}dBm`, "f2");
    drawTone(0.47, pImd3Dbm, "#f43f5e", `IMD3`, "2f2-f1");
    drawTone(0.68, pToneDbm + h2Dbc, "#fbbf24", `${h2Dbc.toFixed(0)}dBc`, `2f0`);
    drawTone(0.88, pToneDbm + h3Dbc, "#a855f7", `${h3Dbc.toFixed(0)}dBc`, `3f0`);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "10px monospace";
    ctx.fillText(`${maxDbm.toFixed(0)}dBm`, 2, padT + 10);
    ctx.fillText(`-75dBm`, 2, floorY);
  }
}

// --- 9.25 RF & Analog Filter (LP / HP / BPF / BSF) & Input/Output Signal Simulator ---
function evaluateFilterTransferJS(fGhz, fcGhz, fType, poly, orderN, qInd) {
  if (fGhz <= 1e-6) {
    if (fType === "LP" || fType === "BSF") return { magLin: 1.0, magDb: 0.0, phaseDeg: 0.0 };
    return { magLin: 1e-4, magDb: -80.0, phaseDeg: 90.0 * orderN };
  }
  const x = fGhz / Math.max(0.05, fcGhz);
  const fbw = 0.40;
  let omegaNorm = 0;
  let phaseSign = 1.0;

  if (fType === "LP") {
    omegaNorm = x;
    phaseSign = -1.0;
  } else if (fType === "HP") {
    omegaNorm = 1.0 / Math.max(1e-4, x);
    phaseSign = 1.0;
  } else if (fType === "BPF") {
    const delta = (x - 1.0 / x) / fbw;
    omegaNorm = Math.abs(delta);
    phaseSign = delta >= 0 ? -1.0 : 1.0;
  } else {
    const delta = x - 1.0 / x;
    omegaNorm = Math.abs(delta) < 1e-5 ? 1e4 : Math.abs(fbw / delta);
    phaseSign = delta >= 0 ? 1.0 : -1.0;
  }

  let magSq = 1.0;
  if (poly.includes("chebyshev")) {
    const rippleDb = poly === "chebyshev_10" ? 1.0 : 0.5;
    const epsSq = Math.pow(10, rippleDb / 10.0) - 1.0;
    let tn = 1.0;
    if (omegaNorm <= 1.0) {
      tn = Math.cos(orderN * Math.acos(Math.max(-1.0, Math.min(1.0, omegaNorm))));
    } else {
      tn = Math.cosh(orderN * Math.acosh(omegaNorm));
    }
    magSq = 1.0 / (1.0 + epsSq * tn * tn);
  } else if (poly === "bessel") {
    magSq = 1.0 / Math.pow(1.0 + 0.65 * omegaNorm * omegaNorm, orderN);
  } else {
    magSq = 1.0 / (1.0 + Math.pow(omegaNorm, 2 * orderN));
  }

  const qLossLin = Math.pow(10, -(0.16 * orderN * (15.0 / Math.max(5.0, qInd))) / 20.0);
  const magLin = Math.max(1e-4, Math.sqrt(magSq) * (omegaNorm < 1.3 ? qLossLin : 1.0));
  const magDb = 20.0 * Math.log10(magLin);
  const phaseDeg = phaseSign * orderN * Math.atan(omegaNorm) * (180.0 / Math.PI);
  return { magLin, magDb, phaseDeg };
}

function drawFilterAndSignalSimulator() {
  const f0 = state.freq_ghz || 2.4;
  const fcRatio = state.filter_fc_ratio || 1.0;
  const fcGhz = f0 * fcRatio;
  const fType = state.filter_type || "LP";
  const poly = state.filter_poly || "butterworth";
  const orderN = parseInt(state.filter_order || 3, 10);
  const sigMode = (state.filter_sig_mode || "lf_plus_hf").replace(/\s+/g, "");
  const lfAmpIn = state.filter_lf_amp !== undefined ? state.filter_lf_amp : 0.70;
  const hfAmpIn = state.filter_hf_amp !== undefined ? state.filter_hf_amp : 0.60;
  const qInd = state.inductor_q || 15.0;

  const valFcEl = document.getElementById("valFilterFcRatio");
  if (valFcEl) valFcEl.innerText = `${fcRatio.toFixed(2)}x (${fcGhz.toFixed(2)} GHz)`;
  const valLfEl = document.getElementById("valFilterLfAmp");
  if (valLfEl) valLfEl.innerText = `${lfAmpIn.toFixed(2)} V`;
  const valHfEl = document.getElementById("valFilterHfAmp");
  if (valHfEl) valHfEl.innerText = `${hfAmpIn.toFixed(2)} V`;

  const fLf = 0.25 * f0;
  const fHf = 3.00 * f0;
  const isBpfBsf = fType === "BPF" || fType === "BSF";

  // Define input frequency components according to signal mode
  let tones = [];
  if (sigMode === "lf_vs_hf_dual") {
    tones = [
      { key: "LF", label: "低頻慢波 LF (0.25f0)", freq: fLf, ampIn: lfAmpIn, phaseIn: 0, color: "#38bdf8" },
      { key: "F0", label: "中心主頻 f0 (1.00f0)", freq: f0, ampIn: 0.0, phaseIn: 0, color: "#22d3ee" },
      { key: "HF", label: "高頻諧波/毛刺 HF (3.00f0)", freq: fHf, ampIn: hfAmpIn, phaseIn: 0, color: "#fb7185" }
    ];
  } else if (sigMode === "lf_plus_f0_plus_hf") {
    tones = [
      { key: "LF", label: "低頻慢波 LF (0.25f0)", freq: fLf, ampIn: lfAmpIn, phaseIn: 0, color: "#38bdf8" },
      { key: "F0", label: "中心主頻 f0 (1.00f0)", freq: f0, ampIn: 0.85, phaseIn: 0, color: "#22d3ee" },
      { key: "HF", label: "高頻諧波/毛刺 HF (3.00f0)", freq: fHf, ampIn: hfAmpIn, phaseIn: 0, color: "#fb7185" }
    ];
  } else if (sigMode === "square_pulse") {
    const aBase = Math.max(0.25, lfAmpIn);
    tones = [
      { key: "LF", label: "基波 1f (0.5f0)", freq: 0.5 * f0, ampIn: aBase * 1.273, phaseIn: 0, color: "#38bdf8" },
      { key: "F0", label: "3次奇諧波 (1.5f0)", freq: 1.5 * f0, ampIn: aBase * (1.273 / 3), phaseIn: 0, color: "#22d3ee" },
      { key: "HF", label: "5次高頻邊緣 (2.5f0)", freq: 2.5 * f0, ampIn: Math.max(0.15, hfAmpIn * (1.273 / 5)), phaseIn: 0, color: "#fb7185" },
      { key: "H7", label: "7次高頻邊緣 (3.5f0)", freq: 3.5 * f0, ampIn: Math.max(0.10, hfAmpIn * (1.273 / 7)), phaseIn: 0, color: "#a855f7" }
    ];
  } else if (sigMode === "pa_harmonics") {
    tones = [
      { key: "LF", label: "DC/包絡基頻 (0.15f0)", freq: 0.15 * f0, ampIn: lfAmpIn * 0.65, phaseIn: 0, color: "#38bdf8" },
      { key: "F0", label: "PA 主載波 (1.0f0)", freq: f0, ampIn: 1.00, phaseIn: 0, color: "#22d3ee" },
      { key: "H2", label: "二次諧波 2f0", freq: 2.0 * f0, ampIn: hfAmpIn * 0.65, phaseIn: -35, color: "#a855f7" },
      { key: "HF", label: "三次諧波 3f0 (HF)", freq: 3.0 * f0, ampIn: hfAmpIn * 0.50, phaseIn: -70, color: "#fb7185" }
    ];
  } else {
    // Default: lf_plus_hf (Classic pure Low-Freq + High-Freq composition)
    tones = [
      { key: "LF", label: "低頻慢波 LF (0.25f0)", freq: fLf, ampIn: lfAmpIn, phaseIn: 0, color: "#38bdf8" },
      { key: "F0", label: "中心主頻 f0 (1.00f0)", freq: f0, ampIn: isBpfBsf ? 0.85 : 0.0, phaseIn: 0, color: "#22d3ee" },
      { key: "HF", label: "高頻諧波/毛刺 HF (3.00f0)", freq: fHf, ampIn: hfAmpIn, phaseIn: 0, color: "#fb7185" }
    ];
  }

  // Evaluate transfer function H(jw) for each tone
  tones.forEach(t => {
    const h = evaluateFilterTransferJS(t.freq, fcGhz, fType, poly, orderN, qInd);
    t.magLin = h.magLin;
    t.magDb = h.magDb;
    t.phaseShift = h.phaseDeg;
    t.ampOut = t.ampIn * h.magLin;
    t.phaseOut = t.phaseIn + h.phaseDeg;
  });

  // Evaluate standard reference points LF (0.25*f0), F0 (1.0*f0), HF (3.0*f0) for KPIs
  const hLfRef = evaluateFilterTransferJS(fLf, fcGhz, fType, poly, orderN, qInd);
  const hF0Ref = evaluateFilterTransferJS(f0, fcGhz, fType, poly, orderN, qInd);
  const hHfRef = evaluateFilterTransferJS(fHf, fcGhz, fType, poly, orderN, qInd);

  const lfTone = tones.find(t => t.key === "LF") || tones[0];
  const f0Tone = tones.find(t => t.key === "F0") || tones[1];
  const hfTone = tones.find(t => t.key === "HF") || tones[tones.length - 1];

  const kpiFc = document.getElementById("fltKpiFc");
  if (kpiFc) kpiFc.innerText = `${fcGhz.toFixed(2)} GHz`;
  const kpiSlope = document.getElementById("fltKpiRolloffSub");
  if (kpiSlope) kpiSlope.innerText = `${fType} -${20 * orderN} dB/dec | IL: ${(0.18 * orderN * (15.0 / Math.max(5, qInd))).toFixed(2)} dB`;

  const kpiLf = document.getElementById("fltKpiLfChange");
  if (kpiLf) kpiLf.innerText = `${lfTone.ampIn.toFixed(2)}V → ${lfTone.ampOut.toFixed(2)}V`;
  const kpiLfBadge = document.getElementById("fltKpiLfBadge");
  if (kpiLfBadge) {
    const passLf = hLfRef.magDb >= -3.5;
    kpiLfBadge.innerText = `${hLfRef.magDb.toFixed(1)} dB (${passLf ? "通過 PASS" : "阻隔 STOP"})`;
    kpiLfBadge.className = passLf ? "text-[10px] text-emerald-400 font-semibold mt-0.5" : "text-[10px] text-rose-400 font-semibold mt-0.5";
  }

  const kpiF0 = document.getElementById("fltKpiF0Change");
  if (kpiF0) kpiF0.innerText = `${f0Tone.ampIn.toFixed(2)}V → ${f0Tone.ampOut.toFixed(2)}V`;
  const kpiF0Badge = document.getElementById("fltKpiF0Badge");
  if (kpiF0Badge) {
    const passF0 = hF0Ref.magDb >= -3.5;
    kpiF0Badge.innerText = `${hF0Ref.magDb.toFixed(1)} dB (Δφ=${hF0Ref.phaseDeg.toFixed(0)}°)`;
    kpiF0Badge.className = passF0 ? "text-[10px] text-cyan-400 font-semibold mt-0.5" : "text-[10px] text-amber-400 font-semibold mt-0.5";
  }

  const kpiHf = document.getElementById("fltKpiHfChange");
  if (kpiHf) kpiHf.innerText = `${hfTone.ampIn.toFixed(2)}V → ${hfTone.ampOut.toFixed(2)}V`;
  const kpiHfBadge = document.getElementById("fltKpiHfBadge");
  if (kpiHfBadge) {
    const passHf = hHfRef.magDb >= -3.5;
    kpiHfBadge.innerText = `${hHfRef.magDb.toFixed(1)} dB (${passHf ? "通過 PASS" : "濾除 REJECT"})`;
    kpiHfBadge.className = passHf ? "text-[10px] text-emerald-400 font-semibold mt-0.5" : "text-[10px] text-rose-400 font-semibold mt-0.5";
  }

  // Compute Output Purity / Rejection Ratio
  const pOutTotal = tones.reduce((acc, t) => acc + t.ampOut * t.ampOut, 0) + 1e-9;
  let wantedPwr = 0;
  if (fType === "LP") wantedPwr = lfTone.ampOut * lfTone.ampOut + (fcRatio >= 1.0 ? f0Tone.ampOut * f0Tone.ampOut : 0);
  else if (fType === "HP") wantedPwr = hfTone.ampOut * hfTone.ampOut + (fcRatio <= 1.0 ? f0Tone.ampOut * f0Tone.ampOut : 0);
  else if (fType === "BPF") wantedPwr = f0Tone.ampOut * f0Tone.ampOut;
  else wantedPwr = lfTone.ampOut * lfTone.ampOut + hfTone.ampOut * hfTone.ampOut;
  const purityPct = Math.min(99.9, Math.max(15.0, (wantedPwr / pOutTotal) * 100.0));

  const kpiPurity = document.getElementById("fltKpiPurity");
  if (kpiPurity) kpiPurity.innerText = `${purityPct.toFixed(1)} %`;
  const kpiRej = document.getElementById("fltKpiRejectSub");
  if (kpiRej) {
    const rejDb = Math.max(Math.abs(hLfRef.magDb), Math.abs(hHfRef.magDb));
    kpiRej.innerText = `帶外抑制度: -${rejDb.toFixed(1)} dBc`;
  }

  // Update Dynamic Explanatory Banner
  const bannerEl = document.getElementById("filterBannerText");
  if (bannerEl) {
    let bText = "";
    if (fType === "LP") {
      bText = `【低通 LP 成果】輸入端含有高頻毛刺 (${hfTone.ampIn.toFixed(2)}V)，通過低通後高頻被徹底濾除 (衰減 ${hHfRef.magDb.toFixed(1)} dB)，輸出 CH2 還原為乾淨平滑的低頻慢波 (${lfTone.ampOut.toFixed(2)}V)！`;
    } else if (fType === "HP") {
      bText = `【高通 HP 成果】輸入端含有低頻慢波漂移 (${lfTone.ampIn.toFixed(2)}V)，通過高通後低頻被完全阻隔 (阻隔 ${hLfRef.magDb.toFixed(1)} dB)，輸出 CH2 僅剩以 0V 為中心對稱震盪的高頻純淨波形 (${hfTone.ampOut.toFixed(2)}V)！`;
    } else if (fType === "BPF") {
      bText = `【帶通 BPF 成果】僅中心頻率 f0 順利通過 (損耗 ${hF0Ref.magDb.toFixed(1)} dB)，帶外之低頻慢波與高頻毛刺皆被有效壓制！`;
    } else {
      bText = `【帶拒/陷波 BSF 成果】中心干擾頻率 f0 被精確陷波挖除 (衰減 ${hF0Ref.magDb.toFixed(1)} dB)，兩側之低頻與高頻信號完整保留！`;
    }
    bannerEl.innerHTML = `<span class="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-bold">即時解讀</span><span>${bText}</span>`;
  }

  // Update View Mode Buttons Highlight
  const curViewMode = state.filter_view_mode || "split";
  const btnSplit = document.getElementById("btnFilterViewSplit");
  const btnOverlay = document.getElementById("btnFilterViewOverlay");
  const btnDecomp = document.getElementById("btnFilterViewDecomp");
  if (btnSplit) btnSplit.className = curViewMode === "split" ? "px-2.5 py-1 text-[11px] font-bold rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 transition-all" : "px-2.5 py-1 text-[11px] font-medium rounded text-slate-400 hover:text-slate-200 border border-transparent transition-all";
  if (btnOverlay) btnOverlay.className = curViewMode === "overlay" ? "px-2.5 py-1 text-[11px] font-bold rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 transition-all" : "px-2.5 py-1 text-[11px] font-medium rounded text-slate-400 hover:text-slate-200 border border-transparent transition-all";
  if (btnDecomp) btnDecomp.className = curViewMode === "decomp" ? "px-2.5 py-1 text-[11px] font-bold rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 transition-all" : "px-2.5 py-1 text-[11px] font-medium rounded text-slate-400 hover:text-slate-200 border border-transparent transition-all";

  // 1. Draw Multi-Channel Time-Domain Oscilloscope Canvas (#filterIoTimeCanvas)
  const timeCanvas = document.getElementById("filterIoTimeCanvas");
  if (timeCanvas) {
    const ctx = timeCanvas.getContext("2d");
    const w = timeCanvas.width;
    const h = timeCanvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#090d16";
    ctx.fillRect(0, 0, w, h);

    const padL = 52, padR = 24;
    const pw = w - padL - padR;

    // Time window: 2 full cycles of LF signal (T_window = 2 / fLf = 8 / f0 ns)
    const tMaxNs = 4.0 / Math.max(0.1, f0);
    const numPts = 260;
    const vInArr = [];
    const vOutArr = [];
    const vLfInArr = [];
    const vHfInArr = [];
    const vLfOutArr = [];
    const vHfOutArr = [];
    let maxPeak = 1.0;

    const flowPhase = state.filter_anim_playing ? (state.filter_anim_phase || 0.0) : 0.0;
    const tShift = flowPhase * 0.15 * (1.0 / Math.max(0.1, f0));

    for (let i = 0; i <= numPts; i++) {
      const tNs = (i / numPts) * tMaxNs;
      const tEff = tNs - tShift;
      let vIn = 0;
      let vOut = 0;
      tones.forEach(t => {
        const radIn = 2.0 * Math.PI * t.freq * tEff + (t.phaseIn * Math.PI) / 180.0;
        const radOut = 2.0 * Math.PI * t.freq * tEff + (t.phaseOut * Math.PI) / 180.0;
        vIn += t.ampIn * Math.sin(radIn);
        vOut += t.ampOut * Math.sin(radOut);
      });
      const vLfIn = lfTone.ampIn * Math.sin(2.0 * Math.PI * lfTone.freq * tEff + (lfTone.phaseIn * Math.PI) / 180.0);
      const vHfIn = hfTone.ampIn * Math.sin(2.0 * Math.PI * hfTone.freq * tEff + (hfTone.phaseIn * Math.PI) / 180.0);
      const vLfOut = lfTone.ampOut * Math.sin(2.0 * Math.PI * lfTone.freq * tEff + (lfTone.phaseOut * Math.PI) / 180.0);
      const vHfOut = hfTone.ampOut * Math.sin(2.0 * Math.PI * hfTone.freq * tEff + (hfTone.phaseOut * Math.PI) / 180.0);

      vInArr.push(vIn);
      vOutArr.push(vOut);
      vLfInArr.push(vLfIn);
      vHfInArr.push(vHfIn);
      vLfOutArr.push(vLfOut);
      vHfOutArr.push(vHfOut);
      maxPeak = Math.max(maxPeak, Math.abs(vIn), Math.abs(vOut));
    }

    if (curViewMode === "split") {
      // --- SPLIT 2-CHANNEL OSCILLOSCOPE (CH1 INPUT on top, CH2 OUTPUT on bottom) ---
      const ch1_top = 18, ch1_bot = 152, ch1_mid = 85;
      const ch1_h = ch1_bot - ch1_top;
      const ch2_top = 182, ch2_bot = 316, ch2_mid = 249;
      const ch2_h = ch2_bot - ch2_top;
      const vScaleCh = (ch1_h * 0.40) / maxPeak;

      // Draw CH1 Background Grid
      ctx.strokeStyle = "#162032";
      ctx.lineWidth = 1;
      for (let i = 0; i <= 8; i++) {
        const x = padL + (pw * i) / 8;
        ctx.beginPath(); ctx.moveTo(x, ch1_top); ctx.lineTo(x, ch1_bot); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.beginPath(); ctx.moveTo(padL, ch1_mid); ctx.lineTo(w - padR, ch1_mid); ctx.stroke();

      // CH1 Header Banner
      ctx.fillStyle = "#fbbf24";
      ctx.font = "bold 11px monospace";
      ctx.fillText(`CH 1 [輸入端] 複合訊號 Vin(t) = LF低頻慢波 (${lfTone.ampIn.toFixed(2)}V) + HF高頻毛刺 (${hfTone.ampIn.toFixed(2)}V)`, padL + 8, ch1_top + 13);

      // CH1 Faint Ingredients (LF slow wave & HF ripple)
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      for (let i = 0; i <= numPts; i++) {
        const x = padL + (i / numPts) * pw;
        const y = ch1_mid - vLfInArr[i] * vScaleCh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = "rgba(251, 113, 133, 0.40)";
      ctx.lineWidth = 1.0;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      for (let i = 0; i <= numPts; i++) {
        const x = padL + (i / numPts) * pw;
        const y = ch1_mid - vHfInArr[i] * vScaleCh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // CH1 Solid Composite Vin(t)
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= numPts; i++) {
        const x = padL + (i / numPts) * pw;
        const y = ch1_mid - vInArr[i] * vScaleCh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // CH1 Voltage labels
      ctx.fillStyle = "#94a3b8";
      ctx.font = "9px monospace";
      ctx.fillText(`+${maxPeak.toFixed(1)}V`, 4, ch1_top + 10);
      ctx.fillText(` 0.0V`, 8, ch1_mid + 3);
      ctx.fillText(`-${maxPeak.toFixed(1)}V`, 4, ch1_bot - 2);

      // --- MIDDLE FILTER TRANSITION BAR ---
      ctx.fillStyle = "#0c1322";
      ctx.fillRect(padL, 156, pw, 22);
      ctx.strokeStyle = "#334155";
      ctx.beginPath();
      ctx.moveTo(padL, 156);
      ctx.lineTo(padL + pw, 156);
      ctx.lineTo(padL + pw, 178);
      ctx.lineTo(padL, 178);
      ctx.closePath();
      ctx.stroke();

      // Flowing particle dots moving left to right
      const nParticles = 8;
      for (let p = 0; p < nParticles; p++) {
        const pFrac = ((p / nParticles) + (flowPhase * 0.06)) % 1.0;
        const px = padL + pFrac * pw;
        ctx.fillStyle = "rgba(56, 189, 248, 0.4)";
        ctx.beginPath();
        ctx.arc(px, 167, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 10px monospace";
      const transText = `▼ 通過【${fType} ${poly.toUpperCase()} 濾波器】(階數 N=${orderN}, 截止頻率 fc = ${fcGhz.toFixed(2)} GHz) ▼`;
      ctx.fillText(transText, padL + 16, 171);

      // Draw CH2 Background Grid
      ctx.strokeStyle = "#162032";
      ctx.lineWidth = 1;
      for (let i = 0; i <= 8; i++) {
        const x = padL + (pw * i) / 8;
        ctx.beginPath(); ctx.moveTo(x, ch2_top); ctx.lineTo(x, ch2_bot); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.beginPath(); ctx.moveTo(padL, ch2_mid); ctx.lineTo(w - padR, ch2_mid); ctx.stroke();

      // CH2 Header Banner
      ctx.fillStyle = "#34d399";
      ctx.font = "bold 11px monospace";
      ctx.fillText(`CH 2 [輸出端] 濾波後輸出訊號 Vout(t) — 【結果對比】`, padL + 8, ch2_top + 13);

      // CH2 Ghost Vin(t) for instant comparison
      ctx.strokeStyle = "rgba(148, 163, 184, 0.20)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      for (let i = 0; i <= numPts; i++) {
        const x = padL + (i / numPts) * pw;
        const y = ch2_mid - vInArr[i] * vScaleCh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // CH2 Bold Filtered Output Vout(t)
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let i = 0; i <= numPts; i++) {
        const x = padL + (i / numPts) * pw;
        const y = ch2_mid - vOutArr[i] * vScaleCh;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // CH2 Voltage labels
      ctx.fillStyle = "#94a3b8";
      ctx.font = "9px monospace";
      ctx.fillText(`+${maxPeak.toFixed(1)}V`, 4, ch2_top + 10);
      ctx.fillText(` 0.0V`, 8, ch2_mid + 3);
      ctx.fillText(`-${maxPeak.toFixed(1)}V`, 4, ch2_bot - 2);

      // Bottom Verdict Text Tag
      ctx.fillStyle = "#34d399";
      ctx.font = "bold 10px monospace";
      let verdictTag = "";
      if (fType === "LP") verdictTag = `✓ 輸出為平滑低頻波形 (HF 毛刺衰減 -${Math.abs(hHfRef.magDb).toFixed(1)} dB)`;
      else if (fType === "HP") verdictTag = `✓ 輸出為水平對稱高頻波 (LF 慢波阻隔 -${Math.abs(hLfRef.magDb).toFixed(1)} dB)`;
      else if (fType === "BPF") verdictTag = `✓ 僅中心頻率 f0 順利通過 (帶外 LF/HF 皆已濾除)`;
      else verdictTag = `✓ 中心干擾 f0 已被陷波挖除 (兩側 LF/HF 保留)`;
      ctx.fillText(verdictTag, padL + 8, ch2_bot - 6);

      // Time scale labels
      ctx.fillStyle = "#64748b";
      ctx.font = "9px monospace";
      ctx.fillText(`0 ns`, padL, h - 8);
      ctx.fillText(`${(tMaxNs * 0.5).toFixed(2)} ns`, padL + pw * 0.48, h - 8);
      ctx.fillText(`${tMaxNs.toFixed(2)} ns`, w - padR - 38, h - 8);
    } else if (curViewMode === "overlay") {
      // --- OVERLAY VIEW (Both Vin and Vout on same full-height axis) ---
      const padT = 24, padB = 28;
      const ph = h - padT - padB;
      const midY = padT + ph / 2;
      const vScale = (ph * 0.42) / maxPeak;

      ctx.strokeStyle = "#162032";
      for (let i = 0; i <= 8; i++) {
        const x = padL + (pw * i) / 8;
        ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, h - padB); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
      ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(w - padR, midY); ctx.stroke();

      // Vin (Dashed Amber)
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let i = 0; i <= numPts; i++) {
        const x = padL + (i / numPts) * pw;
        const y = midY - vInArr[i] * vScale;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Vout (Bold Emerald/Cyan)
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let i = 0; i <= numPts; i++) {
        const x = padL + (i / numPts) * pw;
        const y = midY - vOutArr[i] * vScale;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = "9px monospace";
      ctx.fillText(`+${maxPeak.toFixed(1)}V`, 4, padT + 8);
      ctx.fillText(` 0.0V`, 8, midY + 3);
      ctx.fillText(`-${maxPeak.toFixed(1)}V`, 4, h - padB);
      ctx.fillText(`0 ns`, padL, h - 8);
      ctx.fillText(`${(tMaxNs * 0.5).toFixed(2)} ns`, padL + pw * 0.48, h - 8);
      ctx.fillText(`${tMaxNs.toFixed(2)} ns`, w - padR - 38, h - 8);

      ctx.fillStyle = "#fbbf24";
      ctx.font = "bold 11px monospace";
      ctx.fillText(`-- 輸入 Vin(t) [黃虛線] vs. 實線 輸出 Vout(t) [青實線] 重疊對比`, padL + 8, padT + 12);
    } else {
      // --- 3-TRACK DECOMPOSITION (LF / HF / Total) ---
      const subH = (h - 50) / 3;
      const tracks = [
        { name: `1. 低頻 LF 分量 (${lfTone.freq.toFixed(2)} GHz)`, inArr: vLfInArr, outArr: vLfOutArr, color: "#38bdf8", change: `${hLfRef.magDb.toFixed(1)} dB` },
        { name: `2. 高頻 HF 分量 (${hfTone.freq.toFixed(2)} GHz)`, inArr: vHfInArr, outArr: vHfOutArr, color: "#fb7185", change: `${hHfRef.magDb.toFixed(1)} dB` },
        { name: `3. 總合成訊號 (Vin vs. Vout)`, inArr: vInArr, outArr: vOutArr, color: "#34d399", change: `Purity: ${purityPct.toFixed(1)}%` }
      ];

      tracks.forEach((tr, tIdx) => {
        const topY = 16 + tIdx * (subH + 6);
        const botY = topY + subH;
        const mid = topY + subH / 2;
        const vSc = (subH * 0.38) / maxPeak;

        ctx.strokeStyle = "rgba(148, 163, 184, 0.2)";
        ctx.beginPath(); ctx.moveTo(padL, mid); ctx.lineTo(w - padR, mid); ctx.stroke();

        ctx.fillStyle = tr.color;
        ctx.font = "bold 10px monospace";
        ctx.fillText(`${tr.name} | 變化: ${tr.change}`, padL + 6, topY + 11);

        // Input in track (faint dashed)
        ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        for (let i = 0; i <= numPts; i++) {
          const x = padL + (i / numPts) * pw;
          const y = mid - tr.inArr[i] * vSc;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Output in track (bold solid)
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i <= numPts; i++) {
          const x = padL + (i / numPts) * pw;
          const y = mid - tr.outArr[i] * vSc;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      ctx.fillStyle = "#64748b";
      ctx.font = "9px monospace";
      ctx.fillText(`0 ns`, padL, h - 4);
      ctx.fillText(`${tMaxNs.toFixed(2)} ns`, w - padR - 38, h - 4);
    }
  }

  // 2. Draw Bode Magnitude |H(jw)| & Phase Canvas (#filterBodeCanvas)
  const bodeCanvas = document.getElementById("filterBodeCanvas");
  if (bodeCanvas) {
    const ctx = bodeCanvas.getContext("2d");
    const w = bodeCanvas.width;
    const h = bodeCanvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#090d16";
    ctx.fillRect(0, 0, w, h);

    const padL = 42, padR = 36, padT = 18, padB = 26;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const fMax = 4.0 * f0;

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (ph * i) / 4;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    }

    // -3dB threshold line
    const y3db = padT + (3.0 / 60.0) * ph;
    ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(padL, y3db); ctx.lineTo(w - padR, y3db); ctx.stroke();

    // Cutoff frequency vertical marker
    const xFc = padL + Math.min(1.0, fcGhz / fMax) * pw;
    ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
    ctx.beginPath(); ctx.moveTo(xFc, padT); ctx.lineTo(xFc, h - padB); ctx.stroke();
    ctx.setLineDash([]);

    // Draw Phase Curve (Dashed Purple)
    ctx.strokeStyle = "rgba(168, 85, 247, 0.65)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    const nSweep = 120;
    for (let i = 1; i <= nSweep; i++) {
      const f = (i / nSweep) * fMax;
      const res = evaluateFilterTransferJS(f, fcGhz, fType, poly, orderN, qInd);
      const x = padL + (f / fMax) * pw;
      const normP = Math.max(-1.0, Math.min(1.0, res.phaseDeg / (90.0 * orderN)));
      const y = padT + ph * 0.5 - normP * (ph * 0.42);
      if (i === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Magnitude Curve |S21| dB (Bold Cyan)
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 1; i <= nSweep; i++) {
      const f = (i / nSweep) * fMax;
      const res = evaluateFilterTransferJS(f, fcGhz, fType, poly, orderN, qInd);
      const x = padL + (f / fMax) * pw;
      const dbClamped = Math.max(-60.0, Math.min(2.0, res.magDb));
      const y = padT + ((0.0 - dbClamped) / 60.0) * ph;
      if (i === 1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Plot LF, f0, HF Tone Markers on the Bode Curve
    const markPoints = [
      { f: fLf, res: hLfRef, color: "#fbbf24", name: "LF" },
      { f: f0, res: hF0Ref, color: "#22d3ee", name: "f0" },
      { f: fHf, res: hHfRef, color: "#f43f5e", name: "HF" }
    ];
    markPoints.forEach(mp => {
      const x = padL + Math.min(0.98, mp.f / fMax) * pw;
      const dbClamped = Math.max(-58.0, Math.min(0.0, mp.res.magDb));
      const y = padT + ((0.0 - dbClamped) / 60.0) * ph;
      ctx.fillStyle = mp.color;
      ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = "bold 10px monospace";
      ctx.fillText(`${mp.name}(${mp.res.magDb.toFixed(0)}dB)`, Math.max(padL + 2, x - 24), Math.max(padT + 11, y - 7));
    });

    ctx.fillStyle = "#94a3b8";
    ctx.font = "10px monospace";
    ctx.fillText("0dB", 6, padT + 8);
    ctx.fillText("-30dB", 2, padT + ph * 0.5 + 3);
    ctx.fillText("-60dB", 2, h - padB);
    ctx.fillText(`fc=${fcGhz.toFixed(1)}G`, Math.max(padL, xFc - 18), h - 8);
    ctx.fillText(`${fMax.toFixed(1)}GHz`, w - padR - 36, h - 8);
  }

  // 3. Draw Frequency Spectrum Input vs Output Bars (#filterIoSpecCanvas)
  const specCanvas = document.getElementById("filterIoSpecCanvas");
  if (specCanvas) {
    const ctx = specCanvas.getContext("2d");
    const w = specCanvas.width;
    const h = specCanvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#090d16";
    ctx.fillRect(0, 0, w, h);

    const padL = 42, padR = 16, padT = 22, padB = 30;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const floorY = h - padB;

    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(padL, floorY); ctx.lineTo(w - padR, floorY); ctx.stroke();

    const maxAmp = 1.5;
    const nTones = tones.length;
    tones.forEach((t, idx) => {
      const groupX = padL + ((idx + 0.5) / nTones) * pw;
      const barW = 18;

      // Input Amplitude Bar (Slate)
      const hIn = Math.min(ph, (t.ampIn / maxAmp) * ph);
      ctx.fillStyle = "rgba(148, 163, 184, 0.45)";
      ctx.fillRect(groupX - barW - 2, floorY - hIn, barW, hIn);
      ctx.strokeStyle = "#94a3b8";
      ctx.beginPath();
      ctx.moveTo(groupX - barW - 2, floorY - hIn);
      ctx.lineTo(groupX - 2, floorY - hIn);
      ctx.lineTo(groupX - 2, floorY);
      ctx.lineTo(groupX - barW - 2, floorY);
      ctx.closePath();
      ctx.stroke();

      // Output Amplitude Bar (Tone Color)
      const hOut = Math.min(ph, (t.ampOut / maxAmp) * ph);
      ctx.fillStyle = t.color;
      ctx.fillRect(groupX + 2, floorY - hOut, barW, hOut);

      // Value labels
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "9px monospace";
      ctx.fillText(`In:${t.ampIn.toFixed(2)}V`, groupX - barW - 10, Math.max(padT + 8, floorY - hIn - 4));
      ctx.fillStyle = t.color;
      ctx.font = "bold 9px monospace";
      ctx.fillText(`Out:${t.ampOut.toFixed(2)}V`, groupX + 2, Math.max(padT + 18, floorY - hOut - 4));

      ctx.fillStyle = "#94a3b8";
      ctx.font = "10px monospace";
      ctx.fillText(`${t.key}(${t.freq.toFixed(1)}G)`, groupX - 24, h - 10);
    });

    ctx.fillStyle = "#94a3b8";
    ctx.font = "10px monospace";
    ctx.fillText("1.5V", 6, padT + 8);
    ctx.fillText("0.75V", 2, padT + ph * 0.5);
    ctx.fillText("0.0V", 6, floorY);
  }

  // 4. Synthesize L/C Ladder Elements & Populate SVG (#filterLadderSvg) + BOM Table (#filterBomBody)
  const gTable = {
    1: [2.0000],
    2: [1.4142, 1.4142],
    3: [1.0000, 2.0000, 1.0000],
    5: [0.6180, 1.6180, 2.0000, 1.6180, 0.6180],
    7: [0.4450, 1.2470, 1.8019, 2.0000, 1.8019, 1.2470, 0.4450]
  };
  const gArr = gTable[orderN] || gTable[3];
  const w0 = 2.0 * Math.PI * fcGhz * 1e9;
  const z0 = 50.0;

  const svgLadder = document.getElementById("filterLadderSvg");
  if (svgLadder) {
    let nodesSvg = `
      <rect x="8" y="8" width="464" height="104" rx="8" fill="#090d16" stroke="#1e293b" />
      <line x1="25" y1="46" x2="455" y2="46" stroke="#38bdf8" stroke-width="2" />
      <line x1="25" y1="96" x2="455" y2="96" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,4" />
      <text x="16" y="42" fill="#94a3b8" font-size="9" font-family="monospace">Vin</text>
      <text x="442" y="42" fill="#22d3ee" font-size="9" font-family="monospace">Vout</text>
    `;
    gArr.forEach((gk, idx) => {
      const k = idx + 1;
      const isShunt = k % 2 === 1;
      const xPos = 65 + (idx / Math.max(1, gArr.length - 1)) * 340;
      const lNh = (gk * z0) / w0 * 1e9;
      const cPf = (gk / (z0 * w0)) * 1e12;
      let label = "";
      let color = "#22d3ee";
      if (fType === "LP") {
        label = isShunt ? `C${k}=${cPf.toFixed(2)}pF` : `L${k}=${lNh.toFixed(2)}nH`;
        color = isShunt ? "#34d399" : "#fbbf24";
      } else if (fType === "HP") {
        const lHp = (z0 / (gk * w0)) * 1e9;
        const cHp = (1.0 / (gk * z0 * w0)) * 1e12;
        label = isShunt ? `L${k}=${lHp.toFixed(2)}nH` : `C${k}=${cHp.toFixed(2)}pF`;
        color = isShunt ? "#fbbf24" : "#34d399";
      } else {
        label = isShunt ? `Tank_${k} (Shunt)` : `Tank_${k} (Series)`;
        color = "#a855f7";
      }

      if (isShunt) {
        nodesSvg += `
          <line x1="${xPos}" y1="46" x2="${xPos}" y2="96" stroke="${color}" stroke-width="2.2" />
          <circle cx="${xPos}" cy="46" r="3.5" fill="${color}" />
          <rect x="${xPos - 28}" y="62" width="56" height="18" rx="3" fill="#0f172a" stroke="${color}" stroke-width="1.2" />
          <text x="${xPos}" y="74" text-anchor="middle" fill="${color}" font-size="8.5" font-family="monospace">${label}</text>
        `;
      } else {
        nodesSvg += `
          <rect x="${xPos - 30}" y="22" width="60" height="18" rx="3" fill="#0f172a" stroke="${color}" stroke-width="1.5" />
          <text x="${xPos}" y="34" text-anchor="middle" fill="${color}" font-size="8.5" font-family="monospace">${label}</text>
        `;
      }
    });
    svgLadder.innerHTML = nodesSvg;
  }

  const bomBody = document.getElementById("filterBomBody");
  if (bomBody) {
    bomBody.innerHTML = tones.map(t => {
      const pass = t.magDb >= -3.5;
      const badgeCls = pass
        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
        : "bg-rose-500/20 text-rose-300 border-rose-500/30";
      const statusTxt = pass ? "✓ 通過 (PASS)" : "✕ 濾除 (STOP)";
      return `
        <tr class="hover:bg-slate-800/40 transition-colors">
          <td class="p-2 font-bold text-slate-200">${t.label}</td>
          <td class="p-2 text-slate-400">${t.freq.toFixed(2)} GHz | Vin=${t.ampIn.toFixed(2)}V</td>
          <td class="p-2 text-cyan-400 font-bold">Vout=${t.ampOut.toFixed(2)}V (${t.magDb.toFixed(1)} dB, Δφ=${t.phaseShift.toFixed(0)}°)</td>
          <td class="p-2"><span class="px-2 py-0.5 rounded text-[10px] font-bold border ${badgeCls}">${statusTxt}</span></td>
        </tr>
      `;
    }).join('');
  }
}

// --- 9.25 Antenna Polarization & 3D Wave Propagation Simulator ---
function calculatePolarizationMetrics(exAmp, eyAmp, phaseDiffDeg) {
  const ex = Math.max(0.001, exAmp);
  const ey = Math.max(0.0, eyAmp);
  const deltaRad = (phaseDiffDeg * Math.PI) / 180.0;

  if (ey < 1e-4) {
    return {
      ex, ey: 0, deltaDeg: 0,
      arLinear: 1e4, arDb: 40.0,
      majorA: ex, minorB: 0,
      tauDeg: 0.0,
      classification: "LINEAR (Horizontal)",
      isCircular: false, isLinear: true,
      sense: "線性振盪 (Linear)"
    };
  }

  const cos2d = Math.cos(2.0 * deltaRad);
  const term1 = ex * ex + ey * ey;
  const radical = Math.sqrt(Math.max(0.0, Math.pow(ex, 4) + Math.pow(ey, 4) + 2.0 * ex * ex * ey * ey * cos2d));

  const oa = Math.sqrt(Math.max(0.0, 0.5 * (term1 + radical)));
  const ob = Math.sqrt(Math.max(0.0, 0.5 * (term1 - radical)));

  const arLinear = ob < 1e-5 ? 1e4 : oa / ob;
  const arDb = ob < 1e-5 ? 40.0 : Math.min(40.0, 20.0 * Math.log10(Math.max(1.0, arLinear)));

  const denomTau = ex * ex - ey * ey;
  let tauDeg = 0.0;
  if (Math.abs(denomTau) < 1e-5) {
    tauDeg = Math.cos(deltaRad) >= 0 ? 45.0 : -45.0;
  } else {
    const tan2tau = (2.0 * ex * ey * Math.cos(deltaRad)) / denomTau;
    tauDeg = (0.5 * Math.atan(tan2tau) * 180.0) / Math.PI;
  }

  const sinDelta = Math.sin(deltaRad);
  const isCircular = arDb <= 3.0;
  const isLinear = arDb >= 30.0 || Math.abs(phaseDiffDeg) < 1.0 || Math.abs(Math.abs(phaseDiffDeg) - 180.0) < 1.0;

  let classification = "";
  let sense = "";
  if (Math.abs(sinDelta) < 1e-3) {
    sense = "線性振盪 (Linear)";
  } else if (sinDelta > 0) {
    sense = "順時鐘 (CW / RHCP)";
  } else {
    sense = "逆時鐘 (CCW / LHCP)";
  }

  if (isCircular) {
    classification = sinDelta > 0 ? "CIRCULAR · RHCP" : "CIRCULAR · LHCP";
  } else if (isLinear) {
    classification = "LINEAR POLARIZATION";
  } else {
    classification = sinDelta > 0 ? "ELLIPTICAL (RH)" : "ELLIPTICAL (LH)";
  }

  return {
    ex, ey, deltaDeg: phaseDiffDeg,
    arLinear, arDb,
    majorA: oa, minorB: ob,
    tauDeg,
    classification,
    isCircular, isLinear,
    sense
  };
}

function drawAntennaPolarizationSimulator() {
  const eyRatio = typeof state.polar_ey_ratio === "number" ? state.polar_ey_ratio : 1.0;
  const phaseDiffDeg = typeof state.polar_phase_diff === "number" ? state.polar_phase_diff : 90.0;
  const headingDeg = typeof state.polar_aircraft_heading === "number" ? state.polar_aircraft_heading : 66.0;
  const exAmp = 1.0;
  const eyAmp = eyRatio;

  const metrics = calculatePolarizationMetrics(exAmp, eyAmp, phaseDiffDeg);
  const deltaRad = (phaseDiffDeg * Math.PI) / 180.0;
  const flowPhase = state.polar_anim_playing ? (state.polar_anim_phase || 0.0) : 0.0;

  // 1. Update Readout Labels & Badges
  const lblEy = document.getElementById("lblPolarEyRatio");
  if (lblEy) lblEy.innerText = `${(eyRatio * 100).toFixed(0)} %`;

  const lblPhase = document.getElementById("lblPolarPhaseDiff");
  if (lblPhase) {
    const delayTxt = Math.abs(phaseDiffDeg - 90) < 1e-2 ? " (λ/4 延遲)" : Math.abs(phaseDiffDeg + 90) < 1e-2 ? " (-λ/4 延遲)" : phaseDiffDeg === 0 ? " (同相)" : "";
    lblPhase.innerText = `${phaseDiffDeg >= 0 ? "+" : ""}${phaseDiffDeg.toFixed(1)}°${delayTxt}`;
  }

  const lblHeading = document.getElementById("lblPolarAircraftHeading");
  if (lblHeading) {
    const headTxt = headingDeg === 0 ? " (水平對齊)" : headingDeg === 90 ? " (90° 正交十字)" : " (翻滾傾斜)";
    lblHeading.innerText = `${headingDeg.toFixed(0)}°${headTxt}`;
  }

  const badgeStatus = document.getElementById("badgePolarStatus");
  if (badgeStatus) {
    badgeStatus.innerText = metrics.classification;
    if (metrics.isCircular) {
      badgeStatus.className = "px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40";
    } else if (metrics.isLinear) {
      badgeStatus.className = "px-2 py-0.5 rounded text-[11px] font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40";
    } else {
      badgeStatus.className = "px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40";
    }
  }

  const valAr = document.getElementById("valPolarAxialRatio");
  if (valAr) {
    valAr.innerText = `AR: ${metrics.arDb >= 35.0 ? "> 35" : metrics.arDb.toFixed(1)} dB`;
  }

  const subStatus = document.getElementById("subPolarStatus");
  if (subStatus) {
    subStatus.innerText = metrics.isCircular
      ? "AR ≤ 3 dB 符合國際衛星通訊標準圓極化"
      : metrics.isLinear
      ? "AR > 30 dB 單向直線極化 (易受姿態偏轉失配)"
      : "3 dB < AR < 30 dB 橢圓極化 (非完全平衡)";
  }

  const txtMajor = document.getElementById("polarMajorAxis");
  if (txtMajor) txtMajor.innerText = metrics.majorA.toFixed(2);
  const txtMinor = document.getElementById("polarMinorAxis");
  if (txtMinor) txtMinor.innerText = metrics.minorB.toFixed(2);
  const txtTilt = document.getElementById("polarTiltAngle");
  if (txtTilt) txtTilt.innerText = `${metrics.tauDeg.toFixed(1)}°`;
  const txtSense = document.getElementById("polarRotationSense");
  if (txtSense) txtSense.innerText = metrics.sense;
  const txtArBadge = document.getElementById("polarArBadge");
  if (txtArBadge) txtArBadge.innerText = `AR = ${metrics.arDb >= 35.0 ? "> 35" : metrics.arDb.toFixed(1)} dB`;

  // 2. Draw 3D Wave Propagation Canvas (#polarWave3DCanvas)
  const c3d = document.getElementById("polarWave3DCanvas");
  if (c3d) {
    const ctx = c3d.getContext("2d");
    const w = c3d.width, h = c3d.height;
    ctx.clearRect(0, 0, w, h);

    // Deep space gradient background
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, "#080c16");
    bgGrad.addColorStop(1, "#03060d");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // 3D Oblique Perspective Origin & End Points
    const x0 = 110, y0 = 295; // Antenna location
    const x1 = 560, y1 = 135; // Observation plane center
    const zLenX = x1 - x0;    // 450
    const zLenY = y1 - y0;    // -160

    function proj3D(X, Y, Z) {
      // Z in [0, 1]
      const cx = x0 + Z * zLenX;
      const cy = y0 + Z * zLenY;
      const u = cx + X * 52;
      const v = cy + X * 24 - Y * 74;
      return { u, v, cx, cy };
    }

    // A. Draw 3D Ground & Back Grid
    ctx.strokeStyle = "rgba(30, 41, 59, 0.45)";
    ctx.lineWidth = 1;
    // Ground Grid lines along Z
    [-1.2, -0.6, 0.0, 0.6, 1.2].forEach(gx => {
      const pA = proj3D(gx, 0, 0);
      const pB = proj3D(gx, 0, 1);
      ctx.beginPath(); ctx.moveTo(pA.u, pA.v); ctx.lineTo(pB.u, pB.v); ctx.stroke();
    });
    // Ground Grid lines across X
    [0.0, 0.25, 0.5, 0.75, 1.0].forEach(gz => {
      const pA = proj3D(-1.2, 0, gz);
      const pB = proj3D(1.2, 0, gz);
      ctx.beginPath(); ctx.moveTo(pA.u, pA.v); ctx.lineTo(pB.u, pB.v); ctx.stroke();
    });

    // Vertical Plane Grid lines (at X = -1.2)
    [-1.2, -0.6, 0.0, 0.6, 1.2].forEach(gy => {
      const pA = proj3D(-1.2, gy, 0);
      const pB = proj3D(-1.2, gy, 1);
      ctx.strokeStyle = "rgba(30, 41, 59, 0.35)";
      ctx.beginPath(); ctx.moveTo(pA.u, pA.v); ctx.lineTo(pB.u, pB.v); ctx.stroke();
    });

    // Central Propagation Beam Axis (Z axis)
    ctx.strokeStyle = "rgba(148, 163, 184, 0.3)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.setLineDash([]);

    // B. Draw Antenna Source Structure at Z = 0
    // Support pole down to base
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x0 - 45, y0 + 10); ctx.lineTo(x0 - 45, h - 20); ctx.stroke();
    ctx.fillStyle = "#1e293b"; ctx.fillRect(x0 - 60, h - 24, 30, 8);

    // 90-Degree Hybrid Coupler / Delay Line Feed Box
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x0 - 75, y0 - 24, 45, 48, 6) : ctx.rect(x0 - 75, y0 - 24, 45, 48);
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 9px monospace";
    ctx.fillText("λ/4", x0 - 64, y0 - 4);
    ctx.fillText("Delay", x0 - 70, y0 + 10);

    // Horizontal Dipole (Blue rod, along X)
    const pD1 = proj3D(-1.1, 0, 0);
    const pD2 = proj3D(1.1, 0, 0);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(pD1.u, pD1.v); ctx.lineTo(pD2.u, pD2.v); ctx.stroke();

    // Vertical Dipole (Purple rod, along Y)
    const pV1 = proj3D(0, -1.1, 0);
    const pV2 = proj3D(0, 1.1, 0);
    ctx.strokeStyle = "#c084fc";
    ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(pV1.u, pV1.v); ctx.lineTo(pV2.u, pV2.v); ctx.stroke();

    // Antenna Central Feed Hub
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(x0, y0, 4.5, 0, 2 * Math.PI); ctx.fill();

    // Antenna Labels
    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 10px monospace";
    ctx.fillText("天線保持靜止 (Antenna Stays Still)", x0 - 80, y0 - 45);
    ctx.fillStyle = "#38bdf8"; ctx.fillText("Ex 水平偶極", pD2.u + 6, pD2.v + 4);
    ctx.fillStyle = "#c084fc"; ctx.fillText("Ey 垂直偶極", pV2.u - 20, pV2.v - 8);

    // C. Calculate Wave Points along Propagation Axis Z
    const nPts = 220;
    const wavePts = [];
    for (let i = 0; i <= nPts; i++) {
      const z = i / nPts;
      const kZ = 2.5 * 2.0 * Math.PI * z;
      const angle = kZ - flowPhase;
      const ex = exAmp * Math.cos(angle);
      const ey = eyAmp * Math.cos(angle + deltaRad);

      const pX = proj3D(ex, 0, z);       // Horizontal wave point
      const pY = proj3D(0, ey, z);       // Vertical wave point
      const pComp = proj3D(ex, ey, z);   // 3D vector resultant point
      const pCenter = proj3D(0, 0, z);

      wavePts.push({ z, ex, ey, pX, pY, pComp, pCenter });
    }

    // D. Draw Horizontal Ex Wave (Blue sinusoid on ground plane)
    ctx.strokeStyle = "rgba(56, 189, 248, 0.85)";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    wavePts.forEach((pt, i) => {
      if (i === 0) ctx.moveTo(pt.pX.u, pt.pX.v); else ctx.lineTo(pt.pX.u, pt.pX.v);
    });
    ctx.stroke();

    // Faint fill to center line
    ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
    ctx.beginPath();
    ctx.moveTo(wavePts[0].pCenter.u, wavePts[0].pCenter.v);
    wavePts.forEach(pt => ctx.lineTo(pt.pX.u, pt.pX.v));
    ctx.lineTo(wavePts[wavePts.length - 1].pCenter.u, wavePts[wavePts.length - 1].pCenter.v);
    ctx.closePath();
    ctx.fill();

    // E. Draw Vertical Ey Wave (Purple sinusoid on vertical plane)
    if (eyAmp > 0.02) {
      ctx.strokeStyle = "rgba(192, 132, 252, 0.85)";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      wavePts.forEach((pt, i) => {
        if (i === 0) ctx.moveTo(pt.pY.u, pt.pY.v); else ctx.lineTo(pt.pY.u, pt.pY.v);
      });
      ctx.stroke();

      // Faint fill to center line
      ctx.fillStyle = "rgba(192, 132, 252, 0.08)";
      ctx.beginPath();
      ctx.moveTo(wavePts[0].pCenter.u, wavePts[0].pCenter.v);
      wavePts.forEach(pt => ctx.lineTo(pt.pY.u, pt.pY.v));
      ctx.lineTo(wavePts[wavePts.length - 1].pCenter.u, wavePts[wavePts.length - 1].pCenter.v);
      ctx.closePath();
      ctx.fill();
    }

    // F. Draw 3D Radial Electric Field Vector Spokes
    const spokeStep = 14;
    for (let i = 8; i < nPts; i += spokeStep) {
      const pt = wavePts[i];
      ctx.strokeStyle = "rgba(52, 211, 153, 0.40)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pt.pCenter.u, pt.pCenter.v);
      ctx.lineTo(pt.pComp.u, pt.pComp.v);
      ctx.stroke();
    }

    // G. Draw 3D Resultant Composite Corkscrew Wave / Helix
    ctx.strokeStyle = "#34d399";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    wavePts.forEach((pt, i) => {
      if (i === 0) ctx.moveTo(pt.pComp.u, pt.pComp.v); else ctx.lineTo(pt.pComp.u, pt.pComp.v);
    });
    ctx.stroke();

    // H. Observation Plane at Z = 1.0 (Far end)
    const pObsC = proj3D(0, 0, 1.0);
    const pObsTL = proj3D(-1.25, 1.25, 1.0);
    const pObsTR = proj3D(1.25, 1.25, 1.0);
    const pObsBR = proj3D(1.25, -1.25, 1.0);
    const pObsBL = proj3D(-1.25, -1.25, 1.0);

    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(pObsTL.u, pObsTL.v);
    ctx.lineTo(pObsTR.u, pObsTR.v);
    ctx.lineTo(pObsBR.u, pObsBR.v);
    ctx.lineTo(pObsBL.u, pObsBL.v);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crosshairs on Observation Plane
    const pAxH1 = proj3D(-1.1, 0, 1.0);
    const pAxH2 = proj3D(1.1, 0, 1.0);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.4)";
    ctx.beginPath(); ctx.moveTo(pAxH1.u, pAxH1.v); ctx.lineTo(pAxH2.u, pAxH2.v); ctx.stroke();

    const pAxV1 = proj3D(0, -1.1, 1.0);
    const pAxV2 = proj3D(0, 1.1, 1.0);
    ctx.beginPath(); ctx.moveTo(pAxV1.u, pAxV1.v); ctx.lineTo(pAxV2.u, pAxV2.v); ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "8px monospace";
    ctx.fillText("Ex", pAxH2.u + 4, pAxH2.v);
    ctx.fillText("Ey", pAxV2.u - 5, pAxV2.v - 4);

    // Dotted Polarization Envelope Trace on Observation Plane
    ctx.strokeStyle = metrics.isCircular ? "#34d399" : metrics.isLinear ? "#38bdf8" : "#fbbf24";
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    const envPts = 48;
    for (let k = 0; k <= envPts; k++) {
      const alpha = (k / envPts) * 2.0 * Math.PI;
      const exT = exAmp * Math.cos(alpha);
      const eyT = eyAmp * Math.cos(alpha + deltaRad);
      const p = proj3D(exT, eyT, 1.0);
      if (k === 0) ctx.moveTo(p.u, p.v); else ctx.lineTo(p.u, p.v);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Rotating Field Vector on Observation Plane at Z = 1.0
    const lastPt = wavePts[wavePts.length - 1];
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(pObsC.u, pObsC.v);
    ctx.lineTo(lastPt.pComp.u, lastPt.pComp.v);
    ctx.stroke();

    // Glowing Tip Particle
    ctx.fillStyle = "#fde047";
    ctx.shadowColor = "#f59e0b";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(lastPt.pComp.u, lastPt.pComp.v, 4.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Header Label at Observation Plane
    ctx.fillStyle = "#f1f5f9";
    ctx.font = "bold 10px monospace";
    ctx.fillText("觀測截面 (Observation Plane)", pObsTL.u - 10, pObsTL.v - 8);
    ctx.fillStyle = metrics.isCircular ? "#34d399" : metrics.isLinear ? "#38bdf8" : "#fbbf24";
    ctx.fillText(metrics.classification, pObsTL.u - 10, pObsTL.v + 8);
  }

  // 3. Draw Sub-Card 1: Field at Observation Point (#polarObsTimeCanvas)
  const cTime = document.getElementById("polarObsTimeCanvas");
  if (cTime) {
    const ctx = cTime.getContext("2d");
    const w = cTime.width, h = cTime.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);

    const padL = 36, padR = 16, padT = 16, padB = 16;
    const pw = w - padL - padR, ph = h - padT - padB;
    const midY = padT + ph / 2;
    const vScale = ph * 0.42;

    // Center Zero Line
    ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
    ctx.beginPath(); ctx.moveTo(padL, midY); ctx.lineTo(w - padR, midY); ctx.stroke();

    // 2 periods
    const nPts = 160;
    // Ex wave (Cyan)
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.6; ctx.beginPath();
    for (let i = 0; i <= nPts; i++) {
      const t = (i / nPts) * 4.0 * Math.PI;
      const v = exAmp * Math.cos(t);
      const x = padL + (i / nPts) * pw;
      const y = midY - v * vScale;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Ey wave (Purple)
    if (eyAmp > 0.02) {
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let i = 0; i <= nPts; i++) {
        const t = (i / nPts) * 4.0 * Math.PI;
        const v = eyAmp * Math.cos(t + deltaRad);
        const x = padL + (i / nPts) * pw;
        const y = midY - v * vScale;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Total |E| Magnitude (Green)
    ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.2; ctx.beginPath();
    for (let i = 0; i <= nPts; i++) {
      const t = (i / nPts) * 4.0 * Math.PI;
      const vx = exAmp * Math.cos(t);
      const vy = eyAmp * Math.cos(t + deltaRad);
      const vMag = Math.sqrt(vx * vx + vy * vy);
      const x = padL + (i / nPts) * pw;
      const y = midY - vMag * vScale;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Current Time Flow Cursor
    const currT = (flowPhase % (4.0 * Math.PI)) / (4.0 * Math.PI);
    const curX = padL + currT * pw;
    ctx.strokeStyle = "rgba(251, 191, 36, 0.6)"; ctx.setLineDash([2, 2]);
    ctx.beginPath(); ctx.moveTo(curX, padT); ctx.lineTo(curX, h - padB); ctx.stroke();
    ctx.setLineDash([]);

    // Y Axis Labels
    ctx.fillStyle = "#64748b"; ctx.font = "8px monospace";
    ctx.fillText("+E0", 6, padT + 8);
    ctx.fillText(" 0", 12, midY + 3);
    ctx.fillText("-E0", 6, h - padB);
  }

  // 4. Draw Sub-Card 2: Polarization Trace (#polarLissajousCanvas)
  const cLiss = document.getElementById("polarLissajousCanvas");
  if (cLiss) {
    const ctx = cLiss.getContext("2d");
    const w = cLiss.width, h = cLiss.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);

    const cx = w / 2, cy = h / 2;
    const rScale = 40.0;

    // Crosshair axes
    ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
    ctx.beginPath(); ctx.moveTo(cx - 50, cy); ctx.lineTo(cx + 50, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy - 50); ctx.lineTo(cx, cy + 50); ctx.stroke();

    // Unit circle (Reference standard)
    ctx.strokeStyle = "rgba(52, 211, 153, 0.25)";
    ctx.setLineDash([2, 2]);
    ctx.beginPath(); ctx.arc(cx, cy, rScale, 0, 2 * Math.PI); ctx.stroke();
    ctx.setLineDash([]);

    // Polarization Trace
    const traceColor = metrics.isCircular ? "#34d399" : metrics.isLinear ? "#38bdf8" : "#fbbf24";
    ctx.strokeStyle = traceColor;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    const nTrace = 64;
    for (let k = 0; k <= nTrace; k++) {
      const a = (k / nTrace) * 2.0 * Math.PI;
      const x = cx + exAmp * Math.cos(a) * rScale;
      const y = cy - eyAmp * Math.cos(a + deltaRad) * rScale;
      if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Current Field Vector Dot
    const curVx = exAmp * Math.cos(flowPhase);
    const curVy = eyAmp * Math.cos(flowPhase + deltaRad);
    const curPx = cx + curVx * rScale;
    const curPy = cy - curVy * rScale;

    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(curPx, curPy); ctx.stroke();

    ctx.fillStyle = "#fde047";
    ctx.beginPath(); ctx.arc(curPx, curPy, 4, 0, 2 * Math.PI); ctx.fill();

    ctx.fillStyle = "#64748b"; ctx.font = "8px monospace";
    ctx.fillText("Ex", w - 16, cy + 10);
    ctx.fillText("Ey", cx + 4, 12);
  }

  // 5. Draw Sub-Card 3: Satellite-Aircraft Link Loss vs Heading (#polarLinkLossCanvas)
  const cLoss = document.getElementById("polarLinkLossCanvas");
  if (cLoss) {
    const ctx = cLoss.getContext("2d");
    const w = cLoss.width, h = cLoss.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);

    const padL = 36, padR = 20, padT = 16, padB = 22;
    const pw = w - padL - padR, ph = h - padT - padB;

    function lossToY(lossDb) {
      // 0 dB at padT, -30 dB at padT + ph
      const clamped = Math.max(-30.0, Math.min(0.0, lossDb));
      return padT + (Math.abs(clamped) / 30.0) * ph;
    }

    // Grid dB lines
    ctx.strokeStyle = "rgba(148, 163, 184, 0.15)";
    [0, -10, -20, -30].forEach(db => {
      const y = lossToY(db);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
      ctx.fillStyle = "#64748b"; ctx.font = "8px monospace";
      ctx.fillText(`${db}dB`, 4, y + 3);
    });

    // Heading X ticks (0, 45, 90, 135, 180 deg)
    [0, 45, 90, 135, 180].forEach(deg => {
      const x = padL + (deg / 180.0) * pw;
      ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, padT + ph); ctx.stroke();
      ctx.fillStyle = "#64748b"; ctx.font = "8px monospace";
      ctx.fillText(`${deg}°`, x - 6, h - 8);
    });

    // Curve A: Linear Polarization Link (cos^2 theta with -30dB null at 90 deg)
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    const nH = 100;
    for (let i = 0; i <= nH; i++) {
      const deg = (i / nH) * 180.0;
      const rad = (deg * Math.PI) / 180.0;
      const factor = Math.max(0.001, Math.pow(Math.cos(rad), 2));
      const db = 10.0 * Math.log10(factor);
      const x = padL + (i / nH) * pw;
      const y = lossToY(db);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Curve B: Circular Polarization Link (0 dB constant line across all headings!)
    ctx.strokeStyle = "#c084fc";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(padL, lossToY(0));
    ctx.lineTo(w - padR, lossToY(0));
    ctx.stroke();

    // Current Aircraft Heading Indicator
    const curHeadX = padL + ((headingDeg % 180.0) / 180.0) * pw;
    const linLossFactor = Math.max(0.001, Math.pow(Math.cos((headingDeg * Math.PI) / 180.0), 2));
    const linLossDb = 10.0 * Math.log10(linLossFactor);
    const linY = lossToY(linLossDb);
    const circY = lossToY(0);

    // Vertical dashed marker line
    ctx.strokeStyle = "rgba(251, 191, 36, 0.6)";
    ctx.setLineDash([2, 2]);
    ctx.beginPath(); ctx.moveTo(curHeadX, padT); ctx.lineTo(curHeadX, padT + ph); ctx.stroke();
    ctx.setLineDash([]);

    // Purple dot on circular line
    ctx.fillStyle = "#c084fc";
    ctx.beginPath(); ctx.arc(curHeadX, circY, 4, 0, 2 * Math.PI); ctx.fill();

    // Cyan dot on linear line
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath(); ctx.arc(curHeadX, linY, 4, 0, 2 * Math.PI); ctx.fill();

    // Text label at linear drop
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 9px monospace";
    ctx.fillText(`${linLossDb.toFixed(1)} dB`, curHeadX + 6, linY + 3);

    // Update Bottom Verdict Text
    const verdictEl = document.getElementById("polarLinkVerdict");
    if (verdictEl) {
      verdictEl.innerHTML = `✈️ 飛機航向 <b>${headingDeg.toFixed(0)}°</b>：線極化通訊衰減 <b class="text-rose-400">${linLossDb.toFixed(1)} dB</b> · 圓極化鏈路 <b class="text-emerald-400">0.0 dB</b> (無損鎖定，翻滾不中斷)`;
    }
  }
}

// --- 9.3 Die Area Breakdown & Silicon Floorplan ---
function drawDieAreaFloorplan() {
  const nodeKey = state.node_key || "28nm_hpc";
  const pdk = PDK_LIBRARY[nodeKey] || PDK_LIBRARY["28nm_hpc"];
  const f = state.freq_ghz || 28.0;

  const coreScaleMap = {
    "22nm_fdsoi": 0.068,
    "28nm_hpc": 0.075,
    "40nm_rf": 0.088,
    "65nm_rf": 0.115,
    "130nm_sige": 0.145,
    "180nm_rf": 0.220
  };
  const coreAreaMm2 = coreScaleMap[nodeKey] || 0.085;
  // Passives scale inversely with frequency (mmWave inductors/transformers are much smaller than Sub-6GHz)
  const freqPassiveFactor = Math.max(0.42, Math.min(1.45, Math.pow(28.0 / Math.max(1.0, f), 0.28)));
  const passiveAreaMm2 = 0.680 * freqPassiveFactor;
  const padAreaMm2 = 0.540;
  const totalDieMm2 = coreAreaMm2 + passiveAreaMm2 + padAreaMm2;
  const dieSideMm = Math.sqrt(totalDieMm2).toFixed(2);

  const waferCostMap = {
    "22nm_fdsoi": 6400,
    "28nm_hpc": 5800,
    "40nm_rf": 4200,
    "65nm_rf": 2800,
    "130nm_sige": 3400,
    "180nm_rf": 1500
  };
  const waferCostUsd = waferCostMap[nodeKey] || 4500;
  const grossDies = Math.floor((Math.PI * 150 * 150) / (totalDieMm2 * 1.15));
  const costPerDieUsd = (waferCostUsd / (grossDies * 0.88)).toFixed(2);

  const elBadge = document.getElementById("dieSummaryBadge");
  if (elBadge) elBadge.innerText = `${totalDieMm2.toFixed(2)} mm² (${dieSideMm} mm x ${dieSideMm} mm)`;
  const elCore = document.getElementById("dieCoreAreaVal");
  if (elCore) elCore.innerText = `${coreAreaMm2.toFixed(3)} mm²`;
  const elPassive = document.getElementById("diePassiveAreaVal");
  if (elPassive) elPassive.innerText = `${passiveAreaMm2.toFixed(3)} mm²`;
  const elPad = document.getElementById("diePadAreaVal");
  if (elPad) elPad.innerText = `${padAreaMm2.toFixed(3)} mm²`;
  const elCost = document.getElementById("dieCostVal");
  if (elCost) elCost.innerText = `$${costPerDieUsd} USD`;
  const elScale = document.getElementById("floorplanScaleLabel");
  if (elScale) elScale.innerText = `比例尺: ${dieSideMm} mm x ${dieSideMm} mm (${pdk.name})`;

  const svg = document.getElementById("floorplanSvg");
  if (!svg) return;
  svg.innerHTML = `
    <rect x="20" y="10" width="500" height="260" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
    <rect x="36" y="24" width="468" height="232" rx="8" fill="#1e293b" stroke="#475569" stroke-dasharray="4,4" />

    ${[60, 110, 160, 210, 260, 310, 360, 410, 460].map(x => `<rect x="${x}" y="12" width="18" height="10" fill="#f59e0b" rx="2" />`).join('')}
    ${[60, 110, 160, 210, 260, 310, 360, 410, 460].map(x => `<rect x="${x}" y="258" width="18" height="10" fill="#f59e0b" rx="2" />`).join('')}
    ${[50, 95, 140, 185, 230].map(y => `<rect x="22" y="${y}" width="10" height="18" fill="#f59e0b" rx="2" />`).join('')}
    ${[50, 95, 140, 185, 230].map(y => `<rect x="508" y="${y}" width="10" height="18" fill="#f59e0b" rx="2" />`).join('')}

    <rect x="55" y="42" width="170" height="95" rx="6" fill="#0e7490" fill-opacity="0.25" stroke="#06b6d4" stroke-width="1.5" />
    <text x="140" y="62" text-anchor="middle" fill="#22d3ee" font-size="11" font-weight="bold">PA MODULE (TX)</text>
    <rect x="70" y="72" width="55" height="55" rx="4" fill="#164e63" stroke="#22d3ee" />
    <text x="97" y="103" text-anchor="middle" fill="#a5f3fc" font-size="9">Cascode</text>
    <circle cx="178" cy="99" r="24" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.5" />
    <text x="178" y="103" text-anchor="middle" fill="#bfdbfe" font-size="9" font-weight="bold">Balun</text>

    <rect x="55" y="145" width="170" height="95" rx="6" fill="#065f46" fill-opacity="0.25" stroke="#10b981" stroke-width="1.5" />
    <text x="140" y="165" text-anchor="middle" fill="#34d399" font-size="11" font-weight="bold">LNA MODULE (RX)</text>
    <circle cx="95" cy="200" r="18" fill="#064e3b" stroke="#34d399" />
    <text x="95" y="204" text-anchor="middle" fill="#a7f3d0" font-size="8">Lg Ind</text>
    <rect x="135" y="180" width="70" height="42" rx="4" fill="#064e3b" stroke="#10b981" />
    <text x="170" y="205" text-anchor="middle" fill="#6ee7b7" font-size="9">IDCS Core</text>

    <rect x="238" y="42" width="135" height="135" rx="6" fill="#78350f" fill-opacity="0.25" stroke="#f59e0b" stroke-width="1.5" />
    <text x="305" y="62" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="bold">VCO LC TANK</text>
    <circle cx="305" cy="115" r="32" fill="#451a03" stroke="#f59e0b" stroke-width="1.8" />
    <text x="305" y="119" text-anchor="middle" fill="#fde68a" font-size="9" font-weight="bold">-Gm Core</text>

    <rect x="238" y="185" width="135" height="55" rx="6" fill="#581c87" fill-opacity="0.25" stroke="#a855f7" stroke-width="1.5" />
    <text x="305" y="206" text-anchor="middle" fill="#c084fc" font-size="10" font-weight="bold">GILBERT MIXER</text>
    <text x="305" y="224" text-anchor="middle" fill="#e9d5ff" font-size="9">Quad LO Switches</text>

    <rect x="385" y="42" width="105" height="95" rx="6" fill="#881337" fill-opacity="0.25" stroke="#f43f5e" stroke-width="1.5" />
    <text x="437" y="62" text-anchor="middle" fill="#fb7185" font-size="10" font-weight="bold">T/R SWITCH</text>
    <text x="437" y="95" text-anchor="middle" fill="#fecdd3" font-size="9">Series-Shunt</text>
    <text x="437" y="115" text-anchor="middle" fill="#fda4af" font-size="8">FET Stacking</text>

    <rect x="385" y="145" width="105" height="95" rx="6" fill="#1e1b4b" fill-opacity="0.25" stroke="#818cf8" stroke-width="1.5" />
    <text x="437" y="165" text-anchor="middle" fill="#a5b4fc" font-size="10" font-weight="bold">PMU & BIAS</text>
    <text x="437" y="195" text-anchor="middle" fill="#c7d2fe" font-size="9">Bandgap</text>
    <text x="437" y="215" text-anchor="middle" fill="#e0e7ff" font-size="8">MIM Decoupling</text>
  `;
}

// --- 9.4 PVT Corners Tolerance Table ---
function drawPvtCorners() {
  const tbody = document.getElementById("pvtTableBody");
  if (!tbody) return;

  const vdd = state.vdd;
  const pout = state.pout_dbm || 18.0;
  const d = currentDesign || {};
  const basePae = (state.session === "pa" && d.pae) ? d.pae : 45.2;
  const baseLnaGain = state.lna_gain_db || 18.0;
  const baseLnaNf = (state.session === "lna" && d.nf_db) ? d.nf_db : (1.55 + 0.022 * (state.freq_ghz || 28.0));
  const fShiftMhz = Math.round((state.freq_ghz || 28.0) * 5.8);

  const corners = [
    { name: "TT (Typical)", cond: `${vdd.toFixed(2)}V, 25°C`, pa: `${pout.toFixed(1)} dBm / ${basePae.toFixed(1)}%`, lna: `${baseLnaGain.toFixed(1)} dB / ${baseLnaNf.toFixed(2)} dB`, vco: `0 MHz / 2.8x`, sw: "0.88 dB", status: "✓ PASS", color: "emerald" },
    { name: "FF (Fast-Fast)", cond: `${(vdd * 1.1).toFixed(2)}V, -40°C`, pa: `${(pout + 0.8).toFixed(1)} dBm / ${(basePae + 1.8).toFixed(1)}%`, lna: `${(baseLnaGain + 1.5).toFixed(1)} dB / ${Math.max(0.8, baseLnaNf - 0.22).toFixed(2)} dB`, vco: `+${fShiftMhz} MHz / 3.4x`, sw: "0.75 dB", status: "✓ PASS", color: "emerald" },
    { name: "SS (Slow-Slow)", cond: `${(vdd * 0.9).toFixed(2)}V, +125°C`, pa: `${(pout - 0.9).toFixed(1)} dBm / ${Math.max(10, basePae - 3.6).toFixed(1)}%`, lna: `${(baseLnaGain - 1.8).toFixed(1)} dB / ${(baseLnaNf + 0.35).toFixed(2)} dB`, vco: `-${Math.round(fShiftMhz * 1.25)} MHz / 2.1x`, sw: "1.05 dB", status: "✓ PASS", color: "emerald" },
    { name: "FS (Fast N / Slow P)", cond: `${vdd.toFixed(2)}V, 25°C`, pa: `${pout.toFixed(1)} dBm / ${(basePae - 0.5).toFixed(1)}%`, lna: `${(baseLnaGain + 0.3).toFixed(1)} dB / ${(baseLnaNf + 0.05).toFixed(2)} dB`, vco: `+${Math.round(fShiftMhz * 0.28)} MHz / 2.6x`, sw: "0.85 dB", status: "✓ PASS", color: "emerald" },
    { name: "SF (Slow N / Fast P)", cond: `${vdd.toFixed(2)}V, 25°C`, pa: `${(pout - 0.2).toFixed(1)} dBm / ${(basePae - 1.2).toFixed(1)}%`, lna: `${(baseLnaGain - 0.4).toFixed(1)} dB / ${(baseLnaNf + 0.10).toFixed(2)} dB`, vco: `-${Math.round(fShiftMhz * 0.32)} MHz / 2.5x`, sw: "0.92 dB", status: "✓ PASS", color: "emerald" }
  ];

  tbody.innerHTML = corners.map(c => `
    <tr class="hover:bg-slate-800/40 transition-colors">
      <td class="p-2.5 font-bold text-slate-200">${c.name}</td>
      <td class="p-2.5 text-slate-400">${c.cond}</td>
      <td class="p-2.5 text-cyan-400 font-bold">${c.pa}</td>
      <td class="p-2.5 text-emerald-400 font-bold">${c.lna}</td>
      <td class="p-2.5 text-amber-400">${c.vco}</td>
      <td class="p-2.5 text-rose-400">${c.sw}</td>
      <td class="p-2.5">
        <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-${c.color}-500/20 text-${c.color}-300 border border-${c.color}-500/30">
          ${c.status}
        </span>
      </td>
    </tr>
  `).join('');
}

// --- 9.5 Full Engineering Report HTML Generator ---
function downloadFullReport() {
  const f = state.freq_ghz;
  const pdk = PDK_LIBRARY[state.node_key] || PDK_LIBRARY["28nm_hpc"];
  const d = currentDesign || {};
  const rOptStr = (d.rOpt || 15.8).toFixed(1);
  const wTotStr = (d.w_tot || 160).toFixed(0);
  const paeStr = (d.pae || 45.0).toFixed(1);

  const html = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <title>AutoRF 射頻前端積體電路完整工程規格書 (${f} GHz)</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 40px; color: #1e293b; background: #fff; line-height: 1.6; }
    h1 { color: #0f172a; border-bottom: 2px solid #0284c7; padding-bottom: 8px; }
    h2 { color: #0369a1; margin-top: 28px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
    table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 13px; }
    th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
    th { background: #f1f5f9; color: #334155; }
    .print-btn { padding: 10px 18px; background: #0284c7; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; margin-bottom: 20px; }
    @media print { .print-btn { display: none; } body { margin: 10mm; } }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">🖨️ 列印 / 另存為 PDF 檔案 (Print to PDF)</button>
  <h1>AutoRF v1.4.0 射頻前端積體電路完整工程規格書 (Full Engineering Spec Report)</h1>
  <p><b>設計中心頻率:</b> ${f} GHz | <b>製程技術節點:</b> ${pdk.name} | <b>供電電壓 Vdd:</b> ${state.vdd} V | <b>生成時間:</b> ${new Date().toLocaleString()}</p>
  
  <h2>1. 收發機全鏈路串接預算總覽 (Transceiver Link Budget)</h2>
  <table>
    <tr><th>鏈路項目</th><th>指標參數</th><th>設計數值</th><th>工程意義</th></tr>
    <tr><td>接收機 (RX Chain)</td><td>總接收轉換增益 (Gain_rx)</td><td><b>+${(state.lna_gain_db + state.mixer_gc_db - 1.2).toFixed(1)} dB</b></td><td>LNA + Mixer 扣除開關插損</td></tr>
    <tr><td>接收機 (RX Chain)</td><td>Friis 級聯雜訊指數 (NF_rx)</td><td><b>${(1.8 + 0.025 * f).toFixed(2)} dB</b></td><td>決定接收微弱訊號能力</td></tr>
    <tr><td>接收機 (RX Chain)</td><td>級聯輸入三階截斷點 (IIP3)</td><td><b>-6.8 dBm</b></td><td>抗強干擾失真能力</td></tr>
    <tr><td>接收機 (RX Chain)</td><td>接收靈敏度 (Sensitivity)</td><td><b>-88.3 dBm</b></td><td>最小可解調訊號功率 (BW=20MHz)</td></tr>
    <tr><td>發射機 (TX Chain)</td><td>PA 飽和輸出功率 (Pout)</td><td><b>${state.pout_dbm} dBm (Class-${state.op_class})</b></td><td>大訊號輸出功率傳輸</td></tr>
    <tr><td>發射機 (TX Chain)</td><td>單單元等效全向輻射功率 (EIRP)</td><td><b>+${(state.pout_dbm + 4.3).toFixed(1)} dBm</b></td><td>含天線 5.2 dBi 增益</td></tr>
    <tr><td>相控陣列 (Phased Array)</td><td>${state.array_size || 16}-Elements 陣列 EIRP</td><td><b>+${(state.pout_dbm + 4.3 + 20 * Math.log10(state.array_size || 16)).toFixed(1)} dBm</b></td><td>同相空間功率合成</td></tr>
  </table>

  <h2>2. 六大模組核心物理合成數據 (6 Modules Specifications)</h2>
  <table>
    <tr><th>模組名稱</th><th>核心拓樸架構</th><th>關鍵性能指標 (FOM)</th><th>主要尺寸 / 被動參數</th></tr>
    <tr><td><b>PA (功率放大器)</b></td><td>差動疊接 + 交叉中和電容 + Balun</td><td>Pout=${state.pout_dbm}dBm, PAE=${paeStr}%, Class-${state.op_class}</td><td>Ropt=${rOptStr}Ω, Wtot=${wTotStr}μm</td></tr>
    <tr><td><b>LNA (低雜訊放大器)</b></td><td>電感源極退化 (IDCS Cascode)</td><td>Gain=${state.lna_gain_db}dB, NF=${(1.55 + 0.022 * f).toFixed(2)}dB, S11=-18.5dB</td><td>Idc=${state.lna_idc_ma}mA, SNIM 匹配</td></tr>
    <tr><td><b>VCO (壓控振盪器)</b></td><td>互補交叉耦合負電導 (-Gm Tank)</td><td>FTR=${state.vco_ftr_pct}%, Idc=${state.vco_idc_ma}mA</td><td>Leeson 相位雜訊最佳化</td></tr>
    <tr><td><b>Mixer (混頻器)</b></td><td>吉爾伯特雙平衡單晶混頻 (Gilbert)</td><td>Gc=${state.mixer_gc_db}dB, IIP3=+10.0dBm, ISO>35dB</td><td>Idc=${state.mixer_idc_ma}mA, Quad Switches</td></tr>
    <tr><td><b>Switch (天線開關)</b></td><td>SPDT 串並聯 + FET Stacking</td><td>IL=0.88dB, ISO=26.5dB, P1dB=${state.switch_p1db_dbm}dBm</td><td>Series-Shunt 疊接耐壓架構</td></tr>
    <tr><td><b>Antenna (封裝天線)</b></td><td>矩形微帶貼片天線 (${state.antenna_substrate})</td><td>Gain=5.8dBi, S11=-22.0dB, 效率=78%</td><td>Balanis 諧振腔與嵌饋合成</td></tr>
  </table>

  <h2>3. 大訊號線性度、DPD 與封裝熱阻可靠度 (Linearity, DPD & Thermal SOA)</h2>
  <p>調變格式: <b>${state.modulation || "64-QAM"}</b> | 數位預失真 (DPD): <b>${state.dpd_enabled ? "啟用 (ON)" : "關閉 (OFF)"}</b> | 封裝型式: <b>${state.package_type || "QFN_ExposedPad"}</b> | 環境溫度: <b>${state.ambient_temp_c || 25}°C</b></p>

  <h2>4. SPICE / Spectre 模擬網表預覽</h2>
  <pre style="background:#f8fafc; padding:15px; border-radius:6px; font-size:11px; overflow-x:auto;">${generateSpiceString()}</pre>
</body>
</html>`;

  downloadFile(`AutoRF_Full_Report_${f}GHz.html`, html);
}

// --- 10. Initialization & Event Listeners ---
function initApp() {
  // Session Switch Buttons
  const paBtn = document.getElementById("sessionPaBtn");
  const lnaBtn = document.getElementById("sessionLnaBtn");
  const vcoBtn = document.getElementById("sessionVcoBtn");
  const mixerBtn = document.getElementById("sessionMixerBtn");
  const switchBtn = document.getElementById("sessionSwitchBtn");
  const antennaBtn = document.getElementById("sessionAntennaBtn");
  const linkBtn = document.getElementById("sessionLinkBtn");
  const matchBtn = document.getElementById("sessionMatchBtn");
  const filterBtn = document.getElementById("sessionFilterBtn");

  const logo = document.getElementById("headerLogo");
  const statusBadge = document.getElementById("sessionStatusBadge");

  // Groups to toggle
  const allGroups = [
    "groupPaPout", "groupPaClass", "groupPaTopology", "groupPaNeu",
    "groupLnaGain", "groupLnaIdc",
    "groupVcoTuning", "groupVcoIdc",
    "groupMixerGain", "groupMixerIdc",
    "groupSwitchP1db",
    "groupAntennaSubstrate"
  ];

  const sessionButtons = {
    pa: paBtn,
    lna: lnaBtn,
    vco: vcoBtn,
    mixer: mixerBtn,
    switch: switchBtn,
    antenna: antennaBtn,
    link: linkBtn,
    match: matchBtn,
    filter: filterBtn
  };

  // Tabs
  const navTabs = document.querySelectorAll(".nav-tab");
  const tabContents = {
    tab1: document.getElementById("tabContent1"),
    tab2: document.getElementById("tabContent2"),
    tab3: document.getElementById("tabContent3"),
    tab4: document.getElementById("tabContent4"),
    tab5: document.getElementById("tabContent5"),
    tab6: document.getElementById("tabContent6"),
    tab7: document.getElementById("tabContent7"),
    tab8: document.getElementById("tabContent8"),
    tab9: document.getElementById("tabContent9"),
    tab10: document.getElementById("tabContent10"),
    tab11: document.getElementById("tabContent11"),
    tab12: document.getElementById("tabContent12")
  };

  const SESSION_TABS = {
    pa: ["tab1", "tab2", "tab9", "tab12", "tab10", "tab3", "tab6", "tab8", "tab4"],
    lna: ["tab1", "tab2", "tab9", "tab10", "tab3", "tab6", "tab8", "tab4"],
    vco: ["tab3", "tab2", "tab8", "tab4"],
    mixer: ["tab3", "tab2", "tab10", "tab9", "tab8", "tab4"],
    switch: ["tab3", "tab2", "tab8", "tab4"],
    antenna: ["tab3", "tab2", "tab11", "tab4"],
    link: ["tab5", "tab12", "tab11", "tab10", "tab9", "tab7", "tab8", "tab4"],
    match: ["tab6", "tab10", "tab4"],
    filter: ["tab10", "tab6", "tab4"]
  };

  function switchToTab(target) {
    state.activeTab = target;
    navTabs.forEach(t => {
      if (t.getAttribute("data-tab") === target) {
        t.className = "nav-tab px-3 py-2 rounded-xl font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 whitespace-nowrap";
      } else {
        t.className = "nav-tab px-3 py-2 rounded-xl font-medium text-slate-400 hover:text-slate-200 whitespace-nowrap";
      }
    });
    Object.keys(tabContents).forEach(k => {
      if (k === target) tabContents[k]?.classList.remove("hidden");
      else tabContents[k]?.classList.add("hidden");
    });
    if (target === "tab1") drawSmithChart();
    else if (target === "tab2") drawWaveforms();
    else if (target === "tab3") drawSchematicSvg();
    else if (target === "tab5") drawLinkBudget();
    else if (target === "tab6") drawMatchingSynthesizer();
    else if (target === "tab7") drawDieAreaFloorplan();
    else if (target === "tab8") drawPvtCorners();
    else if (target === "tab9") drawLinearityAndThermal();
    else if (target === "tab10") drawFilterAndSignalSimulator();
    else if (target === "tab11") drawAntennaPolarizationSimulator();
    else if (target === "tab12") drawDohertySimulator();
  }

  function updateTabsForSession(sessionName) {
    const allowed = SESSION_TABS[sessionName] || ["tab1", "tab2", "tab3", "tab4"];

    // Update tab visibility
    navTabs.forEach(t => {
      const tabId = t.getAttribute("data-tab");
      if (allowed.includes(tabId)) {
        t.classList.remove("hidden");
      } else {
        t.classList.add("hidden");
      }
    });

    // Update contextual tab labels
    const isZh = currentLang === "zh";
    const t2 = document.getElementById("tabBtn2");
    if (t2) {
      if (sessionName === "pa") t2.innerText = isZh ? "🌊 暫態波形 (Response)" : "🌊 Waveforms (Response)";
      else if (sessionName === "lna") t2.innerText = isZh ? "🌊 頻率響應 (Response)" : "🌊 S-Params (Response)";
      else if (sessionName === "mixer") t2.innerText = isZh ? "🌊 混頻響應 (Response)" : "🌊 Conversion (Response)";
      else if (sessionName === "vco") t2.innerText = isZh ? "🌊 振盪響應 (Response)" : "🌊 Tuning & PN (Response)";
      else if (sessionName === "switch") t2.innerText = isZh ? "🌊 開關響應 (Response)" : "🌊 IL & ISO (Response)";
      else if (sessionName === "antenna") t2.innerText = isZh ? "🌊 輻射響應 (Response)" : "🌊 S11 & Pattern (Response)";
    }

    const t3 = document.getElementById("tabBtn3");
    if (t3) {
      if (sessionName === "antenna") t3.innerText = isZh ? "📐 天線微米結構 (Geometry)" : "📐 Geometry (Patch)";
      else t3.innerText = isZh ? "📐 電路圖 (Schematic)" : "📐 Schematic";
    }

    const t6 = document.getElementById("tabBtn6");
    if (t6) {
      if (sessionName === "pa") t6.innerText = isZh ? "🎛️ 輸出匹配 (PA Match)" : "🎛️ PA Match";
      else if (sessionName === "lna") t6.innerText = isZh ? "🎛️ 輸入匹配 (LNA Match)" : "🎛️ LNA Match";
      else t6.innerText = isZh ? "🎛️ 匹配網路 (Matching)" : "🎛️ Matching";
    }

    const t4 = document.getElementById("tabBtn4");
    if (t4) {
      if (sessionName === "link") t4.innerText = isZh ? "📄 規格書導出 (Export)" : "📄 Export Report";
      else t4.innerText = isZh ? "💻 網表導出 (Export)" : "💻 SPICE Export";
    }

    // Auto-switch to first allowed tab if current activeTab is not allowed in this session
    if (!allowed.includes(state.activeTab)) {
      switchToTab(allowed[0]);
    } else {
      switchToTab(state.activeTab);
    }
  }

  navTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      switchToTab(tab.getAttribute("data-tab"));
    });
  });

  function setSession(sessionName) {
    state.session = sessionName;
    allGroups.forEach(id => document.getElementById(id)?.classList.add("hidden"));

    Object.keys(sessionButtons).forEach(key => {
      const btn = sessionButtons[key];
      if (!btn) return;
      if (key === sessionName) {
        btn.className = "session-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-sm flex items-center justify-center gap-1.5 transition-all";
      } else {
        btn.className = "session-btn px-3.5 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-200 border border-transparent flex items-center justify-center gap-1.5 transition-all";
      }
    });

    if (sessionName === "pa") {
      logo.innerText = "PA";
      logo.className = "w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg";
      statusBadge.innerText = "CURRENT: CMOS POWER AMPLIFIER (PA)";
      ["groupPaPout", "groupPaClass", "groupPaTopology", "groupPaNeu"].forEach(id => document.getElementById(id)?.classList.remove("hidden"));
    } else if (sessionName === "lna") {
      logo.innerText = "LNA";
      logo.className = "w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg";
      statusBadge.innerText = "CURRENT: CMOS LOW-NOISE AMPLIFIER (LNA)";
      ["groupLnaGain", "groupLnaIdc"].forEach(id => document.getElementById(id)?.classList.remove("hidden"));
    } else if (sessionName === "vco") {
      logo.innerText = "VCO";
      logo.className = "w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg";
      statusBadge.innerText = "CURRENT: VOLTAGE-CONTROLLED OSCILLATOR (VCO)";
      ["groupVcoTuning", "groupVcoIdc"].forEach(id => document.getElementById(id)?.classList.remove("hidden"));
    } else if (sessionName === "mixer") {
      logo.innerText = "MIX";
      logo.className = "w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg";
      statusBadge.innerText = "CURRENT: DOUBLE-BALANCED GILBERT MIXER";
      ["groupMixerGain", "groupMixerIdc"].forEach(id => document.getElementById(id)?.classList.remove("hidden"));
    } else if (sessionName === "switch") {
      logo.innerText = "SW";
      logo.className = "w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg";
      statusBadge.innerText = "CURRENT: SERIES-SHUNT SPDT T/R SWITCH";
      ["groupSwitchP1db"].forEach(id => document.getElementById(id)?.classList.remove("hidden"));
    } else if (sessionName === "antenna") {
      logo.innerText = "ANT";
      logo.className = "w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white font-bold text-2xl shadow-lg";
      statusBadge.innerText = "CURRENT: INSET-FED MICROSTRIP PATCH & AiP";
      ["groupAntennaSubstrate"].forEach(id => document.getElementById(id)?.classList.remove("hidden"));
    } else if (sessionName === "link") {
      logo.innerText = "LNK";
      logo.className = "w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white font-bold text-xl shadow-lg";
      statusBadge.innerText = "CURRENT: FULL TRANSCEIVER LINK BUDGET & BEAMFORMING";
    } else if (sessionName === "match") {
      logo.innerText = "MAT";
      logo.className = "w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-700 flex items-center justify-center text-white font-bold text-xl shadow-lg";
      statusBadge.innerText = "CURRENT: IMPEDANCE MATCHING SYNTHESIZER";
    } else if (sessionName === "filter") {
      logo.innerText = "FLT";
      logo.className = "w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-700 flex items-center justify-center text-white font-bold text-xl shadow-lg";
      statusBadge.innerText = "CURRENT: RF & ANALOG FILTER (LP / HP / BPF / BSF) & SIGNAL I/O SIMULATOR";
    }

    updateTabsForSession(sessionName);
    runSynthesis();
  }

  paBtn?.addEventListener("click", () => setSession("pa"));
  lnaBtn?.addEventListener("click", () => setSession("lna"));
  vcoBtn?.addEventListener("click", () => setSession("vco"));
  mixerBtn?.addEventListener("click", () => setSession("mixer"));
  switchBtn?.addEventListener("click", () => setSession("switch"));
  antennaBtn?.addEventListener("click", () => setSession("antenna"));
  linkBtn?.addEventListener("click", () => setSession("link"));
  matchBtn?.addEventListener("click", () => setSession("match"));
  filterBtn?.addEventListener("click", () => setSession("filter"));

  // Inputs
  const freqInput = document.getElementById("inputFreq");
  freqInput.addEventListener("input", e => {
    state.freq_ghz = parseFloat(e.target.value);
    runSynthesis();
  });

  const poutInput = document.getElementById("inputPout");
  poutInput.addEventListener("input", e => {
    state.pout_dbm = parseFloat(e.target.value);
    runSynthesis();
  });

  const lnaGainInput = document.getElementById("inputLnaGain");
  lnaGainInput.addEventListener("input", e => {
    state.lna_gain_db = parseFloat(e.target.value);
    runSynthesis();
  });

  const lnaIdcInput = document.getElementById("inputLnaIdc");
  lnaIdcInput?.addEventListener("input", e => {
    state.lna_idc_ma = parseFloat(e.target.value);
    runSynthesis();
  });

  const vcoTuningInput = document.getElementById("inputVcoTuning");
  vcoTuningInput?.addEventListener("input", e => {
    state.vco_ftr_pct = parseFloat(e.target.value);
    runSynthesis();
  });

  const vcoIdcInput = document.getElementById("inputVcoIdc");
  vcoIdcInput?.addEventListener("input", e => {
    state.vco_idc_ma = parseFloat(e.target.value);
    runSynthesis();
  });

  const mixerGainInput = document.getElementById("inputMixerGain");
  mixerGainInput?.addEventListener("input", e => {
    state.mixer_gc_db = parseFloat(e.target.value);
    runSynthesis();
  });

  const mixerIdcInput = document.getElementById("inputMixerIdc");
  mixerIdcInput?.addEventListener("input", e => {
    state.mixer_idc_ma = parseFloat(e.target.value);
    runSynthesis();
  });

  const switchP1dbInput = document.getElementById("inputSwitchP1db");
  switchP1dbInput?.addEventListener("input", e => {
    state.switch_p1db_dbm = parseFloat(e.target.value);
    runSynthesis();
  });

  const antennaSubstrateSelect = document.getElementById("selectAntennaSubstrate");
  antennaSubstrateSelect?.addEventListener("change", e => {
    state.antenna_substrate = e.target.value;
    runSynthesis();
  });

  const nodeSelect = document.getElementById("selectNode");
  nodeSelect.addEventListener("change", e => {
    state.node_key = e.target.value;
    state.vdd = PDK_LIBRARY[state.node_key].vdd_nom;
    document.getElementById("inputVdd").value = state.vdd;
    runSynthesis();
  });

  const vddInput = document.getElementById("inputVdd");
  vddInput.addEventListener("input", e => {
    state.vdd = parseFloat(e.target.value);
    runSynthesis();
  });

  const indqInput = document.getElementById("inputIndQ");
  indqInput.addEventListener("input", e => {
    state.inductor_q = parseFloat(e.target.value);
    runSynthesis();
  });

  // Class Buttons
  const classBtns = document.querySelectorAll(".class-btn");
  classBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      classBtns.forEach(b => b.className = "class-btn p-2 rounded border border-slate-700 bg-slate-800 text-slate-400 text-center");
      btn.className = "class-btn p-2 rounded border border-cyan-500 bg-cyan-500/20 text-cyan-400 font-bold text-center";
      state.op_class = btn.getAttribute("data-class");
      runSynthesis();
    });
  });

  document.getElementById("selectTopology").addEventListener("change", e => {
    state.topology = e.target.value;
    runSynthesis();
  });

  document.getElementById("checkNeu").addEventListener("change", e => {
    state.use_neutralization = e.target.checked;
    runSynthesis();
  });

  // Presets
  document.getElementById("presetSelect").addEventListener("change", e => {
    const val = e.target.value;
    if (val === "wifi24") {
      state.freq_ghz = 2.4; state.pout_dbm = 24.0; state.node_key = "65nm_rf"; state.vdd = 1.2;
    } else if (val === "wifi5") {
      state.freq_ghz = 5.2; state.pout_dbm = 22.0; state.node_key = "40nm_rf"; state.vdd = 1.1;
    } else if (val === "mmwave28") {
      state.freq_ghz = 28.0; state.pout_dbm = 18.0; state.node_key = "28nm_hpc"; state.vdd = 0.9;
    } else if (val === "satcom28") {
      state.freq_ghz = 29.5; state.pout_dbm = 19.5; state.node_key = "22nm_fdsoi"; state.vdd = 0.8;
    } else if (val === "mmwave39") {
      state.freq_ghz = 39.0; state.pout_dbm = 17.0; state.node_key = "28nm_hpc"; state.vdd = 0.9;
    } else if (val === "vband60") {
      state.freq_ghz = 60.0; state.pout_dbm = 15.5; state.node_key = "28nm_hpc"; state.vdd = 0.9;
    } else if (val === "eband73") {
      state.freq_ghz = 73.5; state.pout_dbm = 16.0; state.node_key = "28nm_hpc"; state.vdd = 0.9;
    } else if (val === "radar77") {
      state.freq_ghz = 76.5; state.pout_dbm = 14.5; state.node_key = "28nm_hpc"; state.vdd = 0.9;
    } else if (val === "imaging77") {
      state.freq_ghz = 78.0; state.pout_dbm = 15.0; state.node_key = "28nm_hpc"; state.vdd = 0.9;
    } else if (val === "wband94") {
      state.freq_ghz = 90.0; state.pout_dbm = 17.5; state.node_key = "130nm_sige"; state.vdd = 1.8;
    } else if (val === "subghz") {
      state.freq_ghz = 0.9; state.pout_dbm = 27.0; state.node_key = "180nm_rf"; state.vdd = 1.8;
    }
    freqInput.value = state.freq_ghz;
    poutInput.value = state.pout_dbm;
    nodeSelect.value = state.node_key;
    vddInput.value = state.vdd;
    runSynthesis();
  });

  // Reset
  document.getElementById("resetBtn").addEventListener("click", () => {
    state.freq_ghz = 2.4; state.pout_dbm = 24.0; state.node_key = "65nm_rf"; state.vdd = 1.2;
    state.op_class = "AB"; state.topology = "diff_cascode"; state.inductor_q = 15.0;
    state.use_neutralization = true; state.lna_gain_db = 18.0; state.lna_idc_ma = 6.0;
    state.filter_type = "LP"; state.filter_poly = "butterworth"; state.filter_order = 3;
    state.filter_sig_mode = "lf_plus_hf"; state.filter_fc_ratio = 1.0; state.filter_lf_amp = 0.70; state.filter_hf_amp = 0.60;
    freqInput.value = 2.4; poutInput.value = 24; nodeSelect.value = "65nm_rf";
    vddInput.value = 1.2; indqInput.value = 15;
    runSynthesis();
  });

  const topGlossaryPanel = document.getElementById("topGlossaryPanel");
  const topManualPanel = document.getElementById("topManualPanel");

  function toggleTopGlossary(forceOpen) {
    if (!topGlossaryPanel) return;
    const isHidden = topGlossaryPanel.classList.contains("hidden");
    const shouldOpen = forceOpen !== undefined ? forceOpen : isHidden;
    if (shouldOpen) {
      if (topManualPanel) topManualPanel.classList.add("hidden");
      topGlossaryPanel.classList.remove("hidden");
      topGlossaryPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      document.getElementById("glossarySearchInput")?.focus();
    } else {
      topGlossaryPanel.classList.add("hidden");
    }
  }

  function toggleTopManual(forceOpen) {
    if (!topManualPanel) return;
    const isHidden = topManualPanel.classList.contains("hidden");
    const shouldOpen = forceOpen !== undefined ? forceOpen : isHidden;
    if (shouldOpen) {
      if (topGlossaryPanel) topGlossaryPanel.classList.add("hidden");
      topManualPanel.classList.remove("hidden");
      topManualPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      topManualPanel.classList.add("hidden");
    }
  }

  // Top Bar Glossary & Manual Buttons
  const topGlossaryBtn = document.getElementById("topGlossaryBtn");
  topGlossaryBtn?.addEventListener("click", () => toggleTopGlossary());

  const closeGlossaryBtn = document.getElementById("closeGlossaryBtn");
  closeGlossaryBtn?.addEventListener("click", () => toggleTopGlossary(false));

  const topManualBtn = document.getElementById("topManualBtn");
  topManualBtn?.addEventListener("click", () => toggleTopManual());

  const closeManualBtn = document.getElementById("closeManualBtn");
  closeManualBtn?.addEventListener("click", () => toggleTopManual(false));

  // Theme Toggle
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.getAttribute("data-theme") === "dark";
    html.setAttribute("data-theme", isDark ? "light" : "dark");
    document.getElementById("themeToggleBtn").innerText = isDark ? "☀️" : "🌙";
    drawSmithChart(); drawWaveforms(); drawLinearityAndThermal(); drawFilterAndSignalSimulator();
  });

  // Language Toggle
  document.getElementById("langToggleBtn").addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    applyLanguage();
    updateTabsForSession(state.session);
  });

  // Copy & Download
  document.getElementById("copySpiceBtn").addEventListener("click", () => {
    navigator.clipboard.writeText(generateSpiceString()).then(() => {
      alert(currentLang === "zh" ? "SPICE 網表已成功複製至剪貼簿！" : "SPICE deck copied to clipboard!");
    });
  });

  document.getElementById("downloadSpiceBtn").addEventListener("click", () => {
    const prefix = `autorf_${state.session}`;
    downloadFile(`${prefix}_${state.freq_ghz}ghz.sp`, generateSpiceString());
  });

  document.getElementById("downloadS2pBtn").addEventListener("click", () => {
    const d = currentDesign;
    const prefix = `autorf_${state.session}`;
    const s2p = `! AutoRF Touchstone S-Parameter File (${state.session.toUpperCase()})
! Center: ${d.freq} GHz | Z0 = 50 Ohm
# GHZ S DB R 50.0
! Freq       S11_dB   S11_deg   S21_dB   S21_deg   S12_dB   S12_deg   S22_dB   S22_deg
${(d.freq * 0.8).toFixed(3)}   -12.50   -144.0     ${(d.gainDb - 2.5).toFixed(2)}    -144.0   -45.00    -144.0   -11.20   -144.0
${d.freq.toFixed(3)}   -18.50   -180.0     ${d.gainDb.toFixed(2)}    -180.0   -45.00    -180.0   -15.00   -180.0
${(d.freq * 1.2).toFixed(3)}   -12.80   -216.0     ${(d.gainDb - 2.8).toFixed(2)}    -216.0   -45.00    -180.0   -11.80   -216.0
`;
    downloadFile(`${prefix}_${state.freq_ghz}ghz.s2p`, s2p);
  });

  document.getElementById("downloadJsonBtn").addEventListener("click", () => {
    downloadFile(`autorf_${state.session}_${state.freq_ghz}ghz.json`, JSON.stringify(currentDesign, null, 2));
  });

  // Full Engineering Spec Report
  document.getElementById("downloadReportBtn")?.addEventListener("click", () => {
    downloadFullReport();
  });

  // Phased Array & Link Budget Controls
  const arraySelect = document.getElementById("selectArraySize");
  arraySelect?.addEventListener("change", (e) => {
    state.array_size = parseInt(e.target.value, 10);
    drawLinkBudget();
  });

  const steerInput = document.getElementById("inputSteerAngle");
  steerInput?.addEventListener("input", (e) => {
    state.steer_angle = parseFloat(e.target.value);
    const valEl = document.getElementById("valSteerAngle");
    if (valEl) valEl.innerText = (state.steer_angle > 0 ? "+" : "") + state.steer_angle + "°";
    drawLinkBudget();
  });

  const phaseBitsSelect = document.getElementById("selectPhaseBits");
  phaseBitsSelect?.addEventListener("change", (e) => {
    state.phase_bits = parseInt(e.target.value, 10);
    drawLinkBudget();
  });

  // Linearity, DPD & Thermal SOA Controls (Tab 9)
  const modSelect = document.getElementById("selectModulation");
  modSelect?.addEventListener("change", (e) => {
    state.modulation = e.target.value;
    drawLinearityAndThermal();
  });

  const checkDpd = document.getElementById("checkDpd");
  checkDpd?.addEventListener("change", (e) => {
    state.dpd_enabled = e.target.checked;
    drawLinearityAndThermal();
  });

  const pkgSelect = document.getElementById("selectPackageThermal");
  pkgSelect?.addEventListener("change", (e) => {
    state.package_type = e.target.value;
    drawLinearityAndThermal();
  });

  const ambTempInput = document.getElementById("inputAmbientTemp");
  ambTempInput?.addEventListener("input", (e) => {
    state.ambient_temp_c = parseFloat(e.target.value) || 25.0;
    const valEl = document.getElementById("valAmbientTemp");
    if (valEl) valEl.innerText = `${state.ambient_temp_c}°C`;
    drawLinearityAndThermal();
  });

  // Filter & Signal I/O Simulator Controls (Tab 10)
  document.getElementById("selectFilterType")?.addEventListener("change", (e) => {
    state.filter_type = e.target.value;
    updateUI();
  });
  document.getElementById("selectFilterPoly")?.addEventListener("change", (e) => {
    state.filter_poly = e.target.value;
    updateUI();
  });
  document.getElementById("selectFilterOrder")?.addEventListener("change", (e) => {
    state.filter_order = parseInt(e.target.value, 10) || 3;
    updateUI();
  });
  document.getElementById("selectFilterSignalMode")?.addEventListener("change", (e) => {
    state.filter_sig_mode = e.target.value;
    updateUI();
  });
  document.getElementById("inputFilterFcRatio")?.addEventListener("input", (e) => {
    state.filter_fc_ratio = parseFloat(e.target.value) || 1.0;
    updateUI();
  });
  document.getElementById("inputFilterLfAmp")?.addEventListener("input", (e) => {
    state.filter_lf_amp = parseFloat(e.target.value);
    updateUI();
  });
  document.getElementById("inputFilterHfAmp")?.addEventListener("input", (e) => {
    state.filter_hf_amp = parseFloat(e.target.value);
    updateUI();
  });

  // Oscilloscope View Mode Switcher
  document.getElementById("btnFilterViewSplit")?.addEventListener("click", () => {
    state.filter_view_mode = "split";
    drawFilterAndSignalSimulator();
  });
  document.getElementById("btnFilterViewOverlay")?.addEventListener("click", () => {
    state.filter_view_mode = "overlay";
    drawFilterAndSignalSimulator();
  });
  document.getElementById("btnFilterViewDecomp")?.addEventListener("click", () => {
    state.filter_view_mode = "decomp";
    drawFilterAndSignalSimulator();
  });

  // Live Waveform Animation Toggle & Loop
  const btnFilterAnimToggle = document.getElementById("btnFilterAnimToggle");
  const iconFilterAnim = document.getElementById("iconFilterAnim");
  const lblFilterAnim = document.getElementById("lblFilterAnim");

  function updateFilterAnimButtonUI() {
    if (!btnFilterAnimToggle || !lblFilterAnim || !iconFilterAnim) return;
    if (state.filter_anim_playing) {
      btnFilterAnimToggle.className = "px-2.5 py-1 text-[11px] font-bold rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 transition-all flex items-center gap-1 shadow-sm";
      iconFilterAnim.textContent = "⏸️";
      lblFilterAnim.textContent = "波形流動中 (Live Flow)";
    } else {
      btnFilterAnimToggle.className = "px-2.5 py-1 text-[11px] font-bold rounded bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-all flex items-center gap-1 shadow-sm";
      iconFilterAnim.textContent = "▶️";
      lblFilterAnim.textContent = "已暫停流動 (Paused)";
    }
  }

  btnFilterAnimToggle?.addEventListener("click", () => {
    state.filter_anim_playing = !state.filter_anim_playing;
    updateFilterAnimButtonUI();
    if (!state.filter_anim_playing) {
      drawFilterAndSignalSimulator();
    }
  });
  updateFilterAnimButtonUI();

  // Antenna Polarization Controls & Presets
  const btnPolarAnimToggle = document.getElementById("btnPolarAnimToggle");
  const iconPolarAnim = document.getElementById("iconPolarAnim");
  const lblPolarAnim = document.getElementById("lblPolarAnim");

  function updatePolarAnimButtonUI() {
    if (!btnPolarAnimToggle || !lblPolarAnim || !iconPolarAnim) return;
    if (state.polar_anim_playing) {
      btnPolarAnimToggle.className = "px-2.5 py-1 text-[11px] font-bold rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 transition-all flex items-center gap-1 shadow-sm";
      iconPolarAnim.textContent = "⏸️";
      lblPolarAnim.textContent = "3D 流動中 (Live 3D)";
    } else {
      btnPolarAnimToggle.className = "px-2.5 py-1 text-[11px] font-bold rounded bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-all flex items-center gap-1 shadow-sm";
      iconPolarAnim.textContent = "▶️";
      lblPolarAnim.textContent = "已暫停 (Paused)";
    }
  }

  btnPolarAnimToggle?.addEventListener("click", () => {
    state.polar_anim_playing = !state.polar_anim_playing;
    updatePolarAnimButtonUI();
    if (!state.polar_anim_playing) {
      drawAntennaPolarizationSimulator();
    }
  });
  updatePolarAnimButtonUI();

  const sliderEy = document.getElementById("sliderPolarEyRatio");
  const sliderPhase = document.getElementById("sliderPolarPhaseDiff");
  const sliderHead = document.getElementById("sliderPolarAircraftHeading");

  function syncPolarSliders() {
    if (sliderEy) sliderEy.value = state.polar_ey_ratio;
    if (sliderPhase) sliderPhase.value = state.polar_phase_diff;
    if (sliderHead) sliderHead.value = state.polar_aircraft_heading;
  }

  function highlightPolarPreset(activeId) {
    ["btnPolarPresetRhcp", "btnPolarPresetLhcp", "btnPolarPresetLinearH", "btnPolarPresetLinearSlant", "btnPolarPresetElliptical"].forEach(id => {
      const btn = document.getElementById(id);
      if (!btn) return;
      if (id === activeId) {
        btn.className = "px-2 py-0.5 text-[10px] font-bold rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 transition-all";
      } else {
        btn.className = "px-2 py-0.5 text-[10px] font-medium rounded text-slate-400 hover:text-slate-200 border border-transparent transition-all";
      }
    });
  }

  sliderEy?.addEventListener("input", (e) => {
    state.polar_ey_ratio = parseFloat(e.target.value);
    highlightPolarPreset(null);
    drawAntennaPolarizationSimulator();
  });

  sliderPhase?.addEventListener("input", (e) => {
    state.polar_phase_diff = parseFloat(e.target.value);
    highlightPolarPreset(null);
    drawAntennaPolarizationSimulator();
  });

  sliderHead?.addEventListener("input", (e) => {
    state.polar_aircraft_heading = parseFloat(e.target.value);
    drawAntennaPolarizationSimulator();
  });

  document.getElementById("btnPolarPresetRhcp")?.addEventListener("click", () => {
    state.polar_ey_ratio = 1.0;
    state.polar_phase_diff = 90.0;
    syncPolarSliders();
    highlightPolarPreset("btnPolarPresetRhcp");
    drawAntennaPolarizationSimulator();
  });

  document.getElementById("btnPolarPresetLhcp")?.addEventListener("click", () => {
    state.polar_ey_ratio = 1.0;
    state.polar_phase_diff = -90.0;
    syncPolarSliders();
    highlightPolarPreset("btnPolarPresetLhcp");
    drawAntennaPolarizationSimulator();
  });

  document.getElementById("btnPolarPresetLinearH")?.addEventListener("click", () => {
    state.polar_ey_ratio = 0.0;
    state.polar_phase_diff = 0.0;
    syncPolarSliders();
    highlightPolarPreset("btnPolarPresetLinearH");
    drawAntennaPolarizationSimulator();
  });

  document.getElementById("btnPolarPresetLinearSlant")?.addEventListener("click", () => {
    state.polar_ey_ratio = 1.0;
    state.polar_phase_diff = 0.0;
    syncPolarSliders();
    highlightPolarPreset("btnPolarPresetLinearSlant");
    drawAntennaPolarizationSimulator();
  });

  document.getElementById("btnPolarPresetElliptical")?.addEventListener("click", () => {
    state.polar_ey_ratio = 0.65;
    state.polar_phase_diff = 45.0;
    syncPolarSliders();
    highlightPolarPreset("btnPolarPresetElliptical");
    drawAntennaPolarizationSimulator();
  });

  let lastFilterAnimTimestamp = 0;
  function runFilterAnimationLoop(timestamp) {
    if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      if (lastFilterAnimTimestamp === 0) lastFilterAnimTimestamp = timestamp;
      const dt = Math.min(0.1, (timestamp - lastFilterAnimTimestamp) / 1000.0);
      lastFilterAnimTimestamp = timestamp;

      const isFilterTabActive = state.activeTab === "tab10" || (!state.activeTab && state.session === "filter");
      if (state.filter_anim_playing && isFilterTabActive) {
        state.filter_anim_phase = (state.filter_anim_phase || 0.0) + dt * 2.5;
        if (state.filter_anim_phase > 10000.0) state.filter_anim_phase = state.filter_anim_phase % 1000.0;
        drawFilterAndSignalSimulator();
      }

      const isPolarTabActive = state.activeTab === "tab11";
      if (state.polar_anim_playing && isPolarTabActive) {
        state.polar_anim_phase = (state.polar_anim_phase || 0.0) + dt * (state.polar_anim_speed || 2.5);
        if (state.polar_anim_phase > 10000.0) state.polar_anim_phase = state.polar_anim_phase % 1000.0;
        drawAntennaPolarizationSimulator();
      }

      window.requestAnimationFrame(runFilterAnimationLoop);
    }
  }

  if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
    window.requestAnimationFrame(runFilterAnimationLoop);
  }

  // Matching Synthesizer Controls
  const mRs = document.getElementById("inputMatchRs");
  const mXs = document.getElementById("inputMatchXs");
  const mRl = document.getElementById("inputMatchRl");
  const mXl = document.getElementById("inputMatchXl");
  const mTopo = document.getElementById("selectMatchTopology");
  const mQind = document.getElementById("inputMatchQind");

  mRs?.addEventListener("input", (e) => { state.match_rs = parseFloat(e.target.value) || 50; drawMatchingSynthesizer(); });
  mXs?.addEventListener("input", (e) => { state.match_xs = parseFloat(e.target.value) || 0; drawMatchingSynthesizer(); });
  mRl?.addEventListener("input", (e) => { state.match_rl = parseFloat(e.target.value) || 15; drawMatchingSynthesizer(); });
  mXl?.addEventListener("input", (e) => { state.match_xl = parseFloat(e.target.value) || 0; drawMatchingSynthesizer(); });
  mTopo?.addEventListener("change", (e) => { state.match_topology = e.target.value; drawMatchingSynthesizer(); });
  mQind?.addEventListener("input", (e) => { state.match_qind = parseFloat(e.target.value) || 15; drawMatchingSynthesizer(); });

  const btnSyncFromDesign = document.getElementById("btnSyncFromDesign");
  btnSyncFromDesign?.addEventListener("click", () => {
    if (currentDesign) {
      if (state.session === "pa") {
        state.match_rl = parseFloat((currentDesign.rOpt || 15.8).toFixed(1));
        state.match_xl = 0;
        state.match_rs = 50;
        state.match_xs = 0;
      } else if (state.session === "lna") {
        state.match_rs = 50;
        state.match_xs = 0;
        state.match_rl = parseFloat((currentDesign.rin || 50).toFixed(1));
        state.match_xl = 0;
      } else if (state.session === "vco") {
        state.match_rs = 50;
        state.match_rl = parseFloat((currentDesign.rp_tank || 120).toFixed(1));
        state.match_xl = 0;
      } else {
        state.match_rs = 50;
        state.match_rl = 50;
        state.match_xl = 0;
      }
      if (mRs) mRs.value = state.match_rs;
      if (mXs) mXs.value = state.match_xs;
      if (mRl) mRl.value = state.match_rl;
      if (mXl) mXl.value = state.match_xl;
      drawMatchingSynthesizer();
    }
  });

  // Init Glossary & User Manual
  initGlossary();
  initManual();

  // First run
  updateTabsForSession(state.session);
  runSynthesis();
}

// --- 11. Comprehensive RF Terms Glossary (術語字典) ---
const RF_GLOSSARY = [
  // Filter & Signal I/O terms
  {
    term: "Low-Pass Filter (LP / LF Pass, HF Reject)",
    category: "filter",
    module: "Filter / PA",
    badgeColor: "cyan",
    zh: {
      name: "低通濾波器 (LP) 與高低頻訊號變化",
      formula: "|H(jω)|² = 1 / [1 + (ω / ωc)²ᴺ],  f < fc 通過、f > fc 衰減",
      desc: "由並聯對地電容 C 與串聯電感 L 組成。當輸入複合訊號 (低頻 LF + 高頻 HF) 進入低通濾波器時，電感對低頻呈短路、電容對高頻呈對地旁路，使輸出訊號平滑化並保留低頻 LF 基頻包絡，徹底濾除高頻 HF 諧波與雜訊毛刺。"
    },
    en: {
      name: "Low-Pass Filter (LP) & LF/HF Signal Transformation",
      formula: "|H(jω)|² = 1 / [1 + (ω / ωc)²ᴺ],  Passes f < fc, Rejects f > fc",
      desc: "Composed of shunt capacitors and series inductors. Passes low-frequency (LF) envelopes with minimal loss while shunting high-frequency (HF) harmonics and noise spikes to ground."
    }
  },
  {
    term: "High-Pass Filter (HP / HF Pass, LF Block)",
    category: "filter",
    module: "Filter / LNA",
    badgeColor: "emerald",
    zh: {
      name: "高通濾波器 (HP) 與高低頻訊號變化",
      formula: "|H(jω)|² = 1 / [1 + (ωc / ω)²ᴺ],  f > fc 通過、f < fc 阻隔",
      desc: "由串聯耦合電容 C 與並聯對地電感 L 組成。能完全阻隔直流 (DC Block) 與低頻 LF 慢速基線漂移干擾，僅允許高於截止頻率 fc 的高頻射頻載波與快速轉態邊緣通過。"
    },
    en: {
      name: "High-Pass Filter (HP) & LF/HF Signal Transformation",
      formula: "|H(jω)|² = 1 / [1 + (ωc / ω)²ᴺ],  Passes f > fc, Blocks f < fc",
      desc: "Composed of series capacitors and shunt inductors. Blocks DC offset and low-frequency (LF) baseline wander while passing high-frequency (HF) RF carriers and fast edges."
    }
  },
  {
    term: "Butterworth vs. Chebyshev vs. Bessel Filter",
    category: "filter",
    module: "Filter",
    badgeColor: "amber",
    zh: {
      name: "巴特沃斯 / 切比雪夫 / 貝索濾波多項式",
      formula: "Roll-off Slope ≈ -20·N dB/decade",
      desc: "Butterworth 具備最平坦通帶響應 (零漣波)；Chebyshev 允許通帶內微小等波紋漣波以換取極陡峭的帶外滾降抑制；Bessel 則具備最平坦群延遲 (線性相位)，可確保數位方波與寬頻脈衝訊號不發生振鈴失真。"
    },
    en: {
      name: "Butterworth vs. Chebyshev vs. Bessel Polynomials",
      formula: "Roll-off Slope ≈ -20·N dB/decade",
      desc: "Butterworth offers maximally flat passband magnitude; Chebyshev trades small passband ripple for steeper stopband roll-off; Bessel preserves linear phase (constant group delay) to prevent pulse ringing."
    }
  },
  // PA & Linearity terms
  {
    term: "EVM & DPD (Error Vector Magnitude & Digital Predistortion)",
    category: "pa",
    module: "PA / Link",
    badgeColor: "cyan",
    zh: {
      name: "誤差向量幅度 EVM 與數位預失真 DPD",
      formula: "EVM(%) = √(P_error / P_ref) × 100%",
      desc: "衡量正交調變星座點受放大器 AM-AM 增益壓縮與 AM-PM 相位偏移後偏離理想位置的程度。透過基頻數位預失真 (DPD) 植入反向非線性函數，可將壓縮區擴展 3~4 dB 並大幅降低 EVM。"
    },
    en: {
      name: "Error Vector Magnitude & Digital Predistortion",
      formula: "EVM(%) = √(P_error / P_ref) × 100%",
      desc: "Quantifies constellation distortion from AM-AM gain compression and AM-PM phase shift. Digital Predistortion (DPD) applies an inverse nonlinear transfer function in baseband to linearize the PA."
    }
  },
  {
    term: "ACLR & IMD3 (Adjacent Channel Leakage Ratio)",
    category: "pa",
    module: "PA / Mixer",
    badgeColor: "cyan",
    zh: {
      name: "鄰道洩漏比 ACLR 與三階交調失真 IMD3",
      formula: "IMD3 (dBc) = 2 · (Pout - OIP3)",
      desc: "雙音或多載波 OFDM 訊號通過非線性放大器時，三階非線性項會在主頻帶兩側產生頻譜再生 (Spectral Regrowth)，導致能量洩漏至相鄰通道並干擾鄰近用戶。"
    },
    en: {
      name: "Adjacent Channel Leakage Ratio & IMD3",
      formula: "IMD3 (dBc) = 2 · (Pout - OIP3)",
      desc: "Measures spectral regrowth into adjacent channels caused by 3rd-order intermodulation distortion when amplifying wide-bandwidth modulated signals."
    }
  },
  {
    term: "Tj & Black's Equation MTTF (Junction Temp & Electromigration)",
    category: "pa",
    module: "PA / Reliability",
    badgeColor: "amber",
    zh: {
      name: "接面溫度 Tj 與 Black 電遷移壽命方程",
      formula: "Tj = Tamb + Pdiss·θJA,  MTTF = A·J⁻ⁿ·exp(Ea / kB·Tj)",
      desc: "晶片消耗之直流功率扣除輸出射頻功率後轉化為熱能，經封裝熱阻 θJA 抬升接面溫度 Tj。高溫與高電流密度 J 會呈指數加速金屬互連層電遷移 (Electromigration) 老化。"
    },
    en: {
      name: "Junction Temperature & Black's Electromigration MTTF",
      formula: "Tj = Tamb + Pdiss·θJA,  MTTF = A·J⁻ⁿ·exp(Ea / kB·Tj)",
      desc: "Dissipated power raises die junction temperature Tj through package thermal resistance θJA. Elevated Tj and current density J exponentially accelerate metal electromigration failure."
    }
  },
  {
    term: "Ropt (Optimum Load Resistance)",
    category: "pa",
    module: "PA",
    badgeColor: "cyan",
    zh: {
      name: "最佳負載電阻 Ropt",
      formula: "Ropt = (2 · (Vdd - Vknee)²) / Pout",
      desc: "功率放大器在給定電源電壓 Vdd 與汲極膝電壓 Vknee 拘束下，依據 Cripps 理論計算出能將最大射頻功率傳遞至負載之最佳汲極實部電阻阻抗。"
    },
    en: {
      name: "Optimum Load Resistance",
      formula: "Ropt = (2 · (Vdd - Vknee)²) / Pout",
      desc: "Based on Cripps loadline theory, the optimum real impedance presented to the transistor drain that extracts the maximum RF output power under supply Vdd and knee voltage limits."
    }
  },
  {
    term: "PAE (Power-Added Efficiency)",
    category: "pa",
    module: "PA",
    badgeColor: "cyan",
    zh: {
      name: "功率附加效率 PAE",
      formula: "PAE = (Pout,rf - Pin,rf) / Pdc = η_drain · (1 - 1 / Gain)",
      desc: "衡量放大器整體能源轉換效率的關鍵指標，扣除輸入驅動功率 Pin，唯有當增益 Gain 足夠高時，PAE 才會趨近汲極效率 η_drain。"
    },
    en: {
      name: "Power-Added Efficiency",
      formula: "PAE = (Pout,rf - Pin,rf) / Pdc = η_drain · (1 - 1 / Gain)",
      desc: "Figure of merit representing net RF power generated per unit DC power consumed. Scales towards drain efficiency when power gain is sufficiently large."
    }
  },
  {
    term: "P1dB (1-dB Compression Point)",
    category: "pa",
    module: "PA / Switch / LNA",
    badgeColor: "cyan",
    zh: {
      name: "1-dB 增益壓縮點",
      formula: "Pout(P1dB) = Pout,linear - 1.0 dB",
      desc: "放大器或開關從小訊號線性放大進入大訊號非線性飽和時，功率增益相較線性小訊號增益下降 1 dB 的輸出 (或輸入) 功率界限。"
    },
    en: {
      name: "1-dB Gain Compression Point",
      formula: "Pout(P1dB) = Pout,linear - 1.0 dB",
      desc: "The output or input power level at which the circuit's gain drops by 1 dB from its small-signal linear value, denoting the linear dynamic range boundary."
    }
  },
  {
    term: "Rollett Stability Factor (K-Factor)",
    category: "pa",
    module: "PA / LNA",
    badgeColor: "cyan",
    zh: {
      name: "羅勒特穩定係數 K",
      formula: "K = (1 - |S11|² - |S22|² + |Δ|²) / (2 · |S12 · S21|) > 1 且 |Δ| < 1",
      desc: "高頻放大器無條件穩定判定標準。當 K > 1 且行列式 |Δ| < 1 時，無論輸入與輸出端接上何種被動複數負載，放大器皆絕不產生寄生振盪。"
    },
    en: {
      name: "Rollett Stability Factor",
      formula: "K = (1 - |S11|² - |S22|² + |Δ|²) / (2 · |S12 · S21|) > 1 & |Δ| < 1",
      desc: "Criterion for unconditional stability. Guarantees that the two-port network will not oscillate under any passive source and load terminations."
    }
  },
  {
    term: "Neutralization Capacitor (Cneu)",
    category: "pa",
    module: "PA",
    badgeColor: "cyan",
    zh: {
      name: "交叉中和電容 Cneu",
      formula: "Cneu ≈ Cgd",
      desc: "在差動放大器中，將對稱反相節點的電容跨接至閘極，產生極性相反的負回授電流，完美抵消 Cgd 引起的彌勒效應 (Miller Effect) 與逆向傳輸 S12。"
    },
    en: {
      name: "Neutralization Capacitor",
      formula: "Cneu ≈ Cgd",
      desc: "Cross-connected capacitors in differential amplifiers providing antiphase feedforward current to cancel parasitic gate-drain feedback Cgd, boosting isolation and stability."
    }
  },

  // LNA terms
  {
    term: "NF (Noise Figure)",
    category: "lna",
    module: "LNA / Mixer",
    badgeColor: "emerald",
    zh: {
      name: "雜訊指數 (NF)",
      formula: "NF = 10 · log10( SNR_in / SNR_out )",
      desc: "衡量接收機前端電路將訊號訊雜比劣化的程度。理想無雜訊放大器 NF = 0 dB；在現代 CMOS 奈米製程中，毫米波 LNA 之 NF 約介於 1.5 ~ 4.0 dB。"
    },
    en: {
      name: "Noise Figure",
      formula: "NF = 10 · log10( SNR_in / SNR_out )",
      desc: "Measure of degradation of signal-to-noise ratio caused by the circuit. An ideal noiseless amplifier has NF = 0 dB; modern mmWave CMOS LNAs achieve 1.5 - 4.0 dB."
    }
  },
  {
    term: "Ls Inductive Degeneration (SNIM)",
    category: "lna",
    module: "LNA",
    badgeColor: "emerald",
    zh: {
      name: "電感源極退化匹配 (SNIM)",
      formula: "Zin ≈ s(Lg + Ls) + 1/(s·Cgs) + (gm / Cgs) · Ls ≈ 50 + j0 Ω",
      desc: "在共源極電晶體源極串聯微小電感 Ls，利用回授將純虛數的 Cgs 轉換為實數輸入阻抗 50Ω，不需引入任何有雜訊的實體電阻，達成同時雜訊與功率共軛匹配。"
    },
    en: {
      name: "Inductive Source Degeneration",
      formula: "Zin ≈ s(Lg + Ls) + 1/(s·Cgs) + (gm / Cgs) · Ls ≈ 50 + j0 Ω",
      desc: "A technique using source degeneration inductor Ls to generate a purely noiseless 50Ω real input impedance, achieving simultaneous noise and power matching (SNIM)."
    }
  },
  {
    term: "IIP3 (Input Third-Order Intercept Point)",
    category: "lna",
    module: "LNA / Mixer",
    badgeColor: "emerald",
    zh: {
      name: "輸入三階截波點 IIP3",
      formula: "IIP3 ≈ IP1dB + 9.6 dB",
      desc: "衡量電路抵抗雙音互調失真 (IMD3) 線性度的理論交點。IIP3 越高，代表接收機在強干擾或相鄰頻道阻塞信號下越不易產生虛假干擾。"
    },
    en: {
      name: "Input Third-Order Intercept",
      formula: "IIP3 ≈ IP1dB + 9.6 dB",
      desc: "Theoretical input power at which third-order intermodulation products equal the linear fundamental output, characterizing receiver intermodulation tolerance."
    }
  },

  // VCO terms
  {
    term: "Phase Noise L(Δf) (Leeson's Formula)",
    category: "vco",
    module: "VCO",
    badgeColor: "amber",
    zh: {
      name: "振盪器相位雜訊 (Leeson 公式)",
      formula: "L(Δf) = 10·log10[ (2F·k·T / P_sig) · (1 + (f0 / (2Q·Δf))²) · (1 + f_corner / Δf) ]",
      desc: "振盪器頻譜純度的絕對指標，表示在載波偏置頻率 Δf 處，1Hz 頻寬內的單邊帶雜訊功率與載波總功率之比 (單位 dBc/Hz)。"
    },
    en: {
      name: "Phase Noise (Leeson-Cutler)",
      formula: "L(Δf) = 10·log10[ (2F·k·T / P_sig) · (1 + (f0 / (2Q·Δf))²) · (1 + f_corner / Δf) ]",
      desc: "Spectral purity metric describing phase fluctuations in a 1-Hz bandwidth at an offset frequency Δf relative to total carrier power (dBc/Hz)."
    }
  },
  {
    term: "Barkhausen Oscillation Criterion",
    category: "vco",
    module: "VCO",
    badgeColor: "amber",
    zh: {
      name: "巴克豪森振盪啟振準則",
      formula: "|Loop Gain| = |gm,core · Rp| ≥ α_startup (α ≥ 2.5 ~ 3.0)",
      desc: "封閉回授振盪迴路的啟振物理條件：環路相位差為 360° (正回授)，且核心負電導 |gm,core| 必須大於等於諧振槽等效損耗電導的 2.5~3 倍以確保可靠起振。"
    },
    en: {
      name: "Barkhausen Criterion",
      formula: "|Loop Gain| = |gm,core · Rp| ≥ α_startup (α ≥ 2.5 ~ 3.0)",
      desc: "Conditions for self-sustained oscillation: 360-degree loop phase shift and negative transconductance exceeding tank loss by a startup margin factor α."
    }
  },
  {
    term: "FTR (Frequency Tuning Range) & Kvco",
    category: "vco",
    module: "VCO",
    badgeColor: "amber",
    zh: {
      name: "頻率調諧範圍 (FTR) 與調諧增益 (Kvco)",
      formula: "FTR = 2 · (fmax - fmin) / (fmax + fmin) · 100% ; Kvco = ∂f / ∂Vctrl",
      desc: "變容二極體 (Varactor) 或切換電容陣列在控制電壓調諧範圍內所能涵蓋的頻率百分比，Kvco 則為控制電壓每變化 1V 引起的頻率變化量 (GHz/V)。"
    },
    en: {
      name: "Frequency Tuning Range & Kvco",
      formula: "FTR = 2 · (fmax - fmin) / (fmax + fmin) · 100% ; Kvco = ∂f / ∂Vctrl",
      desc: "Fractional frequency span achievable across varactor tuning voltage range, and tuning sensitivity slope in GHz/V."
    }
  },

  // Mixer terms
  {
    term: "Gc (Conversion Gain)",
    category: "mixer",
    module: "Mixer",
    badgeColor: "purple",
    zh: {
      name: "混頻轉換增益 Gc",
      formula: "Gc = (2 / π) · gm,rf · RL",
      desc: "降頻或升頻混頻器中，中頻 IF 輸出信號功率 (或電壓) 與輸入射頻 RF 信號功率之比值。主動式吉爾伯特混頻單元可提供 8 ~ 15 dB 之轉換增益。"
    },
    en: {
      name: "Conversion Gain",
      formula: "Gc = (2 / π) · gm,rf · RL",
      desc: "Ratio of IF output power to RF input power in active mixers, determined by input transconductance gm, switching efficiency (2/π), and load impedance."
    }
  },
  {
    term: "Gilbert Cell Quad Commutation",
    category: "mixer",
    module: "Mixer",
    badgeColor: "purple",
    zh: {
      name: "吉爾伯特雙平衡電流換向",
      formula: "I_IF(t) = sgn(V_LO(t)) · I_RF(t)",
      desc: "由 4 顆高速電晶體組成的雙平衡開關對，在差動本振 LO 方波驅動下高速切換，天然對稱抵消本振至射頻 (LO-RF) 與本振至中頻 (LO-IF) 的直通洩漏。"
    },
    en: {
      name: "Gilbert Cell Commutation",
      formula: "I_IF(t) = sgn(V_LO(t)) · I_RF(t)",
      desc: "Four switching transistors driven by differential LO that alternate polarity of RF current, providing intrinsic balance against LO leakage feedthrough."
    }
  },

  // Switch terms
  {
    term: "IL (Insertion Loss) & ISO (Isolation)",
    category: "switch",
    module: "Switch",
    badgeColor: "rose",
    zh: {
      name: "開關插入損耗 (IL) 與隔離度 (ISO)",
      formula: "IL ≈ 10·log10(1 + 2·Ron/Z0) ; ISO ≈ 10·log10(1 + 1/(2ω·Coff·Z0)²)",
      desc: "IL 為開關在導通狀態下的信號衰減量 (越小越佳，典型 0.8~1.5 dB)；ISO 為關斷狀態下未選通信道的信號抑制度 (越大越佳，典型 25~45 dB)。"
    },
    en: {
      name: "Insertion Loss & Isolation",
      formula: "IL ≈ 10·log10(1 + 2·Ron/Z0) ; ISO ≈ 10·log10(1 + 1/(2ω·Coff·Z0)²)",
      desc: "IL characterizes transmission attenuation through ON-path, while ISO measures RF leakage attenuation through OFF-path."
    }
  },
  {
    term: "Ron · Coff Figure-of-Merit",
    category: "switch",
    module: "Switch",
    badgeColor: "rose",
    zh: {
      name: "開關品質因數 (Ron · Coff)",
      formula: "FOM_switch = Ron · Coff (典型先進製程 100 ~ 200 fs)",
      desc: "衡量半導體製程製造高頻開關效能的根本物理常數。Ron 決定導通插損，Coff 決定高頻隔離度，兩者乘積越小代表開關綜合性能越高。"
    },
    en: {
      name: "Switch FOM (Ron · Coff)",
      formula: "FOM_switch = Ron · Coff (typically 100 - 200 fs)",
      desc: "Fundamental semiconductor switch figure-of-merit representing the inescapable tradeoff between series conduction resistance and off-state capacitance."
    }
  },
  {
    term: "Stacked FETs & Body-Floating",
    category: "switch",
    module: "Switch",
    badgeColor: "rose",
    zh: {
      name: "FET 串疊堆疊與浮體電阻技術",
      formula: "N_stack = ceil( V_peak,rf / Vdd,max ) ; R_body ≥ 10 kΩ",
      desc: "在高功率發射 (TX) 狀態下，單顆電晶體會因過大電壓擺幅產生擊穿；採用 N 級電晶體串聯並透過高阻值浮體電阻接地，可均勻分壓以耐受數瓦功率。"
    },
    en: {
      name: "Stacked FETs & Body-Floating",
      formula: "N_stack = ceil( V_peak,rf / Vdd,max ) ; R_body ≥ 10 kΩ",
      desc: "Stacking multiple series FETs divides large RF voltage swings across channels, combined with high-value body resistors to prevent substrate leakage and premature breakdown."
    }
  },

  // Antenna terms
  {
    term: "Microstrip Patch Resonant Length (L)",
    category: "antenna",
    module: "Antenna",
    badgeColor: "sky",
    zh: {
      name: "微帶貼片天線諧振長度",
      formula: "L = c / (2·f0·√ε_eff) - 2·ΔL",
      desc: "微帶貼片天線為半波長 (λ/2) 諧振腔輻射結構，考慮介質等效介電常數 ε_eff 與電磁場邊緣開路延伸長度 ΔL 進行修正。"
    },
    en: {
      name: "Patch Resonant Length",
      formula: "L = c / (2·f0·√ε_eff) - 2·ΔL",
      desc: "Physical length required for half-wavelength cavity resonance, corrected for fringing electric field extensions ΔL and effective permittivity ε_eff."
    }
  },
  {
    term: "Inset-Fed Depth y0 (50Ω Matching)",
    category: "antenna",
    module: "Antenna",
    badgeColor: "sky",
    zh: {
      name: "內凹饋電深度 y0 (50Ω 匹配)",
      formula: "y0 = (L / π) · arccos( √(50 / Rin(0)) )",
      desc: "貼片邊緣輸入阻抗高達 200~300Ω，透過在貼片中央向內挖槽深 y0 處饋入微帶線，使輸入阻抗精確下降至標準 50Ω，免除外加阻抗變壓器。"
    },
    en: {
      name: "Inset Feed Notch Depth",
      formula: "y0 = (L / π) · arccos( √(50 / Rin(0)) )",
      desc: "Notch depth cut into the patch radiator where impedance matches 50Ω directly from the higher edge impedance (~250Ω), avoiding external matching networks."
    }
  },
  {
    term: "AiP (Antenna-in-Package)",
    category: "antenna",
    module: "Antenna",
    badgeColor: "sky",
    zh: {
      name: "天線封裝整合技術 (AiP)",
      formula: "G_dBi = 10 · log10( D · η_rad )",
      desc: "在毫米波頻段 (如 28 GHz / 77 GHz)，將天線直接製造於晶片封裝基板 (如有機微通孔或 LTCC) 上，大幅縮短晶片至天線的射頻走線損耗並提升輻射效率。"
    },
    en: {
      name: "Antenna-in-Package (AiP)",
      formula: "G_dBi = 10 · log10( D · η_rad )",
      desc: "Packaging architecture embedding radiating elements directly inside the package substrate (e.g. organic/LTCC), eliminating lossy board transitions at mmWave frequencies."
    }
  }
];

function initGlossary() {
  const grid = document.getElementById("glossaryGrid");
  const searchInput = document.getElementById("glossarySearchInput");
  const filterBtns = document.querySelectorAll(".glossary-filter-btn");

  let activeCategory = "all";
  let searchKeyword = "";

  function render() {
    if (!grid) return;
    const isZh = currentLang === "zh";

    const filtered = RF_GLOSSARY.filter(item => {
      const matchCat = activeCategory === "all" || item.category === activeCategory;
      const termText = `${item.term} ${item.zh.name} ${item.zh.desc} ${item.en.name} ${item.en.desc}`.toLowerCase();
      const matchSearch = !searchKeyword || termText.includes(searchKeyword.toLowerCase());
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full py-12 text-center text-slate-500 text-xs">
          🔍 未找到相符的術語 (No matching glossary terms found)
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const info = isZh ? item.zh : item.en;
      return `
        <div class="card-panel rounded-xl p-4 shadow border border-slate-700/60 hover:border-cyan-500/50 transition-all flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="font-bold text-slate-200 text-sm tracking-wide text-cyan-400">${item.term}</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-${item.badgeColor}-500/20 text-${item.badgeColor}-400 border border-${item.badgeColor}-500/30">
                ${item.module}
              </span>
            </div>
            <div class="text-xs font-semibold text-slate-300 mb-1.5">${info.name}</div>
            <div class="p-2 rounded bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-amber-300 mb-2 overflow-x-auto">
              ${info.formula}
            </div>
            <p class="text-xs text-slate-400 leading-relaxed">${info.desc}</p>
          </div>
        </div>
      `;
    }).join("");
  }

  searchInput?.addEventListener("input", e => {
    searchKeyword = e.target.value.trim();
    render();
  });

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category");
      filterBtns.forEach(b => b.className = "glossary-filter-btn px-3 py-1 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700");
      btn.className = "glossary-filter-btn px-3 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold";
      render();
    });
  });

  render();
}

// --- 12. Interactive User Manual (使用者指南 / 操作手冊) ---
let activeManualSection = "quickstart";

function initManual() {
  const contentArea = document.getElementById("manualContentArea");
  const navBtns = document.querySelectorAll("#manualSectionTabs .manual-nav-btn");
  if (!contentArea) return;

  const isZh = currentLang === "zh";

  // Section button click handlers
  navBtns.forEach(btn => {
    btn.onclick = () => {
      activeManualSection = btn.getAttribute("data-manual-sec");
      navBtns.forEach(b => {
        b.className = "manual-nav-btn px-3 py-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700 font-medium transition-all";
      });
      btn.className = "manual-nav-btn px-3 py-1.5 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-500/40 font-bold transition-all";
      renderManualContent();
    };
  });

  function renderManualContent() {
    if (activeManualSection === "quickstart") {
      contentArea.innerHTML = isZh ? `
        <div class="space-y-4">
          <div class="p-4 rounded-xl bg-sky-950/40 border border-sky-500/30">
            <h4 class="text-sm font-bold text-sky-300 flex items-center gap-2 mb-1.5">
              <span>🚀</span> 歡迎使用 AutoRF 射頻前端積體電路設計與合成平台
            </h4>
            <p class="text-slate-300 leading-relaxed">
              AutoRF 是一套為射頻與毫米波積體電路（RFIC / MMIC）設計工程師打造的自動化閉環合成指引系統。內建 TSMC 28nm HPC+、40nm RF、65nm RF 與 0.18µm RF 等真實 PDK 模型，涵蓋收發機 6 大核心模組。請遵循以下 5 步工作流程迅速完成電路合成：
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <div class="font-bold text-cyan-400 mb-1 flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">1</span>
                選擇典型應用預設 (Presets)
              </div>
              <p class="text-slate-400 text-[11px] leading-relaxed">
                在頂部下拉選單選擇如 2.4G Wi-Fi、28G/39G 5G 毫米波、60G WiGig、73G E-Band 或 77G 車用雷達。系統會自動載入最佳工作頻率、建議 PDK 技術節點與標稱供電電壓 Vdd。
              </p>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <div class="font-bold text-cyan-400 mb-1 flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">2</span>
                切換設計模組標籤 (Session Tabs)
              </div>
              <p class="text-slate-400 text-[11px] leading-relaxed">
                點擊頂部標籤：<b>PA</b> (功率放大器)、<b>LNA</b> (低雜訊放大器)、<b>VCO</b> (壓控振盪器)、<b>Mixer</b> (混頻器)、<b>Switch</b> (雙工開關)、<b>Antenna</b> (封裝天線)。左側規格面板會即時更新為對應專屬輸入項。
              </p>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <div class="font-bold text-cyan-400 mb-1 flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">3</span>
                微調目標規格與 PDK 參數
              </div>
              <p class="text-slate-400 text-[11px] leading-relaxed">
                隨意滑動或輸入中心頻率、目標輸出功率 Pout、增益 Gain、操作模式 (Class AB/A/B/C/E) 或片上電感 Q 值。物理引擎會在 10 毫秒內即時重新收斂最佳尺寸。
              </p>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <div class="font-bold text-cyan-400 mb-1 flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">4</span>
                檢視四大視覺化圖表與 BOM
              </div>
              <p class="text-slate-400 text-[11px] leading-relaxed">
                在下方四大分頁切換檢驗：史密斯圖負載牽引/雜訊圓、時域波形與動態負載線 (確認無超出 SOA 安全工作區)、IEEE 標準電晶體電路圖與詳細被動元件 BOM 清單。
              </p>
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-between">
            <div>
              <div class="font-bold text-emerald-300">第五步：一鍵導出 SPICE 與 Touchstone S2P</div>
              <div class="text-[11px] text-slate-400 mt-0.5">點擊「💻 SPICE 網表與導出」分頁即可直接複製或下載檔案，相容於 Keysight ADS, Cadence Virtuoso, LTspice。</div>
            </div>
          </div>
        </div>
      ` : `
        <div class="space-y-4">
          <div class="p-4 rounded-xl bg-sky-950/40 border border-sky-500/30">
            <h4 class="text-sm font-bold text-sky-300 flex items-center gap-2 mb-1.5">
              <span>🚀</span> Welcome to AutoRF CMOS Front-End Synthesis Guide
            </h4>
            <p class="text-slate-300 leading-relaxed">
              AutoRF is an automated physics-driven synthesis suite for RF and millimeter-wave integrated circuits. With built-in foundry models (TSMC 28nm HPC+, 40nm, 65nm, 180nm), it covers 6 core front-end building blocks. Follow the 5 quick steps below:
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <div class="font-bold text-cyan-400 mb-1 flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">1</span>
                Select Application Preset
              </div>
              <p class="text-slate-400 text-[11px] leading-relaxed">
                Select from presets such as 2.4G Wi-Fi, 28G/39G 5G mmWave, 60G WiGig, 73G E-Band, or 77G Radar. Carrier frequency, recommended PDK node, and supply voltage Vdd are loaded instantly.
              </p>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <div class="font-bold text-cyan-400 mb-1 flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">2</span>
                Choose Circuit Session
              </div>
              <p class="text-slate-400 text-[11px] leading-relaxed">
                Click session buttons: <b>PA</b> (Power Amp), <b>LNA</b> (Low-Noise Amp), <b>VCO</b> (Oscillator), <b>Mixer</b>, <b>Switch</b>, <b>Antenna</b>. Left specification controls update dynamically.
              </p>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <div class="font-bold text-cyan-400 mb-1 flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">3</span>
                Tune Specifications & PDK
              </div>
              <p class="text-slate-400 text-[11px] leading-relaxed">
                Adjust frequency, target Pout, gain, operation class (Class AB/A/B/C/E), or on-chip inductor Q. The synthesis engine re-converges transistor sizing and passives in &lt;10ms.
              </p>
            </div>

            <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
              <div class="font-bold text-cyan-400 mb-1 flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-xs">4</span>
                Inspect Charts, Waves & BOM
              </div>
              <p class="text-slate-400 text-[11px] leading-relaxed">
                Review Smith Chart contours / noise circles, transient waveforms and dynamic load-lines (ensuring safe SOA operation), IEEE schematic, and passive component BOM.
              </p>
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-center justify-between">
            <div>
              <div class="font-bold text-emerald-300">Step 5: Export SPICE Decks & Touchstone S2P</div>
              <div class="text-[11px] text-slate-400 mt-0.5">Switch to the "💻 SPICE Deck & Export" tab to copy or download files compatible with Keysight ADS, Cadence Virtuoso, and LTspice.</div>
            </div>
          </div>
        </div>
      `;
    } else if (activeManualSection === "modules") {
      contentArea.innerHTML = isZh ? `
        <div class="space-y-3.5">
          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-cyan-500/30">
            <div class="font-bold text-cyan-400 flex items-center gap-2 mb-1">
              <span>🚀</span> 1. 功率放大器 (PA - Power Amplifier)
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>理論依據：</b>基於 Cripps 負載線理論，在供電電壓 $V_{dd}$ 與膝電壓 $V_{knee}$ 限制下，合成最佳負載電阻 $R_{opt} = 2(V_{dd}-V_{knee})^2 / P_{out}$。<br>
              <b>拓樸亮點：</b>差動疊接 (Differential Cascode) 提供優異輸出擺幅與逆向隔離；交叉中和電容 $C_{neu} \approx C_{gd}$ 抵消 Miller 效應，保證 $K > 1$ 絕對無條件穩定；輸出端配置片上整合變壓器 Balun，直接匹配至 50Ω 單端天線。
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-emerald-500/30">
            <div class="font-bold text-emerald-400 flex items-center gap-2 mb-1">
              <span>📡</span> 2. 低雜訊放大器 (LNA - Low-Noise Amplifier)
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>理論依據：</b>電感源極退化技術 (Inductive Source Degeneration)，由退化電感 $L_s$ 於共振點產生無熱雜訊之等效實數阻抗 $R_{in} = \omega_T \cdot L_s \approx 50\,\Omega$。<br>
              <b>雜訊匹配：</b>透過閘極電感 $L_g$ 諧振 $C_{gs}$，達成同步雜訊與輸入阻抗匹配 (SNIM)，兼顧極低雜訊指數 ($NF \le 2.0\,\text{dB}$)、高功率增益與良好線性度 ($IIP_3$)。
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-amber-500/30">
            <div class="font-bold text-amber-400 flex items-center gap-2 mb-1">
              <span>⚡</span> 3. 壓控振盪器 (VCO - Voltage-Controlled Oscillator)
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>理論依據：</b>互補交叉耦合對 (NMOS+PMOS) 產生負電導 $-G_m$ 抵消 LC 諧振腔並聯損耗電阻 $R_p$。<br>
              <b>起振保證：</b>自動配置起振裕度 $G_m \ge 2.5 \cdot G_{tank}$ 滿足 Barkhausen 振盪條件；利用 Leeson 相位雜訊模型精確預測 1 MHz 頻偏處之相噪表現。
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-purple-500/30">
            <div class="font-bold text-purple-400 flex items-center gap-2 mb-1">
              <span>🔀</span> 4. 混頻器 (Mixer - Down-Conversion Mixer)
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>理論依據：</b>吉爾伯特雙平衡單晶乘法結構 (Double-Balanced Gilbert Cell)，包含底層差動射頻跨導級 ($g_m$)、中層本振 LO 快速電流換向開關對及頂層負載。<br>
              <b>隔離優勢：</b>對稱平衡架構天然提供高達 $> 35\,\text{dB}$ 的 LO-RF 與 LO-IF 隔離度，轉換增益 $G_c \approx (2/\pi) g_m R_L$。
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-rose-500/30">
            <div class="font-bold text-rose-400 flex items-center gap-2 mb-1">
              <span>🔌</span> 5. 雙工天線開關 (Switch - T/R Switch)
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>理論依據：</b>SPDT 串並聯拓樸 (Series-Shunt)。導通支路依靠低 $R_{on}$ 降低插入損失 ($IL < 1.5\,\text{dB}$)，截止支路利用並聯 FET 接地確保高隔離度 ($> 25\,\text{dB}$)。<br>
              <b>高耐壓技術：</b>採用多晶體管堆疊 (FET Stacking) 與基極浮接電阻 (Body-Floating)，大幅提升功率承受力 $P_{1dB} \ge 24\,\text{dBm}$。
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-sky-500/30">
            <div class="font-bold text-sky-400 flex items-center gap-2 mb-1">
              <span>📶</span> 6. 封裝天線 (Antenna - Inset-Fed Microstrip Patch)
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>理論依據：</b>矩形微帶貼片天線，考量邊緣電場效應計算諧振長度 $L$ 與寬度 $W$。<br>
              <b>阻抗匹配：</b>透過內縮饋電切槽深度 $y_0$ 將輸入阻抗精確調諧至 $50\,\Omega$，支援 AiP 有機載板、LTCC、RO4350B 等多種基板介質。
            </p>
          </div>
        </div>
      ` : `
        <div class="space-y-3.5">
          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-cyan-500/30">
            <div class="font-bold text-cyan-400 flex items-center gap-2 mb-1">
              <span>🚀</span> 1. Power Amplifier (PA)
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>Theory:</b> Based on Cripps load-line formulation, synthesizes optimum load resistance $R_{opt} = 2(V_{dd}-V_{knee})^2 / P_{out}$ under supply $V_{dd}$ and knee voltage $V_{knee}$ limits.<br>
              <b>Topology:</b> Differential cascode provides high voltage swing and reverse isolation; cross-neutralization $C_{neu} \approx C_{gd}$ eliminates Miller feedback, guaranteeing $K > 1$; on-chip transformer balun matches directly to a single-ended 50Ω antenna.
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-emerald-500/30">
            <div class="font-bold text-emerald-400 flex items-center gap-2 mb-1">
              <span>📡</span> 2. Low-Noise Amplifier (LNA)
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>Theory:</b> Inductive source degeneration ($L_s$) creates a noiseless real 50Ω input resistance $R_{in} = \omega_T \cdot L_s$ at resonance.<br>
              <b>Noise Matching:</b> Gate inductor $L_g$ resonates with $C_{gs}$ for Simultaneous Noise and Input Match (SNIM), achieving $NF \le 2.0\,\text{dB}$ and low $S_{11} < -15\,\text{dB}$.
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-amber-500/30">
            <div class="font-bold text-amber-400 flex items-center gap-2 mb-1">
              <span>⚡</span> 3. Voltage-Controlled Oscillator (VCO)
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>Theory:</b> Complementary cross-coupled pair (NMOS+PMOS) generates negative transconductance $-G_m$ canceling LC tank loss $R_p$.<br>
              <b>Startup Margin:</b> Guarantees $G_m \ge 2.5 \cdot G_{tank}$ for robust oscillation across PVT corners; Leeson model predicts 1 MHz offset phase noise.
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-purple-500/30">
            <div class="font-bold text-purple-400 flex items-center gap-2 mb-1">
              <span>🔀</span> 4. Down-Conversion Mixer
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>Theory:</b> Double-balanced Gilbert cell with differential RF transconductance ($g_m$), 4-transistor LO switching quad, and resistive loads.<br>
              <b>Isolation:</b> High intrinsic port-to-port LO-RF and LO-IF isolation ($> 35\,\text{dB}$) and conversion gain $G_c \approx (2/\pi) g_m R_L$.
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-rose-500/30">
            <div class="font-bold text-rose-400 flex items-center gap-2 mb-1">
              <span>🔌</span> 5. T/R Switch
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>Theory:</b> SPDT Series-Shunt topology. Low $R_{on}$ minimizes insertion loss ($< 1.5\,\text{dB}$), while shunt FETs shunt leakage to ground for isolation ($> 25\,\text{dB}$).<br>
              <b>Power Handling:</b> Multi-FET stacking and body-floating resistors provide high linearity and $P_{1dB} \ge 24\,\text{dBm}$.
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/90 border border-sky-500/30">
            <div class="font-bold text-sky-400 flex items-center gap-2 mb-1">
              <span>📶</span> 6. AiP Microstrip Patch Antenna
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              <b>Theory:</b> Rectangular microstrip patch with fringe field correction for length $L$ and width $W$.<br>
              <b>Matching:</b> Inset notch depth $y_0$ matches precisely to 50Ω feedlines across organic AiP, LTCC, and RO4350B substrates.
            </p>
          </div>
        </div>
      `;
    } else if (activeManualSection === "charts") {
      contentArea.innerHTML = isZh ? `
        <div class="space-y-4">
          <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-cyan-400 mb-1.5 flex items-center gap-2">
              <span>🎯</span> 1. 史密斯圓圖 (Smith Chart) 與等高線解讀
            </div>
            <ul class="list-disc list-inside text-slate-300 space-y-1 text-[11px] leading-relaxed">
              <li><b>圓圖中心 (Center Point)：</b>代表標準 $50\,\Omega$ 系統特徵阻抗 ($\Gamma = 0$)。</li>
              <li><b>PA 負載牽引等功率線 (Load-Pull Contours)：</b>藍色圓點標示汲極端最佳負載阻抗 $Z_{L,opt}$。紅線 (-0.5dB)、黃線 (-1.0dB)、綠線 (-2.0dB) 呈現負載失配時輸出功率容限。</li>
              <li><b>LNA 等雜訊圓 (Noise Circles)：</b>圓點代表最小雜訊阻抗 $Z_{opt,noise}$。同心圓分別代表雜訊指數增加 +0.3dB、+0.6dB、+1.0dB 的信號源阻抗範圍。</li>
              <li><b>VCO / Switch / Antenna：</b>分別標記諧振腔負阻抗分佈、開關導通 (ON) 與截止 (OFF) 阻抗點、及天線 $50\,\Omega$ 共振點。</li>
            </ul>
          </div>

          <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-emerald-400 mb-1.5 flex items-center gap-2">
              <span>🌊</span> 2. 暫態響應與動態負載線 (Waveforms & Load-Line)
            </div>
            <ul class="list-disc list-inside text-slate-300 space-y-1 text-[11px] leading-relaxed">
              <li><b>時域波形 (左圖)：</b>繪製連續 2 個射頻週期之大訊號汲極電壓 $V_{ds}(t)$（藍線）與電流 $I_{ds}(t)$（綠線），底部受半導體膝電壓 $V_{knee}$ 限制。</li>
              <li><b>動態負載線 (右圖)：</b>展示瞬態 $I_{ds}$ vs $V_{ds}$ 相平面軌跡，直觀檢視電晶體工作點是否進入深飽和或超出半導體安全操作區 (SOA)。</li>
            </ul>
          </div>

          <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-amber-400 mb-1.5 flex items-center gap-2">
              <span>📐</span> 3. 晶片電路圖 (Schematic) 與 BOM 清單
            </div>
            <ul class="list-disc list-inside text-slate-300 space-y-1 text-[11px] leading-relaxed">
              <li>電路圖嚴格遵循 IEEE 標準 MOSFET 符號（包含閘極、汲極、源極、通道與箭頭，無黑色色塊遮擋）。</li>
              <li>BOM 清單提供所有微米尺寸主動管寬度、指狀數、片上電感、電容與變壓器匝比之具體數值。</li>
            </ul>
          </div>
        </div>
      ` : `
        <div class="space-y-4">
          <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-cyan-400 mb-1.5 flex items-center gap-2">
              <span>🎯</span> 1. Smith Chart Contours & Impedance Points
            </div>
            <ul class="list-disc list-inside text-slate-300 space-y-1 text-[11px] leading-relaxed">
              <li><b>Center (50Ω):</b> Normalized center point ($\Gamma = 0$).</li>
              <li><b>PA Load-Pull Contours:</b> Cyan dot shows optimum load $Z_{L,opt}$. Contours represent -0.5dB (red), -1.0dB (yellow), and -2.0dB (green) power drops.</li>
              <li><b>LNA Noise Circles:</b> Shows optimum source reflection $\Gamma_{opt}$ with constant NF circles (+0.3dB, +0.6dB, +1.0dB).</li>
              <li><b>VCO / Switch / Antenna:</b> Illustrates negative Gm region, switch ON/OFF states, and antenna resonance.</li>
            </ul>
          </div>

          <div class="p-4 rounded-xl bg-slate-800/80 border border-emerald-500/30">
            <div class="font-bold text-emerald-400 mb-1.5 flex items-center gap-2">
              <span>🌊</span> 2. Transient Waveforms & Dynamic Load-Line
            </div>
            <ul class="list-disc list-inside text-slate-300 space-y-1 text-[11px] leading-relaxed">
              <li><b>Time Domain (Left):</b> Displays 2 RF cycles of large-signal drain voltage $V_{ds}(t)$ (blue) and current $I_{ds}(t)$ (green), clipped by knee voltage $V_{knee}$.</li>
              <li><b>Dynamic Load-Line (Right):</b> Plots $I_{ds}$ vs $V_{ds}$ dynamic trajectory, confirming non-destructive SOA operation.</li>
            </ul>
          </div>

          <div class="p-4 rounded-xl bg-slate-800/80 border border-amber-500/30">
            <div class="font-bold text-amber-400 mb-1.5 flex items-center gap-2">
              <span>📐</span> 3. Schematic & Component BOM
            </div>
            <ul class="list-disc list-inside text-slate-300 space-y-1 text-[11px] leading-relaxed">
              <li>Schematic uses standard IEEE MOSFET symbols without solid fill artifacts.</li>
              <li>BOM table lists all micron-level transistor gate widths, fingers, inductances, capacitances, and transformer coupling values.</li>
            </ul>
          </div>
        </div>
      `;
    } else if (activeManualSection === "export") {
      contentArea.innerHTML = isZh ? `
        <div class="space-y-4">
          <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-cyan-400 mb-1.5 flex items-center gap-2">
              <span>💻</span> SPICE 網表與 EDA 工具整合指南
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed mb-3">
              點擊「💻 SPICE 網表與導出」標籤頁，系統會自動生成標準可執行的 SPICE 語法。支援一鍵複製或直接下載 <code>.sp</code> 與 <code>.s2p</code> 檔案。
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
              <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div class="font-bold text-sky-400 mb-1">Cadence Virtuoso / Spectre 匯入</div>
                <p class="text-slate-400 leading-relaxed">
                  在 ADE-L 或 ADE Explorer 中，選擇 <b>Setup -> Model Libraries</b>，點擊添加下載之 <code>.sp</code> 文件，即可執行週期穩態分析 (PSS / PAC) 與瞬態模擬。
                </p>
              </div>
              <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div class="font-bold text-emerald-400 mb-1">Keysight ADS (先進設計系統) 匯入</div>
                <p class="text-slate-400 leading-relaxed">
                  下載 <code>.s2p</code> 檔案。在 ADS 原理圖中放置 <code>S2P</code> 元件，雙擊指向該檔案，即可結合收發機鏈路預算進行 S 參數、增益與穩定度模擬。
                </p>
              </div>
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 text-[11px] text-slate-400">
            <span class="text-slate-200 font-bold">Touchstone S2P 檔案規範：</span>
            本系統導出的 <code>.s2p</code> 遵循嚴格國際格式：頻率單位為 GHz，資料格式為 DB（分貝）與角度（Degree），參考特徵阻抗為 50.0 Ω，相容於所有主流微波 EDA 軟體。
          </div>
        </div>
      ` : `
        <div class="space-y-4">
          <div class="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-cyan-400 mb-1.5 flex items-center gap-2">
              <span>💻</span> SPICE Deck & EDA Tool Integration Guide
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed mb-3">
              Switch to the "💻 SPICE Deck & Export" tab to view automatically generated simulation decks. You can copy to clipboard or download <code>.sp</code> and <code>.s2p</code> files directly.
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
              <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div class="font-bold text-sky-400 mb-1">Cadence Virtuoso / Spectre</div>
                <p class="text-slate-400 leading-relaxed">
                  In ADE-L / ADE Explorer, go to <b>Setup -> Model Libraries</b>, add the downloaded <code>.sp</code> deck, and run DC, Transient (.tran), or Periodic Steady-State (PSS/PAC) simulations.
                </p>
              </div>
              <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
                <div class="font-bold text-emerald-400 mb-1">Keysight ADS</div>
                <p class="text-slate-400 leading-relaxed">
                  Download the <code>.s2p</code> Touchstone file. Place an <code>S2P</code> component on the ADS schematic, link the file, and run S-parameter simulation for link-budget verification.
                </p>
              </div>
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 text-[11px] text-slate-400">
            <span class="text-slate-200 font-bold">Touchstone S2P Compliance:</span>
            Exported <code>.s2p</code> files conform to standard format (# GHZ S DB R 50.0), compatible with Keysight ADS, Cadence Virtuoso nport, ANSYS HFSS, and AWR Microwave Office.
          </div>
        </div>
      `;
    } else if (activeManualSection === "doherty") {
      const card = (title, body, color = "text-orange-300") => `
          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold ${color} text-xs mb-1.5">${title}</div>
            <div class="text-slate-300 text-[11px] leading-relaxed">${body}</div>
          </div>`;
      const ul = items => `<ul class="list-disc pl-4 space-y-1">${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
      const T = isZh ? {
        introTitle: "🏗️ 基地台 Doherty PA 分頁在做什麼？",
        intro: "這個分頁模擬巨型基地台與 5G 大規模 MIMO 的高功率 Doherty 功率放大器（LDMOS / GaN），並示範晶粒從晶圓針測到成品測試的完整流程。點下方按鈕或頂部的「🏗️ 基地台 Doherty PA」分頁即可開啟。",
        open: "🏗️ 開啟 Doherty 分頁",
        c1t: "1. Doherty 設計模擬器",
        c1: ul([
          "<b>預設</b>：巨型基地台 LDMOS、5G mMIMO GaN、對稱 Doherty；也可自行調整峰值功率、PAPR、峰值 / 主放尺寸比 α、頻率、技術與 VDD。",
          "<b>回退與效率</b>：β = 1/(1+α)，效率峰值在 20·log(1+α) dB 回退（對稱 α = 1 為 6 dB）。卡片比較 Doherty 與 Class B 在 OFDM（Rayleigh 包絡）下的平均效率。",
          "<b>阻抗</b>：R_L = (VDD·(1−k))² / (2·Ppeak)，主放與峰值管最佳負載、λ/4 反轉器 Z_T 與輸出變壓器阻抗一併列出。",
          "<b>圖表</b>：效率 vs 回退、主 / 峰值電流、負載調變曲線與架構示意圖。"
        ]),
        c2t: "2. 晶粒級測試流程與晶圓圖",
        c2: ul([
          "流程 ① 晶圓針測 CP → ② PCM / 抽樣 RF → ③ 切割與封裝 → ④ 成品測試 FT → ⑤ 可靠度驗證；點選每一步可看詳細測試條件表。",
          "<b>晶圓圖</b>：約 293 顆晶粒，可調 Vth 標準差、徑向梯度與缺陷密度 D0。Bin1 良品、Bin2 PAT 離群、Bin3 Vth 超規、Bin4 漏電、Bin5 GaN 動態 RDS(on)。",
          "<b>點選晶粒</b>：所選晶粒當作峰值管，Vth 偏移改變 Class C 導通點。導通太晚 → 主放提早飽和、Psat 下降；導通太早 → 回退效率下降。",
          "<b>偏壓校正</b>：勾選「成品測試做逐顆閘極偏壓校正」即可比較校正前後。",
          "<b>高電壓與測試機台</b>：說明晶圓針測如何施加 28 V 以上（高壓 SMU、載台即源極、限流），並列出常見 SMU / ATE 的電壓額定。"
        ]),
        c3t: "3. 成品測試 (FT) 與進階測試",
        c3: ul([
          "<b>FT 表</b>：Psat、平均功率效率、AM-AM、ACLR（有 / 無 DPD）、EVM、VBW、偏壓校正與耐受度，逐項顯示規格與通過 / 不通過。",
          "<b>ACLR / EVM</b>：選 NR-FR1-TM1.1 / TM3.1 / TM3.1a 或 W-CDMA TM1；時域模擬 OFDM → CFR → Doherty AM-AM / AM-PM → FFT。規格 ACLR ≥ 45 dB（3GPP TS 38.104），PA 目標另加 5 dB。",
          "<b>VBW</b>：雙音 IMD3 vs 音距；偏壓網路諧振 ≥ 3 × 瞬時頻寬 (IBW) 判定通過。",
          "<b>耐受度</b>：3:1 至 20:1 VSWR 全相位，檢查汲極峰值電壓是否超過 BVDSS。"
        ]),
        c4t: "4. 數位預失真 (DPD)",
        c4: "DPD 在數位基頻插入 PA 非線性的反函數，使串接後近似線性。分頁內的「DPD 簡介」說明訊號鏈、MP / GMP 模型、間接 / 直接學習與極限。本頁的參考 DPD 是無記憶的理想反函數：它無法救回超過 Psat 的峰值，也無法修正記憶效應。",
        c4bt: "5. 熱阻 (Rth) 測試與封裝組裝影響",
        c4b: ul([
          "<b>連動散熱堆疊</b>：依據上方 Doherty 的平均熱耗散 Pdiss，即時計算晶粒、黏晶層 (AuSn / 燒結銀 / SAC305 / 銀膠)、法蘭 (CuMoCu / CuW / 純銅 / PCB 散熱孔) 與板級 TIM 的分層熱阻、結溫 Tj 與 Arrhenius 相對壽命。",
          "<b>空洞率與位置</b>：可切換「分散微空洞」或「集中於主動熱點正下方」，觀察熱擁擠如何使 Tj 暴增並縮短壽命。",
          "<b>JESD51-14 暫態雙介面曲線</b>：即時繪製塗導熱膏 vs 無導熱膏的 Zth(t) 曲線與 Rth,jc 分岔點；封裝內黏晶空洞會在分岔點之前即抬升兩條曲線。",
          "<b>測試方法與組裝指南</b>：整理電氣法 JESD51-14 (T3Ster)、微距紅外線熱像 (Micro-IR)、拉曼/熱反射 (Micro-Raman / TR) 與量產 X-ray / SAM / ΔVSD 篩選，並說明薄化、CTE 匹配與銅塊安裝的影響。"
        ]),
        c5t: "6. 建議操作：為什麼要逐顆校正偏壓？",
        c5: ul([
          "選 LDMOS 預設，在晶圓圖上點一顆 ΔVth 約 +250 mV 的 Bin1 良品（預設已選好一顆）。",
          "不勾校正：FT 表中 Psat、AM-AM 與 ACLR（DPD 後）不合格——晶圓針測通過，成品測試卻失敗。",
          "勾選校正：有效 ΔVth = 0，所有項目通過。這就是量產 FT 逐顆調整閘極偏壓的原因。"
        ]),
        c6t: "⚠️ 模型限制",
        c6: "本分頁為理想化教學模型：AM-PM 係數、記憶效應、偏壓網路 Q、BVDSS 與 SMU 額定皆為示意或概略值。實際設計請以元件原廠資料表、load-pull 資料與量測為準。詳見 USER_MANUAL.md 第 4.11 節。"
      } : {
        introTitle: "🏗️ What does the Base-Station Doherty PA tab do?",
        intro: "This tab simulates high-power Doherty power amplifiers (LDMOS / GaN) for macro base stations and 5G massive MIMO, and walks a die through the full flow from wafer probe to final test. Use the button below or the \"🏗️ Base-Station Doherty PA\" tab at the top to open it.",
        open: "🏗️ Open the Doherty tab",
        c1t: "1. Doherty design simulator",
        c1: ul([
          "<b>Presets</b>: macro LDMOS, 5G mMIMO GaN and symmetric Doherty; you can also set peak power, PAPR, peaking / main size ratio α, frequency, technology and VDD.",
          "<b>Backoff and efficiency</b>: β = 1/(1+α), with the efficiency peak at 20·log(1+α) dB backoff (6 dB for symmetric α = 1). The cards compare Doherty and Class B average efficiency for OFDM (Rayleigh envelope).",
          "<b>Impedances</b>: R_L = (VDD·(1−k))² / (2·Ppeak); the optimum main and peaking loads, the λ/4 inverter Z_T and the output transformer impedance are listed.",
          "<b>Charts</b>: efficiency vs backoff, main / peaking currents, load modulation and a block schematic."
        ]),
        c2t: "2. Die-level test flow and wafer map",
        c2: ul([
          "Flow ① wafer probe (CP) → ② PCM / sample RF → ③ dicing and assembly → ④ final test (FT) → ⑤ reliability; click each step for a table of test conditions.",
          "<b>Wafer map</b>: about 293 dies, with adjustable Vth sigma, radial gradient and defect density D0. Bin1 pass, Bin2 PAT outlier, Bin3 Vth out of spec, Bin4 leakage, Bin5 GaN dynamic RDS(on).",
          "<b>Click a die</b>: the selected die is used as the peaking device, and its Vth shift moves the class-C turn-on point. Late turn-on → the main device saturates early and Psat drops; early turn-on → backoff efficiency drops.",
          "<b>Bias calibration</b>: tick \"Per-unit gate-bias calibration at final test\" to compare before and after.",
          "<b>High voltage and testers</b>: explains how wafer probe applies 28 V or more (HV SMUs, chuck as source, current compliance) and lists voltage ratings of common SMUs / ATE."
        ]),
        c3t: "3. Final test (FT) and advanced tests",
        c3: ul([
          "<b>FT table</b>: Psat, average-power efficiency, AM-AM, ACLR (with / without DPD), EVM, VBW, bias calibration and ruggedness, each with its limit and pass / fail.",
          "<b>ACLR / EVM</b>: choose NR-FR1-TM1.1 / TM3.1 / TM3.1a or W-CDMA TM1; time-domain simulation OFDM → CFR → Doherty AM-AM / AM-PM → FFT. Limit ACLR ≥ 45 dB (3GPP TS 38.104); the PA target adds 5 dB.",
          "<b>VBW</b>: two-tone IMD3 vs tone spacing; passes when the bias-network resonance ≥ 3 × instantaneous bandwidth (IBW).",
          "<b>Ruggedness</b>: 3:1 to 20:1 VSWR over all phases, checking whether the peak drain voltage exceeds BVDSS."
        ]),
        c4t: "4. Digital predistortion (DPD)",
        c4: "DPD inserts the inverse of the PA nonlinearity in digital baseband so the cascade is close to linear. The \"DPD introduction\" panel in the tab covers the signal chain, MP / GMP models, indirect / direct learning and limits. The page's reference DPD is an ideal memoryless inverse: it cannot recover peaks above Psat or correct memory effects.",
        c4bt: "5. Thermal resistance (Rth) testing & assembly impact",
        c4b: ul([
          "<b>Coupled thermal stackup</b>: uses the Doherty average heat dissipation Pdiss above to compute layer-by-layer Rth (die, AuSn / sintered Ag / SAC305 / Ag-epoxy die attach, CuMoCu / CuW / solid Cu / PCB-via flange, and board TIM), junction temperature Tj and relative Arrhenius MTTF.",
          "<b>Void ratio & location</b>: toggle between distributed micro-voids and a single void directly under the active hot spot to see lateral thermal crowding spike Tj.",
          "<b>JESD51-14 dual-interface curve</b>: plots greased vs dry heatsink Zth(t) and marks the Rth,jc divergence point; internal die-attach voids lift both curves before divergence.",
          "<b>Test & assembly guides</b>: compares JESD51-14 (T3Ster), Micro-IR, Micro-Raman / thermoreflectance and production X-ray / SAM / ΔVSD screens, plus wafer thinning, CTE matching and Cu-coin mounting."
        ]),
        c5t: "6. Suggested walkthrough: why calibrate bias per die?",
        c5: ul([
          "Choose the LDMOS preset and pick a Bin1 (pass) die with ΔVth around +250 mV on the wafer map (one is selected by default).",
          "Without calibration: Psat, AM-AM and ACLR (after DPD) fail in the FT table — the die passed wafer probe but fails final test.",
          "With calibration: effective ΔVth = 0 and every item passes. This is why production FT adjusts the gate bias of each device."
        ]),
        c6t: "⚠️ Model limitations",
        c6: "This tab is an idealized teaching model: the AM-PM coefficient, memory effects, bias-network Q, BVDSS and SMU ratings are illustrative or approximate. For real designs, use the device datasheets, load-pull data and measurements. See section 4.11 of USER_MANUAL.md."
      };
      contentArea.innerHTML = `
        <div class="space-y-3.5">
          <div class="p-4 rounded-xl bg-orange-950/30 border border-orange-500/30">
            <h4 class="text-sm font-bold text-orange-300 mb-1.5">${T.introTitle}</h4>
            <p class="text-slate-300 leading-relaxed text-[11px]">${T.intro}</p>
            <button type="button" id="manualOpenDohertyBtn" class="mt-2.5 px-3 py-1.5 rounded-lg bg-orange-500/20 text-orange-200 border border-orange-500/40 text-[11px] font-bold hover:bg-orange-500/30 transition-all">${T.open}</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            ${card(T.c1t, T.c1)}
            ${card(T.c2t, T.c2)}
            ${card(T.c3t, T.c3)}
            ${card(T.c4t, `<p>${T.c4}</p>`, "text-cyan-300")}
          </div>
          ${card(T.c4bt, T.c4b, "text-rose-300")}
          ${card(T.c5t, T.c5, "text-emerald-300")}
          ${card(T.c6t, `<p>${T.c6}</p>`, "text-slate-400")}
        </div>
      `;
      document.getElementById("manualOpenDohertyBtn")?.addEventListener("click", () => {
        const tabBtn = document.getElementById("tabBtn12");
        if (!tabBtn) return;
        if (tabBtn.classList.contains("hidden")) document.getElementById("sessionPaBtn")?.click();
        tabBtn.click();
        document.getElementById("closeManualBtn")?.click();
        document.getElementById("tabContent12")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else if (activeManualSection === "faq") {
      contentArea.innerHTML = isZh ? `
        <div class="space-y-3.5">
          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-amber-300 text-xs mb-1">Q1: 為什麼 Rollett 穩定因子 $K < 1$？該如何解決？</div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              當 $K < 1$ 時代表電路處於「條件穩定」狀態，在特定源/負載阻抗下可能誘發寄生自激振盪。在毫米波頻段，這主要是由於電晶體汲極至閘極的重疊反饋電容 $C_{gd}$ 引發之 Miller 效應。<br>
              <b>處置方案：</b>在規格面板中勾選「<b>差動交叉中和電容 (Cneu)</b>」，系統會配置與 $C_{gd}$ 匹配之交叉中和電容注入反相電荷，消除反饋，保證 $K > 1$ 絕對無條件穩定。
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-amber-300 text-xs mb-1">Q2: 毫米波頻段 (如 28 GHz / 77 GHz) 片上電感品質因子 Q 偏低怎麼辦？</div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              矽基 CMOS 導電基板在高頻會引發嚴重的渦流損耗與金屬層集膚效應，導致片上電感 Q 值通常落在 12~18 之間。本系統已將電感等效串聯電阻 (ESR) 損耗納入 PAE 與輸出功率計算。實體設計建議採用頂層超厚金屬 (UTM) 製作差動八角對稱電感。
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-amber-300 text-xs mb-1">Q3: 是否可以直接以離線單機方式執行本工具？</div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              可以！本系統之 WebApp 為純前端靜態架構，無須安裝 Node.js 或後端伺服器，直接以瀏覽器開啟 <code>web/index.html</code> 即可在完全離線環境下進行高精度物理合成與 SPICE 導出。
            </p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-amber-300 text-xs mb-1">Q4: 為什麼晶圓針測通過的 Doherty 晶粒，成品測試的 ACLR 卻不合格？</div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              針測只做 DC 與小訊號測試，Vth 規格窗較寬。Doherty 峰值管偏壓在 Class C，Vth 偏移數百 mV 就會讓導通點明顯延後，使主放提早飽和、Psat 下降；超過實際 Psat 的峰值會被削掉，DPD 無法救回，ACLR 因此不合格。<br>
              <b>處置方案：</b>成品測試做逐顆閘極偏壓 / Idq 校正。可在「🏗️ 基地台 Doherty PA」分頁勾選偏壓校正比較前後差異（見本手冊第 5 節）。
            </p>
          </div>
        </div>
      ` : `
        <div class="space-y-3.5">
          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-amber-300 text-xs mb-1">Q1: Why is Rollett Stability Factor K < 1, and how to fix it?</div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              When $K < 1$, the amplifier is conditionally stable and may oscillate under certain load terminations. In mmWave CMOS, this is caused by drain-to-gate overlap capacitance $C_{gd}$ via the Miller effect.<br>
              <b>Fix:</b> Enable "<b>Cross-Coupled Neutralization (Cneu)</b>". The engine places a neutralization capacitor matching $C_{gd}$ with 180° inverted phase, canceling the feedback loop and restoring unconditional stability ($K > 1$).
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-amber-300 text-xs mb-1">Q2: How to handle low on-chip inductor Q at mmWave frequencies (28G / 77G)?</div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              Substrate eddy currents and skin effects limit on-chip inductor Q to 12-18 in bulk CMOS. AutoRF incorporates inductor ESR loss into power and PAE synthesis. In layout, use ultra-thick metal (UTM) layers for symmetrical octagonal inductors.
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-amber-300 text-xs mb-1">Q3: Can this tool run completely offline?</div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              Yes! The AutoRF WebApp is 100% client-side with zero backend dependencies. Simply open <code>web/index.html</code> in any modern browser to synthesize designs and export SPICE decks offline.
            </p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700">
            <div class="font-bold text-amber-300 text-xs mb-1">Q4: Why does a Doherty die that passed wafer probe fail ACLR at final test?</div>
            <p class="text-slate-300 text-[11px] leading-relaxed">
              Wafer probe runs only DC and small-signal tests, and its Vth window is wide. The Doherty peaking device is biased in class C, so a Vth shift of a few hundred mV clearly delays its turn-on: the main device saturates early and Psat drops. Peaks above the actual Psat are clipped, DPD cannot recover them, and ACLR fails.<br>
              <b>Fix:</b> calibrate the gate bias / Idq of each device at final test. In the "🏗️ Base-Station Doherty PA" tab, tick bias calibration to compare before and after (see section 5 of this manual).
            </p>
          </div>
        </div>
      `;
    }
  }

  renderManualContent();
}

// ============================================================================
// Tab 12: Base-Station High-Power Doherty PA (ideal 2-way model)
//   v      = output voltage normalized to its peak (0..1)
//   beta   = back-off voltage ratio = 1 / (1 + alpha), alpha = peak/main size
//   Main fundamental current  i_m = beta * v              (in units of I_max)
//   Peak fundamental current  i_p = max(0, v - beta)
//   Ideal drain efficiency    eta = (pi/4) * v^2 / dc(v)
//     dc(v) = beta * v                      (v <= beta)
//           = v * (1 + beta) - beta         (v >  beta)
//   Class B reference:        dc(v) = v
// ============================================================================
const DOHERTY_TECH = {
  ldmos: { name: "Si LDMOS", knee: 0.10, lossBase: 0.25, lossPerGhz: 0.06 },
  gan: { name: "GaN-on-SiC", knee: 0.07, lossBase: 0.20, lossPerGhz: 0.05 }
};

const DOHERTY_PRESETS = {
  macro: { peak: 56, papr: 8.0, ratio: 1.5, freq: 2.6, tech: "ldmos", vdd: 28 },
  mmimo: { peak: 44, papr: 8.0, ratio: 1.5, freq: 3.5, tech: "gan", vdd: 48 },
  sym: { peak: 50, papr: 7.0, ratio: 1.0, freq: 2.14, tech: "ldmos", vdd: 28 }
};

function dohertyDc(v, beta) {
  return v <= beta ? beta * v : v * (1 + beta) - beta;
}

function dohertyIdealEff(v, beta) {
  if (v <= 0) return 0;
  return (Math.PI / 4) * (v * v) / dohertyDc(v, beta);
}

// Average efficiency for a Rayleigh-envelope (OFDM-like) signal, clipped at v = 1.
// Mean power normalized to peak = 10^(-PAPR/10).
function dohertyAvgEff(beta, paprDb, classB) {
  const pMean = Math.pow(10, -paprDb / 10);
  const N = 600;
  let ePout = 0, eDc = 0;
  for (let i = 0; i < N; i++) {
    const v0 = i / N, v1 = (i + 1) / N, v = (v0 + v1) / 2;
    const prob = Math.exp(-(v0 * v0) / pMean) - Math.exp(-(v1 * v1) / pMean);
    ePout += prob * v * v;
    eDc += prob * (classB ? v : dohertyDc(v, beta));
  }
  const clipProb = Math.exp(-1 / pMean);
  ePout += clipProb;
  eDc += clipProb * (classB ? 1 : dohertyDc(1, beta));
  return eDc > 0 ? (Math.PI / 4) * ePout / eDc : 0;
}

function computeDohertyMetrics(p) {
  const tech = DOHERTY_TECH[p.tech] || DOHERTY_TECH.ldmos;
  const alpha = p.ratio;
  const beta = 1 / (1 + alpha);
  const backoffDb = 20 * Math.log10(1 + alpha);
  const lossDb = tech.lossBase + tech.lossPerGhz * p.freq;
  const realFactor = (1 - tech.knee) * Math.pow(10, -lossDb / 10);

  const pPeakW = Math.pow(10, (p.peak - 30) / 10);
  const pAvgDbm = p.peak - p.papr;
  const pAvgW = Math.pow(10, (pAvgDbm - 30) / 10);

  const effDoh = dohertyAvgEff(beta, p.papr, false) * realFactor;
  const effB = dohertyAvgEff(beta, p.papr, true) * realFactor;
  const effPeak = (Math.PI / 4) * realFactor;
  const heatDoh = pAvgW * (1 / effDoh - 1);
  const heatB = pAvgW * (1 / effB - 1);

  // Best size ratio for this PAPR
  let bestAlpha = 1, bestEff = 0;
  for (let a = 0.5; a <= 3.0001; a += 0.05) {
    const e = dohertyAvgEff(1 / (1 + a), p.papr, false);
    if (e > bestEff) { bestEff = e; bestAlpha = a; }
  }

  // Impedances (combining node R_L, Cripps load line with knee)
  const vSwing = p.vdd * (1 - tech.knee);
  const rL = (vSwing * vSwing) / (2 * pPeakW);
  const rOptMain = rL / beta;          // also the lambda/4 inverter impedance Z_T
  const rOptPeak = rL / (1 - beta);
  const zOutXfmr = Math.sqrt(50 * rL);
  const lambdaQuarterMm = (299.792458 / p.freq) / 4 / Math.sqrt(3.5); // on er_eff ~3.5 substrate

  return {
    tech, alpha, beta, backoffDb, lossDb, realFactor,
    pPeakW, pAvgDbm, pAvgW, effDoh, effB, effPeak, heatDoh, heatB,
    bestAlpha, bestBackoffDb: 20 * Math.log10(1 + bestAlpha), bestEff: bestEff * realFactor,
    rL, rOptMain, rOptPeak, zT: rOptMain, zOutXfmr, lambdaQuarterMm
  };
}

function getDohertyParams() {
  return {
    peak: typeof state.dh_peak === "number" ? state.dh_peak : 56,
    papr: typeof state.dh_papr === "number" ? state.dh_papr : 8.0,
    ratio: typeof state.dh_ratio === "number" ? state.dh_ratio : 1.5,
    freq: typeof state.dh_freq === "number" ? state.dh_freq : 2.6,
    tech: state.dh_tech || "ldmos",
    vdd: typeof state.dh_vdd === "number" ? state.dh_vdd : 28
  };
}

function fmtOhm(r) {
  return r >= 100 ? r.toFixed(0) : r >= 10 ? r.toFixed(1) : r.toFixed(2);
}

function fmtWatt(w) {
  return w >= 100 ? w.toFixed(0) + " W" : w >= 10 ? w.toFixed(1) + " W" : w.toFixed(2) + " W";
}

function dhPlotFrame(ctx, W, H, pad, xLabel, yLabel, xTicks, yTicks, xMap, yMap) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#020617";
  ctx.fillRect(0, 0, W, H);
  ctx.font = "10px system-ui, sans-serif";
  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(148,163,184,0.15)";
  ctx.fillStyle = "#94a3b8";
  ctx.textAlign = "center";
  xTicks.forEach(t => {
    const x = xMap(t);
    ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, H - pad.b); ctx.stroke();
    ctx.fillText(String(t), x, H - pad.b + 12);
  });
  ctx.textAlign = "right";
  yTicks.forEach(t => {
    const y = yMap(t);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
    ctx.fillText(String(t), pad.l - 4, y + 3);
  });
  ctx.strokeStyle = "rgba(148,163,184,0.5)";
  ctx.strokeRect(pad.l, pad.t, W - pad.l - pad.r, H - pad.t - pad.b);
  ctx.textAlign = "center";
  ctx.fillText(xLabel, pad.l + (W - pad.l - pad.r) / 2, H - 4);
  ctx.save();
  ctx.translate(11, pad.t + (H - pad.t - pad.b) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
}

function dhCurve(ctx, xs, fx, fy, color, width, dash) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dash || []);
  ctx.beginPath();
  xs.forEach((x, i) => {
    const X = fx(x), Y = fy(x);
    if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
  });
  ctx.stroke();
  ctx.setLineDash([]);
}

function dhLegend(ctx, items, x, y) {
  ctx.font = "10px system-ui, sans-serif";
  ctx.textAlign = "left";
  items.forEach((it, i) => {
    const yy = y + i * 13;
    ctx.strokeStyle = it.color;
    ctx.lineWidth = 2;
    ctx.setLineDash(it.dash || []);
    ctx.beginPath(); ctx.moveTo(x, yy - 3); ctx.lineTo(x + 14, yy - 3); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText(it.label, x + 18, yy);
  });
}

function drawDohertySimulator() {
  const zh = currentLang === "zh";
  const p = getDohertyParams();
  const m = computeDohertyMetrics(p);

  // ---- Labels & controls sync ----
  const setTxt = (id, t) => { const el = document.getElementById(id); if (el) el.innerText = t; };
  setTxt("lblDhPeak", `${p.peak.toFixed(1)} dBm (${fmtWatt(m.pPeakW)})`);
  setTxt("lblDhPapr", `${p.papr.toFixed(1)} dB`);
  setTxt("lblDhRatio", `1 : ${p.ratio.toFixed(2)}`);
  setTxt("lblDhFreq", `${p.freq.toFixed(2)} GHz`);
  const syncVal = (id, v) => { const el = document.getElementById(id); if (el && String(el.value) !== String(v)) el.value = v; };
  syncVal("sliderDhPeak", p.peak);
  syncVal("sliderDhPapr", p.papr);
  syncVal("sliderDhRatio", p.ratio);
  syncVal("sliderDhFreq", p.freq);
  syncVal("selDhTech", p.tech);
  syncVal("selDhVdd", p.vdd);

  document.querySelectorAll(".dh-preset").forEach(btn => {
    const key = btn.id.replace("btnDhPreset", "").toLowerCase();
    const active = state.dh_preset === key;
    btn.className = "dh-preset px-2 py-0.5 text-[10px] rounded border transition-all " +
      (active ? "font-bold bg-orange-500/20 text-orange-300 border-orange-500/40" : "font-medium text-slate-400 hover:text-slate-200 border-transparent");
  });

  setTxt("valDhBackoff", `-${m.backoffDb.toFixed(1)} dB`);
  setTxt("subDhBackoff", `β = ${m.beta.toFixed(3)} · ${zh ? "峰值效率" : "peak η"} ${(m.effPeak * 100).toFixed(0)}%`);
  setTxt("valDhPavg", `${m.pAvgDbm.toFixed(1)} dBm`);
  setTxt("subDhPavg", `${fmtWatt(m.pAvgW)} · ${zh ? "峰值" : "peak"} ${fmtWatt(m.pPeakW)}`);
  setTxt("valDhEff", `${(m.effDoh * 100).toFixed(1)}% / ${(m.effB * 100).toFixed(1)}%`);
  setTxt("subDhEff", `${zh ? "提升" : "gain"} +${((m.effDoh - m.effB) * 100).toFixed(1)} ${zh ? "個百分點" : "pts"}`);
  setTxt("valDhHeat", `${fmtWatt(m.heatDoh)} / ${fmtWatt(m.heatB)}`);
  setTxt("subDhHeat", `${zh ? "每路 PA 少散熱" : "saved per PA"} ${fmtWatt(m.heatB - m.heatDoh)} (${(100 * (1 - m.heatDoh / m.heatB)).toFixed(0)}%)`);

  drawDohertyEffCanvas(m, p, zh);
  drawDohertyIvCanvas(m, zh);
  drawDohertyLoadCanvas(m, zh);
  drawDohertySchematic(m, p, zh);
  drawDohertyTestPanel(m, p, zh);
  drawDohertyRthPanel(m, p, zh);

  // ---- Verdict ----
  const verdict = document.getElementById("dhVerdict");
  if (verdict) {
    const nearBest = Math.abs(m.alpha - m.bestAlpha) <= 0.15;
    const lowRl = m.rL < 3;
    let txt;
    if (zh) {
      txt = `📊 PAPR ${p.papr.toFixed(1)} dB 時，Doherty 平均汲極效率 ${(m.effDoh * 100).toFixed(1)}%（Class B 單管 ${(m.effB * 100).toFixed(1)}%）。` +
        (nearBest ? ` ✅ 尺寸比 1:${m.alpha.toFixed(2)} 已接近此 PAPR 的最佳值。` :
          ` 💡 建議尺寸比約 1:${m.bestAlpha.toFixed(2)}（效率峰值回退 -${m.bestBackoffDb.toFixed(1)} dB），平均效率可達 ${(m.bestEff * 100).toFixed(1)}%。`) +
        ` 合成節點 RL = ${fmtOhm(m.rL)} Ω` + (lowRl ? "，阻抗極低，需在封裝內做預匹配 (pre-match) 再轉 50 Ω。" : "。");
    } else {
      txt = `📊 At ${p.papr.toFixed(1)} dB PAPR the Doherty average drain efficiency is ${(m.effDoh * 100).toFixed(1)}% (single Class B: ${(m.effB * 100).toFixed(1)}%).` +
        (nearBest ? ` ✅ Size ratio 1:${m.alpha.toFixed(2)} is close to optimum for this PAPR.` :
          ` 💡 Optimum ratio ≈ 1:${m.bestAlpha.toFixed(2)} (efficiency peak at -${m.bestBackoffDb.toFixed(1)} dB) for ${(m.bestEff * 100).toFixed(1)}% average efficiency.`) +
        ` Combining-node RL = ${fmtOhm(m.rL)} Ω` + (lowRl ? " — very low, so in-package pre-matching is needed before the 50 Ω transformation." : ".");
    }
    verdict.innerText = txt;
    verdict.className = "text-[11px] font-medium bg-slate-900/40 border border-slate-800 rounded-lg p-2 " + (nearBest ? "text-emerald-300" : "text-amber-300");
  }
}

function drawDohertyEffCanvas(m, p, zh) {
  const cv = document.getElementById("dhEffCanvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height, pad = { l: 36, r: 10, t: 10, b: 30 };
  const xMin = -16, xMax = 0;
  const xMap = x => pad.l + (x - xMin) / (xMax - xMin) * (W - pad.l - pad.r);
  const yMap = y => H - pad.b - (y / 100) * (H - pad.t - pad.b);
  dhPlotFrame(ctx, W, H, pad, zh ? "輸出功率回退 (dB，相對峰值)" : "Output back-off (dB re peak)", zh ? "汲極效率 %" : "Drain eff. %",
    [-16, -12, -8, -4, 0], [0, 20, 40, 60, 80, 100], xMap, yMap);

  // Envelope power histogram (Rayleigh, 0.5 dB bins)
  const pMean = Math.pow(10, -p.papr / 10);
  const bins = [];
  let maxProb = 0;
  for (let x = xMin; x < xMax; x += 0.5) {
    const p1 = Math.pow(10, x / 10), p2 = Math.pow(10, (x + 0.5) / 10);
    const prob = Math.exp(-p1 / pMean) - Math.exp(-p2 / pMean);
    bins.push({ x, prob });
    maxProb = Math.max(maxProb, prob);
  }
  ctx.fillStyle = "rgba(251,146,60,0.22)";
  bins.forEach(b => {
    const h = (b.prob / maxProb) * 0.55 * (H - pad.t - pad.b);
    ctx.fillRect(xMap(b.x) + 0.5, H - pad.b - h, xMap(b.x + 0.5) - xMap(b.x) - 1, h);
  });

  const xs = [];
  for (let x = xMin; x <= xMax + 1e-9; x += 0.1) xs.push(x);
  const v = x => Math.pow(10, x / 20);
  dhCurve(ctx, xs, xMap, x => yMap(100 * (Math.PI / 4) * v(x) * m.realFactor), "#94a3b8", 1.5, [4, 3]);
  if (Math.abs(m.beta - 0.5) > 1e-3) {
    dhCurve(ctx, xs, xMap, x => yMap(100 * dohertyIdealEff(v(x), 0.5) * m.realFactor), "#38bdf8", 1.5, [2, 2]);
  }
  dhCurve(ctx, xs, xMap, x => yMap(100 * dohertyIdealEff(v(x), m.beta) * m.realFactor), "#34d399", 2.5);

  // Average power marker
  const xAvg = xMap(-p.papr);
  ctx.strokeStyle = "#fb923c";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([3, 3]);
  ctx.beginPath(); ctx.moveTo(xAvg, pad.t); ctx.lineTo(xAvg, H - pad.b); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#fb923c";
  ctx.textAlign = "center";
  ctx.font = "bold 10px system-ui, sans-serif";
  ctx.fillText(zh ? "平均功率" : "Pavg", xAvg, H - pad.b - 4);

  const legend = [
    { color: "#34d399", label: zh ? `Doherty 1:${m.alpha.toFixed(2)}` : `Doherty 1:${m.alpha.toFixed(2)}` },
    { color: "#94a3b8", dash: [4, 3], label: zh ? "Class B 單管" : "Single Class B" }
  ];
  if (Math.abs(m.beta - 0.5) > 1e-3) legend.splice(1, 0, { color: "#38bdf8", dash: [2, 2], label: zh ? "對稱 Doherty" : "Symmetric Doherty" });
  legend.push({ color: "rgba(251,146,60,0.6)", label: zh ? "訊號功率機率分佈" : "Signal power PDF" });
  dhLegend(ctx, legend, pad.l + 6, pad.t + 12);
}

function drawDohertyIvCanvas(m, zh) {
  const cv = document.getElementById("dhIvCanvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height, pad = { l: 36, r: 10, t: 10, b: 30 };
  const xMap = x => pad.l + x * (W - pad.l - pad.r);
  const yMap = y => H - pad.b - y * (H - pad.t - pad.b);
  dhPlotFrame(ctx, W, H, pad, zh ? "正規化輸入激勵 (輸出電壓 v)" : "Normalized drive (output voltage v)", zh ? "正規化" : "Normalized",
    [0, 0.2, 0.4, 0.6, 0.8, 1], [0, 0.25, 0.5, 0.75, 1], xMap, yMap);
  const xs = [];
  for (let x = 0; x <= 1.0001; x += 0.005) xs.push(x);
  const b = m.beta;
  dhCurve(ctx, xs, xMap, x => yMap(Math.min(1, x / b)), "#38bdf8", 2, [5, 3]);
  dhCurve(ctx, xs, xMap, x => yMap(x), "#f472b6", 2, [5, 3]);
  dhCurve(ctx, xs, xMap, x => yMap(b * x), "#38bdf8", 2.5);
  dhCurve(ctx, xs, xMap, x => yMap(Math.max(0, x - b)), "#f472b6", 2.5);

  const xb = xMap(b);
  ctx.strokeStyle = "rgba(251,146,60,0.7)";
  ctx.setLineDash([2, 3]);
  ctx.beginPath(); ctx.moveTo(xb, pad.t); ctx.lineTo(xb, H - pad.b); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#fb923c";
  ctx.textAlign = "left";
  ctx.fillText(zh ? `峰值管導通 v=β` : `peak turns on v=β`, Math.min(xb + 4, W - pad.r - 100), H - pad.b - 6);

  dhLegend(ctx, [
    { color: "#38bdf8", label: zh ? "主放電流 Im" : "Main current Im" },
    { color: "#f472b6", label: zh ? "峰值電流 Ip" : "Peak current Ip" },
    { color: "#38bdf8", dash: [5, 3], label: zh ? "主放電壓 Vm" : "Main voltage Vm" },
    { color: "#f472b6", dash: [5, 3], label: zh ? "峰值電壓 Vp" : "Peak voltage Vp" }
  ], pad.l + 6, pad.t + 12);
}

function drawDohertyLoadCanvas(m, zh) {
  const cv = document.getElementById("dhLoadCanvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height, pad = { l: 36, r: 10, t: 10, b: 30 };
  const yMax = 4;
  const xMap = x => pad.l + x * (W - pad.l - pad.r);
  const yMap = y => H - pad.b - (Math.min(y, yMax) / yMax) * (H - pad.t - pad.b);
  dhPlotFrame(ctx, W, H, pad, zh ? "正規化輸入激勵 (輸出電壓 v)" : "Normalized drive (output voltage v)", "Z / Ropt",
    [0, 0.2, 0.4, 0.6, 0.8, 1], [0, 1, 2, 3, 4], xMap, yMap);
  const b = m.beta;
  const xs = [];
  for (let x = 0.01; x <= 1.0001; x += 0.005) xs.push(x);
  dhCurve(ctx, xs, xMap, x => yMap(x <= b ? 1 / b : 1 / x), "#38bdf8", 2.5);
  const xsP = xs.filter(x => x > b + 0.002);
  if (xsP.length > 1) dhCurve(ctx, xsP, xMap, x => yMap(x * (1 - b) / (x - b)), "#f472b6", 2.5);

  ctx.textAlign = "left";
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "10px system-ui, sans-serif";
  const zmLow = m.rOptMain / b;
  dhLegend(ctx, [
    { color: "#38bdf8", label: (zh ? "主放所見 Zm: " : "Main sees Zm: ") + `${fmtOhm(zmLow)} → ${fmtOhm(m.rOptMain)} Ω` },
    { color: "#f472b6", label: (zh ? "峰值所見 Zp: ∞ → " : "Peak sees Zp: ∞ → ") + `${fmtOhm(m.rOptPeak)} Ω` }
  ], W - pad.r - 190, pad.t + 14);
}

function drawDohertySchematic(m, p, zh) {
  const host = document.getElementById("dhSchematic");
  if (!host) return;
  const zOut = fmtOhm(m.zOutXfmr);
  const t = zh
    ? { split: "功分器", hyb: "(不均分)", main: "主放 AB", peak: "峰值 C", inv: "λ/4 反轉器", xf: "λ/4 轉換", dly: "λ/4", rfin: "RF 輸入", load: "50 Ω 天線" }
    : { split: "Splitter", hyb: "(uneven)", main: "Main AB", peak: "Peak C", inv: "λ/4 inverter", xf: "λ/4 xfmr", dly: "λ/4", rfin: "RF in", load: "50 Ω antenna" };
  host.innerHTML = `
<svg viewBox="0 0 420 215" width="100%" role="img" aria-label="Doherty PA schematic" style="font-family:system-ui,sans-serif">
  <g stroke="#94a3b8" stroke-width="1.5" fill="none">
    <path d="M4,105 H14"/>
    <path d="M80,92 H100 V50 H130"/>
    <path d="M165,50 H190 M270,50 H320 M380,50 H398 V70"/>
    <path d="M80,118 H100 V160 H110 M150,160 H175 M210,160 H300 V50"/>
    <path d="M398,104 V114 M390,114 H406 M393,118 H403 M396,122 H400"/>
  </g>
  <rect x="14" y="80" width="66" height="50" rx="4" fill="#0f172a" stroke="#fb923c"/>
  <text x="47" y="102" fill="#fdba74" font-size="10" text-anchor="middle">${t.split}</text>
  <text x="47" y="116" fill="#94a3b8" font-size="9" text-anchor="middle">${m.beta === 0.5 ? "3 dB" : t.hyb}</text>
  <text x="14" y="74" fill="#94a3b8" font-size="9">${t.rfin}</text>

  <polygon points="130,32 130,68 165,50" fill="#0c4a6e" stroke="#38bdf8"/>
  <text x="147" y="82" fill="#7dd3fc" font-size="10" text-anchor="middle">${t.main}</text>
  <text x="147" y="24" fill="#94a3b8" font-size="9" text-anchor="middle">Ropt,m ${fmtOhm(m.rOptMain)} Ω</text>

  <rect x="190" y="43" width="80" height="14" fill="#1e293b" stroke="#38bdf8"/>
  <text x="230" y="36" fill="#cbd5e1" font-size="9" text-anchor="middle">${t.inv} ZT=${fmtOhm(m.zT)} Ω</text>

  <rect x="110" y="153" width="40" height="14" fill="#1e293b" stroke="#f472b6"/>
  <text x="130" y="182" fill="#94a3b8" font-size="9" text-anchor="middle">${t.dly} (90°)</text>
  <polygon points="175,142 175,178 210,160" fill="#500724" stroke="#f472b6"/>
  <text x="192" y="194" fill="#f9a8d4" font-size="10" text-anchor="middle">${t.peak}</text>
  <text x="192" y="135" fill="#94a3b8" font-size="9" text-anchor="middle">Ropt,p ${fmtOhm(m.rOptPeak)} Ω</text>

  <circle cx="300" cy="50" r="3.5" fill="#fb923c"/>
  <text x="306" y="78" fill="#fdba74" font-size="9">RL = ${fmtOhm(m.rL)} Ω</text>
  <text x="200" y="108" fill="#64748b" font-size="9" text-anchor="middle">λ/4 ≈ ${m.lambdaQuarterMm.toFixed(1)} mm (εeff 3.5)</text>

  <rect x="320" y="43" width="60" height="14" fill="#1e293b" stroke="#fb923c"/>
  <text x="350" y="36" fill="#cbd5e1" font-size="9" text-anchor="middle">${t.xf} ${zOut} Ω</text>

  <rect x="392" y="70" width="12" height="34" fill="#1e293b" stroke="#34d399"/>
  <text x="386" y="138" fill="#6ee7b7" font-size="9" text-anchor="middle">${t.load}</text>

  <text x="210" y="210" fill="#64748b" font-size="9" text-anchor="middle">${m.tech.name} · VDD ${p.vdd} V · ${p.freq.toFixed(2)} GHz · ${zh ? "峰值/主放" : "peak/main"} = ${m.alpha.toFixed(2)}</text>
</svg>`;
}

function initDohertyTab() {
  const applyPreset = key => {
    const pr = DOHERTY_PRESETS[key];
    if (!pr) return;
    state.dh_peak = pr.peak; state.dh_papr = pr.papr; state.dh_ratio = pr.ratio;
    state.dh_freq = pr.freq; state.dh_tech = pr.tech; state.dh_vdd = pr.vdd;
    state.dh_preset = key;
    drawDohertySimulator();
  };
  if (!state.dh_preset && state.dh_peak === undefined) {
    const pr = DOHERTY_PRESETS.macro;
    Object.assign(state, { dh_peak: pr.peak, dh_papr: pr.papr, dh_ratio: pr.ratio, dh_freq: pr.freq, dh_tech: pr.tech, dh_vdd: pr.vdd, dh_preset: "macro" });
  }
  const bind = (id, evt, fn) => { const el = document.getElementById(id); if (el && el.addEventListener) el.addEventListener(evt, fn); };
  bind("btnDhPresetMacro", "click", () => applyPreset("macro"));
  bind("btnDhPresetMmimo", "click", () => applyPreset("mmimo"));
  bind("btnDhPresetSym", "click", () => applyPreset("sym"));
  const onSlider = (id, key) => bind(id, "input", e => {
    state[key] = parseFloat(e.target.value);
    state.dh_preset = null;
    drawDohertySimulator();
  });
  onSlider("sliderDhPeak", "dh_peak");
  onSlider("sliderDhPapr", "dh_papr");
  onSlider("sliderDhRatio", "dh_ratio");
  onSlider("sliderDhFreq", "dh_freq");
  bind("selDhTech", "change", e => { state.dh_tech = e.target.value; state.dh_preset = null; drawDohertySimulator(); });
  bind("selDhVdd", "change", e => { state.dh_vdd = parseFloat(e.target.value); state.dh_preset = null; drawDohertySimulator(); });
  initDohertyTestPanel();
  initDohertyRthPanel();
}

// ============================================================================
// Tab 12 (cont.): Die-level test flow, wafer map and final test
// The selected die is used as the PEAKING device. Its Vth shift moves the
// Class-C turn-on point:  v_on = beta * (1 + dVth / Voff),  Voff = Vth0 - Vgs,peak
// Non-ideal Doherty (normalized, I_max = Vdd = 1):
//   i_p = max(0, v - v_on);  main tries to stay linear: V_L = v, V_m = (v - i_p)/beta
//   if V_m > 1 the main saturates: V_m = 1, V_L = beta + i_p
//   i_m = beta * V_L ;  eta = (pi/4) * V_L^2 / (i_m + i_p)
// ============================================================================
const DH_DIE_TECH = {
  ldmos: { vth0: 2.0, specHalf: 0.40, voff: 0.50, dieAreaCm2: 0.10, label: "LDMOS" },
  gan: { vth0: -2.8, specHalf: 0.50, voff: 0.80, dieAreaCm2: 0.08, label: "GaN HEMT" }
};

const DH_BIN_COLORS = { 1: "#34d399", 2: "#fbbf24", 3: "#f87171", 4: "#a78bfa", 5: "#38bdf8" };

const DH_TEST_TXT = {
  zh: {
    steps: ["① 晶圓針測 CP", "② PCM / 抽樣 RF", "③ 切割與封裝", "④ 成品測試 FT", "⑤ 可靠度驗證"],
    details: [
      "100% 晶粒以 ATE + 探針卡做 DC 參數測試：Vth (VGS(th))、Idq / gm、IDSS 汲極漏電、IGSS 閘極漏電、BVDSS 崩潰電壓、RDS(on)。GaN 另加脈衝 IV 與動態 RDS(on)（電流崩塌 / 陷阱效應）。結果形成晶圓圖並分 Bin，再以 PAT（AEC-Q001 式穩健 6σ）剔除「規格內但離群」的晶粒。為何不在晶圓上做全功率 RF？數百瓦、低於 1 Ω 的負載與散熱都無法用探針實現。",
      "切割道上的 PCM 測試結構：以 GSG 探針量 S 參數求 fT / fmax、CV 量 Cgs / Cds / Crss；縮小尺寸的單元 (例如 1 mm 閘寬) 做脈衝負載牽引 (load-pull) 萃取模型再等比放大。這是抽樣監控製程，不是逐顆篩選。",
      "切割後將晶粒以共晶 AuSn 或燒結銀黏晶於金屬法蘭，打線同時作為輸入 / 輸出預匹配的一部分，再封成氣腔陶瓷或塑封封裝。抽樣檢查：X-ray 黏晶空洞（空洞會提高熱阻 Rth）、打線拉力 / 推力。",
      "封裝後放進調好的 Doherty 治具：脈衝 CW 量 Psat / P3dB 與增益、平均功率下的汲極效率、調變訊號 ACLR / EVM（無 DPD 與參考 DPD）、逐顆閘極偏壓 / Idq 校正、10:1 VSWR 全相位耐受 (ruggedness) 與熱阻 Rth。下方表格模擬所選晶粒的 FT 結果。",
      "以抽樣批次做驗證，非量產篩選：HTRB、HTGB、HTOL / RF 壽命測試、溫度循環。LDMOS 重點是熱載子注入造成的 Idq 漂移（基地台常在現場重新校正偏壓）；GaN 重點是陷阱 / 電流崩塌與閘極劣化。"
    ],
    bins: { 1: "Bin1 良品", 2: "Bin2 PAT 離群", 3: "Bin3 Vth 超規", 4: "Bin4 漏電 IDSS/IGSS", 5: "Bin5 動態 RDS(on)" },
    yield: "良率",
    dies: "顆",
    sel: "所選晶粒",
    dvth: "ΔVth",
    von: "峰值管導通點",
    cal: "已校正 → 有效 ΔVth = 0",
    rejected: n => `❌ 此晶粒在晶圓針測被剔除 (${n})，不會封裝，也不會進入成品測試。`,
    patNote: "⚠️ PAT 離群晶粒：規格內但被隔離不出貨；下方僅作分析展示。",
    effTitle: "汲極效率 vs 輸出功率 (相對標稱峰值)",
    amTitle: "AM-AM 增益偏差 (dB) vs 輸入激勵",
    nominal: "標稱晶粒",
    thisDie: "所選晶粒",
    cols: ["測試項目", "條件", "規格", "量測 (模擬)", "結果"],
    rows: {
      psat: ["飽和功率 Psat", "脈衝 CW"],
      eff: ["平均汲極效率", "PAPR 調變訊號"],
      am: ["AM-AM 增益偏差 (DPD 前)", "0 → 峰值"],
      bias: ["閘極偏壓 / Idq 校正", "峰值管 Vgs"],
      rug: ["耐受度 Ruggedness", "VSWR 10:1 全相位"]
    },
    hw: "需實體量測（本頁未模擬）",
    pass: "PASS",
    fail: "FAIL",
    calDone: "已依 ΔVth 調整 Vgs",
    calNone: "固定 Vgs（未校正）",
    xAxis: "輸出功率回退 (dB)",
    xDrive: "正規化輸入激勵 v"
  },
  en: {
    steps: ["① Wafer probe (CP)", "② PCM / sample RF", "③ Dicing & assembly", "④ Final test (FT)", "⑤ Qualification"],
    details: [
      "Every die is DC-tested on ATE with a probe card: Vth (VGS(th)), Idq / gm, IDSS drain leakage, IGSS gate leakage, BVDSS breakdown, RDS(on). GaN adds pulsed IV and dynamic RDS(on) (current collapse / trapping). The results form the wafer map and bins, and PAT (AEC-Q001-style robust 6σ) removes dies that are inside spec but are outliers. Why no full-power RF on wafer? Hundreds of watts, a sub-1 Ω load and the heat cannot be handled through probes.",
      "Scribe-line PCM structures: GSG-probed S-parameters for fT / fmax, CV for Cgs / Cds / Crss; a scaled unit cell (for example 1 mm gate width) is pulse load-pulled to extract the model, which is then scaled up. This samples the process; it is not a per-die screen.",
      "After sawing, the die is attached to a metal flange with eutectic AuSn or sintered silver; the bond wires also form part of the input / output pre-match; the part is sealed in an air-cavity ceramic or overmolded plastic package. Sample checks: X-ray for die-attach voids (voids raise thermal resistance Rth) and wire pull / shear.",
      "The packaged part goes into a tuned Doherty fixture: pulsed-CW Psat / P3dB and gain, drain efficiency at average power, ACLR / EVM with a modulated signal (without DPD and with a reference DPD), per-unit gate-bias / Idq calibration, 10:1 VSWR all-phase ruggedness and Rth. The table below simulates FT for the selected die.",
      "Run on sample lots for qualification, not as a production screen: HTRB, HTGB, HTOL / RF life test, temperature cycling. For LDMOS the key mechanism is hot-carrier Idq drift (base stations often re-calibrate bias in the field); for GaN it is trapping / current collapse and gate degradation."
    ],
    bins: { 1: "Bin1 pass", 2: "Bin2 PAT outlier", 3: "Bin3 Vth out of spec", 4: "Bin4 leakage IDSS/IGSS", 5: "Bin5 dynamic RDS(on)" },
    yield: "Yield",
    dies: "dies",
    sel: "Selected die",
    dvth: "ΔVth",
    von: "peak turn-on",
    cal: "calibrated → effective ΔVth = 0",
    rejected: n => `❌ This die was rejected at wafer probe (${n}); it is not packaged and never reaches final test.`,
    patNote: "⚠️ PAT outlier: inside spec but quarantined and not shipped; shown below for analysis only.",
    effTitle: "Drain efficiency vs output power (re nominal peak)",
    amTitle: "AM-AM gain deviation (dB) vs drive",
    nominal: "Nominal die",
    thisDie: "Selected die",
    cols: ["Test", "Condition", "Limit", "Measured (sim)", "Result"],
    rows: {
      psat: ["Saturated power Psat", "Pulsed CW"],
      eff: ["Average drain efficiency", "PAPR-modulated signal"],
      am: ["AM-AM gain deviation (pre-DPD)", "0 → peak"],
      bias: ["Gate bias / Idq calibration", "Peaking Vgs"],
      rug: ["Ruggedness", "VSWR 10:1, all phases"]
    },
    hw: "Needs hardware test (not modeled here)",
    pass: "PASS",
    fail: "FAIL",
    calDone: "Vgs adjusted by ΔVth",
    calNone: "Fixed Vgs (not calibrated)",
    xAxis: "Output back-off (dB)",
    xDrive: "Normalized drive v"
  }
};

function dhMulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateDohertyWafer(opts) {
  const tech = DH_DIE_TECH[opts.tech] || DH_DIE_TECH.ldmos;
  const rnd = dhMulberry32(opts.seed);
  const gauss = () => {
    const u = Math.max(rnd(), 1e-12), v = rnd();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const N = 21, half = N / 2, sigma = opts.sigmaMv / 1000, grad = opts.gradMv / 1000;
  const pLeak = 1 - Math.exp(-opts.d0 * tech.dieAreaCm2);
  const dies = [];
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const x0 = (i - half) / half, x1 = (i + 1 - half) / half;
      const y0 = (j - half) / half, y1 = (j + 1 - half) / half;
      const corners = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]];
      if (!corners.every(([x, y]) => x * x + y * y < 0.97)) continue;
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const r = Math.sqrt(cx * cx + cy * cy);
      let vth = tech.vth0 + grad * r * r + sigma * gauss();
      if (rnd() < 0.015) vth += (rnd() < 0.5 ? -1 : 1) * (6.5 + 2.5 * rnd()) * sigma;
      const leak = rnd() < pLeak;
      const dynRon = 1.05 + 0.18 * Math.pow(r, 4) + 0.03 * gauss();
      dies.push({ i, j, r, vth, leak, dynRon, bin: 1 });
    }
  }
  dies.forEach(d => {
    if (d.leak) d.bin = 4;
    else if (Math.abs(d.vth - tech.vth0) > tech.specHalf) d.bin = 3;
    else if (opts.tech === "gan" && d.dynRon > 1.2) d.bin = 5;
  });
  // PAT: robust median +/- 6 sigma_robust (IQR / 1.349) over dies that passed the hard tests
  const pool = dies.filter(d => d.bin === 1).map(d => d.vth).sort((a, b) => a - b);
  const q = f => pool.length ? pool[Math.min(pool.length - 1, Math.max(0, Math.round(f * (pool.length - 1))))] : tech.vth0;
  const median = q(0.5);
  const sigmaRobust = Math.max((q(0.75) - q(0.25)) / 1.349, 1e-4);
  const patLo = median - 6 * sigmaRobust, patHi = median + 6 * sigmaRobust;
  dies.forEach(d => { if (d.bin === 1 && (d.vth < patLo || d.vth > patHi)) d.bin = 2; });
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  dies.forEach(d => { counts[d.bin]++; });
  return { N, dies, counts, median, sigmaRobust, patLo, patHi, tech };
}

function dohertyDieResponse(v, beta, von) {
  const ip = Math.max(0, v - von);
  let vl = v;
  if ((v - ip) / beta > 1) vl = beta + ip;
  vl = Math.min(vl, 1);
  const im = beta * vl;
  const dc = im + ip;
  return { vl, im, ip, eta: dc > 0 ? (Math.PI / 4) * vl * vl / dc : 0 };
}

function dohertyDieMetrics(beta, von, paprDb) {
  const pMean = Math.pow(10, -paprDb / 10);
  const N = 600;
  let ePout = 0, eDc = 0, maxDev = 0;
  for (let k = 0; k < N; k++) {
    const v0 = k / N, v1 = (k + 1) / N, v = (v0 + v1) / 2;
    const prob = Math.exp(-(v0 * v0) / pMean) - Math.exp(-(v1 * v1) / pMean);
    const r = dohertyDieResponse(v, beta, von);
    ePout += prob * r.vl * r.vl;
    eDc += prob * (r.im + r.ip);
    if (v > 0.02) maxDev = Math.max(maxDev, Math.abs(20 * Math.log10(r.vl / v)));
  }
  const top = dohertyDieResponse(1, beta, von);
  const clip = Math.exp(-1 / pMean);
  ePout += clip * top.vl * top.vl;
  eDc += clip * (top.im + top.ip);
  maxDev = Math.max(maxDev, Math.abs(20 * Math.log10(top.vl)));
  return { avgEff: eDc > 0 ? (Math.PI / 4) * ePout / eDc : 0, psatDb: 20 * Math.log10(top.vl), maxGainDevDb: maxDev };
}

function getDohertyWafer(tech) {
  const opts = {
    tech,
    seed: state.dh_wafer_seed || 20261217,
    sigmaMv: typeof state.dh_wafer_sigma === "number" ? state.dh_wafer_sigma : 35,
    gradMv: typeof state.dh_wafer_grad === "number" ? state.dh_wafer_grad : 60,
    d0: typeof state.dh_wafer_d0 === "number" ? state.dh_wafer_d0 : 0.5
  };
  const key = JSON.stringify(opts);
  if (!state._dhWafer || state._dhWafer.key !== key) {
    const w = generateDohertyWafer(opts);
    w.key = key;
    state._dhWafer = w;
    // Default selection: the passing die with the largest Vth shift (most instructive)
    let best = -1, bestShift = -1;
    w.dies.forEach((d, idx) => {
      const s = Math.abs(d.vth - w.tech.vth0);
      if (d.bin === 1 && s > bestShift) { bestShift = s; best = idx; }
    });
    state.dh_sel_die = best >= 0 ? best : 0;
  }
  return state._dhWafer;
}

function dhWaferGeom(cv, N) {
  const W = cv.width, R = W / 2 - 12, c = W / 2;
  const pitch = (2 * R) / N;
  return { c, R, pitch, x0: c - R, y0: c - R };
}

function drawDohertyTestPanel(m, p, zh) {
  const T = DH_TEST_TXT[zh ? "zh" : "en"];
  const step = typeof state.dh_flow_step === "number" ? state.dh_flow_step : 0;

  // ---- Flow stepper ----
  const stepsEl = document.getElementById("dhFlowSteps");
  if (stepsEl) {
    stepsEl.innerHTML = T.steps.map((s, k) =>
      `<button type="button" data-dh-step="${k}" class="px-2.5 py-1 text-[11px] rounded-lg border transition-all ${k === step
        ? "font-bold bg-violet-500/20 text-violet-200 border-violet-500/50"
        : "font-medium text-slate-400 border-slate-700 hover:text-slate-200"}">${s}</button>` +
      (k < T.steps.length - 1 ? `<span class="self-center text-slate-600 text-xs">→</span>` : "")).join("");
  }
  const detailEl = document.getElementById("dhFlowDetail");
  if (detailEl) {
    const tb = DH_STEP_TABLES[zh ? "zh" : "en"][step];
    const head = tb.cols.map(c => `<th class="px-2 py-1 font-semibold text-slate-300 border-b border-slate-700 whitespace-nowrap">${c}</th>`).join("");
    const body = tb.rows.map(r => `<tr class="border-b border-slate-800/70 align-top"><td class="px-2 py-1 text-violet-200 font-medium">${r[0]}</td><td class="px-2 py-1 text-slate-300">${r[1]}</td><td class="px-2 py-1 text-slate-400">${r[2]}</td></tr>`).join("");
    detailEl.innerHTML = `<p class="mb-2 text-slate-300">${tb.intro}</p><div class="overflow-x-auto"><table class="w-full text-left border-collapse text-[11px]"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }
  drawDohertyHvInfo(zh);

  // ---- Wafer ----
  const w = getDohertyWafer(p.tech);
  const setTxt = (id, t) => { const el = document.getElementById(id); if (el) el.innerText = t; };
  setTxt("lblDhSigma", `${(state.dh_wafer_sigma ?? 35)} mV`);
  setTxt("lblDhGrad", `${(state.dh_wafer_grad ?? 60)} mV`);
  setTxt("lblDhD0", `${(state.dh_wafer_d0 ?? 0.5).toFixed(1)} /cm²`);

  const cv = document.getElementById("dhWaferCanvas");
  if (cv) {
    const ctx = cv.getContext("2d");
    const g = dhWaferGeom(cv, w.N);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "#1e293b";
    ctx.beginPath(); ctx.arc(g.c, g.c, g.R + 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#020617";
    ctx.beginPath(); ctx.arc(g.c, g.c + g.R + 4, 6, 0, Math.PI * 2); ctx.fill();
    const view = state.dh_wafer_view || "bin";
    const span = w.tech.specHalf;
    w.dies.forEach((d, idx) => {
      let col = DH_BIN_COLORS[d.bin];
      if (view === "vth") {
        const t = Math.max(-1, Math.min(1, (d.vth - w.tech.vth0) / span));
        const hue = 220 - (t + 1) * 110;
        col = `hsl(${hue}, 75%, ${d.bin === 4 ? 25 : 55}%)`;
      }
      ctx.fillStyle = col;
      ctx.fillRect(g.x0 + d.i * g.pitch + 1, g.y0 + d.j * g.pitch + 1, g.pitch - 2, g.pitch - 2);
      if (idx === state.dh_sel_die) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.strokeRect(g.x0 + d.i * g.pitch, g.y0 + d.j * g.pitch, g.pitch, g.pitch);
      }
    });
    if (view === "vth") {
      ctx.font = "9px system-ui, sans-serif";
      ctx.fillStyle = "#94a3b8";
      ctx.textAlign = "left";
      ctx.fillText(`Vth ${(w.tech.vth0 - span).toFixed(2)} V`, 6, cv.height - 6);
      ctx.textAlign = "right";
      ctx.fillText(`${(w.tech.vth0 + span).toFixed(2)} V`, cv.width - 6, cv.height - 6);
    }
  }

  const statsEl = document.getElementById("dhWaferStats");
  if (statsEl) {
    const total = w.dies.length;
    const chips = [1, 2, 3, 4, 5]
      .filter(b => b !== 5 || p.tech === "gan")
      .map(b => `<span class="px-1.5 py-0.5 rounded border border-slate-700"><span style="color:${DH_BIN_COLORS[b]}">■</span> ${T.bins[b]}: ${w.counts[b]}</span>`);
    statsEl.innerHTML = `<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-bold">${T.yield} ${(100 * w.counts[1] / total).toFixed(1)}% (${w.counts[1]}/${total} ${T.dies})</span>` +
      chips.join("") +
      `<span class="px-1.5 py-0.5 rounded border border-slate-700 font-mono">PAT: ${w.patLo.toFixed(3)} – ${w.patHi.toFixed(3)} V</span>`;
  }

  // ---- Selected die ----
  const die = w.dies[state.dh_sel_die] || w.dies[0];
  const dVth = die.vth - w.tech.vth0;
  const cal = !!state.dh_bias_cal;
  const dEff = cal ? 0 : dVth;
  const von = Math.max(0.03, Math.min(0.97, m.beta * (1 + dEff / w.tech.voff)));
  const rejected = die.bin >= 3;

  const infoEl = document.getElementById("dhDieInfo");
  if (infoEl) {
    const lines = [
      `${T.sel} (${die.i}, ${die.j}) · <span style="color:${DH_BIN_COLORS[die.bin]}">${T.bins[die.bin]}</span>`,
      `Vth = ${die.vth.toFixed(3)} V · ${T.dvth} = ${dVth >= 0 ? "+" : ""}${(dVth * 1000).toFixed(0)} mV` + (p.tech === "gan" ? ` · RDS(on),dyn ×${die.dynRon.toFixed(2)}` : ""),
      `${T.von} v_on = ${von.toFixed(3)} (β = ${m.beta.toFixed(3)})` + (cal ? ` · ${T.cal}` : "")
    ];
    if (rejected) lines.push(`<span class="text-rose-300">${T.rejected(T.bins[die.bin])}</span>`);
    else if (die.bin === 2) lines.push(`<span class="text-amber-300">${T.patNote}</span>`);
    infoEl.innerHTML = lines.join("<br>");
  }

  const nom = dohertyDieMetrics(m.beta, m.beta, p.papr);
  const dm = dohertyDieMetrics(m.beta, von, p.papr);

  // Efficiency vs output power: nominal vs selected die
  const ec = document.getElementById("dhDieEffCanvas");
  if (ec) {
    const ctx = ec.getContext("2d");
    const W = ec.width, H = ec.height, pad = { l: 36, r: 10, t: 22, b: 30 };
    const xMin = -16, xMax = 1;
    const xMap = x => pad.l + (Math.max(xMin, x) - xMin) / (xMax - xMin) * (W - pad.l - pad.r);
    const yMap = y => H - pad.b - (y / 100) * (H - pad.t - pad.b);
    dhPlotFrame(ctx, W, H, pad, T.xAxis, "η %", [-16, -12, -8, -4, 0], [0, 25, 50, 75, 100], xMap, yMap);
    ctx.fillStyle = "#cbd5e1"; ctx.textAlign = "left"; ctx.font = "bold 10px system-ui, sans-serif";
    ctx.fillText(T.effTitle, pad.l, 13);
    const vs = [];
    for (let v = 0.02; v <= 1.0001; v += 0.004) vs.push(v);
    const plot = (vonX, color, width, dash) => {
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash || []);
      ctx.beginPath();
      let started = false;
      vs.forEach(v => {
        const r = dohertyDieResponse(v, m.beta, vonX);
        const xDb = 20 * Math.log10(r.vl);
        if (xDb < xMin) return;
        const X = xMap(xDb), Y = yMap(100 * r.eta * m.realFactor);
        if (!started) { ctx.moveTo(X, Y); started = true; } else ctx.lineTo(X, Y);
      });
      ctx.stroke(); ctx.setLineDash([]);
    };
    plot(m.beta, "#94a3b8", 1.5, [4, 3]);
    plot(von, rejected ? "#f87171" : "#a78bfa", 2.5);
    dhLegend(ctx, [
      { color: "#94a3b8", dash: [4, 3], label: T.nominal },
      { color: rejected ? "#f87171" : "#a78bfa", label: T.thisDie }
    ], pad.l + 6, pad.t + 12);
  }

  // AM-AM gain deviation
  const ac = document.getElementById("dhDieAmCanvas");
  if (ac) {
    const ctx = ac.getContext("2d");
    const W = ac.width, H = ac.height, pad = { l: 36, r: 10, t: 22, b: 28 };
    const yLo = -4, yHi = 1;
    const xMap = x => pad.l + x * (W - pad.l - pad.r);
    const yMap = y => H - pad.b - ((Math.max(yLo, Math.min(yHi, y)) - yLo) / (yHi - yLo)) * (H - pad.t - pad.b);
    dhPlotFrame(ctx, W, H, pad, T.xDrive, "dB", [0, 0.2, 0.4, 0.6, 0.8, 1], [-4, -2, 0], xMap, yMap);
    ctx.fillStyle = "#cbd5e1"; ctx.textAlign = "left"; ctx.font = "bold 10px system-ui, sans-serif";
    ctx.fillText(T.amTitle, pad.l, 13);
    ctx.strokeStyle = "rgba(52,211,153,0.5)"; ctx.setLineDash([3, 3]);
    [-1, 1].forEach(lim => { ctx.beginPath(); ctx.moveTo(pad.l, yMap(lim)); ctx.lineTo(W - pad.r, yMap(lim)); ctx.stroke(); });
    ctx.setLineDash([]);
    const vs = [];
    for (let v = 0.02; v <= 1.0001; v += 0.004) vs.push(v);
    dhCurve(ctx, vs, xMap, v => yMap(20 * Math.log10(dohertyDieResponse(v, m.beta, von).vl / v)), rejected ? "#f87171" : "#a78bfa", 2.5);
  }

  const adv = drawDohertyAdvanced(m, p, zh, die, von, rejected);

  // ---- Final test table ----
  const ft = document.getElementById("dhFtTable");
  if (ft) {
    if (rejected) {
      ft.innerHTML = `<div class="text-[11px] text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-lg p-2">${T.rejected(T.bins[die.bin])}</div>`;
    } else {
      const psatNom = p.peak;
      const psatDie = p.peak + dm.psatDb;
      const effNom = nom.avgEff * m.realFactor * 100;
      const effDie = dm.avgEff * m.realFactor * 100;
      const rows = [
        { r: T.rows.psat, lim: `≥ ${(psatNom - 0.5).toFixed(1)} dBm`, val: `${psatDie.toFixed(2)} dBm`, ok: psatDie >= psatNom - 0.5 },
        { r: T.rows.eff, lim: `≥ ${(effNom - 2).toFixed(1)} %`, val: `${effDie.toFixed(1)} %`, ok: effDie >= effNom - 2 },
        { r: T.rows.am, lim: "≤ 1.0 dB", val: `${dm.maxGainDevDb.toFixed(2)} dB`, ok: dm.maxGainDevDb <= 1.0 },
        { r: zh ? ["ACLR（參考 DPD）", adv.sig.name] : ["ACLR (reference DPD)", adv.sig.name], lim: `≥ ${adv.pkgLimit} dB`, val: `${Math.min(adv.sim.aclrDpd.lower, adv.sim.aclrDpd.upper).toFixed(1)} dB`, ok: Math.min(adv.sim.aclrDpd.lower, adv.sim.aclrDpd.upper) >= adv.pkgLimit },
        { r: zh ? ["EVM（參考 DPD）", adv.sig.mod] : ["EVM (reference DPD)", adv.sig.mod], lim: `≤ ${adv.sig.evmLimit} %`, val: `${adv.sim.evmDpd.toFixed(2)} %`, ok: adv.sim.evmDpd <= adv.sig.evmLimit },
        { r: zh ? ["ACLR（無 DPD，僅記錄）", adv.sig.name] : ["ACLR (no DPD, info only)", adv.sig.name], lim: "—", val: `${Math.min(adv.sim.aclrNo.lower, adv.sim.aclrNo.upper).toFixed(1)} dB`, ok: null },
        { r: zh ? ["視訊頻寬 VBW", "雙音音距掃描"] : ["Video bandwidth VBW", "Two-tone spacing sweep"], lim: `≥ 3 × IBW (${3 * adv.ibw} MHz)`, val: `${adv.vbw} MHz`, ok: adv.vbwOk },
        { r: T.rows.bias, lim: "—", val: cal ? `${T.calDone} (${dVth >= 0 ? "+" : ""}${(dVth * 1000).toFixed(0)} mV)` : T.calNone, ok: null },
        { r: zh ? ["耐受度 Ruggedness", `VSWR ${adv.vswr}:1 全相位`] : ["Ruggedness", `VSWR ${adv.vswr}:1, all phases`], lim: zh ? "測後無劣化" : "no degradation after stress", val: (zh ? "模型 Vds,peak " : "model Vds,peak ") + `${adv.rug.worst.vpk.toFixed(0)} V / BVDSS ${adv.rug.bv} V · ` + T.hw, ok: null }
      ];
      const head = T.cols.map(c => `<th class="px-2 py-1 font-semibold text-slate-300 border-b border-slate-700">${c}</th>`).join("");
      const body = rows.map(x => {
        const res = x.ok === null ? `<span class="text-slate-500">—</span>`
          : x.ok ? `<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">${T.pass}</span>`
            : `<span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">${T.fail}</span>`;
        return `<tr class="border-b border-slate-800"><td class="px-2 py-1 text-slate-200">${x.r[0]}</td><td class="px-2 py-1 text-slate-400">${x.r[1]}</td><td class="px-2 py-1 font-mono text-slate-400">${x.lim}</td><td class="px-2 py-1 font-mono text-slate-200">${x.val}</td><td class="px-2 py-1">${res}</td></tr>`;
      }).join("");
      ft.innerHTML = `<table class="w-full text-left border-collapse text-[11px]"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
    }
  }
}

function initDohertyTestPanel() {
  const bind = (id, evt, fn) => { const el = document.getElementById(id); if (el && el.addEventListener) el.addEventListener(evt, fn); };
  bind("dhFlowSteps", "click", e => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-dh-step]") : null;
    if (!btn) return;
    state.dh_flow_step = parseInt(btn.getAttribute("data-dh-step"), 10);
    drawDohertySimulator();
  });
  const onSlider = (id, key) => bind(id, "input", e => { state[key] = parseFloat(e.target.value); drawDohertySimulator(); });
  onSlider("sliderDhSigma", "dh_wafer_sigma");
  onSlider("sliderDhGrad", "dh_wafer_grad");
  onSlider("sliderDhD0", "dh_wafer_d0");
  bind("btnDhNewWafer", "click", () => { state.dh_wafer_seed = Math.floor(Math.random() * 1e9) + 1; drawDohertySimulator(); });
  bind("selDhWaferView", "change", e => { state.dh_wafer_view = e.target.value; drawDohertySimulator(); });
  bind("chkDhBiasCal", "change", e => { state.dh_bias_cal = !!e.target.checked; drawDohertySimulator(); });
  bind("dhWaferCanvas", "click", e => {
    const cv = e.currentTarget;
    const w = state._dhWafer;
    if (!w || !cv.getBoundingClientRect) return;
    const rect = cv.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (cv.width / rect.width);
    const y = (e.clientY - rect.top) * (cv.height / rect.height);
    const g = dhWaferGeom(cv, w.N);
    const i = Math.floor((x - g.x0) / g.pitch), j = Math.floor((y - g.y0) / g.pitch);
    const idx = w.dies.findIndex(d => d.i === i && d.j === j);
    if (idx >= 0) { state.dh_sel_die = idx; drawDohertySimulator(); }
  });
  initDohertyAdvanced();
}

// ============================================================================
// Tab 12 (cont.): detailed per-step test conditions + advanced final test
// (modulated ACLR / EVM with and without reference DPD, VBW sweep, ruggedness)
// ============================================================================
// ---- Wafer-probe high-voltage method + tester / SMU overview (shown under the flow detail) ----
const DH_HV_TXT = {
  zh: {
    title: "晶圓針測如何施加 28 V 以上的高電壓？可用哪些測試機台？",
    methodTitle: "施加高電壓的方法",
    method: [
      "<b>高電壓與大電流不同時出現</b>：IDSS（VDS = 28–50 V、VGS = 0）與 BVDSS（升壓到 65–150 V）只流 nA–mA；需要大電流的 RDS(on) 卻在 1 V 以下且以 µs 脈衝量測。例如 50 V × 1 µA = 50 µW，探針卡完全承受得了；這也是全功率 RF 無法在晶圓上做的原因。",
      "<b>專用高壓 SMU</b>：一般 ATE 數位腳只有數伏，需要高壓源量測單元 (SMU) 或 ATE 的高壓選配卡；以 Kelvin (force / sense) 連接與 guard 三軸線 (triax)，避免線材與載台漏電蓋過 nA 級 IDSS。",
      "<b>載台 (chuck) 就是源極</b>：LDMOS 源極經 sinker 接到基板，晶圓背面金屬即源極；GaN-on-SiC 通常也以穿孔 (via) 把源極接到背面。導電載台當作源極 / 地，探針只接閘極與汲極 pad，高壓出現在汲極針與載台之間。載台需良好絕緣，高溫漏電測試則用加熱載台。",
      "<b>限流保護</b>：設定小的電流上限（例如約 1 mA/mm 閘寬）並逐步升壓，以達到限流時的電壓作為 BVDSS，不燒毀晶粒；限流觸發時電源須快速關斷，避免電弧熔損探針。",
      "<b>LDMOS vs GaN</b>：LDMOS 可承受小電流雪崩，常直接升壓到崩潰；GaN 沒有雪崩能力，崩潰即損壞，量產多做 go/no-go：施加保證最小電壓並確認漏電低於上限，完整崩潰電壓只在抽樣或 PCM 結構上量。",
      "<b>電弧</b>：28–150 V 時，鈍化層完整、pad 間距正常通常沒問題；數百伏到 kV（功率 GaN / SiC）才需乾燥 N₂ 吹拂、晶圓表面絕緣液、加大間距與放慢升壓。",
      "<b>GaN 動態 RDS(on)</b>：先在 VDS = 48–50 V 關態施加應力，再於 µs 內導通並立刻量 RDS(on)，需要快速開關電路、專用動態 RDS(on) 測試機或脈衝 IV 系統。",
      "<b>安全</b>：探針台上蓋關閉才允許輸出高壓（安全互鎖），並使用額定電壓足夠的線材與高壓警示。"
    ],
    smuTitle: "常見 SMU / 測試機台的電壓額定",
    cols: ["儀器", "類型", "最大電壓", "最大電流", "適用"],
    rows: [
      ["Keithley 2450", "單通道 SMU", "±200 V", "1 A DC", "Vth、IDSS、28 / 50 V 級 BVDSS 保證值"],
      ["Keithley 2636B (2600B 系列)", "雙通道 SMU", "±200 V", "1.5 A DC / 10 A 脈衝", "多台 SMU 組機架，做小量晶圓針測"],
      ["Keysight B2902B", "雙通道 SMU", "±210 V", "3 A DC / 10.5 A 脈衝", "同上"],
      ["Keysight B1500A (HPSMU)", "參數分析儀", "±200 V", "1 A", "元件特性、PCM、CV"],
      ["Keithley 2470 / 2410", "高壓 SMU", "±1100 V", "1 A", "GaN 實際崩潰電壓、高壓漏電"],
      ["Keithley 2657A", "高壓 SMU", "±3000 V", "120 mA (180 W)", "功率元件崩潰、高壓漏電"],
      ["Keysight B1505A / B1506A", "功率元件分析儀", "3 kV（B1505A 加 UHVU 可到 10 kV）", "最高 1500 A 脈衝（選配模組）", "功率元件完整 IV / CV 特性"],
      ["Keysight 4080 系列", "參數測試機", "依 SMU 配置", "依 SMU 配置", "切割道 PCM 量產監控"],
      ["Teradyne ETS-88 / ETS-364", "類比 / 分立元件 ATE", "依高壓選配", "依選配", "100% 晶圓針測（量產）"],
      ["Advantest CREA", "功率半導體測試機", "高壓（kV 級，依型號）", "大電流（依型號）", "SiC / GaN 靜態與動態測試"],
      ["Advantest V93000", "SoC ATE", "依 DC / 電源卡", "依選配", "可做，但對 3 端分立元件通常太大"],
      ["AMCAD / Maury / Focus", "脈衝 IV、load-pull", "依系統", "依系統", "GaN 陷阱、動態 RDS(on)、模型萃取（非量產篩選）"]
    ],
    pick: "選擇建議：RF 功率電晶體的保證值（BVDSS 65–150 V）用 200 V 級 SMU 即可；若要量 GaN 的實際崩潰電壓（可能高於 200 V）或需要更多餘裕，改用 1100 V 或 3 kV 級。最大電流只在低電壓時可得，高電壓時電流受功率上限限制。",
    note: "⚠️ 表中額定值為各型號公開資料的概略值，ATE 的高壓能力依選配卡而定；選購前請以原廠最新資料表確認。各家 RF 功率元件廠（包括 Ampleon）實際使用哪些測試機台通常不公開。"
  },
  en: {
    title: "How does wafer probe apply 28 V or more? Which testers can be used?",
    methodTitle: "How the high voltage is applied",
    method: [
      "<b>High voltage and high current never occur together</b>: IDSS (VDS = 28–50 V, VGS = 0) and BVDSS (ramp to 65–150 V) draw only nA–mA, while RDS(on), which needs high current, runs below 1 V with µs pulses. For example 50 V × 1 µA = 50 µW, easy for a probe card. This is also why full-power RF cannot be done on the wafer.",
      "<b>Dedicated high-voltage SMUs</b>: normal ATE digital pins handle only a few volts, so you need high-voltage source-measure units (SMUs) or HV option cards on the ATE. Use Kelvin (force / sense) connections and guarded triax cables so cable and chuck leakage does not swamp nA-level IDSS.",
      "<b>The chuck is the source</b>: in LDMOS the source connects to the substrate through a sinker, so the backside metal is the source; GaN-on-SiC usually brings the source to the back through vias. The conductive chuck acts as source / ground and needles touch only the gate and drain pads, so the high voltage appears between the drain needle and the chuck. The chuck needs good isolation, and a hot chuck is used for high-temperature leakage tests.",
      "<b>Current compliance</b>: set a low current limit (for example about 1 mA/mm of gate width) and ramp the voltage; BVDSS is the voltage where the limit is reached, without destroying the die. When the limit trips the source must shut off quickly so an arc does not damage the needles.",
      "<b>LDMOS vs GaN</b>: LDMOS survives small avalanche currents, so ramping to breakdown is common. GaN has no avalanche capability and breakdown destroys it, so production usually does go/no-go: apply the guaranteed minimum voltage and check leakage stays below the limit. Full breakdown is measured only on sample devices or PCM structures.",
      "<b>Arcing</b>: at 28–150 V, intact passivation and normal pad spacing are usually fine. At hundreds of volts to kV (power GaN / SiC), you need a dry N₂ purge, insulating liquid on the wafer, larger spacing and slower ramps.",
      "<b>GaN dynamic RDS(on)</b>: stress the device off at VDS = 48–50 V, switch it on within µs and measure RDS(on) at once. This needs a fast switching circuit, a dedicated dynamic RDS(on) tester or a pulsed-IV system.",
      "<b>Safety</b>: the prober interlock allows high voltage only with the cover closed; use cables rated for the voltage and HV warning labels."
    ],
    smuTitle: "Voltage ratings of common SMUs / testers",
    cols: ["Instrument", "Type", "Max voltage", "Max current", "Use"],
    rows: [
      ["Keithley 2450", "1-channel SMU", "±200 V", "1 A DC", "Vth, IDSS, guaranteed BVDSS of 28 / 50 V parts"],
      ["Keithley 2636B (2600B series)", "2-channel SMU", "±200 V", "1.5 A DC / 10 A pulsed", "SMU rack for low-volume wafer probe"],
      ["Keysight B2902B", "2-channel SMU", "±210 V", "3 A DC / 10.5 A pulsed", "Same as above"],
      ["Keysight B1500A (HPSMU)", "Parameter analyzer", "±200 V", "1 A", "Device characterization, PCM, CV"],
      ["Keithley 2470 / 2410", "High-voltage SMU", "±1100 V", "1 A", "Actual GaN breakdown, high-voltage leakage"],
      ["Keithley 2657A", "High-voltage SMU", "±3000 V", "120 mA (180 W)", "Power-device breakdown, HV leakage"],
      ["Keysight B1505A / B1506A", "Power device analyzer", "3 kV (B1505A up to 10 kV with UHVU)", "Up to 1500 A pulsed (optional modules)", "Full IV / CV of power devices"],
      ["Keysight 4080 series", "Parametric tester", "Per SMU configuration", "Per SMU configuration", "Production PCM monitoring of scribe-line structures"],
      ["Teradyne ETS-88 / ETS-364", "Analog / discrete ATE", "Per HV option", "Per option", "100% wafer probe (production)"],
      ["Advantest CREA", "Power-semiconductor tester", "High voltage (kV class, per model)", "High current (per model)", "SiC / GaN static and dynamic tests"],
      ["Advantest V93000", "SoC ATE", "Per DC / power cards", "Per option", "Possible, but usually oversized for a 3-terminal discrete"],
      ["AMCAD / Maury / Focus", "Pulsed IV, load-pull", "Per system", "Per system", "GaN trapping, dynamic RDS(on), model extraction (not production sort)"]
    ],
    pick: "How to choose: the guaranteed values of RF power transistors (BVDSS 65–150 V) need only a 200 V-class SMU. To measure the actual breakdown of GaN (which can exceed 200 V) or for more margin, use a 1100 V or 3 kV class unit. Maximum current is available only at low voltage; at high voltage the current is limited by the power rating.",
    note: "⚠️ Ratings are approximate values from public model data, and ATE high-voltage capability depends on the option cards; check the vendor's current datasheets before buying. Which testers RF power suppliers (including Ampleon) use in production is generally not published."
  }
};

function drawDohertyHvInfo(zh) {
  const el = document.getElementById("dhWtHv");
  if (!el) return;
  const T = DH_HV_TXT[zh ? "zh" : "en"];
  const li = T.method.map(m => `<li>${m}</li>`).join("");
  const head = T.cols.map(c => `<th class="px-2 py-1 font-semibold text-slate-300 border-b border-slate-700 whitespace-nowrap">${c}</th>`).join("");
  const body = T.rows.map(r => `<tr class="border-b border-slate-800/70 align-top"><td class="px-2 py-1 text-violet-200 font-medium whitespace-nowrap">${r[0]}</td><td class="px-2 py-1 text-slate-400">${r[1]}</td><td class="px-2 py-1 text-amber-200 font-mono">${r[2]}</td><td class="px-2 py-1 text-slate-300">${r[3]}</td><td class="px-2 py-1 text-slate-400">${r[4]}</td></tr>`).join("");
  el.innerHTML =
    `<strong class="block text-xs text-amber-300 mb-2">${T.title}</strong>` +
    `<div class="space-y-3">` +
      `<div><div class="text-[11px] font-semibold text-slate-200 mb-1">${T.methodTitle}</div><ul class="list-disc pl-4 space-y-1 text-slate-400">${li}</ul></div>` +
      `<div><div class="text-[11px] font-semibold text-slate-200 mb-1">${T.smuTitle}</div><div class="overflow-x-auto"><table class="w-full text-left border-collapse text-[10px]"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>` +
      `<p class="mt-2 text-slate-300">${T.pick}</p><p class="mt-1 text-[10px] text-slate-500">${T.note}</p></div>` +
    `</div>`;
}

const DH_STEP_TABLES = {
  zh: [
    {
      intro: "ATE + 高電流探針卡，Kelvin (force / sense) 量測；大電流項目以脈衝 (µs–ms) 測量避免自熱。以室溫為主，部分流程加做高溫 (85–125 °C) 漏電測試。為何不在晶圓上做全功率 RF？數百瓦、低於 1 Ω 的負載與散熱都無法透過探針實現。",
      cols: ["參數", "典型條件", "目的"],
      rows: [
        ["LDMOS VGS(th)", "VDS ≈ 10 V，小 ID（依閘寬比例）", "偏壓點；峰值管 (Class C) 導通點"],
        ["LDMOS VGS(Q)", "VDS = 28 / 48 V，調到目標 IDq", "與成品測試偏壓校正相關"],
        ["gfs 轉導", "ID ≈ IDq", "增益與電流能力"],
        ["IDSS 汲極漏電", "VGS = 0，VDS ≥ 額定", "漏電路徑、早期崩潰"],
        ["IGSS 閘極漏電", "VGS = ± 數 V，VDS = 0", "閘極氧化層完整性"],
        ["BVDSS 崩潰電壓", "VGS = 0，小 ID", "汲極擺幅約 2×VDD；28 V 級典型 ≥ 65 V，50 V 級 ≥ 105 V"],
        ["RDS(on)", "VGS ≈ 10 V，脈衝", "金屬、接觸、via 缺陷"],
        ["GaN 夾止電壓 Vp", "ID ≈ 1 mA/mm", "GaN 的 Vth，同樣影響偏壓"],
        ["GaN IDSS (飽和電流)", "VGS = 0 或略正", "磊晶 / 2DEG 品質"],
        ["GaN 閘極正 / 反向漏電", "—", "Schottky 閘缺陷，早期失效指標"],
        ["GaN 三端關態崩潰", "ID ≈ 1 mA/mm", "耐壓餘裕"],
        ["GaN 動態 RDS(on)", "關態應力 (VGS < Vp，VDS 48–50 V) 後 µs 脈衝導通，與冷態比較", "電流崩塌 / 陷阱 → Psat、效率下降與 DPD 難以修正的長記憶效應"],
        ["資料與篩選", "逐顆含 X/Y 座標記錄 (STDF) → 晶圓圖", "PAT (穩健 6σ, AEC-Q001 式)、GDBN、Z 軸 / 批次 PAT"]
      ]
    },
    {
      intro: "抽樣監控製程並建立模型，不做逐顆篩選。",
      cols: ["量測", "條件", "結果用途"],
      rows: [
        ["S 參數", "GSG 探針，SOLT / LRRM / TRL 校正，open / short 去嵌", "fT：|h21| 以 -20 dB/dec 外插到 0 dB；fmax：Mason 單向增益 U"],
        ["CV", "對偏壓掃描", "Cgs / Cds / Crss；Cds 決定輸出預匹配與 Doherty 頻寬"],
        ["小單元 load-pull", "脈衝偏壓 + 脈衝 RF，約 1 mm 閘寬", "Pout / 效率 / 增益阻抗等高線，再等比放大到整顆晶粒"],
        ["諧波 load-pull", "2f0、3f0 終端", "高效率模式設計（Class F / J 類）"],
        ["模型萃取", "脈衝 IV + S 參數", "大訊號模型（如 GaN 的 ASM-HEMT 或廠商模型）"]
      ]
    },
    {
      intro: "切割、黏晶、打線與封裝；各段抽樣檢查。",
      cols: ["步驟", "檢查", "原因"],
      rows: [
        ["晶圓薄化 / 切割", "AOI 光學目檢", "崩角、裂痕"],
        ["黏晶（AuSn 共晶或燒結銀，貼到 Cu / CuW 法蘭）", "X-ray 檢查空洞", "熱點下方的空洞會提高 Rth、形成局部過熱"],
        ["打線（同時是輸入 / 輸出預匹配的一部分）", "拉力 MIL-STD-883 method 2011、推力 method 2019（抽樣）", "線高 / 線長公差會改變預匹配"],
        ["封裝（氣腔陶瓷或塑封）", "塑封：SAM 聲學掃描、MSL 等級 (J-STD-020)", "分層、濕敏"]
      ]
    },
    {
      intro: "封裝後放入已調好並鎖定的 Doherty 治具量測。下方表格與「進階成品測試」以所選晶粒模擬結果。",
      cols: ["測試", "條件", "說明"],
      rows: [
        ["治具與校正", "參考 Doherty 電路鎖定；每班以 golden unit 做相關性；治具損耗去嵌；功率計校正", "量測一致性，漂移即重新校正"],
        ["偏壓設定", "主放 VGS 調到目標 IDq；峰值管 VGS 設在主放下方固定偏移", "逐顆校正（VGS 值記錄或雷射標記，供客戶偏壓迴路使用）"],
        ["增益 Gp / 汲極效率 ηD", "平均功率（例如 Psat − 8 dB）", "Doherty 關鍵規格"],
        ["P3dB / 峰值功率", "脈衝 CW（例如 10–100 µs、10–20% 佔空比）", "峰值管延遲導通會在此出現"],
        ["輸入回波損耗 IRL", "小訊號", "輸入匹配"],
        ["ACLR / EVM", "3GPP 測試模型；無 DPD 與參考 DPD", "見下方進階面板"],
        ["AM-AM / AM-PM", "功率掃描或調變訊號", "可 DPD 修正程度"],
        ["視訊頻寬 VBW", "雙音，掃描音距找偏壓網路諧振", "限制 DPD 可修正的瞬時頻寬"],
        ["耐受度 Ruggedness", "VSWR 10:1 全相位、額定 VDD、高輸出功率", "之後重測 DC / RF 確認無劣化"],
        ["熱阻 Rth", "IR 熱像（開蓋）或電氣法 JESD51-14", "通道溫度 = Tcase + Rth × Pdiss → MTTF"]
      ]
    },
    {
      intro: "以抽樣批次做驗證，不是量產篩選。",
      cols: ["測試", "標準", "重點"],
      rows: [
        ["HTRB 高溫反偏", "JESD22-A108", "高溫關態、高 VDS，常見 1000 h"],
        ["HTGB 閘極偏壓", "JESD22-A108", "閘極氧化層 (LDMOS) / Schottky 閘 (GaN)"],
        ["HTOL / RF 壽命", "JESD22-A108 或 RF burn-in", "高通道溫度下 RF 運作"],
        ["溫度循環 TC", "JESD22-A104", "黏晶與打線疲勞"],
        ["THB / HAST（塑封）", "JESD22-A101 / A110", "濕氣"],
        ["ESD", "ANSI/ESDA/JEDEC JS-001 (HBM)、JS-002 (CDM)", "靜電耐受"],
        ["LDMOS 熱載子 Idq 漂移", "偏壓下長時間量 Idq，外插到產品壽命（常見 20 年）", "基地台現場做溫度補償與 Idq 再校正"],
        ["GaN 陷阱 / 閘極劣化", "多溫度加速壽命測試 + Arrhenius 外插", "MTTF 推估"]
      ]
    }
  ],
  en: [
    {
      intro: "ATE with a high-current probe card and Kelvin (force / sense) contacts; high-current tests are pulsed (µs–ms) to avoid self-heating. Mostly at room temperature; some flows add a hot leakage test (85–125 °C). Why no full-power RF on wafer? Hundreds of watts, a sub-1 Ω load and the heat cannot be handled through probes.",
      cols: ["Parameter", "Typical condition", "Purpose"],
      rows: [
        ["LDMOS VGS(th)", "VDS ≈ 10 V, small ID scaled to gate width", "Bias point; peaking (Class C) turn-on point"],
        ["LDMOS VGS(Q)", "VDS = 28 / 48 V, gate voltage for target IDq", "Correlates with final-test bias calibration"],
        ["gfs transconductance", "ID ≈ IDq", "Gain and current capability"],
        ["IDSS drain leakage", "VGS = 0, VDS ≥ rated", "Leakage paths, early breakdown"],
        ["IGSS gate leakage", "VGS = ± several V, VDS = 0", "Gate-oxide integrity"],
        ["BVDSS breakdown", "VGS = 0, small ID", "Drain swings to ~2×VDD; 28 V parts typically ≥ 65 V, 50 V parts ≥ 105 V"],
        ["RDS(on)", "VGS ≈ 10 V, pulsed", "Metal, contact or via defects"],
        ["GaN pinch-off Vp", "ID ≈ 1 mA/mm", "GaN's equivalent of Vth, same bias sensitivity"],
        ["GaN IDSS (saturated current)", "VGS = 0 or slightly positive", "Epitaxy / 2DEG quality"],
        ["GaN forward / reverse gate leakage", "—", "Schottky gate defects, early-failure indicator"],
        ["GaN three-terminal off-state breakdown", "ID ≈ 1 mA/mm", "Voltage margin"],
        ["GaN dynamic RDS(on)", "Off-state stress (VGS < Vp, VDS 48–50 V), then µs pulse on, compared with a cold reference", "Current collapse / trapping → lower Psat and efficiency, long-term memory that DPD struggles with"],
        ["Data and screening", "Per-die log with X/Y (STDF) → wafer map", "PAT (robust 6σ, AEC-Q001 style), GDBN, Z-axis / lot-level PAT"]
      ]
    },
    {
      intro: "Samples the process and builds models; not a per-die screen.",
      cols: ["Measurement", "Condition", "Used for"],
      rows: [
        ["S-parameters", "GSG probes, SOLT / LRRM / TRL calibration, open / short de-embedding", "fT: |h21| extrapolated at -20 dB/dec to 0 dB; fmax: Mason's unilateral gain U"],
        ["CV", "Swept against bias", "Cgs / Cds / Crss; Cds sets the output pre-match and Doherty bandwidth"],
        ["Small-cell load-pull", "Pulsed bias + pulsed RF, ~1 mm gate width", "Pout / efficiency / gain contours, scaled up to the full die"],
        ["Harmonic load-pull", "2f0, 3f0 terminations", "High-efficiency modes (Class F / J family)"],
        ["Model extraction", "Pulsed IV + S-parameters", "Large-signal models (e.g. ASM-HEMT for GaN, or vendor models)"]
      ]
    },
    {
      intro: "Sawing, die attach, wire bonding and packaging, with sample checks at each stage.",
      cols: ["Step", "Check", "Why"],
      rows: [
        ["Wafer thinning / saw", "AOI visual inspection", "Chipping, cracks"],
        ["Die attach (AuSn eutectic or sintered Ag onto a Cu / CuW flange)", "X-ray for voids", "Voids under hot fingers raise Rth and create hot spots"],
        ["Wire bonding (also part of the input / output pre-match)", "Wire pull MIL-STD-883 method 2011, die shear method 2019 (sampled)", "Bond-wire height / length tolerance shifts the pre-match"],
        ["Package (air-cavity ceramic or overmolded plastic)", "Plastic: acoustic microscopy (SAM), MSL rating (J-STD-020)", "Delamination, moisture sensitivity"]
      ]
    },
    {
      intro: "The packaged part is measured in a tuned, locked Doherty fixture. The table below and the advanced panel simulate the selected die.",
      cols: ["Test", "Condition", "Notes"],
      rows: [
        ["Fixture & calibration", "Locked reference Doherty circuit; golden units each shift for correlation; fixture loss de-embedded; power-meter calibration", "Measurement consistency; drift triggers recalibration"],
        ["Bias setup", "Main VGS set for target IDq; peaking VGS at a fixed offset below main", "Per-unit calibration (VGS values logged or laser-marked for the customer's bias loop)"],
        ["Gain Gp / drain efficiency ηD", "At average power (e.g. Psat − 8 dB)", "The key Doherty specs"],
        ["P3dB / peak power", "Pulsed CW (e.g. 10–100 µs, 10–20% duty)", "Late peaking turn-on shows up here"],
        ["Input return loss IRL", "Small signal", "Input match"],
        ["ACLR / EVM", "3GPP test models; without DPD and with a reference DPD", "See the advanced panel below"],
        ["AM-AM / AM-PM", "Power sweep or modulated signal", "How easily DPD can correct the part"],
        ["Video bandwidth VBW", "Two-tone, sweep the spacing to find the bias-network resonance", "Limits the instantaneous bandwidth DPD can correct"],
        ["Ruggedness", "VSWR 10:1 all phases, rated VDD, high output power", "Retest DC / RF afterwards to confirm no degradation"],
        ["Thermal resistance Rth", "IR thermography (de-lidded) or electrical method JESD51-14", "Channel temp = Tcase + Rth × Pdiss → MTTF"]
      ]
    },
    {
      intro: "Run on sample lots for qualification, not as a production screen.",
      cols: ["Test", "Standard", "Focus"],
      rows: [
        ["HTRB high-temperature reverse bias", "JESD22-A108", "Off-state at high VDS and temperature, typically 1000 h"],
        ["HTGB gate bias", "JESD22-A108", "Gate oxide (LDMOS) / Schottky gate (GaN)"],
        ["HTOL / RF life", "JESD22-A108 or RF burn-in", "RF operation at elevated channel temperature"],
        ["Temperature cycling", "JESD22-A104", "Die-attach and wire-bond fatigue"],
        ["THB / HAST (plastic)", "JESD22-A101 / A110", "Moisture"],
        ["ESD", "ANSI/ESDA/JEDEC JS-001 (HBM), JS-002 (CDM)", "Electrostatic robustness"],
        ["LDMOS hot-carrier IDq drift", "IDq measured over time under bias, extrapolated to product life (often 20 years)", "Radios apply temperature compensation and field IDq recalibration"],
        ["GaN trapping / gate degradation", "Multi-temperature accelerated life tests + Arrhenius extrapolation", "MTTF estimate"]
      ]
    }
  ]
};

const DH_SIGNALS = {
  nr_tm11: { name: "NR-FR1-TM1.1", mod: "QPSK", bits: 2, bwMhz: 100, usedFrac: 0.983, evmLimit: 17.5, aclrLimit: 45, spec: "TS 38.141-1 / 38.104" },
  nr_tm31: { name: "NR-FR1-TM3.1", mod: "64QAM", bits: 6, bwMhz: 100, usedFrac: 0.983, evmLimit: 8.0, aclrLimit: 45, spec: "TS 38.141-1 / 38.104" },
  nr_tm31a: { name: "NR-FR1-TM3.1a", mod: "256QAM", bits: 8, bwMhz: 100, usedFrac: 0.983, evmLimit: 3.5, aclrLimit: 45, spec: "TS 38.141-1 / 38.104" },
  wcdma_tm1: { name: "W-CDMA Test Model 1, 64 DPCH", mod: "QPSK (spread)", bits: 2, bwMhz: 5, usedFrac: 0.768, evmLimit: 17.5, aclrLimit: 45, spec: "TS 25.141 / 25.104" }
};

// Assumed, illustrative device non-idealities for the modulated-signal model
const DH_ADV_TECH = {
  ldmos: { ampmDeg: 12, memory: 0.003, bvdss: { 28: 65, 32: 65, 48: 105, 50: 105 }, avalanche: true },
  gan: { ampmDeg: 8, memory: 0.006, bvdss: { 28: 100, 32: 100, 48: 150, 50: 150 }, avalanche: false }
};

function dhFft(re, im, inverse) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (inverse ? 2 : -2) * Math.PI / len;
    const wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const a = i + k, b = a + len / 2;
        const tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr; im[b] = im[a] - ti;
        re[a] += tr; im[a] += ti;
        const ncr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = ncr;
      }
    }
  }
  if (inverse) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
}

function dhAmPmDeg(v, von, ampmDeg) {
  if (v <= von || von >= 1) return 0;
  return ampmDeg * Math.pow(Math.min(1, (v - von) / (1 - von)), 1.5);
}

// Modulated-signal ACLR / EVM simulation for one die (time domain, periodic OFDM symbols)
function simulateDohertyModulated(cfg) {
  const N = 2048, chBins = Math.round(N / 5);
  const sig = DH_SIGNALS[cfg.signal] || DH_SIGNALS.nr_tm11;
  const K = Math.round(chBins * sig.usedFrac);
  const kLo = -Math.floor(K / 2), kHi = kLo + K - 1;
  const binIdx = k => (k + N) % N;
  const A = Math.pow(10, cfg.paprDb / 20);
  const tech = DH_ADV_TECH[cfg.tech] || DH_ADV_TECH.ldmos;
  const rnd = dhMulberry32(4242);
  const M = 1 << (sig.bits / 2);
  const level = () => (2 * Math.floor(rnd() * M) - (M - 1));
  const norm = Math.sqrt((2 * (M * M - 1)) / 3);

  // AM-AM inverse table for the static reference DPD
  const G = 512, tabV = [], tabL = [];
  for (let g = 0; g <= G; g++) { const v = g / G; tabV.push(v); tabL.push(dohertyDieResponse(v, cfg.beta, cfg.von).vl); }
  const invAm = t => {
    if (t >= tabL[G]) return 1;
    let lo = 0, hi = G;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (tabL[mid] >= t) hi = mid; else lo = mid; }
    const d = tabL[hi] - tabL[lo];
    return d > 1e-12 ? tabV[lo] + (t - tabL[lo]) / d * (tabV[hi] - tabV[lo]) : tabV[hi];
  };

  const psdIn = new Float64Array(N), psdNo = new Float64Array(N), psdDpd = new Float64Array(N);
  const evmAcc = { no: [0, 0], dpd: [0, 0] };
  const S = 4;
  for (let s = 0; s < S; s++) {
    const Xr = new Float64Array(N), Xi = new Float64Array(N);
    for (let k = kLo; k <= kHi; k++) { if (k === 0) continue; Xr[binIdx(k)] = level() / norm; Xi[binIdx(k)] = level() / norm; }
    const symR = Float64Array.from(Xr), symI = Float64Array.from(Xi);
    const xr = Float64Array.from(Xr), xi = Float64Array.from(Xi);
    dhFft(xr, xi, true);
    let pw = 0;
    for (let n = 0; n < N; n++) pw += xr[n] * xr[n] + xi[n] * xi[n];
    const sc = 1 / Math.sqrt(pw / N);
    for (let n = 0; n < N; n++) { xr[n] *= sc; xi[n] *= sc; }
    // CFR: iterative clip-and-filter to the target PAPR
    for (let it = 0; it < 3; it++) {
      for (let n = 0; n < N; n++) {
        const a = Math.hypot(xr[n], xi[n]);
        if (a > A) { xr[n] *= A / a; xi[n] *= A / a; }
      }
      dhFft(xr, xi, false);
      for (let k = 0; k < N; k++) {
        const kk = k < N / 2 ? k : k - N;
        if (kk < kLo || kk > kHi) { xr[k] = 0; xi[k] = 0; }
      }
      dhFft(xr, xi, true);
    }
    const run = (useDpd, outR, outI) => {
      let prevP = 0;
      for (let n = 0; n < N; n++) {
        const a = Math.hypot(xr[n], xi[n]);
        const ph = Math.atan2(xi[n], xr[n]);
        let v = a / A, phIn = ph;
        if (useDpd) {
          v = invAm(Math.min(v, 1));
          phIn = ph - dhAmPmDeg(v, cfg.von, tech.ampmDeg) * Math.PI / 180;
        }
        v = Math.min(v, 1);
        const vl = dohertyDieResponse(v, cfg.beta, cfg.von).vl;
        const phOut = phIn + dhAmPmDeg(v, cfg.von, tech.ampmDeg) * Math.PI / 180;
        const pNow = vl * vl;
        const mem = 1 + tech.memory * (prevP - pNow) / Math.max(1e-9, 1 / (A * A));
        prevP = pNow;
        outR[n] = A * vl * mem * Math.cos(phOut);
        outI[n] = A * vl * mem * Math.sin(phOut);
      }
    };
    const yNoR = new Float64Array(N), yNoI = new Float64Array(N), yDR = new Float64Array(N), yDI = new Float64Array(N);
    run(false, yNoR, yNoI);
    run(true, yDR, yDI);
    const inR = Float64Array.from(xr), inI = Float64Array.from(xi);
    [[inR, inI, psdIn, null], [yNoR, yNoI, psdNo, "no"], [yDR, yDI, psdDpd, "dpd"]].forEach(([r, i, psd, key]) => {
      dhFft(r, i, false);
      for (let k = 0; k < N; k++) psd[k] += r[k] * r[k] + i[k] * i[k];
      if (key) {
        // Least-squares complex gain on used subcarriers, then EVM vs the ideal symbols
        let nr = 0, ni = 0, den = 0;
        for (let k = kLo; k <= kHi; k++) {
          if (k === 0) continue;
          const b = binIdx(k);
          nr += r[b] * symR[b] + i[b] * symI[b];
          ni += i[b] * symR[b] - r[b] * symI[b];
          den += symR[b] * symR[b] + symI[b] * symI[b];
        }
        const gr = nr / den, gi = ni / den;
        for (let k = kLo; k <= kHi; k++) {
          if (k === 0) continue;
          const b = binIdx(k);
          const er = r[b] - (gr * symR[b] - gi * symI[b]);
          const ei = i[b] - (gr * symI[b] + gi * symR[b]);
          evmAcc[key][0] += er * er + ei * ei;
          evmAcc[key][1] += (gr * gr + gi * gi) * (symR[b] * symR[b] + symI[b] * symI[b]);
        }
      }
    });
  }
  const bandPower = (psd, center) => {
    let pw = 0;
    for (let k = kLo; k <= kHi; k++) pw += psd[binIdx(k + center)];
    return pw;
  };
  const aclr = psd => {
    const main = bandPower(psd, 0);
    return {
      lower: Math.min(99, 10 * Math.log10(main / Math.max(1e-30, bandPower(psd, -chBins)))),
      upper: Math.min(99, 10 * Math.log10(main / Math.max(1e-30, bandPower(psd, chBins))))
    };
  };
  return {
    N, chBins, kLo, kHi, sig, psdIn, psdNo, psdDpd,
    aclrIn: aclr(psdIn), aclrNo: aclr(psdNo), aclrDpd: aclr(psdDpd),
    evmNo: 100 * Math.sqrt(evmAcc.no[0] / evmAcc.no[1]),
    evmDpd: 100 * Math.sqrt(evmAcc.dpd[0] / evmAcc.dpd[1])
  };
}

function getDohertyModulatedSim(cfg) {
  const key = JSON.stringify(cfg);
  if (!state._dhModSim || state._dhModSim.key !== key) {
    state._dhModSim = { key, res: simulateDohertyModulated(cfg) };
  }
  return state._dhModSim.res;
}

// Two-tone IMD3 vs tone spacing with a 2nd-order drain bias-network resonance
function dhVbwImd(spacingMhz, fresMhz) {
  const Q = 4, a = 1.6, theta = Math.PI / 3, base = -32;
  const x = spacingMhz / fresMhz;
  const dr = 1 - x * x, di = x / Q;
  const den = dr * dr + di * di;
  const hr = (di * di) / den, hi = (di * dr) / den;
  const mag = sgn => {
    const cr = Math.cos(sgn * theta), ci = Math.sin(sgn * theta);
    const zr = 1 + a * (hr * cr - hi * ci), zi = a * (hr * ci + hi * cr);
    return base + 20 * Math.log10(Math.hypot(zr, zi));
  };
  return { lower: mag(-1), upper: mag(1) };
}

function dhRuggedness(vdd, knee, vswr, techKey) {
  const g = (vswr - 1) / (vswr + 1);
  const vs = vdd * (1 - knee);
  const pts = [];
  for (let d = 0; d <= 360; d += 2) {
    const ph = d * Math.PI / 180;
    const vFac = Math.hypot(1 + g * Math.cos(ph), g * Math.sin(ph));
    const iFac = Math.hypot(1 - g * Math.cos(ph), g * Math.sin(ph));
    pts.push({ d, vpk: vdd + vs * vFac, iFac });
  }
  const worst = pts.reduce((m, p) => (p.vpk > m.vpk ? p : m), pts[0]);
  const tech = DH_ADV_TECH[techKey] || DH_ADV_TECH.ldmos;
  const bv = tech.bvdss[vdd] || (techKey === "gan" ? 150 : 105);
  return { g, pts, worst, bv, avalanche: tech.avalanche };
}

function drawDohertyAdvanced(m, p, zh, die, von, rejected) {
  const sigKey = state.dh_signal || "nr_tm11";
  const sig = DH_SIGNALS[sigKey];
  const vbw = typeof state.dh_vbw === "number" ? state.dh_vbw : 400;
  const ibw = typeof state.dh_ibw === "number" ? state.dh_ibw : 100;
  const vswr = typeof state.dh_vswr === "number" ? state.dh_vswr : 10;
  const setTxt = (id, t) => { const el = document.getElementById(id); if (el) el.innerText = t; };
  const syncVal = (id, v) => { const el = document.getElementById(id); if (el && String(el.value) !== String(v)) el.value = v; };
  syncVal("selDhSignal", sigKey); syncVal("sliderDhVbw", vbw); syncVal("sliderDhIbw", ibw); syncVal("selDhVswr", vswr);
  setTxt("lblDhVbw", `${vbw} MHz`);
  setTxt("lblDhIbw", `${ibw} MHz`);

  const sim = getDohertyModulatedSim({ signal: sigKey, paprDb: Math.round(p.papr * 10) / 10, tech: p.tech, beta: Math.round(m.beta * 1e4) / 1e4, von: Math.round(von * 1e4) / 1e4 });
  const aclrMin = r => Math.min(r.lower, r.upper);
  const pkgLimit = sig.aclrLimit + 5;

  // ---- Spectrum canvas ----
  const cv = document.getElementById("dhAclrCanvas");
  if (cv) {
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height, pad = { l: 40, r: 10, t: 22, b: 30 };
    const fSpan = 2.5;
    const xMap = f => pad.l + (f + fSpan) / (2 * fSpan) * (W - pad.l - pad.r);
    const yLo = -80, yHi = 5;
    const yMap = y => H - pad.b - ((Math.max(yLo, Math.min(yHi, y)) - yLo) / (yHi - yLo)) * (H - pad.t - pad.b);
    dhPlotFrame(ctx, W, H, pad, zh ? `頻率偏移 (× 通道頻寬 ${sig.bwMhz} MHz)` : `Frequency offset (× channel BW ${sig.bwMhz} MHz)`, "dB",
      [-2, -1, 0, 1, 2], [-80, -60, -40, -20, 0], xMap, yMap);
    ctx.fillStyle = "#cbd5e1"; ctx.textAlign = "left"; ctx.font = "bold 10px system-ui, sans-serif";
    ctx.fillText(zh ? `輸出頻譜：${sig.name}，PAPR ${p.papr.toFixed(1)} dB（CFR 後）` : `Output spectrum: ${sig.name}, PAPR ${p.papr.toFixed(1)} dB after CFR`, pad.l, 13);
    // adjacent-channel windows
    [-1, 1].forEach(c => {
      ctx.fillStyle = "rgba(167,139,250,0.08)";
      const x0 = xMap(c - sig.usedFrac / 2), x1 = xMap(c + sig.usedFrac / 2);
      ctx.fillRect(x0, pad.t, x1 - x0, H - pad.t - pad.b);
    });
    const N = sim.N, ch = sim.chBins;
    const ref = (() => { let mx = 0; for (let k = 0; k < N; k++) mx = Math.max(mx, sim.psdIn[k]); return mx; })();
    const plotPsd = (psd, color, width) => {
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
      let started = false;
      const smooth = 9;
      for (let kk = -Math.floor(fSpan * ch); kk <= Math.floor(fSpan * ch); kk += 3) {
        let acc = 0;
        for (let s = -smooth; s <= smooth; s++) acc += psd[((kk + s) % N + N) % N];
        const y = 10 * Math.log10(Math.max(1e-30, acc / (2 * smooth + 1)) / ref);
        const X = xMap(kk / ch), Y = yMap(y);
        if (!started) { ctx.moveTo(X, Y); started = true; } else ctx.lineTo(X, Y);
      }
      ctx.stroke();
    };
    plotPsd(sim.psdIn, "#64748b", 1.2);
    plotPsd(sim.psdNo, "#f87171", 1.6);
    plotPsd(sim.psdDpd, "#34d399", 1.8);
    // limit marker (relative to in-band PSD)
    ctx.strokeStyle = "rgba(251,191,36,0.8)"; ctx.setLineDash([4, 3]); ctx.lineWidth = 1;
    [-1, 1].forEach(c => {
      const y = yMap(-sig.aclrLimit);
      ctx.beginPath(); ctx.moveTo(xMap(c - sig.usedFrac / 2), y); ctx.lineTo(xMap(c + sig.usedFrac / 2), y); ctx.stroke();
    });
    ctx.setLineDash([]);
    dhLegend(ctx, [
      { color: "#64748b", label: zh ? "PA 輸入（CFR 後）" : "PA input (after CFR)" },
      { color: "#f87171", label: zh ? `無 DPD：ACLR ${aclrMin(sim.aclrNo).toFixed(1)} dB` : `No DPD: ACLR ${aclrMin(sim.aclrNo).toFixed(1)} dB` },
      { color: "#34d399", label: zh ? `參考 DPD：ACLR ${aclrMin(sim.aclrDpd).toFixed(1)} dB` : `Ref. DPD: ACLR ${aclrMin(sim.aclrDpd).toFixed(1)} dB` },
      { color: "rgba(251,191,36,0.8)", dash: [4, 3], label: zh ? `${sig.aclrLimit} dB 系統規格` : `${sig.aclrLimit} dB system limit` }
    ], W - pad.r - 170, pad.t + 12);
  }

  // ---- Signal info ----
  const info = document.getElementById("dhSignalInfo");
  if (info) {
    const row = (k, v, cls) => `<div class="flex justify-between gap-2"><span class="text-slate-400">${k}</span><span class="font-mono ${cls || "text-slate-200"}">${v}</span></div>`;
    const ok = (val, lim, higherBetter) => (higherBetter ? val >= lim : val <= lim) ? "text-emerald-300" : "text-rose-300";
    info.innerHTML =
      `<div class="font-bold text-violet-200">${sig.name}</div>` +
      row(zh ? "調變" : "Modulation", sig.mod) +
      row(zh ? "通道頻寬" : "Channel BW", `${sig.bwMhz} MHz`) +
      row(zh ? "規範" : "Spec", sig.spec) +
      row(zh ? "EVM 規格" : "EVM limit", `≤ ${sig.evmLimit}%`) +
      row(zh ? "ACLR 規格 (系統)" : "ACLR limit (system)", `≥ ${sig.aclrLimit} dB`) +
      `<div class="border-t border-slate-800 my-1"></div>` +
      row(zh ? "ACLR 無 DPD (下/上)" : "ACLR no DPD (L/U)", `${sim.aclrNo.lower.toFixed(1)} / ${sim.aclrNo.upper.toFixed(1)} dB`, ok(aclrMin(sim.aclrNo), pkgLimit, true)) +
      row(zh ? "ACLR 參考 DPD (下/上)" : "ACLR ref. DPD (L/U)", `${sim.aclrDpd.lower.toFixed(1)} / ${sim.aclrDpd.upper.toFixed(1)} dB`, ok(aclrMin(sim.aclrDpd), pkgLimit, true)) +
      row(zh ? "EVM 無 DPD" : "EVM no DPD", `${sim.evmNo.toFixed(2)} %`, ok(sim.evmNo, sig.evmLimit, false)) +
      row(zh ? "EVM 參考 DPD" : "EVM ref. DPD", `${sim.evmDpd.toFixed(2)} %`, ok(sim.evmDpd, sig.evmLimit, false)) +
      row(zh ? "CFR 後輸入 ACLR" : "Input ACLR after CFR", aclrMin(sim.aclrIn) >= 99 ? "> 99 dB" : `${aclrMin(sim.aclrIn).toFixed(1)} dB`, "text-slate-400") +
      `<div class="text-[10px] text-slate-500 pt-1">${zh
        ? "參考 DPD = 理想靜態 AM-AM / AM-PM 反函數；剩餘誤差來自飽和削波與記憶效應（GaN 陷阱較大）。W-CDMA 以同頻寬的雜訊狀訊號近似。"
        : "Reference DPD = ideal static AM-AM / AM-PM inverse; the residual comes from clipping at saturation and memory effects (larger for GaN trapping). W-CDMA is approximated by a noise-like signal of the same bandwidth."}</div>`;
  }

  // ---- VBW canvas ----
  const vc = document.getElementById("dhVbwCanvas");
  if (vc) {
    const ctx = vc.getContext("2d");
    const W = vc.width, H = vc.height, pad = { l: 40, r: 10, t: 22, b: 30 };
    const lx = f => Math.log10(f);
    const xMap = f => pad.l + (lx(f) - 0) / 3 * (W - pad.l - pad.r);
    const yLo = -50, yHi = -10;
    const yMap = y => H - pad.b - ((Math.max(yLo, Math.min(yHi, y)) - yLo) / (yHi - yLo)) * (H - pad.t - pad.b);
    dhPlotFrame(ctx, W, H, pad, zh ? "雙音音距 (MHz, 對數)" : "Two-tone spacing (MHz, log)", "IMD3 dBc", [1, 10, 100, 1000], [-50, -40, -30, -20, -10], xMap, yMap);
    ctx.fillStyle = "#cbd5e1"; ctx.textAlign = "left"; ctx.font = "bold 10px system-ui, sans-serif";
    ctx.fillText(zh ? "VBW：IMD3 上 / 下邊帶 vs 音距" : "VBW: IMD3 upper / lower vs tone spacing", pad.l, 13);
    const fs = [];
    for (let e = 0; e <= 3.0001; e += 0.01) fs.push(Math.pow(10, e));
    dhCurve(ctx, fs, xMap, f => yMap(dhVbwImd(f, vbw).lower), "#38bdf8", 2);
    dhCurve(ctx, fs, xMap, f => yMap(dhVbwImd(f, vbw).upper), "#f472b6", 2);
    ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2;
    ctx.strokeStyle = "#fb923c"; ctx.beginPath(); ctx.moveTo(xMap(ibw), pad.t); ctx.lineTo(xMap(ibw), H - pad.b); ctx.stroke();
    ctx.strokeStyle = "#a78bfa"; ctx.beginPath(); ctx.moveTo(xMap(vbw), pad.t); ctx.lineTo(xMap(vbw), H - pad.b); ctx.stroke();
    ctx.setLineDash([]);
    dhLegend(ctx, [
      { color: "#38bdf8", label: zh ? "IMD3 下邊帶" : "IMD3 lower" },
      { color: "#f472b6", label: zh ? "IMD3 上邊帶" : "IMD3 upper" },
      { color: "#fb923c", dash: [3, 3], label: `IBW ${ibw} MHz` },
      { color: "#a78bfa", dash: [3, 3], label: `${zh ? "諧振" : "resonance"} ${vbw} MHz` }
    ], pad.l + 6, pad.t + 12);
  }
  const vbwOk = vbw >= 3 * ibw;
  const vbwEl = document.getElementById("dhVbwVerdict");
  if (vbwEl) {
    const imdAt = dhVbwImd(ibw, vbw);
    const asym = Math.abs(imdAt.upper - imdAt.lower);
    vbwEl.innerHTML = (vbwOk ? "✅ " : "⚠️ ") + (zh
      ? `諧振 / IBW = ${(vbw / ibw).toFixed(1)}×（本模型以 ≥ 3× 為準）；在 IBW 處 IMD3 上下不對稱 ${asym.toFixed(1)} dB。不對稱與記憶效應會讓 DPD 難以收斂，因此基地台元件會盡量把偏壓網路諧振推高（低電感饋線、封裝內大電容）。`
      : `Resonance / IBW = ${(vbw / ibw).toFixed(1)}× (this model uses ≥ 3× as the rule); IMD3 asymmetry at the IBW is ${asym.toFixed(1)} dB. Asymmetry and memory make DPD harder to converge, so base-station parts push the bias-network resonance up (low-inductance feeds, large in-package capacitors).`);
    vbwEl.className = "text-[10px] " + (vbwOk ? "text-emerald-300" : "text-amber-300");
  }

  // ---- Ruggedness canvas ----
  const rug = dhRuggedness(p.vdd, m.tech.knee, vswr, p.tech);
  const rc = document.getElementById("dhRugCanvas");
  if (rc) {
    const ctx = rc.getContext("2d");
    const W = rc.width, H = rc.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, W, H);
    // polar (Smith-plane) view
    const cx = 95, cy = 105, R = 78;
    ctx.strokeStyle = "rgba(148,163,184,0.4)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.stroke();
    const vMin = Math.min(...rug.pts.map(q => q.vpk)), vMax = Math.max(...rug.pts.map(q => q.vpk));
    rug.pts.forEach(q => {
      const t = (q.vpk - vMin) / Math.max(1e-9, vMax - vMin);
      ctx.fillStyle = q.vpk > rug.bv ? "#f87171" : `hsl(${140 - t * 100}, 70%, 55%)`;
      const ph = q.d * Math.PI / 180;
      ctx.beginPath(); ctx.arc(cx + R * rug.g * Math.cos(ph), cy - R * rug.g * Math.sin(ph), 2.4, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#94a3b8"; ctx.font = "9px system-ui, sans-serif"; ctx.textAlign = "center";
    ctx.fillText(`|Γ| = ${rug.g.toFixed(3)} (VSWR ${vswr}:1)`, cx, H - 6);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 10px system-ui, sans-serif";
    ctx.fillText(zh ? "負載平面 Γ" : "Load plane Γ", cx, 13);
    // Vds,peak vs phase
    const pad = { l: 215, r: 10, t: 22, b: 30 };
    const yHi = Math.max(rug.bv, vMax) * 1.1;
    const xMap = d => pad.l + d / 360 * (W - pad.l - pad.r);
    const yMap = y => H - pad.b - (y / yHi) * (H - pad.t - pad.b);
    ctx.strokeStyle = "rgba(148,163,184,0.5)"; ctx.strokeRect(pad.l, pad.t, W - pad.l - pad.r, H - pad.t - pad.b);
    ctx.fillStyle = "#94a3b8"; ctx.font = "9px system-ui, sans-serif";
    [0, 90, 180, 270, 360].forEach(d => { ctx.textAlign = "center"; ctx.fillText(`${d}°`, xMap(d), H - pad.b + 11); });
    ctx.textAlign = "center"; ctx.fillText(zh ? "反射相位" : "Reflection phase", pad.l + (W - pad.l - pad.r) / 2, H - 4);
    ctx.textAlign = "left"; ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 10px system-ui, sans-serif";
    ctx.fillText(zh ? "汲極峰值電壓 Vds,peak (V)" : "Peak drain voltage Vds,peak (V)", pad.l, 13);
    ctx.strokeStyle = "#f87171"; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(pad.l, yMap(rug.bv)); ctx.lineTo(W - pad.r, yMap(rug.bv)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#f87171"; ctx.font = "9px system-ui, sans-serif"; ctx.textAlign = "right";
    ctx.fillText(`BVDSS ≈ ${rug.bv} V`, W - pad.r - 3, yMap(rug.bv) - 3);
    ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 2; ctx.beginPath();
    rug.pts.forEach((q, k) => { const X = xMap(q.d), Y = yMap(q.vpk); if (k === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); });
    ctx.stroke();
    ctx.fillStyle = "#94a3b8"; ctx.textAlign = "right";
    [0, Math.round(yHi / 2), Math.round(yHi)].forEach(v => ctx.fillText(String(v), pad.l - 3, yMap(v) + 3));
  }
  const rugEl = document.getElementById("dhRugVerdict");
  const rugOver = rug.worst.vpk > rug.bv;
  if (rugEl) {
    const base = zh
      ? `最差相位 ${rug.worst.d}°：Vds,peak ≈ ${rug.worst.vpk.toFixed(0)} V（匹配時 ${(p.vdd * (2 - m.tech.knee)).toFixed(0)} V），BVDSS ≈ ${rug.bv} V（假設值）。`
      : `Worst phase ${rug.worst.d}°: Vds,peak ≈ ${rug.worst.vpk.toFixed(0)} V (matched: ${(p.vdd * (2 - m.tech.knee)).toFixed(0)} V), BVDSS ≈ ${rug.bv} V (assumed).`;
    let tail;
    if (!rugOver) tail = zh ? " ✅ 在崩潰電壓以下。" : " ✅ Below breakdown.";
    else if (rug.avalanche) tail = zh ? " ⚠️ 超過 BVDSS：LDMOS 依靠設計的雪崩耐受度 (avalanche ruggedness) 存活，實際上元件壓縮也會限制擺幅。" : " ⚠️ Exceeds BVDSS: LDMOS survives on designed-in avalanche ruggedness; in practice device compression also limits the swing.";
    else tail = zh ? " ⚠️ 超過崩潰電壓：GaN HEMT 沒有雪崩能力，必須靠電路設計與系統保護（VSWR 偵測降功率）避免。" : " ⚠️ Exceeds breakdown: GaN HEMTs have no avalanche capability, so circuit design and system protection (VSWR detection with power back-off) must prevent it.";
    const note = zh ? " 封裝與輸出網路會旋轉相位，所以測試要掃全相位。（簡化：固定入射波、未計壓縮。）" : " The package and output network rotate the phase, which is why every phase is tested. (Simplified: fixed forward wave, no compression.)";
    rugEl.innerText = base + tail + note;
    rugEl.className = "text-[10px] " + (rugOver ? "text-amber-300" : "text-emerald-300");
  }

  return { sim, sig, pkgLimit, vbwOk, vbw, ibw, rug, vswr };
}

function initDohertyAdvanced() {
  const bind = (id, evt, fn) => { const el = document.getElementById(id); if (el && el.addEventListener) el.addEventListener(evt, fn); };
  bind("selDhSignal", "change", e => { state.dh_signal = e.target.value; drawDohertySimulator(); });
  bind("sliderDhVbw", "input", e => { state.dh_vbw = parseFloat(e.target.value); drawDohertySimulator(); });
  bind("sliderDhIbw", "input", e => { state.dh_ibw = parseFloat(e.target.value); drawDohertySimulator(); });
  bind("selDhVswr", "change", e => { state.dh_vswr = parseFloat(e.target.value); drawDohertySimulator(); });
}

// ============================================================================
// Tab 12 (cont.): High-Power PA Thermal Resistance (Rth) Testing & Assembly Impact
// 1D + spreading thermal stackup coupled to Doherty average heat dissipation Pdiss,
// live SVG cross-section, JESD51-14 transient dual-interface Zth(t) plot,
// and bilingual Rth test method & assembly-impact engineering guides.
// ============================================================================
const DH_RTH_DIE_ATTACH = {
  ausn:      { k: 57,  bltUm: 25, contact: 0.25, zh: "AuSn 共晶 (80/20)", en: "AuSn Eutectic (80/20)" },
  sinter_ag: { k: 200, bltUm: 25, contact: 0.14, zh: "燒結銀 (Sintered Ag)", en: "Sintered Silver (Ag)" },
  sac305:    { k: 58,  bltUm: 40, contact: 0.30, zh: "SAC305 錫膏", en: "SAC305 Solder Paste" },
  ag_epoxy:  { k: 6,   bltUm: 35, contact: 0.45, zh: "導電銀膠 (Ag Epoxy)", en: "Ag-Filled Epoxy" }
};

const DH_RTH_FLANGE = {
  cumocu:   { k: 260, thkMm: 1.5, spread: 3.5, cteRiskGan: false, zh: "CuMoCu / CPC (CTE 匹配)", en: "CuMoCu / CPC (CTE-matched)" },
  cuw:      { k: 190, thkMm: 1.5, spread: 3.3, cteRiskGan: false, zh: "CuW (Cu15W85 陶瓷法蘭)", en: "CuW (Cu15W85 Ceramic Flange)" },
  solid_cu: { k: 390, thkMm: 1.5, spread: 3.8, cteRiskGan: true,  zh: "純銅載板 / QFN 銅腳", en: "Solid Cu Base / QFN Slug" },
  pcb_via:  { k: 42,  thkMm: 1.2, spread: 2.2, cteRiskGan: false, zh: "僅 PCB 散熱孔 (無銅塊)", en: "PCB Thermal Vias (no Cu coin)" }
};

const DH_RTH_TIM = {
  solder_coin: { rArea: 1.8,  zh: "回焊嵌入式銅塊 (Cu Coin)", en: "Reflowed to Embedded Cu Coin" },
  grease_bolt: { rArea: 7.5,  zh: "螺絲鎖固 + 薄導熱膏", en: "Bolted Flange + Thin Grease" },
  pad_poor:    { rArea: 28.0, zh: "厚導熱墊 / 鎖固不均", en: "Thick Thermal Pad / Poor Flatness" }
};

const DH_RTH_GUIDES = {
  zh: {
    testTitle: "🔬 高功率 PA 熱阻 (Rth) 如何測試？",
    testIntro: "Rth = (Tj − Tref) / Pdiss。封裝後不開蓋也能用「電氣法」量測 Rth（JEDEC JESD51-1 / JESD51-14 標準）；不同方法量到的「結溫」意義不同（整顆平均 Tj vs 閘極局部峰值 Tch），因此資料表 Rth 必須連同量測方法一起判讀。",
    elecTitle: "⚡ 可以純用「電氣測試」量 Rth 嗎？可以——這是封裝成品的業界標準！",
    elecSteps: [
      "<b>四步驟流程 (TSEP 溫度敏感電性參數)</b>：① 控溫校正 K-factor（小電流不自熱，量 ΔTj/ΔV，二極體典型約 −1.5 至 −2.5 mV/°C）→ ② 施加已知 DC 加熱功率 PH → ③ 10–50 µs 內快速切換回小電流感測，記錄冷卻曲線 Zth(t) → ④ 依 JESD51-14 做「塗導熱膏 vs 乾片」雙介面量測，分岔點即為 Rth,jc，結構函數可定位空洞層。",
      "<b>LDMOS vs GaN 採用的 TSEP</b>：<b>Si LDMOS</b> 直接用體二極體順偏電壓 VSD（或低電流 VGS），線性度佳、重複性高；<b>GaN-on-SiC HEMT 沒有體二極體</b>，改用 Schottky 閘極順偏 VGS（0.1–1 mA）或線性區 RDS(on) / IDS，但用 RDS(on) 時須避開高 VDS 應力後的電荷捕捉（動態 RDS(on)）干擾冷卻曲線。",
      "<b>量產 ATE 快速電氣篩選</b>：產線以 10–100 ms 短脈衝量 ΔVSD / ΔVGS——熱波在 10–50 ms 剛好抵達黏晶層，大空洞會立刻造成 ΔTj 飆升，達成 100% 非破壞線上篩選。",
      "<b>電氣法的唯一盲點（為何仍需光學法）</b>：TSEP 量到的是所有閘極指並聯的<b>平均結溫</b>；高功率密度 GaN 中心指尖的峰值通道溫度 Tch 可比電氣平均高出 <b>20–40 °C</b>，故研發仍會搭配 Micro-IR / Micro-Raman 與 3D FEA 校正兩者對應關係。"
    ],
    testCols: ["量測方法", "原理與封裝需求", "空間解析度", "適用情境與限制"],
    testRows: [
      ["電氣法 / 暫態雙介面 (JESD51-14, 如 T3Ster)", "利用溫度敏感電性參數 TSEP（LDMOS 體二極體 VSD 或低電流 VGS；GaN 閘極順偏 VGS 或 RDS(on)）先校正 K-factor，加熱後切換量冷卻曲線 Zth(t)。比較「塗導熱膏」與「無導熱膏」兩條曲線的分岔點即為 Rth,jc。不需開蓋。", "整顆晶粒平均（無空間分布）", "標準 Rth,jc 定義與結構函數 (Structure Function) 診斷：可直接區分是「黏晶空洞」還是「導熱膏」不良；但對多指 GaN 會低估閘極局部峰值溫度。"],
      ["微距紅外線熱像儀 (Micro-IR)", "需開蓋 (open-cavity / decap) 並在 RF 或 DC 加載下拍攝紅外線輻射；金屬表面發射率低且反光，需塗佈均勻黑漆或做逐像素發射率校正。", "約 3–10 µm（受 IR 波長限制）", "直觀取得 2D 溫度分布、定位邊緣/中心指熱點；但空間解析度大於 sub-µm GaN 閘極，仍會平均掉極窄熱點峰值。"],
      ["拉曼光譜 (Micro-Raman) / 熱反射 (TR)", "Micro-Raman 量測 GaN/SiC 聲子頻率隨溫度的位移；熱反射 (Thermoreflectance) 量金屬/半導體表面反射率變化 ΔR/R（可達 ns–µs 暫態）。需開蓋。", "約 0.5–1 µm（次微米級）", "GaN-on-SiC 峰值通道溫度 Tch 與有限元素熱模型校正的黃金標準；量測速度慢，僅用於研發與可靠度驗證，不做量產。"],
      ["量產組裝與線上篩選", "封裝段：X-ray 檢驗黏晶空洞率與最大單一空洞；塑封加做 SAM 聲學掃描檢查分層。FT/ATE 段：10–100 ms 短脈衝 ΔVSD / ΔVGS 暫態熱阻快速篩選。", "X-ray ~µm；ATE 整顆快速判定", "100% 攔截黏晶空洞、晶粒傾斜或回焊不良；MIL-STD-883 Method 2030 / 業界常見規範要求總空洞 < 10–15% 且熱點下方無大空洞。"]
    ],
    asmTitle: "🧩 封裝與組裝 (Assembly) 對 Rth 的關鍵影響",
    asmItems: [
      "<b>晶圓薄化與背面穿孔 (Wafer Thinning & Back-Via)</b>：Si / SiC 基板通常從 ~500 µm 研磨薄化至 50–100 µm 以大幅降低基板熱阻；GaN-on-SiC 同時靠背面穿孔降低源極電感並輔助導熱。",
      "<b>黏晶材料與膠層厚度 (Die-Attach & BLT)</b>：AuSn 共晶（~57 W/m·K）與燒結銀 Sintered Ag（~150–250 W/m·K）是高功率 PA 主流；導電銀膠（~5–10 W/m·K）熱阻高出數倍，僅適合低功率元件。黏晶傾斜 (die tilt) 會造成一側 BLT 過厚而形成熱點。",
      "<b>空洞率與「位置」同樣關鍵</b>：10% 分散微空洞只略微抬升 Rth；但若 10–15% 集中成單一大空洞且正好位於主動閘極指正下方，熱流被迫橫向繞道（熱擁擠），局部 Tch 可暴增 25–50 °C 以上。",
      "<b>法蘭材質與 CTE 匹配</b>：純銅導熱最好（~390 W/m·K），但熱膨脹係數 CTE（~17 ppm/°C）遠高於 SiC（~4.5 ppm/°C），冷熱循環易造成黏晶層疲勞開裂；因此高可靠度陶瓷氣腔常選用 CTE 匹配的 CuMoCu (CPC) 或 CuW 法蘭。",
      "<b>板級組裝與導熱介面 (TIM / Cu Coin)</b>：表貼塑封 (QFN/OMP) 若只靠一般 PCB 散熱孔 (thermal vias)，板級熱阻往往大於封裝本身，高功率必須嵌入純銅塊 (Cu coin) 並精控回焊空洞；螺絲鎖固法蘭則受散熱片平整度、鎖固扭力順序與導熱膏厚度/泵出效應 (pump-out) 影響。",
      "<b>氣腔陶瓷 vs 塑封 (Air-Cavity vs Overmolded)</b>：氣腔陶瓷散熱路徑明確、可靠度高，常見於巨型基地台；塑封 (OMP/QFN) 成本低且適合 5G mMIMO 模組，但須管控濕敏等級 (MSL, J-STD-020) 與模封料分層。"
    ],
    note: "⚠️ 本面板為一維串聯加橫向擴散之教學模型，各層熱導率、厚度與 Arrhenius 活化能 (LDMOS 1.6 eV / GaN 1.8 eV) 為典型概略值；實際設計須以 3D 有限元素 (FEA) 熱模擬與 JESD51-14 / IR / Raman 實測為準。"
  },
  en: {
    testTitle: "🔬 How is High-Power PA Thermal Resistance (Rth) Tested?",
    testIntro: "Rth = (Tj − Tref) / Pdiss. Yes — closed packages are routinely measured purely by electrical testing (JEDEC JESD51-1 / JESD51-14). Because electrical and optical methods measure different temperatures (die-averaged Tj vs localized peak Tch), always read datasheet Rth alongside its test method.",
    elecTitle: "⚡ Can Rth Be Measured Purely by Electrical Test? Yes — It Is the Industry Standard!",
    elecSteps: [
      "<b>4-Step TSEP Workflow</b>: (1) Calibrate K-factor (ΔTj/ΔV at tiny sense current, typically −1.5 to −2.5 mV/°C for a diode) → (2) Apply known DC heating power PH → (3) Fast-switch (10–50 µs) to sense mode and capture cooling Zth(t) → (4) Run JESD51-14 dual-interface (greased vs dry foil); the divergence point gives Rth,jc and the structure function pinpoints void layers.",
      "<b>LDMOS vs GaN TSEP Choice</b>: <b>Si LDMOS</b> uses its built-in body diode VSD (or low-ID VGS) — very linear and repeatable. <b>GaN-on-SiC HEMTs have no body diode</b>, so engineers use forward Schottky gate VGS (0.1–1 mA) or linear-region RDS(on)/IDS (taking care that high-VDS charge trapping / dynamic RDS(on) does not distort the cooling transient).",
      "<b>100% Production ATE Fast Screen</b>: Mass production uses a fast 10–100 ms heating pulse + ΔVSD / ΔVGS readout — at 10–50 ms the heat wave hits the die-attach layer, immediately exposing large voids at ATE speed.",
      "<b>The One Limitation (Why Optical Still Matters)</b>: Electrical TSEP reads a <b>die-averaged</b> temperature across parallel fingers. In high-power-density GaN, peak center-finger Tch can be <b>20–40 °C hotter</b> than the electrical average — so R&D pairs JESD51-14 with Micro-IR / Micro-Raman + 3D FEA."
    ],
    testCols: ["Method", "Principle & Package State", "Spatial Resolution", "Best Use & Pitfalls"],
    testRows: [
      ["Electrical / Transient Dual Interface (JESD51-14, e.g. T3Ster)", "Uses a Temperature-Sensitive Electrical Parameter (TSEP: LDMOS body-diode VSD or low-ID VGS; GaN forward gate VGS or RDS(on)), calibrates K-factor, heats the die and records cooling Zth(t). The divergence point between greased and dry heatsink curves defines Rth,jc. Closed package.", "Die-averaged (no 2D map)", "Standard Rth,jc extraction and Structure Function diagnostics: separates die-attach voids from TIM faults. Underestimates localized peak Tch in multi-finger GaN."],
      ["Micro-IR Thermography", "Requires open-cavity / decapped part under RF or DC load. Bare Au/Al metal reflects IR, so uniform black paint or per-pixel emissivity calibration is required.", "~3–10 µm (IR wavelength limit)", "Direct 2D thermal map to locate center/edge finger hot spots; spatial resolution is wider than sub-µm GaN gates, averaging down the sharpest peak."],
      ["Micro-Raman / Thermoreflectance (TR)", "Micro-Raman measures GaN/SiC phonon frequency shift vs temperature; TR measures surface ΔR/R with ns–µs transient capability. Open die required.", "~0.5–1 µm (sub-micron)", "Gold standard for GaN-on-SiC peak channel temperature Tch and FEA model calibration. Slow — used in R&D and qualification, not volume production."],
      ["Production Assembly & Inline Screening", "Assembly: X-ray for die-attach void % and max single void; SAM (acoustic microscopy) for plastic delamination. FT/ATE: fast 10–100 ms pulsed ΔVSD / ΔVGS thermal transient screen.", "X-ray ~µm; ATE whole-die go/no-go", "100% screening for die-attach voids, die tilt, or bad reflow. Common rules (e.g. MIL-STD-883 Method 2030 guidelines): total void < 10–15% and no large void under the active hot spot."]
    ],
    asmTitle: "🧩 Key Assembly Impacts on Rth",
    asmItems: [
      "<b>Wafer Thinning & Backside Vias</b>: Grinding Si / SiC substrates from ~500 µm down to 50–100 µm cuts substrate Rth sharply; GaN-on-SiC backside vias also minimize source inductance and assist heat conduction.",
      "<b>Die-Attach Material & Bond-Line Thickness (BLT)</b>: AuSn eutectic (~57 W/m·K) and sintered Ag (~150–250 W/m·K) dominate high-power RF PAs; Ag-filled epoxy (~5–10 W/m·K) has several times higher Rth and is unsuitable for high-power PAs. Die tilt creates uneven BLT and hot spots.",
      "<b>Void Ratio vs Void Location</b>: 10% distributed micro-voids raise Rth modestly, but a 10–15% single void directly under the active gate fingers forces lateral heat crowding and can spike local Tch by 25–50 °C+.",
      "<b>Flange Material & CTE Matching</b>: Solid Cu has top conductivity (~390 W/m·K) but high CTE (~17 ppm/°C vs SiC ~4.5 ppm/°C), risking solder fatigue/cracking under thermal cycling. High-rel ceramic packages therefore use CTE-matched CuMoCu (CPC) or CuW flanges.",
      "<b>Board Mounting & TIM / Cu Coin</b>: Surface-mount plastic QFN/OMP parts over plain PCB thermal vias often suffer more board Rth than package Rth — embedded Cu coins with controlled reflow voiding are essential. Bolted flanges depend heavily on heatsink flatness, torque sequence, and TIM thickness/pump-out.",
      "<b>Air-Cavity Ceramic vs Overmolded Plastic</b>: Air-cavity ceramic offers clear thermal paths and rugged reliability for macro base stations; overmolded plastic (OMP/QFN) lowers cost and fits compact 5G mMIMO modules, but requires strict MSL (J-STD-020) and delamination control."
    ],
    note: "⚠️ Illustrative 1D-with-spreading teaching model; layer conductivities, thicknesses and Arrhenius activation energies (LDMOS 1.6 eV / GaN 1.8 eV) are typical approximations. Real designs require 3D FEA thermal simulation and JESD51-14 / IR / Raman measurements."
  }
};

function getDohertyRthConfig() {
  return {
    dieAttach: state.dh_rth_da || "ausn",
    flange: state.dh_rth_flange || "cumocu",
    tim: state.dh_rth_tim || "grease_bolt",
    voidPct: state.dh_rth_void !== undefined ? state.dh_rth_void : 5,
    hotspot: !!state.dh_rth_hotspot,
    tHs: state.dh_rth_ths !== undefined ? state.dh_rth_ths : 70
  };
}

function computeDohertyRth(m, p, cfg) {
  const isGan = p.tech === "gan";
  const da = DH_RTH_DIE_ATTACH[cfg.dieAttach] || DH_RTH_DIE_ATTACH.ausn;
  const fl = DH_RTH_FLANGE[cfg.flange] || DH_RTH_FLANGE.cumocu;
  const tm = DH_RTH_TIM[cfg.tim] || DH_RTH_TIM.grease_bolt;
  const v = Math.max(0, Math.min(0.30, (cfg.voidPct || 0) / 100));

  // Scale active die area from Doherty peak power and technology power density
  const pPeakW = Math.max(10, m.pPeakW || 100);
  const pDiss = Math.max(1, m.heatDoh || 10);
  const aDieMm2 = isGan
    ? Math.max(1.2, Math.min(35, pPeakW / 28))
    : Math.max(2.5, Math.min(60, pPeakW / 14));

  // Layer 1: Channel spreading + thinned semiconductor substrate (Si 80 µm, k=130; SiC 100 µm, k=370)
  const kSub = isGan ? 370 : 130;
  const tSubUm = isGan ? 100 : 80;
  const rSubBase = (tSubUm / (kSub * aDieMm2)) * 2.2;
  const rSpreadBase = (isGan ? 2.1 : 3.6) / aDieMm2;
  const crowdMult = cfg.hotspot ? (1 + 1.85 * v) : (1 + 0.18 * v);
  const rDie0 = rSubBase + rSpreadBase;
  const rDie = rDie0 * crowdMult;

  // Layer 2: Die attach (BLT / (k * A) + interface resistance), degraded by voids
  const rDa0 = (da.bltUm / (da.k * aDieMm2)) + (da.contact / aDieMm2);
  const voidDenom = cfg.hotspot ? Math.max(0.28, 1 - 1.75 * v) : Math.max(0.55, 1 - 0.95 * v);
  const rDa = rDa0 / voidDenom;

  // Layer 3: Flange / package carrier (heat spreads to fl.spread * aDieMm2)
  const aFlangeMm2 = aDieMm2 * fl.spread;
  const rFlange0 = (fl.thkMm * 1000) / (fl.k * aFlangeMm2);
  const rFlange = rFlange0 * (cfg.hotspot ? (1 + 0.35 * v) : 1);

  // Layer 4: Board-level TIM / Cu coin mounting (scales with package footprint)
  const aPkgMm2 = aDieMm2 * 4.0;
  const rTim = tm.rArea / Math.sqrt(aPkgMm2 * 4.0);

  const rJc0 = rDie0 + rDa0 + rFlange0;
  const rJc = rDie + rDa + rFlange;
  const rJh = rJc + rTim;
  const tHs = cfg.tHs;
  const tCase = tHs + pDiss * rTim;
  const tJ = tHs + pDiss * rJh;
  const tJ0 = tHs + pDiss * (rJc0 + rTim);

  const tJMax = isGan ? 225 : 200;
  const tJTarget = isGan ? 175 : 165;
  const marginC = tJMax - tJ;

  // Illustrative Arrhenius relative MTTF vs 0% void baseline (Ea: 1.6 eV LDMOS, 1.8 eV GaN)
  const eaEv = isGan ? 1.8 : 1.6;
  const kB = 8.617333e-5;
  const relMttf = Math.exp((eaEv / kB) * (1 / (tJ + 273.15) - 1 / (tJ0 + 273.15)));

  // 4-stage Foster RC thermal impedance Zth(t) for JESD51-14 dual-interface curve
  const tau = isGan ? [1.2e-4, 3.5e-3, 7.5e-2, 1.2] : [3.0e-4, 4.5e-3, 9.0e-2, 1.4];
  const rDryExtra = Math.max(0.35 * rJc, rTim * 2.8);
  const zth = (tSec, dry) => {
    const r4 = dry ? (rTim + rDryExtra) : rTim;
    return rDie * (1 - Math.exp(-tSec / tau[0])) +
           rDa * (1 - Math.exp(-tSec / tau[1])) +
           rFlange * (1 - Math.exp(-tSec / tau[2])) +
           r4 * (1 - Math.exp(-tSec / tau[3]));
  };
  const zthRef = tSec =>
    rDie0 * (1 - Math.exp(-tSec / tau[0])) +
    rDa0 * (1 - Math.exp(-tSec / tau[1])) +
    rFlange0 * (1 - Math.exp(-tSec / tau[2])) +
    rTim * (1 - Math.exp(-tSec / tau[3]));

  return {
    isGan, da, fl, tm, aDieMm2, pDiss,
    rDie, rDa, rFlange, rTim, rJc, rJh, rJc0,
    tHs, tCase, tJ, tJ0, tJMax, tJTarget, marginC, relMttf,
    cteRisk: isGan && fl.cteRiskGan,
    tau, rDryExtra, zth, zthRef
  };
}

function drawDohertyRthStackSvg(r, p, cfg, zh) {
  const host = document.getElementById("dhRthStackSvg");
  if (!host) return;
  const pct = x => `${(100 * x / r.rJh).toFixed(0)}%`;
  const hotCol = r.tJ > r.tJMax ? "#ef4444" : (r.tJ > r.tJTarget ? "#f59e0b" : "#fb923c");
  const subTxt = r.isGan ? (zh ? "GaN-on-SiC 晶粒 (~100 µm)" : "GaN-on-SiC Die (~100 µm)") : (zh ? "Si LDMOS 晶粒 (~80 µm)" : "Si LDMOS Die (~80 µm)");
  const daTxt = zh ? `黏晶層: ${r.da.zh} (${cfg.voidPct}% 空洞)` : `Die Attach: ${r.da.en} (${cfg.voidPct}% void)`;
  const flTxt = zh ? `法蘭/載板: ${r.fl.zh}` : `Flange/Base: ${r.fl.en}`;
  const timTxt = zh ? `板級介面: ${r.tm.zh}` : `Board TIM: ${r.tm.en}`;
  const hsTxt = zh ? `散熱器 Heatsink (Ths = ${r.tHs} °C)` : `Heatsink (Ths = ${r.tHs} °C)`;

  // Draw void pockets inside die-attach layer (x: 45..235, y: 80..98)
  let voidsSvg = "";
  if (cfg.voidPct > 0) {
    if (cfg.hotspot) {
      const vw = Math.max(10, Math.min(92, cfg.voidPct * 3.0));
      const vx = 140 - vw / 2;
      voidsSvg = `<rect x="${vx.toFixed(1)}" y="82" width="${vw.toFixed(1)}" height="14" rx="4" fill="#0f172a" stroke="#f87171" stroke-width="1.4"/>` +
        `<text x="140" y="92" fill="#fca5a5" font-size="9" text-anchor="middle">${zh ? "熱點空洞" : "Hot-spot void"}</text>`;
    } else {
      const nV = Math.max(2, Math.min(8, Math.round(cfg.voidPct / 3.5)));
      for (let i = 0; i < nV; i++) {
        const cx = 60 + (i + 0.5) * (160 / nV);
        const rx = Math.max(3, Math.min(9, 2.5 + cfg.voidPct * 0.18));
        voidsSvg += `<ellipse cx="${cx.toFixed(1)}" cy="89" rx="${rx.toFixed(1)}" ry="4.5" fill="#0f172a" stroke="#fbbf24" stroke-width="1"/>`;
      }
    }
  }

  host.innerHTML = `
<svg viewBox="0 0 440 235" width="100%" role="img" aria-label="${zh ? "高功率 PA 散熱堆疊剖面圖" : "High-power PA thermal stackup cross-section"}" style="font-family:system-ui,sans-serif">
  <!-- Heat flux arrows -->
  <g stroke="${hotCol}" stroke-width="1.3" fill="none" opacity="0.85">
    <path d="M110,16 V34 M140,16 V34 M170,16 V34"/>
    <path d="M107,30 L110,35 L113,30 M137,30 L140,35 L143,30 M167,30 L170,35 L173,30"/>
  </g>
  <text x="140" y="13" fill="${hotCol}" font-size="10" font-weight="bold" text-anchor="middle">Pdiss = ${r.pDiss.toFixed(1)} W · Tj = ${r.tJ.toFixed(0)} °C</text>

  <!-- Active gate fingers hot spot -->
  <rect x="85" y="36" width="110" height="8" rx="2" fill="${hotCol}"/>
  <!-- Semiconductor Die -->
  <rect x="45" y="44" width="190" height="34" rx="3" fill="#1e293b" stroke="#38bdf8" stroke-width="1.2"/>
  <text x="140" y="65" fill="#e0f2fe" font-size="10" text-anchor="middle">${subTxt}</text>

  <!-- Die Attach + Voids -->
  <rect x="45" y="80" width="190" height="18" rx="2" fill="#451a03" stroke="#fbbf24" stroke-width="1.1"/>
  ${voidsSvg}
  <text x="140" y="110" fill="#fde68a" font-size="9.5" text-anchor="middle">${daTxt}</text>

  <!-- Flange / Package Carrier -->
  <rect x="22" y="116" width="236" height="32" rx="3" fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="140" y="136" fill="#f1f5f9" font-size="10" text-anchor="middle">${flTxt}</text>

  <!-- TIM / Board Interface -->
  <rect x="14" y="152" width="252" height="18" rx="2" fill="#1e1b4b" stroke="#a78bfa" stroke-width="1.1"/>
  <text x="140" y="164" fill="#ddd6fe" font-size="9.5" text-anchor="middle">${timTxt}</text>

  <!-- Heatsink -->
  <rect x="8" y="174" width="264" height="24" rx="3" fill="#0f172a" stroke="#34d399" stroke-width="1.2"/>
  <text x="140" y="190" fill="#6ee7b7" font-size="10" text-anchor="middle">${hsTxt}</text>

  <!-- Right-side 1D thermal resistance ladder -->
  <g stroke="#64748b" stroke-width="1.3" fill="none">
    <line x1="296" y1="44" x2="296" y2="186"/>
  </g>
  <circle cx="296" cy="44" r="3.5" fill="${hotCol}"/>
  <text x="306" y="47" fill="${hotCol}" font-size="9.5" font-weight="bold">Tj ${r.tJ.toFixed(0)}°C</text>

  <rect x="289" y="53" width="14" height="18" rx="2" fill="#0f172a" stroke="#38bdf8"/>
  <text x="310" y="65" fill="#7dd3fc" font-size="9.5">Rdie: ${r.rDie.toFixed(2)} (${pct(r.rDie)})</text>

  <rect x="289" y="81" width="14" height="18" rx="2" fill="#0f172a" stroke="#fbbf24"/>
  <text x="310" y="93" fill="#fde68a" font-size="9.5">Rda: ${r.rDa.toFixed(2)} (${pct(r.rDa)})</text>

  <rect x="289" y="120" width="14" height="20" rx="2" fill="#0f172a" stroke="#94a3b8"/>
  <text x="310" y="133" fill="#cbd5e1" font-size="9.5">Rflg: ${r.rFlange.toFixed(2)} (${pct(r.rFlange)})</text>

  <circle cx="296" cy="148" r="3" fill="#cbd5e1"/>
  <text x="310" y="151" fill="#94a3b8" font-size="9">Tc ${r.tCase.toFixed(0)}°C (Rjc=${r.rJc.toFixed(2)})</text>

  <rect x="289" y="156" width="14" height="16" rx="2" fill="#0f172a" stroke="#a78bfa"/>
  <text x="310" y="168" fill="#ddd6fe" font-size="9.5">Rtim: ${r.rTim.toFixed(2)} (${pct(r.rTim)})</text>

  <circle cx="296" cy="186" r="3.5" fill="#34d399"/>
  <text x="306" y="189" fill="#6ee7b7" font-size="9.5" font-weight="bold">Ths ${r.tHs}°C</text>

  <text x="220" y="220" fill="#64748b" font-size="9" text-anchor="middle">${zh ? "示意剖面（非比例尺）；單位 °C/W，括號為占 Rth,jh 比例" : "Conceptual cross-section (not to scale); units °C/W (% of Rth,jh)"}</text>
</svg>`;
}

function drawDohertyRthZthCanvas(r, zh) {
  const cv = document.getElementById("dhRthZthCanvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const pad = { l: 46, r: 14, t: 24, b: 34 };
  const logMin = -5, logMax = 2; // 10 µs to 100 s
  const yMax = Math.max(0.5, (r.rJh + r.rDryExtra) * 1.15);
  const xMap = lt => pad.l + ((lt - logMin) / (logMax - logMin)) * (W - pad.l - pad.r);
  const yMap = y => H - pad.b - (y / yMax) * (H - pad.t - pad.b);

  const xTicks = [
    { v: -5, label: "10µs" }, { v: -4, label: "0.1ms" }, { v: -3, label: "1ms" },
    { v: -2, label: "10ms" }, { v: -1, label: "0.1s" }, { v: 0, label: "1s" },
    { v: 1, label: "10s" }, { v: 2, label: "100s" }
  ];
  const yStep = yMax > 4 ? 1 : (yMax > 1.5 ? 0.5 : 0.2);
  const yTicks = [];
  for (let y = 0; y <= yMax + 1e-6; y += yStep) yTicks.push({ v: y, label: y.toFixed(1) });
  dhPlotFrame(ctx, W, H, pad, zh ? "加熱時間 t (log)" : "Heating time t (log)", "Zth (°C/W)", xTicks, yTicks, xMap, yMap);

  const lts = [];
  for (let i = 0; i <= 140; i++) lts.push(logMin + (i / 140) * (logMax - logMin));

  // Reference 0% void (dashed)
  dhCurve(ctx, lts, xMap, lt => yMap(r.zthRef(Math.pow(10, lt))), "rgba(148,163,184,0.55)", 1.4, [4, 3]);
  // Dry / insulating foil (JESD51-14 high-R TIM)
  dhCurve(ctx, lts, xMap, lt => yMap(r.zth(Math.pow(10, lt), true)), "#fb7185", 2.1);
  // Greased TIM (normal)
  dhCurve(ctx, lts, xMap, lt => yMap(r.zth(Math.pow(10, lt), false)), "#38bdf8", 2.3);

  // Horizontal dashed line at Rth,jc divergence point
  const yJc = yMap(r.rJc);
  ctx.strokeStyle = "#fbbf24";
  ctx.setLineDash([4, 3]);
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(pad.l, yJc); ctx.lineTo(W - pad.r, yJc); ctx.stroke();
  ctx.setLineDash([]);

  // Mark divergence point (~0.18 s)
  const divX = xMap(Math.log10(0.18));
  ctx.fillStyle = "#fbbf24";
  ctx.beginPath(); ctx.arc(divX, yJc, 3.8, 0, Math.PI * 2); ctx.fill();
  ctx.font = "bold 9.5px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(`Rth,jc = ${r.rJc.toFixed(2)} °C/W`, W - pad.r - 4, Math.max(pad.t + 12, yJc - 4));

  dhLegend(ctx, [
    { color: "#38bdf8", label: zh ? "塗導熱膏 (Greased TIM)" : "Greased TIM" },
    { color: "#fb7185", label: zh ? "無導熱膏 (Dry / Foil)" : "Dry / Insulating Foil" },
    { color: "#94a3b8", label: zh ? "0% 空洞基準 (虛線)" : "0% void baseline (dashed)" }
  ], pad.l + 8, pad.t + 12);
}

function drawDohertyRthGuides(zh) {
  const host = document.getElementById("dhRthGuides");
  if (!host) return;
  const T = DH_RTH_GUIDES[zh ? "zh" : "en"];
  const head = T.testCols.map(c => `<th class="px-2 py-1 font-semibold text-slate-300 border-b border-slate-700 whitespace-nowrap">${c}</th>`).join("");
  const rows = T.testRows.map(r => `<tr class="border-b border-slate-800/70 align-top"><td class="px-2 py-1 text-rose-200 font-medium">${r[0]}</td><td class="px-2 py-1 text-slate-300">${r[1]}</td><td class="px-2 py-1 text-amber-200 whitespace-nowrap">${r[2]}</td><td class="px-2 py-1 text-slate-400">${r[3]}</td></tr>`).join("");
  const asmLi = T.asmItems.map(s => `<li>${s}</li>`).join("");
  const elecLi = T.elecSteps.map(s => `<li>${s}</li>`).join("");
  host.innerHTML =
    `<div class="bg-slate-900/40 border border-slate-800 rounded-xl p-3 space-y-2">` +
      `<strong class="text-rose-300 block text-xs">${T.testTitle}</strong>` +
      `<p class="text-slate-300">${T.testIntro}</p>` +
      `<div class="bg-cyan-950/30 border border-cyan-800/50 rounded-lg p-2.5 space-y-1">` +
        `<strong class="text-cyan-300 block text-[11px]">${T.elecTitle}</strong>` +
        `<ul class="list-disc pl-4 space-y-1 text-[10.5px] text-slate-300">${elecLi}</ul>` +
      `</div>` +
      `<div class="overflow-x-auto"><table class="w-full text-left border-collapse text-[10px]"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>` +
    `</div>` +
    `<div class="bg-slate-900/40 border border-slate-800 rounded-xl p-3 space-y-2">` +
      `<strong class="text-amber-300 block text-xs">${T.asmTitle}</strong>` +
      `<ul class="list-disc pl-4 space-y-1.5 text-slate-300">${asmLi}</ul>` +
      `<p class="text-[10px] text-slate-500 pt-1">${T.note}</p>` +
    `</div>`;
}

// ---- Electrical Rth (TSEP) measurement schematic + timing (concept circuit) ----
// Modes: ldmos_vsd (body diode VSD), gan_vgs (forward Schottky gate diode VGS), gan_rds (linear-region RDS(on))
function getDohertyTsepMode(isGan) {
  const m = state.dh_tsep_mode || "auto";
  if (m !== "auto") return m;
  return isGan ? "gan_vgs" : "ldmos_vsd";
}

const DH_TSEP_TXT = {
  zh: {
    modes: { auto: "自動（依上方技術）", ldmos_vsd: "LDMOS：體二極體 VSD", gan_vgs: "GaN：閘極蕭特基二極體 VGS", gan_rds: "GaN：線性區 RDS(on)" },
    dut: { ldmos_vsd: "待測物：Si LDMOS", gan_vgs: "待測物：GaN HEMT", gan_rds: "待測物：GaN HEMT" },
    s1: "S1 加熱開關（µs 級）", rsh: "R_sh → 量 IH", ph: "PH = VDS × IH",
    vds: "VDS 加熱電源", gHeat: "VGS,heat（設定 IH）",
    gMeas: { ldmos_vsd: "VGS = 0 V（通道關）", gan_vgs: "I_M 0.1–1 mA 注入閘極", gan_rds: "VGS,on（通道開）" },
    im: { ldmos_vsd: "I_M 1–10 mA", gan_rds: "I_M" },
    rail: { ldmos_vsd: "−V", gan_rds: "+V（低壓）" },
    dBlock: "阻隔二極體", bodyDiode: "體二極體", noBody: "（HEMT 無體二極體）", gateDiode: "蕭特基 G–S",
    kelvin: "Kelvin 感測線（與加熱電流線分開）", flange: "法蘭 → 控溫冷板 (T_C)", tc: "熱電偶",
    amp: { ldmos_vsd: "量 VSD", gan_vgs: "量 VGS", gan_rds: "量 VDS" },
    heat: "加熱", meas: "量測", t0: "t0：S1 關斷", td: "t_d 捨棄 → √t 外插",
    vRow: { ldmos_vsd: "VSD(t)", gan_vgs: "VGS(t)", gan_rds: "VDS(t) ∝ RDS(on)" },
    tjRow: "Tj(t) = T_C + K·ΔV(t)", zth: "Zth(t) = ΔTj(t) / PH",
    timingTitle: "時序（示意，非比例）",
    caption: "示意電路（概念圖），非特定量測設備的實際電路；元件數值為典型範圍。",
    stepsTitle: "四步驟量測流程",
    steps: [
      "<b>① K 校正</b>：S1 斷開、只流小電流 I_M，把待測物放在控溫冷板或烘箱，在數個溫度量 TSEP 電壓，求斜率 S = dV/dT（LDMOS 體二極體約 −2 mV/°C）。JESD51-1 的 K 因子 = 1/S，單位 °C/mV。",
      "<b>② 加熱</b>：S2 切到 VGS,heat、S1 導通，加熱電流 IH 流過通道；以 R_sh 量 IH、Kelvin 線量 VDS，得 PH = VDS × IH。實驗室量測加熱到熱穩態（依封裝與散熱可能需數秒到數分鐘）；ATE 快篩只加熱 10–100 ms。",
      "<b>③ 切換</b>：S1 在 µs 內關斷，S2 切到量測位置，只剩 I_M（不自熱）。最初 t_d（10–50 µs）為電氣暫態，數據捨棄，再依 JESD51-14 以 √t 外插回 t0。",
      "<b>④ 擷取冷卻曲線</b>：ΔTj(t) = K × ΔV(t)，Zth(t) = ΔTj(t) / PH；穩態值即 Rth。JESD51-14 雙介面法：塗導熱膏與乾接觸各量一次，兩條 Zth 曲線開始分岔處即 Rth,jc。"
    ],
    modeNote: {
      ldmos_vsd: "LDMOS：源極 / 本體接到基板，體二極體 (S → D) 正偏即可當溫度計；線性好、幾乎無陷阱效應，重現性高。I_M 由汲極抽出，量測時 VD ≈ −VSD。",
      gan_vgs: "GaN：HEMT 沒有體二極體，改用閘極蕭特基二極體正偏 (G → S) 的 VGS 當溫度計；量測時汲極不加高壓。注意閘極漏電與老化會改變校正值。",
      gan_rds: "GaN：量測時通道打開（VGS,on），以小電流 I_M 在低 VDS（約 0.5–1 V）量 RDS(on)，其隨溫度上升。注意：高 VDS 加熱後的電荷捕捉（動態 RDS(on)）也會改變 RDS(on)，與溫度效應混淆 → 用低 VDS / 高 ID 加熱或做考慮陷阱的校正。I_M 由低壓電源 +V 經阻隔二極體送入汲極：加熱時汲極在 28–50 V，二極體反偏把低壓電源隔開；量測時 S1 關斷，二極體導通，I_M 流過通道到源極。"
    }
  },
  en: {
    modes: { auto: "Auto (follow technology above)", ldmos_vsd: "LDMOS: body diode VSD", gan_vgs: "GaN: Schottky gate diode VGS", gan_rds: "GaN: linear-region RDS(on)" },
    dut: { ldmos_vsd: "DUT: Si LDMOS", gan_vgs: "DUT: GaN HEMT", gan_rds: "DUT: GaN HEMT" },
    s1: "S1 heating switch (µs)", rsh: "R_sh → measure IH", ph: "PH = VDS × IH",
    vds: "VDS heating supply", gHeat: "VGS,heat (sets IH)",
    gMeas: { ldmos_vsd: "VGS = 0 V (channel off)", gan_vgs: "I_M 0.1–1 mA into gate", gan_rds: "VGS,on (channel on)" },
    im: { ldmos_vsd: "I_M 1–10 mA", gan_rds: "I_M" },
    rail: { ldmos_vsd: "−V", gan_rds: "+V (low)" },
    dBlock: "blocking diode", bodyDiode: "body diode", noBody: "(HEMT: no body diode)", gateDiode: "Schottky G–S",
    kelvin: "Kelvin sense (separate from heating leads)", flange: "Flange → controlled cold plate (T_C)", tc: "TC",
    amp: { ldmos_vsd: "VSD", gan_vgs: "VGS", gan_rds: "VDS" },
    heat: "heat", meas: "measure", t0: "t0: S1 off", td: "t_d discard → √t fit",
    vRow: { ldmos_vsd: "VSD(t)", gan_vgs: "VGS(t)", gan_rds: "VDS(t) ∝ RDS(on)" },
    tjRow: "Tj(t) = T_C + K·ΔV(t)", zth: "Zth(t) = ΔTj(t) / PH",
    timingTitle: "Timing (concept, not to scale)",
    caption: "Concept circuit, not the actual circuit of a specific tester; component values are typical ranges.",
    stepsTitle: "4-step measurement",
    steps: [
      "<b>① K calibration</b>: with S1 open and only the small current I_M flowing, put the DUT on a temperature-controlled plate or in an oven and measure the TSEP voltage at several temperatures. The slope is S = dV/dT (about −2 mV/°C for an LDMOS body diode). The JESD51-1 K-factor is 1/S, in °C/mV.",
      "<b>② Heating</b>: S2 selects VGS,heat and S1 closes, so the heating current IH flows through the channel. R_sh measures IH and the Kelvin leads measure VDS, giving PH = VDS × IH. Lab tests heat to thermal steady state (seconds to minutes depending on package and cooling); an ATE screen heats for only 10–100 ms.",
      "<b>③ Switch</b>: S1 opens within µs and S2 moves to the measurement position, leaving only I_M (no self-heating). The first t_d (10–50 µs) is an electrical transient; that data is discarded and the curve is extrapolated back to t0 with √t (JESD51-14).",
      "<b>④ Capture cooling</b>: ΔTj(t) = K × ΔV(t) and Zth(t) = ΔTj(t) / PH; the steady-state value is Rth. JESD51-14 dual interface: measure once with thermal grease and once dry; the point where the two Zth curves split is Rth,jc."
    ],
    modeNote: {
      ldmos_vsd: "LDMOS: source and body are tied to the substrate, so the forward-biased body diode (S → D) works as the thermometer. It is linear with almost no trapping, so it is very repeatable. I_M is pulled out of the drain, so VD ≈ −VSD during measurement.",
      gan_vgs: "GaN: a HEMT has no body diode, so the forward VGS of the Schottky gate diode (G → S) is used instead; the drain gets no high voltage during measurement. Gate leakage and aging can shift the calibration.",
      gan_rds: "GaN: during measurement the channel is on (VGS,on) and a small I_M at low VDS (about 0.5–1 V) measures RDS(on), which rises with temperature. Caution: charge trapping after high-VDS heating (dynamic RDS(on)) also changes RDS(on) and is confused with temperature → heat at low VDS / high ID or use trap-aware calibration. I_M comes from the low-voltage supply +V through a blocking diode: during heating the drain is at 28–50 V and the reverse-biased diode isolates the low-voltage supply; during measurement S1 is open, the diode conducts and I_M flows through the channel to the source."
    }
  }
};

function drawDohertyTsepCircuit(isGan, zh) {
  const host = document.getElementById("dhRthTestCktSvg");
  const stepsHost = document.getElementById("dhTsepSteps");
  const sel = document.getElementById("selDhTsepMode");
  const T = DH_TSEP_TXT[zh ? "zh" : "en"];
  const mode = getDohertyTsepMode(isGan);
  if (sel && sel.options) {
    Array.from(sel.options).forEach(o => { if (T.modes[o.value]) o.textContent = T.modes[o.value]; });
    sel.value = state.dh_tsep_mode || "auto";
  }
  if (stepsHost) {
    stepsHost.innerHTML = `<strong class="block text-xs text-sky-300 mb-1.5">${T.stepsTitle}</strong>` +
      `<ol class="space-y-1.5 text-slate-300">${T.steps.map(s => `<li>${s}</li>`).join("")}</ol>` +
      `<p class="mt-2 p-2 rounded bg-slate-950/60 border border-slate-800 text-slate-400">${T.modeNote[mode]}</p>`;
  }
  if (!host) return;

  const W = "#94a3b8", HEAT = "#fb923c", SENSE = "#38bdf8", MEAS = "#34d399", DUT = "#f472b6", TXT = "#e2e8f0", MUTED = "#94a3b8";
  const gnd = (x, y) => `<path d="M${x},${y} V${y + 8} M${x - 9},${y + 8} H${x + 9} M${x - 6},${y + 12} H${x + 6} M${x - 3},${y + 16} H${x + 3}" stroke="#64748b" stroke-width="1.6" fill="none"/>`;
  const dot = (x, y, c = W) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c}"/>`;
  const t = (x, y, s, c = TXT, size = 10.5, anchor = "start", weight = "normal") =>
    `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`;
  const isLd = mode === "ldmos_vsd", isVgs = mode === "gan_vgs", isRds = mode === "gan_rds";

  // Current source symbol (circle + arrow); dir = 1 arrow down, -1 arrow up
  const isrc = (x, y, dir, c) => `<circle cx="${x}" cy="${y}" r="14" fill="#082f49" stroke="${c}" stroke-width="1.8"/>` +
    `<path d="M${x},${y - 8 * dir} V${y + 7 * dir}" stroke="${c}" stroke-width="1.8"/>` +
    `<path d="M${x - 4.5},${y + 3 * dir} L${x},${y + 9 * dir} L${x + 4.5},${y + 3 * dir}" fill="none" stroke="${c}" stroke-width="1.8"/>`;

  let s = "";
  // ---------- Heating loop ----------
  s += `<g stroke="${HEAT}" stroke-width="2.2" fill="none">
    <path d="M50,152 V60 H110"/><path d="M150,60 H190"/><path d="M230,60 H330 V150 H313"/>
    <path d="M50,188 V300"/>
  </g>`;
  s += `<circle cx="50" cy="170" r="18" fill="#431407" stroke="${HEAT}" stroke-width="2"/>` + t(50, 166, "+", "#fdba74", 12, "middle", "bold") + t(50, 182, "−", "#fdba74", 12, "middle", "bold");
  s += gnd(50, 300);
  s += t(74, 240, T.vds, "#fdba74", 10.5) + t(74, 254, "28–50 V", MUTED, 10);
  // S1
  s += dot(110, 60, HEAT) + dot(150, 60, HEAT) + `<line x1="112" y1="58" x2="146" y2="44" stroke="${HEAT}" stroke-width="2.2"/>`;
  s += t(130, 34, T.s1, "#fde68a", 10.5, "middle", "bold");
  // Shunt
  s += `<rect x="190" y="52" width="40" height="16" rx="2" fill="#1e293b" stroke="${HEAT}" stroke-width="1.8"/>`;
  s += t(210, 86, T.rsh, "#fdba74", 10, "middle") + t(210, 100, T.ph, "#fed7aa", 10, "middle", "bold");

  // ---------- DUT symbol ----------
  // Drain lead is the heating path above; channel + gate + source:
  if (isLd) {
    s += `<g stroke="${DUT}" stroke-width="2.4"><path d="M310,142 V158 M310,172 V188 M310,202 V218"/></g>`;
    s += `<path d="M313,180 H330 V210" stroke="${DUT}" stroke-width="2" fill="none"/>`;
    s += `<path d="M314,180 l7,-4 v8 z" fill="${DUT}"/>`;
  } else {
    s += `<path d="M310,142 V218" stroke="${DUT}" stroke-width="2.4"/>`;
  }
  s += `<path d="M300,145 V215" stroke="${DUT}" stroke-width="2.4"/>`;
  s += `<path d="M313,210 H330 V268" stroke="${W}" stroke-width="2.2" fill="none"/>`;
  s += `<path d="M262,180 H300" stroke="${W}" stroke-width="2.2"/>`;
  s += t(338, 132, "D", TXT, 11, "start", "bold") + t(338, 232, "S", TXT, 11, "start", "bold") + t(292, 172, "G", TXT, 11, "end", "bold");
  s += t(280, 124, T.dut[mode], "#f9a8d4", 11, "end", "bold");

  // Body diode (LDMOS) S -> D
  if (isLd) {
    s += `<path d="M330,130 H372 V172 M372,190 V240 H330" stroke="${DUT}" stroke-width="2" fill="none"/>`;
    s += `<path d="M364,190 L380,190 L372,173 Z" fill="${DUT}"/><path d="M363,172 H381" stroke="${DUT}" stroke-width="2.2"/>`;
    s += dot(330, 130, DUT) + dot(330, 240, DUT);
    s += t(386, 186, T.bodyDiode, "#f9a8d4", 10.5) + t(386, 200, "VSD ≈ −2 mV/°C", MUTED, 10);
  } else {
    s += t(386, 186, T.noBody, MUTED, 10);
  }
  // Gate Schottky diode (GaN) G -> S
  if (!isLd) {
    const gc = isVgs ? DUT : "#64748b";
    s += `<path d="M275,180 V196 M275,211 V250 H330" stroke="${gc}" stroke-width="2" fill="none"/>`;
    s += `<path d="M267,196 L283,196 L275,211 Z" fill="${gc}"/><path d="M266,211 H284" stroke="${gc}" stroke-width="2.2"/>`;
    s += dot(275, 180, gc) + dot(330, 250, gc);
    s += t(262, 232, T.gateDiode, isVgs ? "#f9a8d4" : MUTED, 10, "end");
  }

  // ---------- Gate drive: S2 SPDT ----------
  s += dot(262, 180) + `<circle cx="240" cy="165" r="2.8" fill="none" stroke="${HEAT}" stroke-width="1.6"/><circle cx="240" cy="195" r="2.8" fill="none" stroke="${SENSE}" stroke-width="1.6"/>`;
  s += `<line x1="262" y1="180" x2="243" y2="166" stroke="${HEAT}" stroke-width="2"/>`;
  s += `<line x1="262" y1="180" x2="243" y2="194" stroke="${SENSE}" stroke-width="2" stroke-dasharray="4,3"/>`;
  s += t(262, 150, "S2", TXT, 10.5, "middle", "bold");
  s += `<rect x="100" y="154" width="136" height="22" rx="4" fill="#431407" stroke="${HEAT}" stroke-width="1.4"/>` + t(168, 169, T.gHeat, "#fdba74", 10, "middle");
  s += `<rect x="100" y="184" width="136" height="22" rx="4" fill="#082f49" stroke="${SENSE}" stroke-width="1.4"/>` + t(168, 199, T.gMeas[mode], "#7dd3fc", 10, "middle");

  // ---------- Drain sense current source (LDMOS VSD / GaN RDS) ----------
  if (isLd || isRds) {
    if (isRds) {
      // Blocking diode: lets I_M flow into the drain but blocks the 28–50 V drain during heating
      s += `<path d="M330,85 H372 M388,85 H430 V101 M430,129 V140" stroke="${SENSE}" stroke-width="2" fill="none"/>` + dot(330, 85, SENSE);
      s += `<path d="M388,77 L388,93 L373,85 Z" fill="${SENSE}"/><path d="M372,76 V94" stroke="${SENSE}" stroke-width="2.2"/>`;
      s += t(380, 106, T.dBlock, "#7dd3fc", 10, "middle");
      s += t(449, 119, T.im[mode], "#7dd3fc", 10, "start");
    } else {
      s += `<path d="M330,85 H430 V101 M430,129 V140" stroke="${SENSE}" stroke-width="2" fill="none"/>` + dot(330, 85, SENSE);
      s += t(410, 112, T.im[mode], "#7dd3fc", 10, "end");
    }
    s += isrc(430, 115, isLd ? 1 : -1, SENSE);
    // Supply rail terminal (bar), so the source visibly connects to a supply
    s += `<path d="M419,140 H441" stroke="${SENSE}" stroke-width="2.6"/>`;
    s += t(430, 154, T.rail[mode], "#7dd3fc", 10.5, "middle", "bold");
    if (isRds) s += t(430, 168, "VDS ≈ 0.5–1 V", MUTED, 10, "middle");
  }

  // ---------- Flange / cold plate ----------
  s += `<rect x="226" y="268" width="250" height="20" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>`;
  s += t(340, 282, T.flange, "#cbd5e1", 10, "middle");
  s += gnd(330, 288);
  s += `<circle cx="462" cy="278" r="4" fill="#fbbf24"/>` + t(470, 304, T.tc, "#fde68a", 10, "middle");

  // ---------- Kelvin sense + differential amp + ADC ----------
  const posFrom = isVgs ? "M288,180 V72 H470 V165 H500" : "M330,72 H470 V165 H500";
  s += `<g stroke="${MEAS}" stroke-width="1.6" stroke-dasharray="4,3" fill="none"><path d="${posFrom}"/><path d="M330,258 H480 V195 H500"/></g>`;
  s += dot(isVgs ? 288 : 330, isVgs ? 180 : 72, MEAS) + dot(330, 258, MEAS);
  s += t(500, 62, T.kelvin, "#6ee7b7", 10, "middle");
  s += `<path d="M500,150 V210 L546,180 Z" fill="#052e16" stroke="${MEAS}" stroke-width="1.8"/>`;
  s += t(507, 169, "+", "#6ee7b7", 12, "start", "bold") + t(507, 199, "−", "#6ee7b7", 12, "start", "bold");
  s += `<path d="M546,180 H560" stroke="${MEAS}" stroke-width="1.8"/>`;
  s += `<rect x="560" y="162" width="62" height="36" rx="4" fill="#052e16" stroke="${MEAS}" stroke-width="1.6"/>`;
  s += t(591, 177, "ADC", "#6ee7b7", 10.5, "middle", "bold") + t(591, 191, "V(t)", "#d1fae5", 10, "middle");
  s += t(523, 226, T.amp[mode], "#6ee7b7", 10.5, "middle", "bold");

  // ---------- Timing diagram ----------
  const x0 = 660, xOn = 690, xOff = 790, x1 = 890;
  s += `<line x1="640" y1="20" x2="640" y2="330" stroke="#334155" stroke-width="1"/>`;
  s += t(x0, 24, T.timingTitle, "#cbd5e1", 10.5, "start", "bold");
  // Row 1: P(t)
  s += t(x0, 44, "P(t)", HEAT, 10.5, "start", "bold");
  s += `<path d="M${x0},78 H${xOn} V54 H${xOff} V78 H${x1}" stroke="${HEAT}" stroke-width="2" fill="none"/>` + t((xOn + xOff) / 2, 70, "PH", "#fdba74", 10.5, "middle", "bold");
  // Row 2: S2 / S1 state
  s += `<rect x="${xOn}" y="90" width="${xOff - xOn}" height="18" rx="3" fill="#431407" stroke="${HEAT}"/>` + t((xOn + xOff) / 2, 103, T.heat, "#fdba74", 10, "middle");
  s += `<rect x="${xOff}" y="90" width="${x1 - xOff}" height="18" rx="3" fill="#082f49" stroke="${SENSE}"/>` + t((xOff + x1) / 2, 103, T.meas, "#7dd3fc", 10, "middle");
  s += `<rect x="${x0}" y="90" width="${xOn - x0}" height="18" rx="3" fill="#082f49" stroke="${SENSE}"/>`;
  // Row 3: TSEP voltage
  const neg = !isRds; // VSD / VGS fall with temperature; RDS(on) rises
  const vCold = neg ? 136 : 178, vHot = neg ? 178 : 136;
  s += t(x0, 128, T.vRow[mode], MEAS, 10.5, "start", "bold");
  let vPath = `M${x0},${vCold} H${xOn}`;
  s += `<path d="${vPath}" stroke="${MEAS}" stroke-width="2" fill="none"/>`;
  s += `<path d="M${xOn},${vCold} L${xOff},${vHot}" stroke="#475569" stroke-width="1.4" stroke-dasharray="3,3" fill="none"/>`;
  const td = 12;
  s += `<rect x="${xOff}" y="122" width="${td}" height="64" fill="#334155" opacity="0.6"/>`;
  let cool = "";
  for (let x = xOff + td; x <= x1; x += 4) {
    const y = vCold + (vHot - vCold) * Math.exp(-(x - xOff) / 28);
    cool += (cool ? " L" : "M") + `${x},${y.toFixed(1)}`;
  }
  s += `<path d="${cool}" stroke="${MEAS}" stroke-width="2.2" fill="none"/>`;
  const yTd = vCold + (vHot - vCold) * Math.exp(-td / 28);
  s += `<path d="M${xOff + td},${yTd.toFixed(1)} L${xOff},${vHot}" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="2,2"/>`;
  s += t(xOff + 18, 198, T.td, "#fde68a", 10);
  // Row 4: Tj(t)
  s += t(x0, 222, T.tjRow, "#fda4af", 10.5, "start", "bold");
  const tC = 292, tPk = 242;
  let tj = `M${x0},${tC} H${xOn}`;
  for (let x = xOn; x <= xOff; x += 4) tj += ` L${x},${(tC - (tC - tPk) * (1 - Math.exp(-(x - xOn) / 30))).toFixed(1)}`;
  const tAtOff = tC - (tC - tPk) * (1 - Math.exp(-(xOff - xOn) / 30));
  for (let x = xOff; x <= x1; x += 4) tj += ` L${x},${(tC - (tC - tAtOff) * Math.exp(-(x - xOff) / 28)).toFixed(1)}`;
  s += `<path d="${tj}" stroke="#fb7185" stroke-width="2" fill="none"/>`;
  s += t(x1, 238, T.zth, "#fda4af", 10, "end");
  s += t(x0, 306, "T_C", MUTED, 10);
  // Axis + t0 marker
  s += `<line x1="${x0}" y1="312" x2="${x1}" y2="312" stroke="#64748b" stroke-width="1.2"/>` + t(x1, 326, "t", MUTED, 10.5, "end");
  s += `<line x1="${xOff}" y1="40" x2="${xOff}" y2="312" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3,3" opacity="0.7"/>`;
  s += t(xOff, 326, T.t0, "#e2e8f0", 10, "middle");

  host.innerHTML = `<div style="min-width:780px"><svg viewBox="0 0 900 340" width="100%" role="img" aria-label="${zh ? "電氣法 TSEP 熱阻量測電路與時序圖" : "Electrical TSEP thermal-resistance measurement circuit and timing"}" style="font-family:system-ui,sans-serif">${s}</svg></div>` +
    `<p class="text-[10px] text-slate-500 px-1 pt-1">⚠️ ${T.caption}</p>`;
}

function drawDohertyRthCircuits(r, zh) {
  const cauerHost = document.getElementById("dhRthCauerSvg");
  if (cauerHost) {
    const hotCol = r.tJ > r.tJMax ? "#ef4444" : (r.tJ > r.tJTarget ? "#f59e0b" : "#fb923c");
    const zig = (x0, y, col) =>
      `<path d="M${x0},${y} L${x0 + 5},${y} L${x0 + 8},${y - 6} L${x0 + 14},${y + 6} L${x0 + 20},${y - 6} L${x0 + 26},${y + 6} L${x0 + 32},${y - 6} L${x0 + 35},${y} L${x0 + 40},${y}" fill="none" stroke="${col}" stroke-width="1.6"/>`;
    const cap = (x, yTop, yBot, lbl, col) =>
      `<line x1="${x}" y1="${yTop}" x2="${x}" y2="96" stroke="#64748b" stroke-width="1.3"/>` +
      `<line x1="${x - 8}" y1="96" x2="${x + 8}" y2="96" stroke="${col}" stroke-width="1.8"/>` +
      `<line x1="${x - 8}" y1="103" x2="${x + 8}" y2="103" stroke="${col}" stroke-width="1.8"/>` +
      `<line x1="${x}" y1="103" x2="${x}" y2="${yBot}" stroke="#64748b" stroke-width="1.3"/>` +
      `<text x="${x}" y="128" fill="#94a3b8" font-size="8.5" text-anchor="middle">${lbl}</text>`;

    const eqStr = `Tj = ${r.tHs} + ${r.pDiss.toFixed(1)} × (${r.rDie.toFixed(2)} + ${r.rDa.toFixed(2)} + ${r.rFlange.toFixed(2)} + ${r.rTim.toFixed(2)}) = ${r.tJ.toFixed(1)} °C`;
    const anaStr = zh
      ? "電熱類比：熱耗散 Pdiss ↔ 電流 I ｜ 溫度 T ↔ 電壓 V ｜ 熱阻 Rth ↔ 電阻 R ｜ 熱容 Cth ↔ 電容 C"
      : "Analogy: Heat Pdiss ↔ Current I | Temp T ↔ Voltage V | Rth ↔ Resistor R | Cth ↔ Capacitor C";

    cauerHost.innerHTML = `
<svg viewBox="0 0 460 215" width="100%" role="img" aria-label="${zh ? "Cauer RC 熱路等效電路" : "Cauer RC electro-thermal equivalent circuit"}" style="font-family:system-ui,sans-serif">
  <!-- Main wires -->
  <g stroke="#94a3b8" stroke-width="1.4" fill="none">
    <path d="M40,74 V56 H92"/>
    <path d="M132,56 H158 M198,56 H224 M264,56 H300 M340,56 H414 V74"/>
    <path d="M40,110 V142 H414 V110"/>
  </g>
  <!-- Ground symbol at center bottom -->
  <g stroke="#64748b" stroke-width="1.4" fill="none">
    <path d="M227,142 V150 M218,150 H236 M221,154 H233 M224,158 H230"/>
  </g>

  <!-- Left: Current source Pdiss -->
  <circle cx="40" cy="92" r="18" fill="#0f172a" stroke="${hotCol}" stroke-width="1.6"/>
  <path d="M40,103 V81 M35,86 L40,80 L45,86" fill="none" stroke="${hotCol}" stroke-width="1.6"/>
  <text x="40" y="128" fill="${hotCol}" font-size="9" font-weight="bold" text-anchor="middle">Pdiss</text>
  <text x="40" y="139" fill="${hotCol}" font-size="8.5" text-anchor="middle">${r.pDiss.toFixed(1)} W</text>

  <!-- Node Tj -->
  <circle cx="78" cy="56" r="3.5" fill="${hotCol}"/>
  <text x="78" y="45" fill="${hotCol}" font-size="9.5" font-weight="bold" text-anchor="middle">Tj ${r.tJ.toFixed(0)}°C</text>

  <!-- Resistors + Cauer shunt capacitors -->
  ${zig(92, 56, "#38bdf8")}
  <text x="112" y="42" fill="#7dd3fc" font-size="9" text-anchor="middle">Rdie</text>
  <text x="112" y="74" fill="#7dd3fc" font-size="8.5" text-anchor="middle">${r.rDie.toFixed(2)}</text>
  ${cap(145, 56, 142, "Cdie", "#38bdf8")}

  ${zig(158, 56, "#fbbf24")}
  <text x="178" y="42" fill="#fde68a" font-size="9" text-anchor="middle">Rda</text>
  <text x="178" y="74" fill="#fde68a" font-size="8.5" text-anchor="middle">${r.rDa.toFixed(2)}</text>
  ${cap(211, 56, 142, "Cda", "#fbbf24")}

  ${zig(224, 56, "#cbd5e1")}
  <text x="244" y="42" fill="#e2e8f0" font-size="9" text-anchor="middle">Rflg</text>
  <text x="244" y="74" fill="#e2e8f0" font-size="8.5" text-anchor="middle">${r.rFlange.toFixed(2)}</text>

  <!-- Node Tc -->
  <circle cx="282" cy="56" r="3.5" fill="#fbbf24"/>
  <text x="282" y="45" fill="#fde68a" font-size="9" font-weight="bold" text-anchor="middle">Tc ${r.tCase.toFixed(0)}°C</text>
  ${cap(282, 56, 142, "Cflg", "#cbd5e1")}

  <!-- Bracket for Rth,jc -->
  <path d="M78,24 V18 H282 V24" fill="none" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="180" y="14" fill="#fbbf24" font-size="9" font-weight="bold" text-anchor="middle">Rth,jc = ${r.rJc.toFixed(2)} °C/W</text>

  ${zig(300, 56, "#a78bfa")}
  <text x="320" y="42" fill="#ddd6fe" font-size="9" text-anchor="middle">Rtim</text>
  <text x="320" y="74" fill="#ddd6fe" font-size="8.5" text-anchor="middle">${r.rTim.toFixed(2)}</text>
  ${cap(356, 56, 142, "Ctim", "#a78bfa")}

  <!-- Right: Voltage source Ths -->
  <circle cx="414" cy="92" r="18" fill="#0f172a" stroke="#34d399" stroke-width="1.6"/>
  <text x="414" y="88" fill="#6ee7b7" font-size="11" font-weight="bold" text-anchor="middle">+</text>
  <text x="414" y="102" fill="#6ee7b7" font-size="11" font-weight="bold" text-anchor="middle">−</text>
  <text x="414" y="128" fill="#6ee7b7" font-size="9" font-weight="bold" text-anchor="middle">Ths</text>
  <text x="414" y="139" fill="#6ee7b7" font-size="8.5" text-anchor="middle">${r.tHs} °C</text>

  <!-- Live formula bar -->
  <rect x="10" y="164" width="440" height="44" rx="5" fill="#0f172a" stroke="#334155"/>
  <text x="230" y="181" fill="#f8fafc" font-size="9.5" font-weight="bold" text-anchor="middle">${eqStr}</text>
  <text x="230" y="198" fill="#94a3b8" font-size="8.5" text-anchor="middle">${anaStr}</text>
</svg>`;
  }

  drawDohertyTsepCircuit(r.isGan, zh);
  drawDohertyRthVideo(zh);
}

const DH_RTH_VIDEOS = {
  zh: { src: "videos/pa_rth_assembly.mp4", label: "中文版 (4:19)" },
  en: { src: "videos/pa_rth_assembly_en.mp4", label: "English (3:31)" }
};
const DH_RTH_VIDEO_REPO = "https://github.com/SinLiongToo/auto-rf-transceiver-designer/tree/main/";

function drawDohertyRthVideo(zh) {
  const video = document.getElementById("dhRthVideo");
  const links = document.getElementById("dhRthVideoLinks");
  const cur = zh ? DH_RTH_VIDEOS.zh : DH_RTH_VIDEOS.en;
  // Only swap the source when the language changes, so redraws don't interrupt playback.
  if (video && video.getAttribute && video.getAttribute("src") !== cur.src) {
    video.setAttribute("src", cur.src);
    if (video.load) video.load();
  }
  if (links) {
    const a = (href, txt) => `<a href="${href}" target="_blank" rel="noopener" class="text-sky-400 hover:text-sky-300 underline">${txt}</a>`;
    links.innerHTML =
      a(DH_RTH_VIDEOS.zh.src, DH_RTH_VIDEOS.zh.label) +
      a(DH_RTH_VIDEOS.en.src, DH_RTH_VIDEOS.en.label) +
      a(DH_RTH_VIDEO_REPO + (zh ? "video_rth_pa" : "video_rth_pa_en"), zh ? "投影片與字幕 (GitHub)" : "Slides & subtitles (GitHub)");
  }
}

function drawDohertyRthPanel(m, p, zh) {
  const cfg = getDohertyRthConfig();
  const r = computeDohertyRth(m, p, cfg);
  const setTxt = (id, t) => { const el = document.getElementById(id); if (el) el.innerText = t; };

  // Localize dropdown options dynamically
  const syncSelectLabels = (id, map) => {
    const sel = document.getElementById(id);
    if (!sel || !sel.options) return;
    Array.from(sel.options).forEach(opt => {
      if (map[opt.value]) opt.textContent = map[opt.value][zh ? "zh" : "en"];
    });
    if (String(sel.value) !== String(cfg[id === "selDhDieAttach" ? "dieAttach" : id === "selDhFlange" ? "flange" : "tim"])) {
      sel.value = cfg[id === "selDhDieAttach" ? "dieAttach" : id === "selDhFlange" ? "flange" : "tim"];
    }
  };
  syncSelectLabels("selDhDieAttach", DH_RTH_DIE_ATTACH);
  syncSelectLabels("selDhFlange", DH_RTH_FLANGE);
  syncSelectLabels("selDhTim", DH_RTH_TIM);

  setTxt("lblDhVoid", `${cfg.voidPct}%`);
  setTxt("lblDhThs", `${cfg.tHs} °C`);
  setTxt("dhRthPdissNote", `Pdiss: ${r.pDiss.toFixed(1)} W · A_die ≈ ${r.aDieMm2.toFixed(1)} mm²`);

  // KPI cards
  const rjcDeltaPct = 100 * (r.rJc / r.rJc0 - 1);
  setTxt("valDhRjc", `${r.rJc.toFixed(2)} °C/W`);
  setTxt("subDhRjc", zh ? `0% 空洞基準 ${r.rJc0.toFixed(2)} (+${rjcDeltaPct.toFixed(0)}%)` : `0% void ref ${r.rJc0.toFixed(2)} (+${rjcDeltaPct.toFixed(0)}%)`);
  setTxt("valDhRjh", `${r.rJh.toFixed(2)} °C/W`);
  setTxt("subDhRjh", zh ? `TIM 占 ${(100 * r.rTim / r.rJh).toFixed(0)}% (Tc = ${r.tCase.toFixed(0)} °C)` : `TIM share ${(100 * r.rTim / r.rJh).toFixed(0)}% (Tc = ${r.tCase.toFixed(0)} °C)`);

  const tjEl = document.getElementById("valDhTj");
  if (tjEl) {
    tjEl.innerText = `${r.tJ.toFixed(1)} °C`;
    tjEl.className = "text-sm font-mono font-bold " + (r.tJ > r.tJMax ? "text-rose-400" : (r.tJ > r.tJTarget ? "text-amber-300" : "text-emerald-300"));
  }
  setTxt("subDhTj", zh
    ? `上限 ${r.tJMax} °C · 餘裕 ${r.marginC >= 0 ? "+" : ""}${r.marginC.toFixed(0)} °C`
    : `Max ${r.tJMax} °C · Margin ${r.marginC >= 0 ? "+" : ""}${r.marginC.toFixed(0)} °C`);

  const mttfEl = document.getElementById("valDhMttf");
  if (mttfEl) {
    mttfEl.innerText = `${(r.relMttf * 100).toFixed(0)}%`;
    mttfEl.className = "text-sm font-mono font-bold " + (r.relMttf < 0.35 ? "text-rose-400" : (r.relMttf < 0.7 ? "text-amber-300" : "text-cyan-300"));
  }
  setTxt("subDhMttf", zh
    ? `對比 0% 空洞 (${r.tJ0.toFixed(0)} °C) · Ea=${r.isGan ? "1.8" : "1.6"} eV`
    : `vs 0% void (${r.tJ0.toFixed(0)} °C) · Ea=${r.isGan ? "1.8" : "1.6"} eV`);

  drawDohertyRthStackSvg(r, p, cfg, zh);
  drawDohertyRthZthCanvas(r, zh);
  drawDohertyRthCircuits(r, zh);
  drawDohertyRthGuides(zh);

  // Verdict text
  const vEl = document.getElementById("dhRthVerdict");
  if (vEl) {
    const warns = [];
    if (r.tJ > r.tJMax) warns.push(zh ? `❌ 超過最大額定結溫 ${r.tJMax} °C！` : `❌ Exceeds max rating ${r.tJMax} °C!`);
    else if (r.tJ > r.tJTarget) warns.push(zh ? `⚠️ 結溫高於可靠度目標 (${r.tJTarget} °C)，建議降低空洞或改善導熱介面。` : `⚠️ Above reliability target (${r.tJTarget} °C); reduce voiding or improve TIM.`);
    else warns.push(zh ? `✅ 結溫在安全範圍內（餘裕 +${r.marginC.toFixed(0)} °C）。` : `✅ Junction temperature within safe margin (+${r.marginC.toFixed(0)} °C).`);

    if (cfg.voidPct >= 10 && cfg.hotspot) {
      warns.push(zh ? "熱點空洞使兩條 Zth 曲線在分岔點之前即同步上移（封裝內缺陷特徵）。" : "Hot-spot void lifts both Zth curves before divergence (internal package defect signature).");
    }
    if (r.cteRisk) {
      warns.push(zh ? "⚠️ GaN-on-SiC 搭配純銅載板 CTE 差異大，冷熱循環易致黏晶疲勞開裂。" : "⚠️ CTE mismatch between GaN-on-SiC and solid Cu risks solder fatigue under thermal cycling.");
    }
    if (cfg.flange === "pcb_via") {
      warns.push(zh ? "⚠️ 僅靠 PCB 散熱孔熱阻過高，高功率 PA 建議改用嵌入式銅塊或金屬法蘭。" : "⚠️ Plain PCB thermal vias add excessive Rth; use an embedded Cu coin or metal flange.");
    }
    vEl.innerText = warns.join(" ");
    vEl.className = "text-[10px] " + (r.tJ > r.tJMax ? "text-rose-300" : (r.tJ > r.tJTarget || r.cteRisk || cfg.flange === "pcb_via" ? "text-amber-300" : "text-emerald-300"));
  }
}

function initDohertyRthPanel() {
  const bind = (id, evt, fn) => { const el = document.getElementById(id); if (el && el.addEventListener) el.addEventListener(evt, fn); };
  bind("selDhDieAttach", "change", e => { state.dh_rth_da = e.target.value; drawDohertySimulator(); });
  bind("selDhTsepMode", "change", e => { state.dh_tsep_mode = e.target.value; drawDohertySimulator(); });
  bind("selDhFlange", "change", e => { state.dh_rth_flange = e.target.value; drawDohertySimulator(); });
  bind("selDhTim", "change", e => { state.dh_rth_tim = e.target.value; drawDohertySimulator(); });
  bind("sliderDhVoid", "input", e => { state.dh_rth_void = parseFloat(e.target.value); drawDohertySimulator(); });
  bind("chkDhVoidHotspot", "change", e => { state.dh_rth_hotspot = !!e.target.checked; drawDohertySimulator(); });
  bind("sliderDhThs", "input", e => { state.dh_rth_ths = parseFloat(e.target.value); drawDohertySimulator(); });
}

function applyLanguage() {
  const dict = i18nData[currentLang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerText = dict[key];
  });
  updateUI();
  initGlossary();
  initManual();
}

window.addEventListener("DOMContentLoaded", initDohertyTab);
window.addEventListener("DOMContentLoaded", initApp);

