"use client";

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type LangKey = "en" | "zh";

type LangConfig = {
  title: string;
  subtitle: string;
  asiaInfoTitle: string;
  asiaInfoDesc: string;
  kasperskyTitle: string;
  kasperskyAwards: string;
  kasperskyProductOfYear: string;
  kasperskyEDR: string;
  leagsoftTitle: string;
  backToComparison: string;
};

const langData: Record<LangKey, LangConfig> = {
  en: {
    title: "Recognition & Transparency",
    subtitle: "Independent testing, compliance and audit certifications, transparency centers and source code review mechanisms.",
    asiaInfoTitle: "AsiaInfo Security",
    asiaInfoDesc:
      "Ranked #1 in China's Identity and Access Management Software market share for 6 consecutive years in IDC's 'China IT Security Software Market Tracking Report'. This achievement of being ranked #1 in China's Unified Identity Management Platform market share is a recognition of AsiaInfo Security's comprehensiveness and leadership in identity security technology, and an affirmation of the professionalism and breadth of market applications.",
    kasperskyTitle: "Kaspersky",
    kasperskyAwards: "More than 600 awards*",
    kasperskyProductOfYear:
      "Kaspersky Standard was honored with the Product of the Year 2023 annual award by independent test lab AV-Comparatives**.",
    kasperskyEDR:
      "Kaspersky EDR Expert continually delivers top results: Total Accuracy Rating of 100% in Advanced Security EDR tests of 2022 & 2023 by SE Labs***; 100% protection from targeted attacks, and Strategic Leader status from AV-Comparatives****, and got approved by AV-Test*****.",
    leagsoftTitle: "Leagsoft",
    backToComparison: "Back to Comparison",
  },
  zh: {
    title: "認受性 / 透明度",
    subtitle: "獨立測試、合規與審計認證、透明中心與源碼審核機制的詳細說明頁。",
    asiaInfoTitle: "亞信安全",
    asiaInfoDesc:
      "連續6年蟬聯IDC《中國IT安全軟件市場跟蹤報告》中國身份和訪問管理軟件市場份額第一。此次，榮登中國統一身份管理平台市場份額第一，是對亞信安全在身份安全領域，技術的全面性和領先性的認可，市場應用專業性和廣泛性的肯定。",
    kasperskyTitle: "Kaspersky",
    kasperskyAwards: "超過 600 個獎項*",
    kasperskyProductOfYear:
      "Kaspersky Standard 榮獲獨立測試實驗室 AV-Comparatives** 頒發的 2023 年度產品獎。",
    kasperskyEDR:
      "Kaspersky EDR Expert 持續提供頂級結果：在 SE Labs*** 的 2022 和 2023 年高級安全 EDR 測試中獲得 100% 總準確率；100% 防護目標攻擊，獲得 AV-Comparatives**** 的戰略領導者地位，並獲得 AV-Test***** 的認可。",
    leagsoftTitle: "聯軟科技",
    backToComparison: "返回比較頁面",
  },
};

// 禁用静态生成，因为使用了 useSearchParams
export const dynamic = 'force-dynamic';

