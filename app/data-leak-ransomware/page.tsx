"use client";

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type LangKey = "en" | "zh";

type LangConfig = {
  title: string;
  subtitle: string;
  solutionTitle: string;
  uniDLPTitle: string;
  uniDLPDesc: string;
  dataClassificationTitle: string;
  dataClassificationDesc: string;
  sensitiveFeatureTitle: string;
  sensitiveFeature1: string;
  sensitiveFeature2: string;
  sensitiveFeature3: string;
  dataSecurityTitle: string;
  riskIdentificationTitle: string;
  riskIdentification1: string;
  riskIdentification2: string;
  riskIdentification3: string;
  activityMonitoringTitle: string;
  activityMonitoring1: string;
  activityMonitoring2: string;
  activityMonitoring3: string;
  activityMonitoring4: string;
  accessControlTitle: string;
  accessControl1: string;
  accessControl2: string;
  accessControl3: string;
  accessControl4: string;
  accessControl5: string;
  leakTraceabilityTitle: string;
  leakTraceability1: string;
  leakTraceability2: string;
  leakTraceability3: string;
  leakTraceability4: string;
  watermarkSolution: string;
  watermarkSolutionDesc: string;
  watermarkFeature1: string;
  watermarkFeature2: string;
  watermarkFeature3: string;
  watermarkFeature4: string;
  manufacturingSolution: string;
  manufacturingSolutionDesc: string;
  endpointProtection: string;
  endpointProtectionDesc: string;
  crossNetworkSecurity: string;
  crossNetworkSecurityDesc: string;
  businessDataProtection: string;
  businessDataProtectionDesc: string;
  customerValue: string;
  customerValueTitle: string;
  value1: string;
  value2: string;
  value3: string;
  value4: string;
  value5: string;
  backToComparison: string;
};

