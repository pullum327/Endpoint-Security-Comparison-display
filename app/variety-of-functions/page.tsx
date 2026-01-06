"use client";

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type LangKey = "en" | "zh";

type FeatureRow = {
  category: string;
  kaspersky: string;
  asiaInfo: string;
  leagsoft: string;
};

type LangConfig = {
  title: string;
  subtitle: string;
  headers: string[];
  features: FeatureRow[];
  backToComparison: string;
};

const langData: Record<LangKey, LangConfig> = {
  en: {
    title: "Variety of Functions",
    subtitle: "Comprehensive feature comparison across security platforms",
    headers: [
      "Feature Category",
      "Kaspersky (Endpoint Security / Next EDR)",
      "AsiaInfo Security (TrustOne)",
      "Leagsoft (UniEDR / UniAccess)",
    ],
    features: [
      {
        category: "Signature-based Detection",
        kaspersky: "✓",
        asiaInfo: "✓",
        leagsoft: "✓",
      },
      {
        category: "Behavior + ML Detection",
        kaspersky: "✓+ (Advanced behavior + AI/ML)",
        asiaInfo: "✓+ (AI-native large model driven)",
        leagsoft: "✓ (Behavior + Active defense)",
      },
      {
        category: "Cloud-assisted Detection",
        kaspersky: "✓+ (Strongest global cloud intelligence)",
        asiaInfo: "✓ (Cloud intelligent analysis)",
        leagsoft: "Partial (Partial cloud support)",
      },
      {
        category: "Sandbox / Automated Analysis",
        kaspersky: "✓+ (Powerful sandbox)",
        asiaInfo: "✓",
        leagsoft: "-",
      },
      {
        category: "Endpoint Detection & Response (EDR)",
        kaspersky: "✓+ (Full EDR + Automated response + MITRE ATT&CK mapping)",
        asiaInfo: "✓+ (Integrated EDR + Attack surface assessment)",
        leagsoft: "✓+ (Strong tracing + Multi-dimensional verification + MITRE mapping)",
      },
      {
        category: "Advanced Threat / APT Protection",
        kaspersky: "✓+ (Top-tier APT protection)",
        asiaInfo: "✓",
        leagsoft: "✓+ (APT detection + Full-chain tracing)",
      },
      {
        category: "Anti-Ransomware",
        kaspersky: "✓+ (Auto rollback + Best resistance)",
        asiaInfo: "✓ (Ransomware governance)",
        leagsoft: "✓+ (Five-in-one anti-ransomware + Decoy)",
      },
      {
        category: "Data Loss Prevention (DLP)",
        kaspersky: "✓ (File encryption + Control)",
        asiaInfo: "✓+ (Data security platform)",
        leagsoft: "✓+ (Extremely strong DLP + Financial-grade leak prevention)",
      },
      {
        category: "Application / Device Control",
        kaspersky: "✓+ (Strong control)",
        asiaInfo: "✓",
        leagsoft: "✓+ (Strict endpoint control)",
      },
      {
        category: "Vulnerability & Patch Management",
        kaspersky: "✓+ (Automated)",
        asiaInfo: "✓",
        leagsoft: "-",
      },
      {
        category: "Zero Trust / SDP",
        kaspersky: "-",
        asiaInfo: "✓+ (AISDP Zero Trust product)",
        leagsoft: "✓+ (UniSDP leading + Strict internal network control)",
      },
      {
        category: "Cloud Security Integration",
        kaspersky: "✓+ (Cloud monitoring + Blocking)",
        asiaInfo: "✓+ (Cloud host + CNAPP leader)",
        leagsoft: "Partial (Cloud support)",
      },
      {
        category: "AI Large Model / LLM Security Firewall",
        kaspersky: "Partial (Basic prompt protection)",
        asiaInfo: "✓+ (Professional AISASF firewall + Prompt injection protection)",
        leagsoft: "-",
      },
      {
        category: "Fault Management / O&M",
        kaspersky: "-",
        asiaInfo: "✓+ (AISFMS Fault Management System)",
        leagsoft: "✓ (Strong unified O&M platform)",
      },
    ],
    backToComparison: "Back to Comparison",
  },
  zh: {
    title: "功能種類豐富度",
    subtitle: "全面的安全平台功能對比",
    headers: [
      "功能類別",
      "Kaspersky (Endpoint Security / Next EDR)",
      "亞信安全 (TrustOne)",
      "Leagsoft (UniEDR / UniAccess)",
    ],
    features: [
      {
        category: "簽名檢測 (Signature-based Detection)",
        kaspersky: "✓",
        asiaInfo: "✓",
        leagsoft: "✓",
      },
      {
        category: "行為分析 / ML 檢測 (Behavior + ML)",
        kaspersky: "✓+ (先進行為 + AI/ML)",
        asiaInfo: "✓+ (AI原生大模型驅動)",
        leagsoft: "✓ (行為 + 主動防禦)",
      },
      {
        category: "雲端輔助檢測 (Cloud-assisted)",
        kaspersky: "✓+ (全球雲端情報最強)",
        asiaInfo: "✓ (雲端智慧分析)",
        leagsoft: "部分 (部分雲端支援)",
      },
      {
        category: "沙箱 / 自動化分析 (Sandbox / Auto-analysis)",
        kaspersky: "✓+ (強大沙箱)",
        asiaInfo: "✓",
        leagsoft: "-",
      },
      {
        category: "EDR 能力 (Endpoint Detection & Response)",
        kaspersky: "✓+ (完整 EDR + 自動化回應 + MITRE ATT&CK 對應)",
        asiaInfo: "✓+ (整合 EDR + 攻擊面評估)",
        leagsoft: "✓+ (強大溯源 + 多維驗證 + MITRE 對應)",
      },
      {
        category: "進階威脅防護 / APT 防護 (Advanced Threat / APT)",
        kaspersky: "✓+ (頂級 APT 防護)",
        asiaInfo: "✓",
        leagsoft: "✓+ (APT 偵測 + 全鏈路溯源)",
      },
      {
        category: "勒索病毒專防 (Anti-Ransomware)",
        kaspersky: "✓+ (自動回滾 + 最佳抵抗)",
        asiaInfo: "✓ (勒索治理)",
        leagsoft: "✓+ (五位一體防勒索 + 誘捕)",
      },
      {
        category: "資料防洩漏 / DLP (Data Loss Prevention)",
        kaspersky: "✓ (文件加密 + 控制)",
        asiaInfo: "✓+ (數據安全平台)",
        leagsoft: "✓+ (極強 DLP + 金融級防洩密)",
      },
      {
        category: "應用 / 裝置控制 (Application / Device Control)",
        kaspersky: "✓+ (強大控制)",
        asiaInfo: "✓",
        leagsoft: "✓+ (嚴格終端管控)",
      },
      {
        category: "漏洞管理 / 補丁 (Vulnerability & Patch Mgmt)",
        kaspersky: "✓+ (自動化)",
        asiaInfo: "✓",
        leagsoft: "-",
      },
      {
        category: "零信任 / SDP (Zero Trust / SDP)",
        kaspersky: "-",
        asiaInfo: "✓+ (AISDP 零信任產品)",
        leagsoft: "✓+ (UniSDP 領先 + 內網嚴格管控)",
      },
      {
        category: "雲端安全整合 (Cloud Security Integration)",
        kaspersky: "✓+ (雲端監控 + 阻斷)",
        asiaInfo: "✓+ (雲主機 + CNAPP 領導者)",
        leagsoft: "部分 (雲端支援)",
      },
      {
        category: "AI 大模型 / LLM 安全防火牆",
        kaspersky: "部分 (基本提示詞防護)",
        asiaInfo: "✓+ (專業 AISASF 防火牆 + 提示詞注入防護)",
        leagsoft: "-",
      },
      {
        category: "故障管理 / 運維 (Fault Mgmt / O&M)",
        kaspersky: "-",
        asiaInfo: "✓+ (AISFMS 故障管理系統)",
        leagsoft: "✓ (強大統一運維平台)",
      },
    ],
    backToComparison: "返回比較頁面",
  },
};

