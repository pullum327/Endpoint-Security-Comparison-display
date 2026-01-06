"use client";

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type LangKey = "en" | "zh";

const langData = {
  en: {
    title: "AI Large Model Firewall [AISASF] (AsiaInfo Security)",
    intro: "AI Large Model Firewall (AISASF) aims to provide content security protection for Large Language Model (LLM) applications, including detecting and protecting against prompt injection attacks targeting LLMs, ensuring security and compliance of large model input and output content, and preventing leakage of sensitive data in models.",
    productIntro: "Product Introduction",
    productIntroText: "AI Large Model Firewall (AISASF) aims to provide content security protection for Large Language Model (LLM) applications, including detecting and protecting against prompt injection attacks targeting LLMs, ensuring security and compliance of large model input and output content, and preventing leakage of sensitive data in models.",
    features: "Product Features",
    feature1: "Content Harmless Protection",
    feature1Desc: "Identify whether user input prompt content and output content contain illegal or non-compliant content such as sensitive, pornographic, terrorist, drug-related, violent content, and intercept prompts.",
    feature2: "Sensitive Information Protection",
    feature2Desc: "· Accurate detection of sensitive data (such as ID cards, phone numbers, bank cards, and other PII information), capable of identifying and blocking sensitive data output; · Real-time detection and interception of non-compliant content, timely alerting and response mechanisms, quickly restoring application availability.",
    feature3: "Prompt Attack Protection",
    feature3Desc: "· Identify and block malicious Prompt attack attempts, helping applications resist injection attacks and jailbreak attempts; · Prevent model capabilities from being abused, such as generating malicious injected code, phishing emails, etc.",
    advantages: "Product Advantages",
    advantage1: "Non-Invasive Deployment",
    advantage1Desc: "No intrusion on the original model service, deployed as an intermediate layer proxy between users and large model services, can be called by the business side at any node according to actual needs, and supports API call methods to meet business protection needs in different scenarios.",
    advantage2: "Multimodal Detection",
    advantage2Desc: "Can support multimodal content detection such as text, with latency within 200ms and detection accuracy above 95%.",
    advantage3: "High Detection Rate",
    advantage3Desc: "Integrated with 300+ cutting-edge models, 2000+ system vulnerability assessments and risk protection, 50+ attack methods, 30+ evaluation standards, content detection accuracy above 90%, protection success rate above 95%.",
    scenarios: "Application Scenarios",
    scenario1: "Sensitive Information Filtering",
    scenario2: "Prompt Injection Attack Protection",
    scenario3: "Input/Output Content Compliance",
    backToComparison: "Back to Comparison"
  },
  zh: {
    title: "AI大模型防火墙【AISASF】(亞信安全)",
    intro: "AI大模型防火牆(AISASF)旨在為大語言模型(LLM)應用提供輸入、輸出的內容安全防護，包括檢測和防護針對LLM的提示詞注入攻擊，確保大模型輸入和輸出內容的安全合規，防止模型中的敏感數據的洩漏等。",
    productIntro: "產品介紹",
    productIntroText: "AI大模型防火牆(AISASF)旨在為大語言模型(LLM)應用提供輸入、輸出的內容安全防護，包括檢測和防護針對LLM的提示詞注入攻擊，確保大模型輸入和輸出內容的安全合規，防止模型中的敏感數據的洩漏等。",
    features: "產品功能",
    feature1: "內容無害化防護",
    feature1Desc: "識別用戶輸入的提示詞內容和輸出的內容是否存在如涉敏、涉黃、涉恐、涉毒、涉暴等違法違規的，並對提示詞進行攔截。",
    feature2: "敏感信息防護",
    feature2Desc: "· 精準的敏感數據(如身份證、電話、銀行卡等PII信息)檢測，能識別和阻止敏感數據輸出;· 實時檢測和攔截違規內容，及時的告警和響應機制，快速恢復應用可用。",
    feature3: "提示詞攻擊防護",
    feature3Desc: "· 識別和阻斷惡意Prompt攻擊嘗試，幫助應用抵禦注入攻擊和越獄嘗試；· 防止模型能力被濫用，例如生成惡意注入的代碼，釣魚郵件等。",
    advantages: "產品優勢",
    advantage1: "無侵入式部署",
    advantage1Desc: "對原有模型服務無侵入，以中間層代理形式部署在用戶與大模型服務之間，可由業務側根據實際需求在任何節點進行調用，並支持API調用方式，滿足不同場景下的業務防護需求。",
    advantage2: "多模態檢測",
    advantage2Desc: "可以支持文本等多模態的內容檢測，時延200ms以內，檢測精度95%以上。",
    advantage3: "高檢測率",
    advantage3Desc: "集成300+前沿模型，2000+系統漏洞評估及風險防護，50+攻擊手段，30+評估標準，內容檢測準確性90%以上，防護成功率95%以上。",
    scenarios: "應用場景",
    scenario1: "敏感信息過濾",
    scenario2: "提示詞注入攻擊防護",
    scenario3: "輸入輸出內容合規",
    backToComparison: "返回比較頁面"
  }
};

