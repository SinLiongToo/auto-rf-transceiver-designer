# AutoRF 射頻前端積體電路設計平台使用指南 (User Manual)
### Universal CMOS RF & Millimeter-Wave Front-End Transceiver Synthesis Manual

歡迎使用 **AutoRF 射頻前端積體電路設計與合成系統 (AutoRF RF Front-End Design & Synthesis Guide)**。本手冊旨在為射頻與毫米波積體電路（RFIC / MMIC）設計工程師、通訊系統架構師、半導體研發人員及高校微電子領域師生提供詳盡的系統操作指引、物理理論依據、電路拓樸合成邏輯及 EDA 模擬工具串接教學。

---

## 目錄 (Table of Contents)

1. [系統概觀與軟體架構 (System Overview & Architecture)](#1-系統概觀與軟體架構)
2. [介面導覽與操作工作流程 (User Interface & Workflow)](#2-介面導覽與操作工作流程)
3. [六大收發機模組設計理論與合成 (Six Front-End Building Blocks)](#3-六大收發機模組設計理論與合成)
   - [3.1 功率放大器 (PA - Power Amplifier)](#31-功率放大器-pa---power-amplifier)
   - [3.2 低雜訊放大器 (LNA - Low-Noise Amplifier)](#32-低雜訊放大器-lna---low-noise-amplifier)
   - [3.3 壓控振盪器 (VCO - Voltage-Controlled Oscillator)](#33-壓控振盪器-vco---voltage-controlled-oscillator)
   - [3.4 下混頻器 (Mixer - Down-Conversion Mixer)](#34-下混頻器-mixer---down-conversion-mixer)
   - [3.5 收發雙工開關 (T/R Switch)](#35-收發雙工開關-tr-switch)
   - [3.6 封裝天線 (AiP Antenna-in-Package)](#36-封裝天線-aip-antenna-in-package)
4. [八大核心視覺化圖表與高階分析解讀 (Interactive Visualizations & Analysis Guide)](#4-八大核心視覺化圖表與高階分析解讀-interactive-visualizations--analysis-guide)
   - [4.1 史密斯圓圖與等高線 (Smith Chart & Contours)](#41-史密斯圓圖與等高線-smith-chart--contours)
   - [4.2 暫態波形與動態負載線 (Waveforms & Dynamic Load-Line)](#42-暫態波形與動態負載線-waveforms--dynamic-load-line)
   - [4.3 晶片電路圖與元件清單 (Schematic & BOM)](#43-晶片電路圖與元件清單-schematic--bom)
   - [4.4 全收發鏈路預算與相控陣列波束賦形 (Link Budget & Phased Array Beamforming)](#44-全收發鏈路預算與相控陣列波束賦形-link-budget--phased-array-beamforming)
   - [4.5 互動式阻抗匹配網路合成器 (Impedance Matching Synthesizer)](#45-互動式阻抗匹配網路合成器-impedance-matching-synthesizer)
   - [4.6 晶片面積估算與平面佈局 (Die Area Breakdown & Floorplan)](#46-晶片面積估算與平面佈局-die-area-breakdown--floorplan)
   - [4.7 製程角 PVT 容差與敏感度分析 (PVT Corners Analysis)](#47-製程角-pvt-容差與敏感度分析-pvt-corners-analysis)
   - [4.8 模擬網表與一鍵工程規格書導出 (SPICE Decks, S2P & Full Spec Report)](#48-模擬網表與一鍵工程規格書導出-spice-decks-s2p--full-spec-report)
   - [4.9 大訊號線性度、數位預失真與封裝熱阻可靠度 (Linearity, DPD & Thermal SOA)](#49-大訊號線性度數位預失真與封裝熱阻可靠度-linearity-dpd--thermal-soa---v140-新增)
   - [4.10 射頻與類比濾波器及輸入/輸出訊號變化模擬器 (Filter & Signal I/O Simulator)](#410-射頻與類比濾波器及輸入輸出訊號變化模擬器-filter--signal-io-simulator---v150-新增)
   - [4.11 基地台高功率 Doherty PA 與晶粒級測試 (Base-Station Doherty PA & Die-Level Test)](#411-基地台高功率-doherty-pa-與晶粒級測試-base-station-doherty-pa--die-level-test)
5. [EDA 軟體整合教學 (EDA Tool Integration Guide)](#5-eda-軟體整合教學)
   - [5.1 Keysight ADS (先進設計系統) 整合](#51-keysight-ads-先進設計系統-整合)
   - [5.2 Cadence Virtuoso / Spectre 整合](#52-cadence-virtuoso--spectre-整合)
   - [5.3 LTspice 與 ngspice 獨立模擬](#53-ltspice-與-ngspice-獨立模擬)
6. [常見問題與除錯指南 (FAQ & Troubleshooting)](#6-常見問題與除錯指南-faq--troubleshooting)

---

## 1. 系統概觀與軟體架構

### 1.1 設計哲學
在傳統射頻前端設計中，工程師往往需要在電晶體尺寸估算、偏置點選取、共軛匹配網路計算及電磁模擬之間來回迭代數週。AutoRF 建立在**第一性半導體物理定律（First-Principles Physics）**與**高頻晶體管比例微縮法則（Scaling Laws）**之上，具備以下核心能力：
1. **秒級即時物理閉環合成**：輸入頻率與功率/增益等關鍵規格，系統自動推算電晶體幾何微米尺寸（寬度 $W$、長度 $L$、閘極指狀數 $NF$）、負載阻抗與偏置電壓。
2. **六大收發模組全鏈路覆蓋**：PA、LNA、VCO、Mixer、Switch、Antenna，構成完整毫米波單晶收發前端。
3. **PDK 半導體製程深度映射**：包含 TSMC 28nm HPC+、40nm RF LP、65nm RF CMOS 與 0.18µm RF CMOS，考量寄生電容（$C_{gs}, C_{gd}, C_{ds}$）、基極電阻、膝電壓（$V_{knee}$）與崩潰電壓界限。
4. **雙端支援**：提供純前端零依賴 Web 應用程式（即開即用）與 Python 命令列 / API 程式化設計介面。

---

## 2. 介面導覽與操作工作流程

```mermaid
flowchart LR
    A["1. 選擇預設應用場景\n(Preset Dropdown)"] --> B["2. 切換模組標籤\n(PA/LNA/VCO/Mixer/Switch/Antenna)"]
    B --> C["3. 微調設計規格與 PDK\n(Freq, Pout, Vdd, Inductor Q)"]
    C --> D["4. 即時物理合成引擎\n(Physical Synthesis)"]
    D --> E["5. 檢驗圖表與 FOM 指標\n(Smith Chart, Waveforms, BOM)"]
    E --> F["6. 導出 SPICE / S2P 檔案\n(Spectre, ADS, Touchstone)"]
```

### 步驟說明：
1. **選擇預設應用 (Presets)**：
   - 頂部導覽列提供 9 組典型場景：
     - `2.4 GHz Wi-Fi / BLE (65nm)`
     - `5.2 GHz Wi-Fi 6E / Sub-6G (40nm)`
     - `28 GHz 5G FR2 mmWave (28nm)`
     - `39 GHz 5G 高頻段與衛星通訊 (28nm)`
     - `60 GHz WiGig / 無線高畫質傳輸 (28nm)`
     - `73 GHz 5G/6G E-Band 骨幹回傳 (28nm)`
     - `77 GHz 車用 FMCW 雷達 (72-79 GHz, 28nm)`
     - `77 GHz 工業微米級物位感測與成像 (28nm)`
     - `Sub-1 GHz IoT 長距離物聯網 (180nm)`
   - 選擇預設後，工作頻率、目標指標、PDK 節點與偏置電壓將自動初始化至業界推薦最佳值。
2. **切換設計模組 (Module Switcher)**：
   - 點擊頂部的 `PA`、`LNA`、`VCO`、`Mixer`、`Switch` 或 `Antenna` 按鈕，左側控制面板會即時切換出該模組特有的可調參數。
3. **規格微調與即時反饋**：
   - 調整中心頻率、目標輸出功率、增益、供電電壓或片上電感品質因子 $Q$。所有頂部 FOM 數值、圖表及網表會在 10 毫秒內同步更新完畢。
4. **功能輔助按鈕**：
   - 🌐 **中文 / EN**：一鍵切換全介面繁體中文與專業英文術語。
   - 🌙 / ☀️ **主題切換**：切換高對比深色工程模式與明亮辦公模式。
   - 📖 **術語字典 (Glossary)**：展開全模組核心公式與物理定義查詢抽屜。
   - 📘 **使用手冊 (Manual)**：展開本操作指南之互動式檢閱視窗。

---

## 3. 六大收發機模組設計理論與合成

### 3.1 功率放大器 (PA - Power Amplifier)
- **核心演算法：Cripps 大訊號負載線合成**
  $$R_{opt} = \frac{2(V_{DD} - V_{knee})^2}{P_{out}}$$
  在給定供電電壓 $V_{DD}$ 與電晶體飽和膝點電壓 $V_{knee}$ 條件下，計算出汲極端能抽取最大不失真射頻功率之最佳實部阻抗。
- **電晶體尺寸微縮**：
  $$W_{tot} = \frac{I_{max}}{J_{max}} = \frac{2 \cdot I_{dc,peak}}{J_{max}}$$
  根據 PDK 飽和電流密度極限 $J_{max}$（例如 28nm HPC+ 為 $1.10\text{ mA}/\mu\text{m}$）決定總閘極寬度，並自動配置指狀結構以抑制閘極多晶矽分佈電阻。
- **差動交叉中和技術 (Cross-Coupled Neutralization)**：
  在差動疊接（Differential Cascode）架構中，引入交叉電容 $C_{neu} \approx C_{gd}$，將相反相位的交流訊號注入閘極，消除 Miller 寄生效應，保證毫米波全頻段 Rollett 穩定因子 $K > 1$。
- **片上整合變壓器 Balun**：
  自動計算磁耦合係數 $k$（典型為 $0.72 \sim 0.85$）、初次級線圈電感值及匝數比 $n = \sqrt{R_{L} / (2 R_{opt})}$，直接將差動汲極輸出轉換至標準 $50\,\Omega$ 單端天線端。

### 3.2 低雜訊放大器 (LNA - Low-Noise Amplifier)
- **電感源極退化技術 (Inductive Source Degeneration)**：
  $$Z_{in} = s(L_g + L_s) + \frac{1}{s C_{gs}} + \left(\frac{g_m}{C_{gs}}\right) L_s$$
  在共振頻率 $\omega_0 = 1/\sqrt{(L_g + L_s) C_{gs}}$ 處，虛部相互抵消，輸入阻抗呈現純實數：
  $$R_{in} = \omega_T \cdot L_s \approx 50\,\Omega$$
  此實數電阻由受控源跨導產生，**不引入任何額外導體熱雜訊**。
- **同步雜訊與輸入匹配 (SNIM)**：
  透過最佳尺寸調諧，使最小雜訊反射係數 $\Gamma_{opt}$ 與共軛輸入阻抗匹配點 $\Gamma_{in}^*$ 在史密斯圖上重合，實現極致雜訊指數 ($NF \le 1.8\sim 2.3\text{ dB}$) 與高輸入回波損耗 ($S_{11} < -15\text{ dB}$)。

### 3.3 壓控振盪器 (VCO - Voltage-Controlled Oscillator)
- **互補交叉耦合負電導 (-Gm Core)**：
  由 NMOS 與 PMOS 交叉耦合管構成負阻單元，提供 $-G_m = -\frac{1}{2}(g_{mn} + g_{mp})$。
- **起振裕度保證 (Barkhausen Startup Condition)**：
  $$G_m \ge \alpha_{startup} \cdot G_{tank} = \alpha_{startup} \cdot \frac{1}{R_p}$$
  系統自動設定起振裕度因子 $\alpha_{startup} \ge 2.5 \sim 3.0$，確保在任何低溫、高溫及製程變異（PVT Corners）下均能可靠起振。
- **Leeson 相位雜訊模型**：
  $$\mathcal{L}(\Delta\omega) = 10 \log_{10} \left[ \frac{2 k_B T F}{P_{sig}} \left( 1 + \left( \frac{\omega_0}{2 Q \Delta\omega} \right)^2 \right) \left( 1 + \frac{\Delta\omega_{1/f^3}}{|\Delta\omega|} \right) \right]$$
  綜合 LC 諧振腔 $Q$ 值、載波訊號功率 $P_{sig}$ 與 $1/f$ 閃爍雜訊轉角，精確預測 1 MHz 頻偏處的相位雜訊。

### 3.4 下混頻器 (Mixer - Down-Conversion Mixer)
- **雙平衡吉爾伯特乘法單元 (Double-Balanced Gilbert Cell)**：
  下層為差動射頻跨導輸入級（$g_{m,RF}$），中層為 4 顆由本振 LO 驅動的快速切換開關，上層為差動負載電阻與濾波電容。
- **性能特點**：
  - 轉換增益：$G_c \approx \frac{2}{\pi} g_{m,RF} R_L$
  - 天然具備優異的 LO-to-RF 及 LO-to-IF 差動對稱隔離度（$> 35\text{ dB}$），避免本振洩漏造成接收前端飽和。

### 3.5 收發雙工開關 (T/R Switch)
- **拓樸結構：SPDT 串並聯結構 (Series-Shunt)**：
  - 導通支路：串聯 FET 導通（小電阻 $R_{on}$），並聯 FET 截止。
  - 隔離支路：串聯 FET 截止（小電容 $C_{off}$），並聯 FET 導通將洩漏訊號接地。
- **性能指標折衝**：
  $$IL \approx 10 \log_{10} \left( 1 + \frac{R_{on}}{Z_0} \right),\quad ISO \approx 20 \log_{10} (\omega C_{off} Z_0 / 2)$$
  利用多重 FET 堆疊（Multi-Stacking）與基極高阻浮接（Body-Floating Resistors），實現高達 $+24\text{ dBm}$ 的功率承受能力 ($P_{1dB}$)。

### 3.6 封裝天線 (AiP Antenna-in-Package)
- **矩形微帶貼片天線 (Inset-Fed Microstrip Patch)**：
  - 輻射貼片寬度：$W = \frac{c}{2 f_0} \sqrt{\frac{2}{\varepsilon_r + 1}}$
  - 諧振長度：$L = \frac{c}{2 f_0 \sqrt{\varepsilon_{eff}}} - 2\Delta L$（考量邊緣伸展電場效應 $\Delta L$）。
  - 內縮饋電深度 $y_0$：精確匹配至 $50\,\Omega$ 微帶傳輸線，實現天線諧振回波損耗 $S_{11} < -20\text{ dB}$，天線輻射增益可達 $5.0 \sim 7.5\text{ dBi}$。

---

## 4. 八大核心視覺化圖表與高階分析解讀 (Interactive Visualizations & Analysis Guide)

### 4.1 史密斯圓圖與等高線 (Smith Chart & Contours)
- **PA 負載牽引等功率線**：圓圖中心為 $50\,\Omega$ 標準系統阻抗。藍色亮點標示汲極端最佳負載反射係數 $\Gamma_{opt}$。外圍同心橢圓分別代表功率下降 $-0.5\text{ dB}$（紅）、$-1.0\text{ dB}$（黃）、$-2.0\text{ dB}$（綠）之負載容許失配區域。
- **LNA 等雜訊圓 (Noise Circles)**：綠色（$+0.3\text{ dB}$）、黃色（$+0.6\text{ dB}$）、紅色（$+1.0\text{ dB}$）等雜訊指數圓，直觀指導信號源阻抗調諧。
- **VCO / Switch / Antenna 模式**：分別動態展示諧振腔阻抗、開關 ON/OFF 狀態軌跡點及天線中心共振頻點。

### 4.2 暫態波形與動態負載線 (Waveforms & Dynamic Load-Line)
- **時域波形（左圖）**：精確繪製 2 個 RF 週期內的汲極大訊號電壓 $V_{ds}(t)$（藍色）與汲極電流 $I_{ds}(t)$（綠色）。波形底部受限於半導體膝電壓 $V_{knee}$，清晰呈現非線性飽和壓縮行為。
- **動態負載線（右圖）**：展示 $I_{ds}$ 對 $V_{ds}$ 的瞬態相平面軌跡，輔助工程師確認電晶體操作點是否超出半導體安全操作區（SOA, Safe Operating Area）。

### 4.3 晶片電路圖與元件清單 (Schematic & BOM)
- 呈現標準 IEEE 規範之四端 MOSFET 電晶體符號（Gate, Drain, Source, Channel），包含偏置線路、交叉中和電容及片上變壓器。
- 下方附帶完整的物料清單（BOM），詳列所有主動管指狀尺寸與被動元件值（$L, C$）及設計用途。

### 4.4 全收發鏈路預算與相控陣列波束賦形 (Link Budget & Phased Array Beamforming)
- **Friis 級聯雜訊與增益分析**:
  - 即時呈現接收機總轉換增益 $Gain_{rx}$（LNA + 混頻器轉換增益 - 開關插損）。
  - 計算 Friis 級聯雜訊指數 $NF_{rx} = NF_1 + \frac{NF_2 - 1}{G_1} + \frac{NF_3 - 1}{G_1 G_2}$ 與接收靈敏度 $Sensitivity = -174 + 10\log_{10}(BW) + NF_{rx} + SNR_{min}$。
- **相控陣列 2D 波束賦形**:
  - 支援 $1\times 1, 1\times 4, 1\times 8, 4\times 4, 8\times 8$ 陣列規模切換。
  - 支援波束指向角 $\theta \in [-60^\circ, +60^\circ]$ 即時掃描，整合 4/5/6-Bit 移相器步進量化模型。
  - Canvas 即時繪製極坐標陣列因子（Array Factor）天線輻射方向圖、主瓣波束銳化角（HPBW）與相干空間功率疊加 EIRP。

### 4.5 互動式阻抗匹配網路合成器 (Impedance Matching Synthesizer)
- **四種匹配架構即時切換**:
  - `L-型 低通 (Series L + Shunt C)`: 高頻諧波抑制首選。
  - `L-型 高通 (Series C + Shunt L)`: 天然隔直流（DC-Blocking）。
  - `Π-型 寬頻匹配 (Pi-Match)`: 提升選擇性與特定頻寬控制。
  - `T-型 帶通匹配 (T-Match)`: 雙串聯單並聯，適用於高阻變比。
- **物理特性與實部/虛部阻抗轉換**:
  - 支援「🔄 套用目前模組阻抗」一鍵導入 PA $R_{opt}$ 或 LNA $R_{in}$。
  - 納入片上電感有限 $Q$ 值（Inductor $Q$），即時計算有載品質因子 $Q$ 與插入損耗（Insertion Loss, IL）。
  - 於史密斯圖上動態標註 $Z_S \to Z_L$ 的實時路徑軌跡。

### 4.6 晶片面積估算與平面佈局 (Die Area Breakdown & Floorplan)
- **主動/被動/銲墊分佈分解**:
  - 主動電晶體核心區（Transistor Core + Guard Ring）。
  - 片上被動元件區（片上螺旋線圈電感、Balun 變壓器、MIM 電容陣列）。
  - 周邊銲墊環外圍（Pad Ring，含 $80\,\mu\text{m}$ 間距之 32-Pin I/O 銲墊）。
- **單片裸晶量產成本預估**:
  - 基於 12 吋（300mm）晶圓量產模型，自動換算單顆晶粒製造單價。
  - 繪製等比例單晶毫米波收發機單晶片（Monolithic Transceiver）平面規劃圖（Floorplan SVG）。

### 4.7 製程角 PVT 容差與敏感度分析 (PVT Corners Analysis)
- **全製程角工作條件矩陣**:
  - `TT (典型角)`: $25^\circ\text{C}, 1.20\text{V}$。
  - `FF (快快角)`: $-40^\circ\text{C}, 1.32\text{V}$（最劣耐壓與熱載子注入考量）。
  - `SS (慢慢角)`: $+125^\circ\text{C}, 1.08\text{V}$（最劣高溫載子遷移率衰減與增益損失）。
  - `FS` 與 `SF` 混合非對稱角。
- **良率指標檢驗**: 實時驗證 PA 飽和功率/PAE、LNA 增益/NF、VCO 頻偏與起振跨導裕度（Margin $> 2.0\times$）。

### 4.8 模擬網表與一鍵工程規格書導出 (SPICE Decks, S2P & Full Spec Report)
- **一鍵導出完整工程規格書 (📄 Report)**:
  - 點擊「📄 導出工程規格書 (Report)」，立即自動生成並下載專業格式 HTML 規格書，完整封裝：
    1. 系統級級聯鏈路預算總表。
    2. 六大模組核心物理合成數據與元件尺寸表。
    3. 大訊號線性度、DPD 與封裝熱阻可靠度摘要。
    4. SPICE / Spectre 模擬網表代碼塊。
- **SPICE / Spectre 網表**: 一鍵複製或下載標準 `.sp` 檔案。
- **Touchstone S2P 檔案**: 下載標準 `.s2p` 2-Port 散射參數檔案。
- **JSON 原始結構化設計檔**: 下載包含所有微米級幾何尺寸的 `.json` 檔案。

### 4.9 大訊號線性度、數位預失真與封裝熱阻可靠度 (Linearity, DPD & Thermal SOA - v1.4.0 新增)
- **Rapp / Saleh 大訊號 AM-AM 與 AM-PM 壓縮模型**：
  - 左側圖表即時繪製原始放大器增益壓縮曲線（青色）、開啟基頻數位預失真（DPD）後之線性化增益曲線（綠色虛線），以及大訊號電容非線性引起之 AM-PM 相位偏移曲線（紫紅色）。
- **OFDM 調變 EVM 與鄰道洩漏比 (ACLR1)**：
  - 支援切換 `QPSK`, `16-QAM`, `64-QAM`, `256-QAM`, `1024-QAM`，自動根據各調變格式之高峰均比（PAPR）回退功率計算星座圖誤差向量幅度（EVM %）與 3GPP / IEEE 802.11 標準規範門檻判定（PASS / WARN）。
- **雙音三階交調 (Two-Tone IMD3) 與諧波頻譜**：
  - 右側頻譜圖繪製雙音測試下之基頻主訊號 ($f_1, f_2$)、近端三階交調失真產物 ($2f_1-f_2, 2f_2-f_1$) 以及二階、三階倍頻諧波 ($2f_0, 3f_0$)。
- **封裝熱阻 ($\theta_{JA}$) 與 Black 電遷移壽命方程 (MTTF)**：
  - 支援選擇 `Flip-Chip BGA (28°C/W)`, `QFN Exposed Pad (38°C/W)`, `WLCSP (45°C/W)`, `AiP BGA (52°C/W)` 與環境溫度 $T_{amb} \in [-40^\circ\text{C}, +105^\circ\text{C}]$，即時計算晶片接面溫度 $T_j$ 與金屬互連電遷移平均無故障時間（MTTF）。

### 4.10 射頻與類比濾波器及輸入/輸出訊號變化模擬器 (Filter & Signal I/O Simulator - v1.5.0 新增)
- **支援四種核心濾波器型態**：
  - `低通濾波器 (LP / LF Pass)`：保留低頻（LF, $0.25 f_c$）慢速包絡與基頻訊號，強力濾除高頻（HF, $3.0 f_c$）諧波與毛刺。
  - `高通濾波器 (HP / HF Pass)`：完全阻隔直流（DC Block）與低頻（LF）基線漂移干擾，無損通過高頻（HF）載波與快速邊緣。
  - `帶通濾波器 (BPF)`：僅提取中心主載波（$1.0 f_c$），同時壓制低頻與高頻帶外干擾。
  - `帶拒/陷波器 (BSF / Notch)`：精準挖除特定干擾頻點（$1.0 f_c$），保留低頻與高頻訊號。
- **多項式逼近與階數切換**：
  - 支援 `Butterworth (最平坦通帶)`、`Chebyshev 0.5dB / 1.0dB (陡峭滾降)`、`Bessel (線性相位無振鈴)`，階數支援 $N = 1, 2, 3, 5, 7$ 階（滾降斜率 $-20N\,\text{dB/decade}$）。
- **四種輸入測試訊號模式與三圖連動分析**：
  - 支援切換：`複合多音訊號 (LF + f0 + HF)`、`雙頻純對比 (LF vs HF)`、`數位方波脈衝 (Square Wave)`、`PA 飽和諧波失真 (DC + f0 + 2f0 + 3f0)`。
  - **時域波形對比圖**：同步疊圖顯示原始複合輸入訊號 $v_{in}(t)$（灰虛線）、濾波後總輸出訊號 $v_{out}(t)$（青色粗實線），以及分解後的低頻 LF 分量（琥珀黃）與高頻 HF 分量（玫紅）。
  - **Bode 頻率響應與頻譜柱狀對比圖**：即時標示 LF、$f_0$、HF 三個頻點在 $|S_{21}(j\omega)|$ 曲線上的衰減量（dB）與相移（$\Delta\phi$），並自動合成 $50\,\Omega$ LC 梯形（Ladder）電感電容網路圖與元件清單。

### 4.11 基地台高功率 Doherty PA 與晶粒級測試 (Base-Station Doherty PA & Die-Level Test)

**位置**：在 `PA` 或 `Link` 工作階段點選分頁 **「🏗️ 基地台 Doherty PA」**。本分頁為獨立的教學模型，不受左側 CMOS PA 參數影響，支援中文 / EN 切換。

> ⚠️ 本分頁為理想化教學模型。標示為「假設」的數值（如 AM-PM 係數、記憶效應、BVDSS、測試規格餘裕）僅為示意，實際設計請以元件原廠資料表與負載牽引 (load-pull) 資料為準。

#### A. Doherty 設計模擬器

**快速預設 (Presets)**：

| 預設 | 峰值功率 | PAPR | 尺寸比 α | 頻率 | 技術 / VDD |
|---|---|---|---|---|---|
| 📡 巨型基地台 LDMOS | 56 dBm (≈ 400 W) | 8 dB | 1 : 1.5 | 2.6 GHz | Si LDMOS / 28 V |
| 📶 5G mMIMO GaN | 44 dBm (≈ 25 W) | 8 dB | 1 : 1.5 | 3.5 GHz | GaN-on-SiC / 48 V |
| ⚖️ 對稱 Doherty | 50 dBm (100 W) | 7 dB | 1 : 1 | 2.14 GHz | Si LDMOS / 28 V |

**可調參數**：峰值輸出功率 Ppeak (37–60 dBm)、訊號 PAPR (5–11 dB)、峰值 / 主放尺寸比 α (0.5–3)、頻率 (0.6–4 GHz)、技術 (Si LDMOS / GaN-on-SiC HEMT)、汲極電壓 VDD (28 / 32 / 48 / 50 V)。

**模型公式**（理想兩路 Doherty，主放 Class B、峰值管線性導通；$v$ 為正規化輸出電壓 0–1）：

- 回退電壓比 $\beta = 1/(1+\alpha)$，效率峰值回退點 $= 20\log_{10}(1+\alpha)$ dB（對稱 α = 1 → -6 dB）。
- 汲極效率：
  - $v \le \beta$：$\eta = \dfrac{\pi}{4}\cdot\dfrac{v}{\beta}$
  - $v > \beta$：$\eta = \dfrac{\pi}{4}\cdot\dfrac{v^2}{v(1+\beta)-\beta}$
  - 對照組 Class B 單管：$\eta = \dfrac{\pi}{4}\,v$
- **平均效率**：以 OFDM 類訊號的 Rayleigh 包絡分佈（平均功率 $=10^{-\text{PAPR}/10}$，於 $v=1$ 削峰）加權積分 $\bar\eta = \dfrac{\pi}{4}\dfrac{E[v^2]}{E[\text{dc}(v)]}$。
- **實際化係數**：$\eta_{real} = \eta_{ideal}\cdot(1-k_{knee})\cdot 10^{-L/10}$，膝電壓比 $k_{knee}$：LDMOS 0.10、GaN 0.07；匹配 / 合成損耗 $L$ (dB) = 基本損耗 + 每 GHz 損耗（LDMOS 0.25 + 0.06·f、GaN 0.20 + 0.05·f）。
- **阻抗**：合成節點 $R_L = \dfrac{[V_{DD}(1-k_{knee})]^2}{2P_{peak}}$；主放 $R_{opt,m} = Z_T = R_L/\beta$（λ/4 反轉器特性阻抗）；峰值管 $R_{opt,p} = R_L/(1-\beta)$；輸出 λ/4 轉換器 $Z = \sqrt{50\cdot R_L}$。
- **熱耗散**：$P_{diss} = P_{avg}(1/\bar\eta - 1)$。系統也會掃描 α 找出此 PAPR 下平均效率最高的尺寸比。

**結果卡片**：效率峰值回退點與 β、平均輸出功率 (dBm / W)、平均汲極效率（Doherty / Class B）、每路 PA 熱耗散與節省量。

**四張圖表解讀**：

1. **汲極效率 vs 輸出功率回退**：綠色實線為目前 Doherty，藍色虛線為對稱 Doherty 參考，灰色虛線為 Class B 單管；橘色長條為訊號功率機率分佈，橘色虛線為平均功率位置。效率峰值應落在機率分佈最密集的區域附近。
2. **Doherty 架構圖**：功分器 → 主放 (AB) → λ/4 反轉器 → 合成節點 → λ/4 輸出轉換器 → 50 Ω；峰值管 (C) 前有 λ/4 (90°) 相位補償線。所有阻抗即時更新。$R_L$ 低於 3 Ω 時會提示需封裝內預匹配。
3. **基頻電流與電壓 vs 輸入激勵**：主放電流 $I_m = \beta v$ 全程線性；峰值管於 $v=\beta$ 後導通 $I_p = v-\beta$；主放電壓在 $v=\beta$ 達到滿擺幅後維持。
4. **負載調變**：主放所見阻抗由 $R_{opt,m}/\beta$ 降到 $R_{opt,m}$；峰值管所見阻抗由 ∞ 降到 $R_{opt,p}$。

#### B. 晶粒級測試流程 (Die-Level Test Flow)

點選五個流程按鈕，下方會顯示該階段的測試項目、典型條件與目的表格：

| 階段 | 內容重點 |
|---|---|
| ① 晶圓針測 CP | LDMOS：VGS(th)、VGS(Q)、gfs、IDSS、IGSS、BVDSS、RDS(on)；GaN：夾止電壓 Vp、IDSS、閘極漏電、三端崩潰、雙脈衝動態 RDS(on)；STDF 晶圓圖、PAT、GDBN |
| ② PCM / 抽樣 RF | GSG 探針 S 參數 (fT / fmax)、CV、小單元脈衝 load-pull、諧波 load-pull、大訊號模型萃取 |
| ③ 切割與封裝 | AOI、黏晶 X-ray 空洞、打線拉力 (MIL-STD-883 method 2011) / 推力 (method 2019)、塑封 SAM 與 MSL (J-STD-020) |
| ④ 成品測試 FT | 治具與 golden unit 相關性、逐顆偏壓校正、Gp / ηD、P3dB、IRL、ACLR / EVM、AM-AM / AM-PM、VBW、耐受度、Rth |
| ⑤ 可靠度驗證 | HTRB / HTGB / HTOL (JESD22-A108)、溫度循環 (JESD22-A104)、THB / HAST、ESD (JS-001 / JS-002)、LDMOS Idq 漂移、GaN 陷阱與 Arrhenius 壽命外插 |

**晶圓圖 (Wafer Map) 模型**：約 290 顆完整晶粒。每顆 Vth = 標稱值 + 中心→邊緣梯度 × $r^2$ + 隨機 σ，並有約 1.5% 機率出現 6.5–9σ 的離群值。可調：隨機 Vth σ (10–120 mV)、中心→邊緣梯度 (0–250 mV)、缺陷密度 D0 (0–3 /cm²)；「🎲 新晶圓」產生新的隨機晶圓；下拉選單切換以 Bin 或 Vth 色階顯示。

| Bin | 判定 | 顏色 |
|---|---|---|
| Bin1 良品 | 全部通過 | 綠 |
| Bin2 PAT 離群 | 規格內，但超出穩健中位數 ± 6σ（σ = IQR / 1.349，AEC-Q001 式） | 黃 |
| Bin3 Vth 超規 | \|Vth − 標稱\| 超過規格（LDMOS ±0.40 V、GaN ±0.50 V） | 紅 |
| Bin4 漏電 IDSS / IGSS | 缺陷機率 $1 - e^{-D_0 A}$ | 紫 |
| Bin5 動態 RDS(on)（僅 GaN） | 動態 / 冷態 RDS(on) 比值 > 1.2，多發生在晶圓邊緣 | 藍 |

**點選晶粒 → 對 Doherty 的影響**：所選晶粒被當作**峰值放大器**。其 Vth 偏移改變 Class C 導通點：

$$v_{on} = \beta\left(1 + \frac{\Delta V_{th}}{V_{off}}\right),\quad V_{off} = V_{th0} - V_{GS,peak}\ \ (\text{LDMOS } 0.5\text{ V},\ \text{GaN } 0.8\text{ V，假設})$$

- **導通太晚**（ΔVth > 0）：主放提早電壓飽和 → 增益壓縮 (AM-AM)、Psat 下降。
- **導通太早**（ΔVth < 0）：回退區效率下降。
- 兩張圖分別比較所選晶粒與標稱晶粒的「效率 vs 輸出功率」與「AM-AM 增益偏差 vs 輸入激勵」（±1 dB 綠色虛線為規格）。
- 勾選 **「成品測試做逐顆閘極偏壓校正」** 後，有效 ΔVth = 0，即模擬 FT 依實測 VGS 調整峰值管偏壓。

**晶圓針測的高電壓與測試機台**（流程說明下方的琥珀色框）：

- **施加 28 V 以上的方法**：高電壓與大電流不同時出現（IDSS、BVDSS 只流 nA–mA；RDS(on) 低於 1 V 且用脈衝）；使用高壓 SMU、Kelvin 連接與 guard 三軸線；導電載台即背面源極；以限流加逐步升壓量 BVDSS；GaN 無雪崩能力，量產多做 go/no-go；28–150 V 一般不需特別防電弧；GaN 動態 RDS(on) 需快速開關或脈衝 IV 系統；高壓安全互鎖。
- **SMU / 機台電壓額定**（概略值，請以原廠資料表為準）：

| 儀器 | 最大電壓 | 最大電流 |
|---|---|---|
| Keithley 2450 | ±200 V | 1 A DC |
| Keithley 2636B (2600B 系列) | ±200 V | 1.5 A DC / 10 A 脈衝 |
| Keysight B2902B | ±210 V | 3 A DC / 10.5 A 脈衝 |
| Keysight B1500A (HPSMU) | ±200 V | 1 A |
| Keithley 2470 / 2410 | ±1100 V | 1 A |
| Keithley 2657A | ±3000 V | 120 mA (180 W) |
| Keysight B1505A / B1506A | 3 kV（B1505A 加 UHVU 可到 10 kV） | 最高 1500 A 脈衝（選配模組） |

  量產 ATE：Teradyne ETS-88 / ETS-364、Advantest CREA（功率半導體）、Advantest V93000（SoC，對 3 端分立元件通常太大），高壓能力依選配卡而定。最大電流只在低電壓時可得。RF 功率電晶體的 BVDSS 保證值 (65–150 V) 用 200 V 級 SMU 即可；量 GaN 實際崩潰電壓則用 1100 V 或 3 kV 級。

#### C. 成品測試 (FT) 結果表

針測被剔除 (Bin3–5) 的晶粒顯示「不會封裝、不會進入成品測試」。其餘晶粒顯示以下項目（PAT 離群晶粒照樣模擬，但標示為隔離不出貨）：

| 項目 | 規格（本頁設定） |
|---|---|
| 飽和功率 Psat（脈衝 CW） | ≥ Ppeak − 0.5 dB |
| 平均汲極效率 | ≥ 標稱晶粒 − 2 個百分點 |
| AM-AM 增益偏差（DPD 前） | ≤ 1.0 dB |
| ACLR（參考 DPD） | ≥ 50 dB（3GPP 系統規格 45 dB + 5 dB 元件餘裕，假設） |
| EVM（參考 DPD） | ≤ 3GPP 調變規格（QPSK 17.5%、64QAM 8%、256QAM 3.5%） |
| ACLR（無 DPD） | 僅記錄 |
| 視訊頻寬 VBW | 偏壓網路諧振 ≥ 3 × IBW（本模型的經驗法則） |
| 閘極偏壓 / Idq 校正 | 顯示是否已依 ΔVth 調整 Vgs |
| 耐受度 Ruggedness | 顯示模型最差 Vds,peak 與 BVDSS；實際需硬體測試 |

#### D. 進階成品測試：ACLR / EVM、VBW、耐受度

**測試訊號**（右上下拉選單）：

| 訊號 | 調變 | 通道頻寬 | EVM 規格 | ACLR 規格 | 規範 |
|---|---|---|---|---|---|
| NR-FR1-TM1.1 | QPSK | 100 MHz | ≤ 17.5% | ≥ 45 dB | TS 38.141-1 / 38.104 |
| NR-FR1-TM3.1 | 64QAM | 100 MHz | ≤ 8.0% | ≥ 45 dB | TS 38.141-1 / 38.104 |
| NR-FR1-TM3.1a | 256QAM | 100 MHz | ≤ 3.5% | ≥ 45 dB | TS 38.141-1 / 38.104 |
| W-CDMA Test Model 1, 64 DPCH | QPSK (展頻) | 5 MHz | ≤ 17.5% | ≥ 45 dB | TS 25.141 / 25.104 |

**時域模擬流程**（以所選晶粒及是否校正為準）：

1. 產生 OFDM 符元（2048 點 FFT、5 倍超取樣、4 個符元平均），W-CDMA 以相同頻寬的類雜訊訊號近似。
2. **CFR 削峰**：三次「削峰 + 濾除帶外」迭代，峰值限制為分頁上方的 PAPR 設定。
3. **PA 模型**：上述非理想 Doherty AM-AM，加上 AM-PM（峰值管導通後最大 LDMOS 12°、GaN 8°，假設）與殘餘記憶效應（LDMOS 0.003、GaN 0.006，假設；GaN 較大代表陷阱效應）。
4. **參考 DPD**：理想靜態 AM-AM / AM-PM 反函數。它無法修正記憶效應，也無法救回超過晶粒實際 Psat 的峰值。
5. **量測**：FFT 求頻譜；ACLR = 主通道功率 / 相鄰通道功率（同量測頻寬，偏移 ±1 個通道）；EVM 先在使用子載波上做最小平方複數增益對齊，再與理想星座點比較（包含 CFR 造成的 EVM）。

**頻譜圖**：灰色為 CFR 後 PA 輸入，紅色為無 DPD，綠色為參考 DPD，黃色虛線為 45 dB 系統規格，紫色陰影為相鄰通道量測範圍。右側面板列出下 / 上 ACLR 與 EVM，綠色為通過、紅色為不通過。

**VBW 雙音掃描**：IMD3 上 / 下邊帶 vs 音距（1–1000 MHz，對數軸）。汲極偏壓網路以二階諧振（Q = 4，假設）建模，在諧振頻率附近 IMD3 上升並出現上下不對稱。可調「偏壓網路諧振」(50–1000 MHz) 與「瞬時頻寬 IBW」(5–400 MHz)，諧振 ≥ 3 × IBW 判定通過。

**耐受度（VSWR 全相位）**：可選 3:1、5:1、10:1、20:1。

$$|\Gamma| = \frac{VSWR-1}{VSWR+1},\qquad V_{ds,peak}(\phi) = V_{DD} + V_{DD}(1-k_{knee})\,|1+\Gamma e^{j\phi}|$$

（簡化：入射波固定、不計元件壓縮。）左圖為負載平面 Γ 圓（顏色代表電壓應力，紅色為超過 BVDSS），右圖為 Vds,peak vs 反射相位與 BVDSS 線。BVDSS 假設值：LDMOS 28 / 32 V → 65 V、48 / 50 V → 105 V；GaN 28 / 32 V → 100 V、48 / 50 V → 150 V。超過 BVDSS 時，LDMOS 依靠設計的雪崩耐受度存活；GaN 沒有雪崩能力，必須靠電路設計與系統保護（VSWR 偵測降功率）。

**數位預失真 (DPD) 簡介面板**（進階成品測試下方）：說明 DPD 原理（在數位基頻插入 PA 非線性的反函數）、訊號鏈方塊（基頻 IQ → CFR → DPD → DAC / 升頻 → Doherty PA → 天線，以及耦合器 → 觀測接收機 → 係數更新的回授路徑），並介紹：

- **模型**：無記憶多項式 / LUT（只修 AM-AM、AM-PM）、記憶多項式 (MP)、廣義記憶多項式 (GMP)、神經網路 DPD。
- **學習架構**：間接學習 (ILA) 與直接學習 (DLA)，係數多以最小平方法求解並定期更新。
- **觀測頻寬**：常見約為訊號頻寬的 3–5 倍。
- **極限**：無法超越 Psat（故需先做 CFR）；VBW 不足與長時間記憶效應會限制改善量。
- **本頁的參考 DPD** 為無記憶的理想反函數，僅作為 DPD 改善量的參考（實際記憶型 DPD 可修正部分記憶效應），不代表實際產品的 DPD 演算法。

#### E. 高功率 PA 熱阻 (Rth) 測試與封裝組裝影響

進階成品測試下方提供互動式 **熱阻 ($R_{th}$) 與封裝組裝影響** 面板，直接連動上方 Doherty 平均熱耗散 $P_{diss}$ 與技術（LDMOS / GaN-on-SiC）：

- **互動式組裝參數**：可即時切換黏晶製程（AuSn 共晶、燒結銀 Sintered Ag、SAC305 錫膏、導電銀膠）、法蘭 / 載板（CuMoCu / CPC、CuW、純銅載板 / QFN、僅 PCB 散熱孔）、板級組裝與導熱介面（回焊嵌入式銅塊、螺絲鎖固 + 薄導熱膏、厚導熱墊 / 鎖固不均）、黏晶空洞率（0–30%，並可切換「分散微空洞」與「集中於主動熱點正下方」）與散熱器溫度 $T_{hs}$。
- **即時指標與雙視圖**：
  - 顯示封裝內熱阻 $R_{th,jc}$、含 TIM 總熱阻 $R_{th,jh}$、結溫 / 通道溫度 $T_j$（對照技術上限與餘裕）及 Arrhenius 相對壽命（相對於 0% 空洞基準）。
  - 左側繪製 **封裝散熱堆疊剖面 SVG** 與右側一維串聯熱阻階梯（含各層 °C/W 與占比，並動態繪製分散或熱點空洞）。
  - 右側繪製 **JESD51-14 暫態雙介面 $Z_{th}(t)$ 曲線**（塗導熱膏 vs 無導熱膏 / 絕緣片與 0% 空洞基準虛線），標出兩曲線分岔點即為 $R_{th,jc}$——藉此直觀區分「封裝內黏晶空洞」（分岔點前即同步抬升）與「板級 TIM 不良」（分岔點後才拉開）。
- **熱阻測試方法與組裝工程指南**：
  - **電氣法 $R_{th}$ 量測專欄（不開蓋業界標準）**：詳述四步驟 TSEP 流程（$K$-factor 校正 → DC 加熱 → 10–50 µs 快速切換量冷卻曲線 → JESD51-14 雙介面分岔）、**LDMOS**（體二極體 $V_{SD}$ / 低電流 $V_{GS}$）與 **GaN-on-SiC**（無體二極體，改用 Schottky 閘極順偏 $V_{GS}$ 或線性區 $R_{DS(on)}$ 並避開電荷捕捉干擾）的 TSEP 差異、量產 ATE 10–100 ms 短脈衝 $\Delta V_{SD}$ 快篩，以及電氣平均 $T_j$ 可能低估 GaN 峰值通道溫度 $T_{ch}$ 達 20–40 °C 而須搭配光學法校正的原因。
  - **TSEP 量測電路圖與時序**（可切換 LDMOS 體二極體 $V_{SD}$ / GaN 閘極蕭特基 $V_{GS}$ / GaN 線性區 $R_{DS(on)}$，「自動」依上方技術選擇）：加熱迴路（$V_{DS}$ 電源 → S1 µs 級加熱開關 → 分流電阻 $R_{sh}$ 量 $I_H$ → 待測物 → 法蘭 / 控溫冷板）、閘極 SPDT 開關 S2（加熱時 $V_{GS,heat}$，量測時依方法切到 0 V、注入 $I_M$ 或 $V_{GS,on}$）、小感測電流源 $I_M$、Kelvin 感測線接差動放大器與 ADC，以及 P(t)、開關狀態、TSEP 電壓與 $T_j(t)$ 的時序圖（含 $t_d$ 捨棄區與 $\sqrt{t}$ 外插）。旁邊列出四步驟流程，並註明 JESD51-1 的 $K$ 因子單位為 °C/mV（$K = 1/S$，$S = dV/dT$ 約 −2 mV/°C）。此為概念電路，非特定量測設備的實際電路。
  - **🎬 講解影片**：電路圖下方內嵌 Rth / 組裝 / TSEP 講解影片，依介面語言自動播放中文版（4:19）或英文版（3:31），並附另一語言與 GitHub 投影片、字幕資料夾連結（影片檔位於 `docs/videos/`）。
  - 對照電氣法 JESD51-14 (T3Ster)、微距紅外線熱像 (Micro-IR)、微距拉曼 / 熱反射 (Micro-Raman / TR) 與量產 X-ray / SAM / $\Delta V_{SD}$ 篩選之原理與空間解析度限制，並彙整晶圓薄化、黏晶厚度/傾斜、空洞位置、法蘭 CTE 匹配與嵌入式銅塊安裝等組裝要點。

#### F. 操作範例：為什麼成品測試要逐顆校正偏壓？

1. 點選 **📡 巨型基地台 LDMOS** 預設，捲到「晶粒級測試流程」。
2. 系統預設選取「通過針測、但 Vth 偏移最大」的晶粒（預設晶圓上為 +252 mV，仍在 ±400 mV 規格內）。
3. 未勾選偏壓校正時：峰值管導通點由 β = 0.40 延後到 ≈ 0.60，Psat 下降約 2 dB、AM-AM 偏差約 3.5 dB，ACLR 即使加參考 DPD 也只有約 35 dB → **FT 不通過**。
4. 勾選 **「成品測試做逐顆閘極偏壓校正」**：所有項目通過（256QAM 下 ACLR 約 55 dB、EVM 約 2.6%）。
5. 切換 **GaN** 並把「中心→邊緣梯度」拉高：邊緣出現 Bin5 動態 RDS(on) 不良；GaN 的記憶效應較大，參考 DPD 後的 ACLR 比 LDMOS 低數 dB。

#### G. 模型限制

- 兩路 Doherty 理想電流源模型，未模擬三路 Doherty、偏移線頻寬、諧波終端與熱效應。
- 峰值管以線性導通近似 Class C，實際導通電流不足需另以較大峰值管或不均分功分器補償。
- 參考 DPD 為理想靜態反函數，實際 DPD（如記憶多項式）表現介於「無 DPD」與本模型之間或更好。
- 晶圓圖、Bin 規格、FT 規格與所有標示「假設」的參數皆為教學示意，非任何廠商的實際流程。

---

## 5. EDA 軟體整合教學

### 5.1 Keysight ADS (先進設計系統) 整合
1. **載入 Touchstone S2P 檔案**：
   - 在 AutoRF 點擊「⬇️ 下載 .s2p」。
   - 開啟 ADS 原理圖，在元件庫搜尋並放置 `S2P` 元件（Data Items 面板）。
   - 雙擊 S2P 元件，在 `File` 欄位指向下載之 `.s2p` 檔案。
   - 放置 `Term`（端點 1 與端點 2 設定為 50 Ohm）並執行 `S_Param` 模擬，即可進行系統鏈路 S 參數與級聯預算分析。

### 5.2 Cadence Virtuoso / Spectre 整合
1. **匯入 SPICE 網表**：
   - 點擊「⬇️ 下載 .sp」取得產生的網表文件。
   - 在 Virtuoso ADE L / ADE Explorer 中，進入選單 **Setup -> Model Libraries...**。
   - 點擊瀏覽按鈕將下載之 `.sp` 檔案納入，並設定為 `Include` 模式。
   - 設定直流工作點分析（`.dc`）與高頻大訊號週期穩態分析（PSS / PAC），即可對標本系統之理論值。

### 5.3 LTspice 與 ngspice 獨立模擬
1. 本系統產生的 `.sp` 檔案內含完備的 `.model CMOS_RF_NMOS NMOS LEVEL=3` 緊湊模型與 `.tran` 瞬態語法，無需外加任何商用授權，直接使用 LTspice 或命令列 `ngspice autorf_pa_2.4ghz.sp` 即可一鍵運行瞬態波形分析。

---

## 6. 常見問題與除錯指南 (FAQ & Troubleshooting)

### Q1: 為什麼 Rollett 穩定因子 $K < 1$？這代表什麼？該如何處置？
- **解答**：當 $K < 1$ 時，代表放大器在特定信號源或負載阻抗下可能產生自激振盪（條件穩定）。在毫米波頻段，這主要是由於 MOSFET 汲極至閘極的重疊反饋電容 $C_{gd}$ 造成。
- **解決方案**：
  1. 請確保在拓樸中勾選 **「差動交叉中和電容 (Cneu)」**，系統會配置與 $C_{gd}$ 等值之交叉電容抵消 Miller 反饋，即可使 $K$ 迅速提升至 $> 1.2$（絕對無條件穩定）。
  2. 若為單端電路，可考慮在閘極端串接小阻值（$2 \sim 5\,\Omega$）阻尼電阻或降低工作增益。

### Q2: 毫米波頻段 (如 60 GHz / 77 GHz) 片上電感品質因子 $Q$ 為何通常偏低？
- **解答**：標準矽基 CMOS 的基板電阻率通常較低（約 $10\,\Omega\cdot\text{cm}$），在高頻下電磁場會引發嚴重的基板渦流損耗與金屬層集膚效應。
- **設計指引**：AutoRF 已預設在 28nm 毫米波下選用超厚金屬層（Ultra-Thick Metal, UTM）頂層線圈，系統預設 $Q \approx 18$。若採用封裝載板（AiP）整合電感，其 $Q$ 值可提升至 30 以上。

### Q3: 如何在低功耗物聯網 (IoT) 延長電池壽命？
- **解答**：將工作類別（Operation Class）切換至 **Class-E** 或 **Class-F** 開關型模式。此模式下電晶體工作於零電壓切換（ZVS），理論汲極效率可突破 $75\%$，大幅壓低直流功耗。

### Q4: 為什麼晶圓針測通過的 Doherty 晶粒，成品測試的 ACLR 卻不合格？
- **解答**：針測只能做 DC 與小訊號測試，Vth 規格窗通常較寬。Doherty 峰值管偏壓在 Class C，Vth 偏移數百 mV 就會讓導通點明顯延後，使主放提早飽和、Psat 下降。超過實際 Psat 的訊號峰值會被削掉，DPD 無法救回，ACLR 因此不合格。
- **解決方案**：在成品測試做**逐顆閘極偏壓 / Idq 校正**（記錄或雷射標記 VGS），基地台現場再做溫度補償與 Idq 再校正。可在「🏗️ 基地台 Doherty PA」分頁勾選「成品測試做逐顆閘極偏壓校正」比較前後差異（見 4.11 E 節）。

---

© 2026 AutoRF Integrated Front-End Design Suite. Open Source under MIT License.