const langData: Record<LangKey, LangConfig> = {
  en: {
    title: "Data Leak Prevention / Anti-Ransomware",
    subtitle: "Comprehensive data security solutions including digital watermarking and anti-ransomware protection.",
    solutionTitle: "Solutions",
    uniDLPTitle: "UniDLP Data Leak Prevention System",
    uniDLPDesc:
      "Leagsoft UniDLP is a comprehensive data leak prevention system that provides multi-dimensional protection for enterprise data security through data classification, sensitive feature identification, and comprehensive data security protection.",
    dataClassificationTitle: "Data Classification and Grading",
    dataClassificationDesc:
      "Through data inventory and terminal probes, conduct research on typical enterprise data, combine semi-automated inventory tools to classify data, and assess the leakage risks faced by data, helping enterprises formulate corresponding data security protection solutions.",
    sensitiveFeatureTitle: "Sensitive Feature Identification",
    sensitiveFeature1: "Support identification of common documents, source code, images, files, and other file formats",
    sensitiveFeature2:
      "Based on technologies such as regular expressions, rule identifiers, semantic clustering, similar documents, and unique identifiers",
    sensitiveFeature3:
      "Realize analysis of document categories, classification levels, data lineage relationships, distribution maps, and risk situations",
    dataSecurityTitle: "Data Security Protection",
    riskIdentificationTitle: "Data Risk Identification",
    riskIdentification1: "Scan terminal hard drive data without user awareness",
    riskIdentification2: "Generate sensitive data distribution maps and sensitive data usage maps",
    riskIdentification3:
      "Extract DNA tags for identified sensitive data, search the entire network to trace whether there are identical/similar sensitive data suspected of leakage, achieving risk pre-defense",
    activityMonitoringTitle: "Data Activity Monitoring",
    activityMonitoring1: "Comprehensive auditing of USB device insertion, network, IM chat, email, etc.",
    activityMonitoring2: "Complete auditing of document access processes and circulation processes",
    activityMonitoring3: "Record and mark behaviors such as creation, download, and upload in business systems",
    activityMonitoring4:
      "Visual display based on multiple dimensions such as document type, classification level, file size, department, and user",
    accessControlTitle: "Data Access Control",
    accessControl1:
      "Support flexible policy configuration for peripherals, networks, users, devices, as well as data categories and classification levels",
    accessControl2:
      "Restrict data from third-party partners, including opening times, duration, printing, copying, etc.",
    accessControl3:
      "Special control for transparent documents (with watermarks, decrypted documents) viewed on mobile devices",
    accessControl4:
      "Built-in real-time detection and blocking capabilities for illegal external transmission and illegal printing",
    accessControl5:
      "Based on user profiles, intelligent analysis and dynamic blocking response to behaviors such as abnormal access, abnormal downloads, massive external transmission, and adversarial batch external transmission",
    leakTraceabilityTitle: "Data Leak Tracking and Traceability",
    leakTraceability1:
      "Support tracking through multiple leakage channels such as screenshots, photos, printing with plaintext, and invisible watermarks",
    leakTraceability2: "Record the entire lifecycle of document creation, external transmission, circulation, and distribution",
    leakTraceability3: "Once leakage occurs, quickly trace back to the source of leakage",
    leakTraceability4:
      "Through full-screen recording (for sensitive positions such as R&D, design, customer service), achieve complete restoration and precise positioning of the leakage process",
    watermarkSolution: "Digital Watermarking Solution",
    watermarkSolutionDesc:
      "Based on Leagsoft UniDLP data leak prevention product, the Digital Watermarking Solution effectively addresses document diffusion issues during enterprise document circulation and employee security training. The solution includes:",
    watermarkFeature1: "Multiple watermark generation solutions: plain text, QR codes, images, vector (invisible watermarks), blind watermarks, etc.;",
    watermarkFeature2: "Automatically generate different types of watermarks based on device and user information;",
    watermarkFeature3:
      "Trigger-based loading of different types of watermarks onto device screens and printed documents based on business systems and file sensitivity levels;",
    watermarkFeature4:
      "Integration with enterprise business systems and Leagsoft watermark servers to embed different types of watermarks into business system pages and documents downloaded from business systems.",
    manufacturingSolution: "Manufacturing Data Leak Prevention Solution",
    manufacturingSolutionDesc:
      "Leagsoft's Manufacturing Data Leak Prevention Solution implements data security capabilities from three dimensions: endpoint data security, cross-network data security, and business data security. It effectively eliminates data leakage risks in enterprise office networks, R&D networks, and production networks, enhancing enterprise data security protection capabilities. The solution includes:",
    endpointProtection: "Endpoint Data Protection",
    endpointProtectionDesc:
      "Automatic sensitive content identification, matching, blocking, auditing, and control when sending through external channels; strong control over core data such as source code and design drawings based on document encryption technology; unified management of classification permissions and labels based on sensitive data identification; automatic loading of watermark information on terminals to achieve data leak traceability.",
    crossNetworkSecurity: "Cross-Network Data Security Exchange",
    crossNetworkSecurityDesc:
      "Through the data security exchange platform, help enterprises establish a secure, compliant, efficient, and convenient unified cross-network file exchange channel between different isolated networks. All transmitted files can be audited and traced, and files can be scanned for viruses and sensitive content identification; through extended components, online editing, document download watermark loading, document preview watermark loading, file download encryption, and other data security capabilities can be achieved.",
    businessDataProtection: "Business Data Protection",
    businessDataProtectionDesc:
      "Based on the industry's advanced zero-trust security concept, achieve business data security protection in remote office scenarios. Through unified identity authentication, prevent identity impersonation and ensure the legitimacy of terminal user identities; ensure the security of internal enterprise data landing; provide business data watermark middleware, which can not only provide watermark SDKs to provide powerful online watermarks and file watermarks to business systems, but also serve as a document publishing platform, integrating download forwarding approval, permission management, and other capabilities.",
    customerValue: "Customer Value",
    customerValueTitle: "Customer Value",
    value1:
      "When terminals open confidential documents, the screen automatically embeds watermarks with identity information; when terminals access enterprise business systems, business systems automatically embed watermarks with identity information, and documents downloaded from business systems also carry watermarks.",
    value2:
      "Through document blind watermarks, without user awareness, effectively solve the problems of intentional or unintentional information leakage and document diffusion that may exist during document browsing, editing, circulation, and external transmission.",
    value3:
      "Through agent-based and agentless watermark technologies, achieve protection for all PCs, mobile terminals, and business systems within the enterprise.",
    value4: "Through visible watermarks, improve employees' information security awareness.",
    value5:
      "When documents are printed, watermark content or watermark marks can be printed together with the document; through leaked images and documents, watermark content can quickly locate devices and personnel.",
    backToComparison: "Back to Comparison",
  },
  zh: {
    title: "防資料外洩 / 防勒索",
    subtitle: "全面的數據安全解決方案，包括數字水印和防勒索保護。",
    solutionTitle: "解決方案",
    uniDLPTitle: "UniDLP 數據防洩漏系統",
    uniDLPDesc:
      "聯軟科技 UniDLP 數據防洩漏系統是一套全面的數據防洩漏解決方案，通過數據分類分級、敏感特徵識別、數據安全保護等多個維度，為企業數據安全提供多層次防護。",
    dataClassificationTitle: "數據分類分級",
    dataClassificationDesc:
      "通過數據梳理和終端探針，對企業典型數據進行調研，結合半自動化梳理工具對數據進行分類，並對數據面臨的洩漏風險進行評估，幫助企業制定相應的數據安全保護方案。",
    sensitiveFeatureTitle: "敏感特徵識別",
    sensitiveFeature1: "支持對常見文檔、源代碼、圖片、文件等進行文件格式識別",
    sensitiveFeature2: "基於正則表達式、規則標識符、語義聚類、相似文檔、唯一標識符等技術手段",
    sensitiveFeature3: "實現對文檔所屬類別、密級判定，以及數據血緣關係、分布地圖、風險態勢的分析",
    dataSecurityTitle: "數據安全保護",
    riskIdentificationTitle: "數據風險識別",
    riskIdentification1: "在用戶無感知情況下，對終端硬盤數據進行掃描",
    riskIdentification2: "生成敏感數據分布圖和敏感數據使用圖",
    riskIdentification3:
      "對已識別的敏感數據提取 DNA標籤，全網檢索溯源是否存在疑似洩漏的相同/相似敏感數據，實現風險前置防禦",
    activityMonitoringTitle: "數據活動監測",
    activityMonitoring1: "對USB設備插入、網絡、IM聊天、郵件等進行全方位的審計",
    activityMonitoring2: "對文檔的訪問過程、流轉過程進行完整審計",
    activityMonitoring3: "對業務系統的創建、下載、上傳等行為進行記錄和標記",
    activityMonitoring4: "可基於文檔類型、密級、文件大小、部門、用戶等多維度進行可視化展示",
    accessControlTitle: "數據訪問控制",
    accessControl1: "支持對外設、網絡、用戶、設備以及數據類別、密級進行靈活的策略配置",
    accessControl2: "對第三方合作夥伴的數據進行打開次數、時長、打印、拷貝等限制",
    accessControl3: "對透明文檔（含水印、解密文檔）在手機端查看進行特殊控制",
    accessControl4: "內置違規外發、違規打印等實時檢測與阻斷能力",
    accessControl5:
      "基於用戶畫像，對異常訪問、異常下載、海量外發、對抗式批量外發等行為進行智能分析與動態阻斷響應",
    leakTraceabilityTitle: "數據洩漏追蹤溯源",
    leakTraceability1: "支持截屏、拍照、打印附加明文、隱形水印等多種洩漏途徑追蹤",
    leakTraceability2: "對文檔的創建、外發、流轉、分發全生命周期進行記錄",
    leakTraceability3: "一旦發生洩漏，可快速溯源到洩漏源頭",
    leakTraceability4:
      "通過全量屏幕錄像（研發、設計、客服等敏感崗位），實現洩漏過程完整還原與精準定位",
    watermarkSolution: "數字水印解決方案",
    watermarkSolutionDesc:
      "以聯軟科技UniDLP數據防洩漏產品為基礎的《數字水印解決方案》，能很好解決企業文檔在流轉過程中的擴散問題和企業員工安全培訓。該方案包括：",
    watermarkFeature1: "明文、二維碼、圖片、矢量（隱形水印）、盲水印等多種水印生成方案；",
    watermarkFeature2: "可以根據設備和用戶信息自動生成上述不同類型的水印效果；",
    watermarkFeature3:
      "可以將上述不同類型的水印，根據業務系統、文件敏感級別觸發式的加載到設備的屏幕上以及打印件中；",
    watermarkFeature4:
      "通過將企業業務系統與聯軟科技的水印服務器進行對接，將上述不同類型水印嵌入到業務系統頁面和從業務系統下載的文檔中；",
    manufacturingSolution: "製造業數據防洩密解決方案",
    manufacturingSolutionDesc:
      "聯軟科技推出的《製造業數據防洩密解決方案》，從終端數據安全、跨網數據安全、業務數據安全這三個維度實施數據安全能力建設，有效的杜絕企業辦公網、研發網、生產網的數據洩密風險，提升企業數據安全防護能力。方案包括：",
    endpointProtection: "終端數據保護",
    endpointProtectionDesc:
      "通過外發通道外發時自動進行敏感內容關聯識別匹配、阻斷、審計與控制，基於文檔加密技術，實現對源代碼、設計圖紙等核心數據強管控，可支持基於敏感數據識別的密級權限與標籤進行統一管理；通過對終端自動加載水印信息，實現數據洩密追溯。",
    crossNetworkSecurity: "跨網數據安全交換",
    crossNetworkSecurityDesc:
      "通過數據安全交換平台，幫助企業在不同隔離網絡之間建立安全合規、高效便捷的統一跨網文件交換通道。針對所有傳輸文件可進行審計、留痕，同時可對文件進行病毒查殺與敏感內容識別；通過擴展組件，還可實現在線編輯、文檔下載加載水印、文檔預覽加載水印、文件下載加密等數據安全能力。",
    businessDataProtection: "業務數據保護",
    businessDataProtectionDesc:
      "依託業界先進的零信任安全理念，實現遠程辦公場景下的業務數據安全保護。通過統一身份認證，防止身份仿冒，保障終端用戶身份的合法性；保證企業內部數據落地安全性；提供業務數據水印中台，不僅可以提供水印SDK，給業務系統提供強大的在線水印，文件水印，自身也能作為文檔發布平台，集成下載轉發審批、權限管理等能力。",
    customerValue: "客戶價值",
    customerValueTitle: "客戶價值",
    value1:
      "終端打開機密文檔時屏幕自動嵌入帶有身份信息的水印；終端訪問企業業務系統時，業務系統自動嵌入帶有身份信息的水印，從業務系統中下載的文檔也同樣帶有水印。",
    value2:
      "通過文檔盲水印，在用戶無感知的前提下，很好的解決文檔在瀏覽、編輯、流轉、外發過程中可能存在的有意或無意的信息洩漏和文檔擴散等難題。",
    value3:
      "通過有代理和無代理水印技術，實現對企業內所有PC、移動終端、業務系統的保護。",
    value4: "通過可見水印，提高員工的信息安全意識。",
    value5:
      "文檔打印時，水印內容或水印標記可以隨文檔一起被打印；通過洩密圖片、文檔上的水印內容可快速定位設備和人員。",
    backToComparison: "返回比較頁面",
  },
};