function TransparencyPageContent() {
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
    router.push(`/transparency?lang=${newLang}`);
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
            onClick={() => handleLangChange("en")}
          >
            English
          </button>
          <button
            className={`lang-btn ${lang === "zh" ? "active" : ""}`}
            onClick={() => handleLangChange("zh")}
          >
            中文
          </button>
        </div>

        <h1>{data.title}</h1>
        <p className="subtitle" style={{ marginTop: 8 }}>
          <Link href={`/?lang=${lang}`} className="feature-link">
            ← {data.backToComparison}
          </Link>
        </p>

        <div style={{ marginTop: 32 }}>
          {/* 先顯示三個圖片並排對比 */}
          <h2
            style={{
              fontSize: "1.5rem",
              marginBottom: 24,
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            {lang === "zh" ? "認證與獎項對比" : "Certifications & Awards Comparison"}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
              marginBottom: 48,
            }}
            className="transparency-images-grid"
          >
            {/* 亞信安全圖片 */}
            <div
              style={{
                background: "rgba(5, 5, 9, 0.85)",
                borderRadius: "12px",
                padding: "16px",
                border: "1px solid rgba(77, 255, 136, 0.2)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <h3
                style={{
                  fontSize: "1.1rem",
                  marginBottom: 12,
                  fontWeight: 600,
                  color: "var(--neon-green)",
                  textAlign: "center",
                }}
              >
                {data.asiaInfoTitle}
              </h3>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: "200px" }}>
                <img
                  src="/image.png"
                  alt={`${data.asiaInfoTitle} - ${lang === "zh" ? "IDC市場份額第一認證" : "IDC Market Share #1 Certification"}`}
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "8px",
                    display: "block",
                    maxWidth: "100%",
                    objectFit: "contain",
                  }}
                  onError={(e) => {
                    const container = e.currentTarget.parentElement?.parentElement;
                    if (container) {
                      container.style.display = "none";
                    }
                  }}
                />
              </div>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  textAlign: "center",
                  marginTop: 8,
                  lineHeight: 1.4,
                }}
              >
                {lang === "zh" ? "IDC市場份額第一" : "IDC Market Share #1"}
              </p>
            </div>

            {/* Kaspersky 圖片 */}
            <div
              style={{
                background: "rgba(5, 5, 9, 0.85)",
                borderRadius: "12px",
                padding: "16px",
                border: "1px solid rgba(0, 224, 255, 0.2)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <h3
                style={{
                  fontSize: "1.1rem",
                  marginBottom: 12,
                  fontWeight: 600,
                  color: "var(--neon-cyan)",
                  textAlign: "center",
                }}
              >
                {data.kasperskyTitle}
              </h3>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: "200px" }}>
                <img
                  src="/image%201.png"
                  alt={`${data.kasperskyTitle} - ${lang === "zh" ? "600+獎項與認證" : "600+ Awards & Certifications"}`}
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "8px",
                    display: "block",
                    maxWidth: "100%",
                    objectFit: "contain",
                  }}
                  onError={(e) => {
                    if (e.currentTarget.src.includes("%20")) {
                      e.currentTarget.src = "/image 1.png";
                    } else {
                      const container = e.currentTarget.parentElement?.parentElement;
                      if (container) {
                        container.style.display = "none";
                      }
                    }
                  }}
                />
              </div>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  textAlign: "center",
                  marginTop: 8,
                  lineHeight: 1.4,
                }}
              >
                {data.kasperskyAwards}
              </p>
            </div>

            {/* Leagsoft 圖片 */}
            <div
              style={{
                background: "rgba(5, 5, 9, 0.85)",
                borderRadius: "12px",
                padding: "16px",
                border: "1px solid rgba(77, 255, 136, 0.2)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <h3
                style={{
                  fontSize: "1.1rem",
                  marginBottom: 12,
                  fontWeight: 600,
                  color: "var(--neon-green)",
                  textAlign: "center",
                }}
              >
                {data.leagsoftTitle}
              </h3>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: "200px" }}>
                <img
                  src="/image%202.png"
                  alt={`${data.leagsoftTitle} - ${lang === "zh" ? "認證與證書" : "Certifications & Certificates"}`}
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "8px",
                    display: "block",
                    maxWidth: "100%",
                    objectFit: "contain",
                  }}
                  onError={(e) => {
                    if (e.currentTarget.src.includes("%20")) {
                      e.currentTarget.src = "/image 2.png";
                    } else {
                      const container = e.currentTarget.parentElement?.parentElement;
                      if (container) {
                        container.style.display = "none";
                      }
                    }
                  }}
                />
              </div>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  textAlign: "center",
                  marginTop: 8,
                  lineHeight: 1.4,
                }}
              >
                {lang === "zh" ? "認證與證書" : "Certifications & Certificates"}
              </p>
            </div>
          </div>

          {/* 詳細文字說明部分 */}
          <h2
            style={{
              fontSize: "1.5rem",
              marginBottom: 24,
              marginTop: 48,
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            {lang === "zh" ? "詳細說明" : "Detailed Information"}
          </h2>

          {/* 亞信安全 */}
          <div style={{ marginBottom: 32 }}>
            <h3
              style={{
                fontSize: "1.3rem",
                marginBottom: 16,
                fontWeight: 600,
                color: "var(--neon-green)",
              }}
            >
              {data.asiaInfoTitle}
            </h3>
            <div
              style={{
                background: "linear-gradient(217deg, rgba(77, 255, 136, 0.08), rgba(0, 224, 255, 0.06))",
                borderRadius: "12px",
                padding: "20px 24px",
                border: "1px solid rgba(77, 255, 136, 0.2)",
              }}
            >
              <p style={{ lineHeight: 1.8, color: "var(--text-light)", fontSize: "1.05rem" }}>
                {data.asiaInfoDesc}
              </p>
            </div>
          </div>

          {/* Kaspersky */}
          <div style={{ marginBottom: 32 }}>
            <h3
              style={{
                fontSize: "1.3rem",
                marginBottom: 16,
                fontWeight: 600,
                color: "var(--neon-cyan)",
              }}
            >
              {data.kasperskyTitle}
            </h3>
            <div
              style={{
                background: "linear-gradient(217deg, rgba(0, 224, 255, 0.08), rgba(77, 255, 136, 0.06))",
                borderRadius: "12px",
                padding: "20px 24px",
                border: "1px solid rgba(0, 224, 255, 0.2)",
              }}
            >
              <div style={{ marginBottom: 16 }}>
                <p
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 600,
                    color: "var(--neon-cyan)",
                    marginBottom: 8,
                  }}
                >
                  {data.kasperskyAwards}
                </p>
              </div>
              <div style={{ marginBottom: 16 }}>
                <p style={{ lineHeight: 1.8, color: "var(--text-light)" }}>
                  {data.kasperskyProductOfYear}
                </p>
              </div>
              <div>
                <p style={{ lineHeight: 1.8, color: "var(--text-light)" }}>
                  {data.kasperskyEDR}
                </p>
              </div>
            </div>
          </div>

          {/* Leagsoft */}
          <div style={{ marginBottom: 32 }}>
            <h3
              style={{
                fontSize: "1.3rem",
                marginBottom: 16,
                fontWeight: 600,
                color: "var(--neon-green)",
              }}
            >
              {data.leagsoftTitle}
            </h3>
            <div
              style={{
                background: "linear-gradient(217deg, rgba(77, 255, 136, 0.08), rgba(0, 224, 255, 0.06))",
                borderRadius: "12px",
                padding: "20px 24px",
                border: "1px solid rgba(77, 255, 136, 0.2)",
              }}
            >
              <p style={{ lineHeight: 1.8, color: "var(--text-light)", fontSize: "1.05rem" }}>
                {lang === "zh"
                  ? "聯軟科技在數據安全領域擁有豐富的認證和證書，包括多項行業認證和合規證書，展現了公司在數據防泄露、終端安全等領域的專業能力和市場認可。"
                  : "Leagsoft has rich certifications and certificates in the data security field, including multiple industry certifications and compliance certificates, demonstrating the company's professional capabilities and market recognition in data leak prevention, endpoint security, and other areas."}
              </p>
            </div>
          </div>
        </div>

        {/* 註釋說明 */}
        <div
          style={{
            background: "rgba(5, 5, 9, 0.85)",
            borderRadius: "12px",
            padding: "20px 24px",
            border: "1px solid rgba(255, 255, 255, 0.06)",
            marginTop: 32,
          }}
        >
          <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
            {lang === "zh" ? (
              <>
                * 獎項統計數據
                <br />
                ** AV-Comparatives 獨立測試實驗室
                <br />
                *** SE Labs 獨立測試機構
                <br />
                **** AV-Comparatives 戰略領導者評級
                <br />
                ***** AV-Test 認證
              </>
            ) : (
              <>
                * Award statistics
                <br />
                ** AV-Comparatives independent test lab
                <br />
                *** SE Labs independent testing organization
                <br />
                **** AV-Comparatives Strategic Leader rating
                <br />
                ***** AV-Test certification
              </>
            )}
          </p>
        </div>

      </div>
    </div>
  );
}

export default function TransparencyPage() {
  return (
    <Suspense fallback={
      <div className="page-root">
        <div className="container" style={{ padding: "40px", textAlign: "center", color: "#ffffff" }}>
          <div>載入中...</div>
        </div>
      </div>
    }>
      <TransparencyPageContent />
    </Suspense>
  );
}