// 禁用静态生成，因为使用了 useSearchParams
export const dynamic = 'force-dynamic';

function AiModelSecurityPageContent() {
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
    router.push(`/ai-model-security?lang=${newLang}`);
  };

  return (
    <div className="page-root">
      <div className="container">
        <header>
          <h1>{data.title}</h1>
          <div className="subtitle">
            <Link href={`/?lang=${lang}`} className="feature-link">
              ← {data.backToComparison}
            </Link>
          </div>

          <div className="lang-switcher">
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
        </header>

        <div className="table-container">
          {/* Hero：文字 + 官方架構圖 */}
          <section className="ais-hero">
            <div className="ais-hero-text">
              <h2 className="ais-hero-title">{data.productIntro}</h2>
              <p className="ais-hero-intro">{data.intro}</p>
              <p className="ais-hero-sub">{data.productIntroText}</p>
            </div>
            <div className="ais-hero-image-wrapper">
              <img
                src="https://www.asiainfo-sec.com/upload/images/202506131749786997094098830.png"
                alt="AISASF architecture diagram"
                className="ais-hero-image"
              />
            </div>
          </section>

          {/* 產品功能 */}
          <section className="ais-section">
            <h3 className="ais-section-title">{data.features}</h3>
            <div className="ais-section-grid">
              <article className="ais-card">
                <h4>{data.feature1}</h4>
                <p>{data.feature1Desc}</p>
              </article>
              <article className="ais-card">
                <h4>{data.feature2}</h4>
                <p>{data.feature2Desc}</p>
              </article>
              <article className="ais-card">
                <h4>{data.feature3}</h4>
                <p>{data.feature3Desc}</p>
              </article>
            </div>
          </section>

          {/* 產品優勢 */}
          <section className="ais-section">
            <h3 className="ais-section-title">{data.advantages}</h3>
            <div className="ais-section-grid">
              <article className="ais-card">
                <div className="ais-card-tag">01</div>
                <h4>{data.advantage1}</h4>
                <p>{data.advantage1Desc}</p>
              </article>
              <article className="ais-card">
                <div className="ais-card-tag">02</div>
                <h4>{data.advantage2}</h4>
                <p>{data.advantage2Desc}</p>
              </article>
              <article className="ais-card">
                <div className="ais-card-tag">03</div>
                <h4>{data.advantage3}</h4>
                <p>{data.advantage3Desc}</p>
              </article>
            </div>
          </section>

          {/* 應用場景 */}
          <section className="ais-section">
            <h3 className="ais-section-title">{data.scenarios}</h3>
            <div className="ais-scenarios">
              <div className="ais-scenario-pill">{data.scenario1}</div>
              <div className="ais-scenario-pill">{data.scenario2}</div>
              <div className="ais-scenario-pill">{data.scenario3}</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function AiModelSecurityPage() {
  return (
    <Suspense fallback={
      <div className="page-root">
        <div className="container" style={{ padding: "40px", textAlign: "center", color: "#ffffff" }}>
          <div>載入中...</div>
        </div>
      </div>
    }>
      <AiModelSecurityPageContent />
    </Suspense>
  );
}
