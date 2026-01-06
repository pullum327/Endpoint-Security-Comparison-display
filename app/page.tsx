"use client";

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type LangKey = "en" | "zh";

type LangConfig = {
  title: string;
  subtitle: string;
  headers: string[];
  rows: JSX.Element[][];
  showChartButton: string;
  hideChartButton: string;
  kasperskyTitle: string;
  kasperskyStrength: string;
  kasperskyDesc: string;
  asiaInfoTitle: string;
  asiaInfoStrength: string;
  asiaInfoDesc: string;
  leagsoftTitle: string;
  leagsoftStrength: string;
  leagsoftDesc: string;
};

const getLangData = (lang: LangKey): LangConfig => {
  if (lang === "en") {
    return {
    title: "Endpoint Security Comparison 2026",
    subtitle: "Kaspersky vs AsiaInfo Security vs Leagsoft",
    showChartButton: "Show Visual Comparison",
    hideChartButton: "Hide Visual Comparison",
    kasperskyTitle: "Kaspersky",
    kasperskyStrength: "Classic EPP + EDR",
    kasperskyDesc:
      "Highest international recognition, richest third-party independent test data (AV-Comparatives, etc.), extremely low false positives, fastest global threat intelligence updates.",
    asiaInfoTitle: "AsiaInfo Security",
    asiaInfoStrength: "Most Comprehensive Next-Gen Security Platform",
    asiaInfoDesc:
      "Most diverse features (Cloud + Endpoint + Identity + Data + AI LLM Protection + XDR), most complete domestic stack adaptation, professional-grade AI LLM security (prompt injection protection).",
    leagsoftTitle: "Leagsoft",
    leagsoftStrength: "Data Leak Prevention + Internal Control",
    leagsoftDesc:
      "Over 70% market share in Chinese finance/securities for data leak prevention, extremely strong five-in-one anti-ransomware + zero trust + DLP.",
    headers: [
      "Feature",
      "Kaspersky",
      "AsiaInfo Security (TrustOne / AISASF)",
      "Leagsoft (UniAccess / UniEDR / UniSDP)"
    ],
    rows: [
      [
        <strong key="0">Detection Methods</strong>,
        <>Multi-layer: Signature + Behavior + Cloud + Sandbox + AI/ML</>,
        (
          <span key="2" className="highlight">
            Signature + Behavior/ML + Hundreds of millions of samples + Millions
            of IOCs + AI-native large model
          </span>
        ),
        <>
          Signature + Behavior + Active defense (ransomware decoy, phantom
          deception) + Strong EDR
        </>
      ],
      [
        <strong key="0">Global Threat Intelligence Network</strong>,
        (
          <span key="1" className="highlight">
            <strong>Extremely strong</strong> (global, fastest updates)
          </span>
        ),
        <>Moderate (mainly China/Asia focus)</>,
        <>Limited (primarily domestic samples &amp; self-developed engine)</>
      ],
      [
        <strong key="0">Platform Support</strong>,
        <>Windows, macOS, Linux, Android, iOS</>,
        (
          <span key="2" className="highlight">
            Windows, Linux, Android, iOS, <strong>Cloud</strong>,{" "}
            <strong>Full domestic stack</strong> (Loongson, Kunpeng, Kylin, UOS,
            HarmonyOS, etc.)
          </span>
        ),
        <>
          Windows, Linux, <strong>Cloud</strong>, Mobile,{" "}
          <strong>HarmonyOS</strong>, Multiple domestic platforms
        </>
      ],
      [
        <strong key="0">
          <Link href={`/variety-of-functions?lang=${lang}`} className="feature-link">
            Variety of Functions
          </Link>
        </strong>,
        <>★★★★☆ (Top traditional endpoint protection)</>,
        (
          <span key="2" className="highlight">
            <strong>★★★★★</strong> (Most diverse: Cloud + Endpoint + Identity +
            Data + AI LLM Firewall + XDR + Fault Mgmt)
          </span>
        ),
        <>
          ★★★★☆ (Strongest endpoint/internal control: Zero Trust + DLP +
          Anti-ransomware)
        </>
      ],
      [
        <strong key="0">
          <Link href={`/ai-model-security?lang=${lang}`} className="feature-link">
            AI Large Model Security
          </Link>
        </strong>,
        <>Basic prompt protection (not focused)</>,
        (
          <span key="2" className="highlight">
            <strong>Professional-grade</strong>: AISASF for prompt injection, data
            leaks, compute abuse (&lt;200ms latency)
          </span>
        ),
        <>
          No dedicated product; strong content filtering &amp; DLP for partial
          support
        </>
      ],
      [
        <strong key="0">
          <Link
            href={`/data-leak-ransomware?lang=${lang}`}
            className="feature-link"
          >
            Data Leak Prevention
          </Link>
        </strong>,
        <>Good</>,
        <>Strong (Data platform + ransomware governance)</>,
        (
          <span key="3" className="highlight">
            <strong>Extremely strong</strong> (&gt;70% market share in Chinese
            securities; five-in-one anti-ransomware)
          </span>
        )
      ],
      [
        <strong key="0">
          <Link href={`/false-positives?lang=${lang}`} className="feature-link">
            False Positives 
          </Link>
        </strong>,
        (
          <span key="1" className="highlight">
            <strong>Extremely low</strong> (AV-Comparatives 2025 tests often 0~3,
            many zero FP awards, Gold level)
          </span>
        ),
        <>
          <strong>Low to moderate</strong> (No public international tests;
          domestic feedback: acceptable after tuning, more aggressive in
          regulated env)
        </>,
        <>
          <strong>Low to moderate</strong> (No public AV-Comparatives data;
          higher in strict DLP scenarios due to zero-tolerance, needs tuning)
        </>
      ],
      [
        <strong key="0">
          <Link href={`/transparency?lang=${lang}`} className="feature-link">
            Recognition &amp; Transparency
          </Link>
        </strong>,
        (
          <span key="1" className="highlight">
            <strong>Highest</strong> (Global leader in independent tests,
            Transparency Centers, source audits, SOC 2)
          </span>
        ),
        <>
          Moderate (High compliance with Chinese regs &amp; domestic certs;
          lower global visibility)
        </>,
        <>
          Moderate (Highly trusted in Chinese finance/gov&apos;t; strong
          domestic reputation)
        </>
      ],
      [
        <strong key="0">Key Limitations</strong>,
        <>Geopolitical restrictions (US ban, updates limited in some countries)</>,
        <>Weaker global intel; limited international FP validation</>,
        <>Limited global intel; more focused on endpoint/internal networks</>
      ]
    ]
  };
  } else {
    return {
    title: "端點安全比較 2026",
    subtitle: "卡巴斯基 vs 亞信安全 vs 聯軟科技",
    showChartButton: "顯示圖示對比",
    hideChartButton: "隱藏圖示對比",
    kasperskyTitle: "Kaspersky",
    kasperskyStrength: "經典EPP + EDR",
    kasperskyDesc:
      "國際認受性最高，第三方獨立評測（AV-Comparatives 等）數據最豐富，誤報極低，全球威脅情報更新最快。",
    asiaInfoTitle: "亞信安全",
    asiaInfoStrength: "最全面新世代安全平台",
    asiaInfoDesc:
      "功能最豐富（雲 + 端點 + 身份 + 數據 + AI大模型防護 + XDR），信創適配最完整，AI大模型安全（防prompt injection）專業級。",
    leagsoftTitle: "聯軟科技",
    leagsoftStrength: "防洩漏 + 內部管控最強",
    leagsoftDesc:
      "中國金融/證券領域防洩漏市占率超過70%，反勒索 + 零信任 + DLP 五位一體極強。",
    headers: ["項目", "Kaspersky", "亞信安全", "聯軟科技"],
    rows: [
      [
        <strong key="0">檢測方式</strong>,
        <>多層防護：簽名 + 行為 + 雲端 + 沙箱 + AI/ML</>,
        (
          <span key="2" className="highlight">
            簽名 + 行為/ML + 海量樣本（數億） + 數百萬IOC + AI原生大模型驅動
          </span>
        ),
        <>簽名 + 行為 + 主動防禦（勒索誘餌、幻影欺騙） + 強大EDR</>
      ],
      [
        <strong key="0">全球威脅情報網絡</strong>,
        (
          <span key="1" className="highlight">
            <strong>極強</strong>（全球覆蓋、更新最快）
          </span>
        ),
        <>中等（主要聚焦中國及亞洲）</>,
        <>有限（主要依賴國內樣本與自研引擎）</>
      ],
      [
        <strong key="0">平台支援</strong>,
        <>Windows、macOS、Linux、Android、iOS</>,
        (
          <span key="2" className="highlight">
            Windows、Linux、Android、iOS、<strong>雲端</strong>、
            <strong>全信創棧</strong>（龍芯/鯤鵬/麒麟/UOS/鴻蒙等）
          </span>
        ),
        <>Windows、Linux、<strong>雲端</strong>、移動端、<strong>鴻蒙</strong>、多種信創平台</>
      ],
      [
        <strong key="0">
          <Link href={`/variety-of-functions?lang=${lang}`} className="feature-link">
            功能種類豐富度
          </Link>
        </strong>,
        <>★★★★☆（傳統端點防護最全面）</>,
        (
          <span key="2" className="highlight">
            <strong>★★★★★</strong>
            （最多樣：雲安全 + 終端 + 身份 + 數據 + AI大模型防火牆 + XDR + 故障管理）
          </span>
        ),
        <>★★★★☆（終端管控最強：零信任 + 防洩密 + 防勒索）</>
      ],
      [
        <strong key="0">
          <Link href={`/ai-model-security?lang=${lang}`} className="feature-link">
            AI大模型安全
          </Link>
        </strong>,
        <>基本提示詞防護（非重點領域）</>,
        (
          <span key="2" className="highlight">
            <strong>專業級</strong>
            ：AISASF專門防護提示詞注入、敏感資料洩漏、算力濫用、合規輸出（&lt;200ms延遲）
          </span>
        ),
        <>無專門產品，但強大內容過濾與DLP可部分輔助</>
      ],
      [
        <strong key="0">
          <Link
            href={`/data-leak-ransomware?lang=${lang}`}
            className="feature-link"
          >
            防資料外洩
          </Link>
        </strong>,
        <>良好</>,
        <>強（數據安全平台 + 勒索治理）</>,
        (
          <span key="3" className="highlight">
            <strong>極強</strong>
            （金融證券市佔超70%，五位一體防勒索）
          </span>
        )
      ],
      [
        <strong key="0">
          <Link href={`/false-positives?lang=${lang}`} className="feature-link">
            誤報率
          </Link>
        </strong>,
        (
          <span key="1" className="highlight">
            <strong>極低</strong>
            （AV-Comparatives 2025測試常0~3個，多項零誤報，獲Gold獎）
          </span>
        ),
        <>
          <strong>低至中等</strong>
          （無國際公開測試；國內反饋：調優後可接受，嚴格場景下較積極攔截）
        </>,
        <>
          <strong>低至中等</strong>
          （無國際公開測試；金融/政府場景下因零容忍策略偶有較高，需調優）
        </>
      ],
      [
        <strong key="0">
          <Link href={`/transparency?lang=${lang}`} className="feature-link">
            認受性 / 透明度
          </Link>
        </strong>,
        (
          <span key="1" className="highlight">
            <strong>最高</strong>
            （全球獨立測試長期領先、多國透明中心、源碼審核、SOC 2）
          </span>
        ),
        <>中等（中國監管高度合規、信創認證多，國際知名度較低）</>,
        <>中等（中國金融/政府客戶高度信賴，本土口碑強）</>
      ],
      [
        <strong key="0">主要限制</strong>,
        <>地緣政治限制（美國等國禁售/更新受限）</>,
        <>全球情報較弱、國際誤報驗證有限</>,
        <>全球情報有限、功能較聚焦終端/內網</>
      ]
    ]
  };
  }
};