// 禁用静态生成，因为使用了 useSearchParams
export const dynamic = 'force-dynamic';

function VarietyOfFunctionsPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [lang, setLang] = useState<LangKey>("zh");
  const data = langData[lang];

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
    router.push(`/variety-of-functions?lang=${newLang}`);
  };

  return (
    <div className="page-root">
      <div className="container" style={{ padding: "32px 28px", position: "relative" }}>
        <div
          className="lang-switcher"
          style={{ position: "absolute", top: 18, right: 28, zIndex: 10 }}
        >
          <button
            className={`lang-btn ${lang === "en" ? "active" : ""}`}
            onClick={() => setLang("en")}
          >
            English
          </button>
          <button
            className={`lang-btn ${lang === "zh" ? "active" : ""}`}
            onClick={() => setLang("zh")}
          >
            中文
          </button>
        </div>

        <h1 style={{ fontWeight: 700, fontSize: "2.1rem", color: "#ffffff" }}>
          {data.title}
        </h1>
        <p className="subtitle" style={{ marginTop: 8 }}>
          <Link href={`/?lang=${lang}`} className="feature-link">
            ← {data.backToComparison}
          </Link>
        </p>

        <div style={{ marginTop: 32 }}>
          <div className="table-container">
            <table id="variety-functions-table">
              <thead>
                <tr>
                  {data.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.features.map((feature, index) => {
                  const renderCell = (value: string) => {
                    if (value.includes("✓+")) {
                      return (
                        <span className="highlight">
                          <strong>{value}</strong>
                        </span>
                      );
                    }
                    if (value.includes("Partial") || value.includes("部分")) {
                      return <span style={{ color: "var(--text-muted)", opacity: 0.6 }}>-</span>;
                    }
                    if (value === "-") {
                      return <span style={{ color: "var(--text-muted)", opacity: 0.6 }}>{value}</span>;
                    }
                    return value;
                  };

                  return (
                    <tr key={index}>
                      <td>
                        <strong>{feature.category}</strong>
                      </td>
                      <td>{renderCell(feature.kaspersky)}</td>
                      <td>{renderCell(feature.asiaInfo)}</td>
                      <td>{renderCell(feature.leagsoft)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VarietyOfFunctionsPage() {
  return (
    <Suspense fallback={
      <div className="page-root">
        <div className="container" style={{ padding: "40px", textAlign: "center", color: "#ffffff" }}>
          <div>載入中...</div>
        </div>
      </div>
    }>
      <VarietyOfFunctionsPageContent />
    </Suspense>
  );
}