// 禁用静态生成，因为使用了 useSearchParams
export const dynamic = 'force-dynamic';

function DataLeakRansomwarePageContent() {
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
    router.push(`/data-leak-ransomware?lang=${newLang}`);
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

        <h1 style={{ fontWeight: 700, fontSize: "2.1rem", color: "#ffffff" }}>
          {data.title}
        </h1>
        <p className="subtitle" style={{ marginTop: 8 }}>
          <Link href={`/?lang=${lang}`} className="feature-link">
            ← {data.backToComparison}
          </Link>
        </p>

        <div style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: 24, fontWeight: 600, color: "#ffffff" }}>
            {data.solutionTitle}
          </h2>

          {/* UniDLP 數據防洩漏系統 */}
          <div style={{ marginBottom: 48 }}>
            <div className="gradient-border-card" style={{ marginBottom: 32 }}>
              <h3 style={{ fontSize: "1.4rem", marginBottom: 16, fontWeight: 700, color: "#ffffff" }}>
                {data.uniDLPTitle}
              </h3>
              <p style={{ lineHeight: 1.8, color: "var(--text-light)", fontSize: "1.05rem" }}>
                {data.uniDLPDesc}
              </p>
            </div>

            {/* 數據分類分級 */}
            <div className="gradient-border-card-cyan" style={{ marginBottom: 20 }}>
              <h4 style={{ fontSize: "1.15rem", marginBottom: 14, fontWeight: 600, color: "#ffffff" }}>
                {data.dataClassificationTitle}
              </h4>
              <p style={{ lineHeight: 1.8, color: "var(--text-light)", fontSize: "1rem" }}>
                {data.dataClassificationDesc}
              </p>
            </div>

            {/* 敏感特徵識別 */}
            <div className="gradient-border-card" style={{ marginBottom: 20 }}>
              <h4 style={{ fontSize: "1.15rem", marginBottom: 14, fontWeight: 600, color: "#ffffff" }}>
                {data.sensitiveFeatureTitle}
              </h4>
              <ul style={{ paddingLeft: 24, lineHeight: 1.8, color: "var(--text-light)", fontSize: "1rem" }}>
                <li style={{ marginBottom: 10 }}>{data.sensitiveFeature1}</li>
                <li style={{ marginBottom: 10 }}>{data.sensitiveFeature2}</li>
                <li style={{ marginBottom: 10 }}>{data.sensitiveFeature3}</li>
              </ul>
            </div>

            {/* 數據安全保護 */}
            <div className="gradient-border-card-cyan" style={{ marginBottom: 24 }}>
              <h4 style={{ fontSize: "1.2rem", marginBottom: 20, fontWeight: 600, color: "#ffffff" }}>
                {data.dataSecurityTitle}
              </h4>

              <div style={{ display: "grid", gap: 16 }}>
                {/* 數據風險識別 */}
                <div className="gradient-border-subcard">
                  <h5 style={{ fontSize: "1.05rem", marginBottom: 12, fontWeight: 600, color: "#ffffff" }}>
                    {data.riskIdentificationTitle}
                  </h5>
                  <ul style={{ paddingLeft: 20, lineHeight: 1.7, color: "var(--text-light)", fontSize: "0.98rem" }}>
                    <li style={{ marginBottom: 8 }}>{data.riskIdentification1}</li>
                    <li style={{ marginBottom: 8 }}>{data.riskIdentification2}</li>
                    <li style={{ marginBottom: 8 }}>{data.riskIdentification3}</li>
                  </ul>
                </div>

                {/* 數據活動監測 */}
                <div className="gradient-border-subcard-cyan">
                  <h5 style={{ fontSize: "1.05rem", marginBottom: 12, fontWeight: 600, color: "#ffffff" }}>
                    {data.activityMonitoringTitle}
                  </h5>
                  <ul style={{ paddingLeft: 20, lineHeight: 1.7, color: "var(--text-light)", fontSize: "0.98rem" }}>
                    <li style={{ marginBottom: 8 }}>{data.activityMonitoring1}</li>
                    <li style={{ marginBottom: 8 }}>{data.activityMonitoring2}</li>
                    <li style={{ marginBottom: 8 }}>{data.activityMonitoring3}</li>
                    <li style={{ marginBottom: 8 }}>{data.activityMonitoring4}</li>
                  </ul>
                </div>

                {/* 數據訪問控制 */}
                <div className="gradient-border-subcard">
                  <h5 style={{ fontSize: "1.05rem", marginBottom: 12, fontWeight: 600, color: "#ffffff" }}>
                    {data.accessControlTitle}
                  </h5>
                  <ul style={{ paddingLeft: 20, lineHeight: 1.7, color: "var(--text-light)", fontSize: "0.98rem" }}>
                    <li style={{ marginBottom: 8 }}>{data.accessControl1}</li>
                    <li style={{ marginBottom: 8 }}>{data.accessControl2}</li>
                    <li style={{ marginBottom: 8 }}>{data.accessControl3}</li>
                    <li style={{ marginBottom: 8 }}>{data.accessControl4}</li>
                    <li style={{ marginBottom: 8 }}>{data.accessControl5}</li>
                  </ul>
                </div>

                {/* 數據洩漏追蹤溯源 */}
                <div className="gradient-border-subcard-cyan">
                  <h5 style={{ fontSize: "1.05rem", marginBottom: 12, fontWeight: 600, color: "#ffffff" }}>
                    {data.leakTraceabilityTitle}
                  </h5>
                  <ul style={{ paddingLeft: 20, lineHeight: 1.7, color: "var(--text-light)", fontSize: "0.98rem" }}>
                    <li style={{ marginBottom: 8 }}>{data.leakTraceability1}</li>
                    <li style={{ marginBottom: 8 }}>{data.leakTraceability2}</li>
                    <li style={{ marginBottom: 8 }}>{data.leakTraceability3}</li>
                    <li style={{ marginBottom: 8 }}>{data.leakTraceability4}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* UniDLP 圖片 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "20px",
                marginTop: 24,
              }}
            >
              <div
                style={{
                  background: "rgba(5, 5, 9, 0.85)",
                  borderRadius: "12px",
                  padding: "20px",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                <img
                  src="/i3.png"
                  alt={`${data.uniDLPTitle} - ${lang === "zh" ? "系統架構圖1" : "System Architecture 1"}`}
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "8px",
                    display: "block",
                    maxWidth: "100%",
                  }}
                  onError={(e) => {
                    const container = e.currentTarget.parentElement;
                    if (container) {
                      container.style.display = "none";
                    }
                  }}
                />
              </div>
              <div
                style={{
                  background: "rgba(5, 5, 9, 0.85)",
                  borderRadius: "12px",
                  padding: "20px",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                }}
              >
                <img
                  src="/i4.png"
                  alt={`${data.uniDLPTitle} - ${lang === "zh" ? "系統架構圖2" : "System Architecture 2"}`}
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "8px",
                    display: "block",
                    maxWidth: "100%",
                  }}
                  onError={(e) => {
                    const container = e.currentTarget.parentElement;
                    if (container) {
                      container.style.display = "none";
                    }
                  }}
                />
              </div>
            </div>
          </div>

          {/* 數字水印解決方案 */}
          <div style={{ marginBottom: 48 }}>
            <div className="gradient-border-card" style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: "1.4rem", marginBottom: 16, fontWeight: 700, color: "#ffffff" }}>
                {data.watermarkSolution}
              </h3>
              <p style={{ marginBottom: 20, lineHeight: 1.8, color: "var(--text-light)", fontSize: "1.05rem" }}>
                {data.watermarkSolutionDesc}
              </p>
              <div
                style={{
                  background: "rgba(5, 5, 9, 0.6)",
                  borderRadius: "12px",
                  padding: "20px 24px",
                  border: "1px solid rgba(77, 255, 136, 0.2)",
                }}
              >
                <ul style={{ paddingLeft: 24, lineHeight: 1.8, color: "var(--text-light)", fontSize: "1rem" }}>
                  <li style={{ marginBottom: 12 }}>{data.watermarkFeature1}</li>
                  <li style={{ marginBottom: 12 }}>{data.watermarkFeature2}</li>
                  <li style={{ marginBottom: 12 }}>{data.watermarkFeature3}</li>
                  <li style={{ marginBottom: 12 }}>{data.watermarkFeature4}</li>
                </ul>
              </div>
            </div>
            <div
              style={{
                background: "rgba(5, 5, 9, 0.85)",
                borderRadius: "12px",
                padding: "20px",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                marginTop: 20,
              }}
            >
              <img
                src="/i.png"
                alt={data.watermarkSolution}
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "8px",
                  display: "block",
                  maxWidth: "100%",
                }}
                onError={(e) => {
                  // 如果圖片不存在，隱藏圖片容器
                  const container = e.currentTarget.parentElement;
                  if (container) {
                    container.style.display = "none";
                  }
                }}
              />
            </div>
          </div>

          {/* 製造業數據防洩密解決方案 */}
          <div style={{ marginBottom: 48 }}>
            <div className="gradient-border-card-cyan" style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: "1.4rem", marginBottom: 16, fontWeight: 700, color: "#ffffff" }}>
                {data.manufacturingSolution}
              </h3>
              <p style={{ marginBottom: 24, lineHeight: 1.8, color: "var(--text-light)", fontSize: "1.05rem" }}>
                {data.manufacturingSolutionDesc}
              </p>

              <div style={{ display: "grid", gap: 20, marginBottom: 24 }}>
                {/* 終端數據保護 */}
                <div className="gradient-border-subcard">
                  <h4 style={{ fontSize: "1.15rem", marginBottom: 12, fontWeight: 600, color: "#ffffff" }}>
                    {data.endpointProtection}
                  </h4>
                  <p style={{ lineHeight: 1.8, color: "var(--text-light)", fontSize: "1rem" }}>
                    {data.endpointProtectionDesc}
                  </p>
                </div>

                {/* 跨網數據安全交換 */}
                <div className="gradient-border-subcard-cyan">
                  <h4 style={{ fontSize: "1.15rem", marginBottom: 12, fontWeight: 600, color: "#ffffff" }}>
                    {data.crossNetworkSecurity}
                  </h4>
                  <p style={{ lineHeight: 1.8, color: "var(--text-light)", fontSize: "1rem" }}>
                    {data.crossNetworkSecurityDesc}
                  </p>
                </div>

                {/* 業務數據保護 */}
                <div className="gradient-border-subcard">
                  <h4 style={{ fontSize: "1.15rem", marginBottom: 12, fontWeight: 600, color: "#ffffff" }}>
                    {data.businessDataProtection}
                  </h4>
                  <p style={{ lineHeight: 1.8, color: "var(--text-light)", fontSize: "1rem" }}>
                    {data.businessDataProtectionDesc}
                  </p>
                </div>
              </div>
            </div>

            <div
              style={{
                background: "rgba(5, 5, 9, 0.85)",
                borderRadius: "12px",
                padding: "20px",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                marginTop: 20,
              }}
            >
              <img
                src="/i1.png"
                alt={data.manufacturingSolution}
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "8px",
                  display: "block",
                  maxWidth: "100%",
                }}
                onError={(e) => {
                  // 如果圖片不存在，隱藏圖片容器
                  const container = e.currentTarget.parentElement;
                  if (container) {
                    container.style.display = "none";
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* 客戶價值 */}
        <div style={{ marginTop: 48 }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: 24, fontWeight: 600, color: "#ffffff" }}>
            {data.customerValueTitle}
          </h2>
          <div className="gradient-border-card">
            <ul style={{ paddingLeft: 0, lineHeight: 1.9, color: "var(--text-light)", listStyle: "none" }}>
              <li style={{ marginBottom: 16 }}>
                <div className="gradient-border-subcard">
                  <strong style={{ fontSize: "1.05rem", color: "#ffffff" }}>1. </strong>
                  <span style={{ fontSize: "1.02rem" }}>{data.value1}</span>
                </div>
              </li>
              <li style={{ marginBottom: 16 }}>
                <div className="gradient-border-subcard-cyan">
                  <strong style={{ fontSize: "1.05rem", color: "#ffffff" }}>2. </strong>
                  <span style={{ fontSize: "1.02rem" }}>{data.value2}</span>
                </div>
              </li>
              <li style={{ marginBottom: 16 }}>
                <div className="gradient-border-subcard">
                  <strong style={{ fontSize: "1.05rem", color: "#ffffff" }}>3. </strong>
                  <span style={{ fontSize: "1.02rem" }}>{data.value3}</span>
                </div>
              </li>
              <li style={{ marginBottom: 16 }}>
                <div className="gradient-border-subcard-cyan">
                  <strong style={{ fontSize: "1.05rem", color: "#ffffff" }}>4. </strong>
                  <span style={{ fontSize: "1.02rem" }}>{data.value4}</span>
                </div>
              </li>
              <li style={{ marginBottom: 16 }}>
                <div className="gradient-border-subcard">
                  <strong style={{ fontSize: "1.05rem", color: "#ffffff" }}>5. </strong>
                  <span style={{ fontSize: "1.02rem" }}>{data.value5}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function DataLeakRansomwarePage() {
  return (
    <Suspense fallback={
      <div className="page-root">
        <div className="container" style={{ padding: "40px", textAlign: "center", color: "#ffffff" }}>
          <div>載入中...</div>
        </div>
      </div>
    }>
      <DataLeakRansomwarePageContent />
    </Suspense>
  );
}