// 禁用静态生成，因为使用了 useSearchParams
export const dynamic = 'force-dynamic';

function HomePageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [lang, setLang] = useState<LangKey>("en");
  const [showVisualComparison, setShowVisualComparison] = useState(false);
  const data = getLangData(lang);

  // 從 URL 參數讀取語言設置
  useEffect(() => {
    const langParam = searchParams.get("lang");
    if (langParam === "zh" || langParam === "en") {
      setLang(langParam);
    }
  }, [searchParams]);

  // 語言切換時更新 URL
  const handleLangChange = (newLang: LangKey) => {
    setLang(newLang);
    router.push(`/?lang=${newLang}`);
  };

  return (
    <div className="page-root">
      <div className="container">
        <header>
          {/* 視覺對比圖標按鈕 */}
          {showVisualComparison ? (
            <button
              onClick={() => setShowVisualComparison(false)}
              style={{
                position: "absolute",
                top: 18,
                left: 28,
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                background: "rgba(255, 255, 255, 0.1)",
                color: "#ffffff",
                fontSize: "20px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
                zIndex: 20,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.4)";
                e.currentTarget.style.transform = "rotate(90deg)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
                e.currentTarget.style.transform = "rotate(0deg)";
              }}
              title={data.hideChartButton}
            >
              ✕
            </button>
          ) : (
            <button
              onClick={() => setShowVisualComparison(true)}
              style={{
                position: "absolute",
                top: 18,
                left: 28,
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                border: "1px solid rgba(77, 255, 136, 0.3)",
                background: "rgba(77, 255, 136, 0.1)",
                color: "#ffffff",
                fontSize: "20px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
                zIndex: 20,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(77, 255, 136, 0.2)";
                e.currentTarget.style.borderColor = "rgba(77, 255, 136, 0.5)";
                e.currentTarget.style.transform = "scale(1.1)";
                e.currentTarget.style.boxShadow = "0 0 12px rgba(77, 255, 136, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(77, 255, 136, 0.1)";
                e.currentTarget.style.borderColor = "rgba(77, 255, 136, 0.3)";
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "none";
              }}
              title={data.showChartButton}
            >
              📊
            </button>
          )}
          <h1>{data.title}</h1>
          <div className="subtitle">{data.subtitle}</div>

          <div className="lang-switcher">
            <button
              className={`lang-btn ${lang === "en" ? "active" : ""}`}
              data-lang="en"
              onClick={() => setLang("en")}
            >
              English
            </button>
            <button
              className={`lang-btn ${lang === "zh" ? "active" : ""}`}
              data-lang="zh"
              onClick={() => setLang("zh")}
            >
              中文
            </button>
          </div>
        </header>

        {/* 視覺對比圖示 */}
        {showVisualComparison && (
          <div
            style={{
              padding: "32px 30px",
              background: "linear-gradient(217deg, rgba(5, 5, 9, 0.6), rgba(15, 17, 23, 0.8))",
            }}
          >
            <h2 style={{ fontSize: "1.5rem", marginBottom: 28, fontWeight: 600, textAlign: "center", color: "#ffffff" }}>
              {lang === "zh" ? "三大廠商核心優勢對比" : "Core Strengths Comparison"}
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "24px",
              }}
              className="visual-comparison-grid"
            >
              {/* Kaspersky */}
              <div className="gradient-border-card">
                <div style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: 16, color: "#ffffff" }}>
                  {data.kasperskyTitle}
                </div>
                <div
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    marginBottom: 16,
                    color: "#ffffff",
                    padding: "8px 16px",
                    background: "rgba(77, 255, 136, 0.1)",
                    borderRadius: "8px",
                    border: "1px solid rgba(77, 255, 136, 0.2)",
                  }}
                >
                  {lang === "zh" ? "強項：" : "Strength: "}
                  {data.kasperskyStrength}
                </div>
                <p style={{ lineHeight: 1.8, color: "var(--text-light)", fontSize: "0.98rem", flex: 1 }}>
                  {data.kasperskyDesc}
                </p>
              </div>

              {/* AsiaInfo Security */}
              <div className="gradient-border-card-cyan">
                <div style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: 16, color: "#ffffff" }}>
                  {data.asiaInfoTitle}
                </div>
                <div
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    marginBottom: 16,
                    color: "#ffffff",
                    padding: "8px 16px",
                    background: "rgba(0, 224, 255, 0.1)",
                    borderRadius: "8px",
                    border: "1px solid rgba(0, 224, 255, 0.2)",
                  }}
                >
                  {lang === "zh" ? "強項：" : "Strength: "}
                  {data.asiaInfoStrength}
                </div>
                <p style={{ lineHeight: 1.8, color: "var(--text-light)", fontSize: "0.98rem", flex: 1 }}>
                  {data.asiaInfoDesc}
                </p>
              </div>

              {/* Leagsoft */}
              <div className="gradient-border-card">
                <div style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: 16, color: "#ffffff" }}>
                  {data.leagsoftTitle}
                </div>
                <div
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    marginBottom: 16,
                    color: "#ffffff",
                    padding: "8px 16px",
                    background: "rgba(77, 255, 136, 0.1)",
                    borderRadius: "8px",
                    border: "1px solid rgba(77, 255, 136, 0.2)",
                  }}
                >
                  {lang === "zh" ? "強項：" : "Strength: "}
                  {data.leagsoftStrength}
                </div>
                <p style={{ lineHeight: 1.8, color: "var(--text-light)", fontSize: "0.98rem", flex: 1 }}>
                  {data.leagsoftDesc}
                </p>
              </div>
            </div>
          </div>
        )}

        {!showVisualComparison && (
          <div className="table-container">
            <table id="comparison-table">
              <thead>
                <tr>
                  {data.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, colIndex) => (
                      <td key={colIndex}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={
      <div className="page-root">
        <div className="container" style={{ padding: "40px", textAlign: "center", color: "#ffffff" }}>
          <div>載入中...</div>
        </div>
      </div>
    }>
      <HomePageContent />
    </Suspense>
  );
}

