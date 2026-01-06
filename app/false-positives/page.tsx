"use client";

import Link from "next/link";
import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type LangKey = "en" | "zh";

type LangConfig = {
  title: string;
  subtitle: string;
  chartTitle: string;
  chartDescription: string;
  chartHint: string;
  kasperskyResults: string;
  fullResults: string;
  testInfo: string;
  aboutTest: string;
  backToComparison: string;
  yAxisLabel: string;
  xAxisLabel: string;
  tooltipScore: string;
  tooltipLowerBetter: string;
  testPeriod: string;
  testCases: string;
  testPlatform: string;
  testMethod: string;
  kasperskyPerformance: string;
  certification: string;
  importance: string;
  aboutTestDesc1: string;
  aboutTestDesc2: string;
};

// 誤報數據
const falsePositivesData = [
  { name: "Kaspersky", value: 1, highlight: true },
  { name: "VIPRE", value: 1, highlight: true },
  { name: "Total Defense", value: 2 },
  { name: "ESET", value: 3 },
  { name: "Microsoft", value: 3 },
  { name: "Bitdefender", value: 4 },
  { name: "McAfee", value: 4 },
  { name: "TotalAV", value: 6 },
  { name: "Avira", value: 7 },
  { name: "F-Secure", value: 7 },
  { name: "Avast", value: 8 },
  { name: "AVG", value: 8 },
  { name: "Norton", value: 8 },
  { name: "G Data", value: 11 },
  { name: "Quick Heal", value: 11 },
  { name: "Panda", value: 16 },
  { name: "K7", value: 34 },
  { name: "Malwarebytes", value: 42 },
  { name: "Trend Micro", value: 75 },
];

// 簡化版數據（用於折線圖，只顯示主要產品）
const chartData = [
  { name: "Kaspersky", value: 1, highlight: true },
  { name: "Total Defense", value: 2 },
  { name: "ESET", value: 3 },
  { name: "Bitdefender", value: 4 },
  { name: "TotalAV", value: 6 },
  { name: "Avira", value: 7 },
  { name: "Avast", value: 8 },
  { name: "G Data", value: 11 },
  { name: "Panda", value: 16 },
  { name: "K7", value: 34 },
  { name: "Malwarebytes", value: 42 },
  { name: "Trend Micro", value: 75 },
];

const langData: Record<LangKey, LangConfig> = {
  en: {
    title: "False Positives",
    subtitle: "AV-Comparatives test data, false positive tuning experience in actual operations, and differences between the three products.",
    chartTitle: "False Positive Score Line Chart",
    chartDescription:
      "The following line chart shows the false positive score comparison of various products. Kaspersky is highlighted in green, tied for first place with VIPRE.",
    chartHint: "💡 Tip: Hover over data points to view details, click data points to select/deselect",
    kasperskyResults: "Kaspersky Test Results",
    fullResults: "Complete Test Results Comparison",
    testInfo: "Test Information",
    aboutTest: "About False Positives Test",
    backToComparison: "Back to Comparison",
    yAxisLabel: "False Positive Score (Lower is Better)",
    xAxisLabel: "Products",
    tooltipScore: "False Positive Score:",
    tooltipLowerBetter: "(Lower is Better)",
    testPeriod: "Test Period:",
    testCases: "Number of Test Cases:",
    testPlatform: "Test Platform:",
    testMethod: "Test Method:",
    kasperskyPerformance: "Kaspersky Performance:",
    certification: "Certification Level:",
    importance: "Importance:",
    aboutTestDesc1:
      "False Positives tests evaluate whether security products incorrectly mark clean files or websites as malicious. High false positive rates can affect user experience and may disrupt normal business operations.",
    aboutTestDesc2:
      "AV-Comparatives tests use real-world samples, including popular applications and common file types, ensuring test results reflect product performance in actual usage environments.",
  },
  zh: {
    title: "誤報率 (False Positives)",
    subtitle: "AV-Comparatives 測試數據、實際運維中的誤報調優經驗與三家產品差異。",
    chartTitle: "誤報分數折線圖",
    chartDescription:
      "以下折線圖展示各產品的誤報分數比較，Kaspersky 以綠色高亮顯示，與 VIPRE 並列第一。",
    chartHint: "💡 提示：將滑鼠懸停在數據點上可查看詳細信息，點擊數據點可選中/取消選中",
    kasperskyResults: "Kaspersky 測試結果",
    fullResults: "完整測試結果對比",
    testInfo: "測試說明",
    aboutTest: "關於 False Positives 測試",
    backToComparison: "返回比較頁面",
    yAxisLabel: "誤報分數 (越低越好)",
    xAxisLabel: "產品",
    tooltipScore: "誤報分數:",
    tooltipLowerBetter: "(越低越好)",
    testPeriod: "測試期間：",
    testCases: "測試案例數：",
    testPlatform: "測試平台：",
    testMethod: "測試方法：",
    kasperskyPerformance: "Kaspersky 表現：",
    certification: "認證等級：",
    importance: "重要性：",
    aboutTestDesc1:
      "False Positives（誤報）測試評估安全產品是否會錯誤地將乾淨的檔案或網站標記為惡意。高誤報率會影響用戶體驗，可能導致正常業務運作受阻。",
    aboutTestDesc2:
      "AV-Comparatives 的測試使用真實世界的樣本，包括流行的應用程式和常見的檔案類型，確保測試結果能夠反映產品在實際使用環境中的表現。",
  },
};

function LineChart({
  data,
  lang,
}: {
  data: typeof chartData;
  lang: LangKey;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [containerWidth, setContainerWidth] = useState(900);
  const containerRef = useRef<HTMLDivElement>(null);

  // 使用 useEffect 來獲取容器寬度
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        // 獲取容器的實際寬度
        const rect = containerRef.current.getBoundingClientRect();
        const width = rect.width || 900;
        // 設置最小寬度 600px，最大寬度 1200px，但優先使用容器實際寬度
        setContainerWidth(Math.max(600, Math.min(width, 1200)));
      }
    };

    // 初始計算，使用 setTimeout 確保 DOM 已渲染
    const timer = setTimeout(updateWidth, 0);
    
    // 監聽窗口大小變化
    window.addEventListener("resize", updateWidth);
    
    // 使用 ResizeObserver 來監聽容器大小變化（如果可用）
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && containerRef.current) {
      resizeObserver = new ResizeObserver(updateWidth);
      resizeObserver.observe(containerRef.current);
    }
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateWidth);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, []);

  const width = containerWidth;
  const height = Math.round((width * 400) / 900); // 保持 900:400 的比例
  const padding = { top: 40, right: 40, bottom: 80, left: 80 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const maxValue = Math.max(...data.map((d) => d.value));
  const minValue = 0;

  const points = data.map((item, index) => {
    const x = padding.left + (index / (data.length - 1)) * chartWidth;
    const y = padding.top + chartHeight - (item.value / maxValue) * chartHeight;
    return { x, y, ...item, index };
  });

  // 生成折線路徑
  const pathData = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const handlePointClick = (index: number) => {
    setSelectedIndex(selectedIndex === index ? null : index);
  };

  return (
    <div
      ref={containerRef}
      style={{
        marginTop: 24,
        marginBottom: 32,
        width: "100%",
        position: "relative",
        minHeight: `${Math.round((600 * 400) / 900)}px`,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        style={{
          width: "100%",
          height: "auto",
          display: "block",
          maxWidth: "100%",
        }}
      >
        {/* 背景網格 */}
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4dff88" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#00e0ff" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#4dff88" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Y軸網格線 */}
        {[0, 10, 20, 30, 40, 50, 60, 70, 80].map((value) => {
          if (value > maxValue) return null;
          const y = padding.top + chartHeight - (value / maxValue) * chartHeight;
          return (
            <g key={value}>
              <line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="1"
              />
              <text
                x={padding.left - 10}
                y={y + 4}
                fill="#a3a7b4"
                fontSize="11"
                textAnchor="end"
              >
                {value}
              </text>
            </g>
          );
        })}

        {/* 折線 */}
        <path
          d={pathData}
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="3"
          filter="url(#glow)"
        />

        {/* 數據點 */}
        {points.map((point, index) => {
          const isHovered = hoveredIndex === index;
          const isSelected = selectedIndex === index;
          const isHighlighted = point.highlight || isHovered || isSelected;
          const pointRadius = isHovered || isSelected ? 10 : point.highlight ? 8 : 5;

          return (
            <g key={index}>
              {/* 擴大的可點擊區域 */}
              <circle
                cx={point.x}
                cy={point.y}
                r={20}
                fill="transparent"
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handlePointClick(index)}
              />
              {/* 數據點圓圈 */}
              <circle
                cx={point.x}
                cy={point.y}
                r={pointRadius}
                fill={isHighlighted ? "#4dff88" : "#00e0ff"}
                stroke={isHighlighted ? "#4dff88" : "#00e0ff"}
                strokeWidth={isHovered || isSelected ? 3 : 2}
                style={{
                  filter: isHighlighted
                    ? `drop-shadow(0 0 ${isHovered || isSelected ? "12px" : "8px"} #4dff88)`
                    : isHovered
                    ? "drop-shadow(0 0 10px #00e0ff)"
                    : "none",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => handlePointClick(index)}
              >
                <title>
                  {point.name}: {point.value} 誤報
                </title>
              </circle>
              {/* 產品名稱標籤 */}
              <text
                x={point.x}
                y={height - padding.bottom + 20}
                fill={isHovered || isSelected ? "#4dff88" : "#a3a7b4"}
                fontSize={isHovered || isSelected ? "11" : "10"}
                fontWeight={isHovered || isSelected ? "600" : "400"}
                textAnchor="middle"
                transform={`rotate(-45 ${point.x} ${height - padding.bottom + 20})`}
                style={{ userSelect: "none", transition: "all 0.2s ease" }}
              >
                {point.name.length > 12 ? point.name.substring(0, 10) + "..." : point.name}
              </text>
              {/* 數值標籤 - 顯示在 hover 或 highlight 時 */}
              {(isHighlighted || isHovered || isSelected) && (
                <g>
                  <rect
                    x={point.x - (point.value >= 10 ? 18 : 15)}
                    y={point.y - 32}
                    width={point.value >= 10 ? 36 : 30}
                    height={20}
                    rx="5"
                    fill="rgba(5, 5, 9, 0.95)"
                    stroke={isHovered || isSelected ? "#4dff88" : "#4dff88"}
                    strokeWidth={isHovered || isSelected ? "2" : "1.5"}
                    style={{
                      filter: `drop-shadow(0 0 ${isHovered || isSelected ? "10px" : "6px"} #4dff88)`,
                      transition: "all 0.2s ease",
                    }}
                  />
                  <text
                    x={point.x}
                    y={point.y - 17}
                    fill="#4dff88"
                    fontSize={isHovered || isSelected ? "12" : "11"}
                    fontWeight="700"
                    textAnchor="middle"
                    style={{ userSelect: "none", transition: "all 0.2s ease" }}
                  >
                    {point.value}
                  </text>
                </g>
              )}
              {/* 工具提示 - 顯示詳細信息 */}
              {isHovered && (
                <g>
                  {/* 工具提示背景 */}
                  <rect
                    x={point.x - 70}
                    y={point.y - 75}
                    width="140"
                    height="55"
                    rx="8"
                    fill="rgba(5, 5, 9, 0.98)"
                    stroke="#4dff88"
                    strokeWidth="2"
                    style={{
                      filter: "drop-shadow(0 4px 12px rgba(77, 255, 136, 0.5))",
                    }}
                  />
                  {/* 工具提示箭頭 */}
                  <polygon
                    points={`${point.x - 8},${point.y - 20} ${point.x + 8},${point.y - 20} ${point.x},${point.y - 10}`}
                    fill="#4dff88"
                    style={{ filter: "drop-shadow(0 2px 4px rgba(77, 255, 136, 0.3))" }}
                  />
                  {/* 產品名稱 */}
                  <text
                    x={point.x}
                    y={point.y - 50}
                    fill="#4dff88"
                    fontSize="12"
                    fontWeight="700"
                    textAnchor="middle"
                    style={{ userSelect: "none" }}
                  >
                    {point.name}
                  </text>
                  {/* 誤報數 */}
                  <text
                    x={point.x}
                    y={point.y - 32}
                    fill="#f5f5f7"
                    fontSize="11"
                    textAnchor="middle"
                    style={{ userSelect: "none" }}
                  >
                    {langData[lang].tooltipScore} {point.value} {langData[lang].tooltipLowerBetter}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Y軸標籤 */}
        <text
          x={-chartHeight / 2}
          y={20}
          fill="#f5f5f7"
          fontSize="13"
          fontWeight="600"
          transform={`rotate(-90 ${20} ${20})`}
        >
          {langData[lang].yAxisLabel}
        </text>

        {/* X軸標籤 */}
        <text
          x={width / 2}
          y={height - 10}
          fill="#f5f5f7"
          fontSize="13"
          fontWeight="600"
          textAnchor="middle"
        >
          {langData[lang].xAxisLabel}
        </text>
      </svg>
    </div>
  );
}

// 禁用静态生成，因为使用了 useSearchParams
export const dynamic = 'force-dynamic';

function FalsePositivesPageContent() {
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
    router.push(`/false-positives?lang=${newLang}`);
  };

  return (
    <div className="page-root">
      <div className="container" style={{ padding: "32px 28px", position: "relative" }}>
        <div className="lang-switcher" style={{ position: "absolute", top: 18, right: 28, zIndex: 10 }}>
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
          <h2 style={{ fontSize: "1.5rem", marginBottom: 16, fontWeight: 600 }}>
            {lang === "zh"
              ? "AV-Comparatives 2025年7-10月真實世界防護測試"
              : "AV-Comparatives Real-World Protection Test July-October 2025"}
          </h2>
          <p style={{ marginBottom: 24, color: "var(--text-muted)", lineHeight: 1.7 }}>
            {lang === "zh" ? "根據" : "According to"}{" "}
            <a
              href="https://www.av-comparatives.org/tests/real-world-protection-test-july-october-2025/"
              target="_blank"
              rel="noopener noreferrer"
              className="feature-link"
            >
              {lang === "zh"
                ? "AV-Comparatives 2025年7-10月真實世界防護測試"
                : "AV-Comparatives Real-World Protection Test July-October 2025"}
            </a>
            {lang === "zh"
              ? "，Kaspersky 在 False Positives（誤報）測試中表現優異。"
              : ", Kaspersky performed excellently in the False Positives test."}
          </p>

          <div style={{ marginBottom: 32 }}>
            <h3 style={{ fontSize: "1.2rem", marginBottom: 12, fontWeight: 600 }}>
              {data.kasperskyResults}
            </h3>
            <div
              style={{
                background: "linear-gradient(217deg, rgba(77, 255, 136, 0.18), rgba(0, 224, 255, 0.16))",
                borderRadius: "12px",
                padding: "20px 24px",
                border: "1px solid rgba(77, 255, 136, 0.3)",
                marginBottom: 24,
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
                <div>
                  <div style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: 4 }}>
                    {lang === "zh" ? "誤報數" : "False Positives"}
                  </div>
                  <div style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--neon-green)" }}>1</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: 4 }}>
                    ({lang === "zh" ? "用戶依賴誤報: 0" : "User-dependent: 0"})
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: 4 }}>
                    {lang === "zh" ? "誤報分數" : "FP Score"}
                  </div>
                  <div style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--neon-cyan)" }}>1</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: 4 }}>
                    ({lang === "zh" ? "越低越好" : "Lower is better"})
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: 4 }}>
                    {lang === "zh" ? "排名" : "Rank"}
                  </div>
                  <div style={{ fontSize: "1.8rem", fontWeight: 700, color: "#ffd666" }}>
                    {lang === "zh" ? "第1名" : "#1"}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: 4 }}>
                    ({lang === "zh" ? "與 VIPRE 並列" : "Tied with VIPRE"})
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: 4 }}>
                    {lang === "zh" ? "認證等級" : "Certification"}
                  </div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--neon-green)" }}>
                    ADVANCED+
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: 4 }}>
                    ({lang === "zh" ? "最高等級" : "Highest level"})
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 32 }}>
            <h3 style={{ fontSize: "1.2rem", marginBottom: 16, fontWeight: 600 }}>
              {data.chartTitle}
            </h3>
            <p style={{ marginBottom: 16, color: "var(--text-muted)", fontSize: "0.95rem" }}>
              {data.chartDescription}
              <span style={{ display: "block", marginTop: 8, fontSize: "0.9rem", opacity: 0.8 }}>
                {data.chartHint}
              </span>
            </p>
            <div
              style={{
                background: "rgba(5, 5, 9, 0.85)",
                borderRadius: "12px",
                padding: "24px",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <LineChart data={chartData} lang={lang} />
            </div>
          </div>

          <div style={{ marginBottom: 32 }}>
            <h3 style={{ fontSize: "1.2rem", marginBottom: 16, fontWeight: 600 }}>
              {data.fullResults}
            </h3>
            <div className="table-container" style={{ padding: 0 }}>
              <table>
                <thead>
                  <tr>
                    <th>{lang === "zh" ? "產品" : "Product"}</th>
                    <th>
                      {lang === "zh"
                        ? "誤報數/用戶依賴誤報(總計)"
                        : "FPs/User-dependent FPs (Sum)"}
                    </th>
                    <th>
                      {lang === "zh" ? "誤報分數 (越低越好)" : "FP Score (Lower is Better)"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ background: "linear-gradient(217deg, rgba(77, 255, 136, 0.18), rgba(0, 224, 255, 0.16))" }}>
                    <td>
                      <strong>Kaspersky, VIPRE</strong>
                    </td>
                    <td>
                      <strong>1 / 0 (1)</strong>
                    </td>
                    <td>
                      <strong>1</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>Total Defense</td>
                    <td>2 / 0 (2)</td>
                    <td>2</td>
                  </tr>
                  <tr>
                    <td>ESET, Microsoft</td>
                    <td>3 / 0 (3)</td>
                    <td>3</td>
                  </tr>
                  <tr>
                    <td>Bitdefender, McAfee</td>
                    <td>4 / 0 (4)</td>
                    <td>4</td>
                  </tr>
                  <tr>
                    <td>TotalAV</td>
                    <td>6 / 0 (6)</td>
                    <td>6</td>
                  </tr>
                  <tr>
                    <td>Avira, F-Secure</td>
                    <td>7 / 0 (7)</td>
                    <td>7</td>
                  </tr>
                  <tr>
                    <td>Avast, AVG, Norton</td>
                    <td>8 / 0 (8)</td>
                    <td>8</td>
                  </tr>
                  <tr style={{ background: "rgba(255, 255, 255, 0.03)" }}>
                    <td>
                      <em>{lang === "zh" ? "平均 (10)" : "Average (10)"}</em>
                    </td>
                    <td>
                      <em>{lang === "zh" ? "平均 10" : "Average 10"}</em>
                    </td>
                    <td></td>
                  </tr>
                  <tr>
                    <td>G Data, Quick Heal</td>
                    <td>11 / 0 (11)</td>
                    <td>11</td>
                  </tr>
                  <tr>
                    <td>Panda</td>
                    <td>16 / 0 (16)</td>
                    <td>16</td>
                  </tr>
                  <tr>
                    <td>K7</td>
                    <td>34 / 0 (34)</td>
                    <td>34</td>
                  </tr>
                  <tr>
                    <td>Malwarebytes</td>
                    <td>42 / 0 (42)</td>
                    <td>42</td>
                  </tr>
                  <tr>
                    <td>Trend Micro</td>
                    <td>75 / 0 (75)</td>
                    <td>75</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div style={{ marginBottom: 32 }}>
            <h3 style={{ fontSize: "1.2rem", marginBottom: 12, fontWeight: 600 }}>
              {data.testInfo}
            </h3>
            <ul style={{ paddingLeft: 24, lineHeight: 1.8, color: "var(--text-light)" }}>
              <li style={{ marginBottom: 8 }}>
                <strong>{data.testPeriod}</strong>
                {lang === "zh" ? "2025年7月 - 10月" : "July - October 2025"}
              </li>
              <li style={{ marginBottom: 8 }}>
                <strong>{data.testCases}</strong>
                {lang === "zh" ? "428個" : "428"}
              </li>
              <li style={{ marginBottom: 8 }}>
                <strong>{data.testPlatform}</strong>Microsoft Windows
              </li>
              <li style={{ marginBottom: 8 }}>
                <strong>{data.testMethod}</strong>
                {lang === "zh"
                  ? "真實世界防護測試，包含所有防護功能（URL 阻擋、檔案下載、檔案掃描、行為防護等）"
                  : "Real-world protection test, including all protection features (URL blocking, file download, file scanning, behavioral protection, etc.)"}
              </li>
              <li style={{ marginBottom: 8 }}>
                <strong>{data.kasperskyPerformance}</strong>
                {lang === "zh" ? (
                  <>
                    在本次測試中僅有 <strong style={{ color: "var(--neon-green)" }}>1個誤報</strong>
                    ，誤報分數為 <strong style={{ color: "var(--neon-cyan)" }}>1</strong>
                    （與 VIPRE 並列第一），顯示產品在區分乾淨檔案和惡意檔案方面具有極高的準確度。
                  </>
                ) : (
                  <>
                    In this test, Kaspersky had only{" "}
                    <strong style={{ color: "var(--neon-green)" }}>1 false positive</strong>, with
                    a false positive score of <strong style={{ color: "var(--neon-cyan)" }}>1</strong>{" "}
                    (tied for first place with VIPRE), demonstrating extremely high accuracy in
                    distinguishing between clean and malicious files.
                  </>
                )}
              </li>
              <li style={{ marginBottom: 8 }}>
                <strong>{data.certification}</strong>
                {lang === "zh" ? (
                  <>
                    Kaspersky 獲得了 <strong style={{ color: "var(--neon-green)" }}>ADVANCED+</strong>{" "}
                    等級認證，這是 AV-Comparatives 頒發的最高等級認證。
                  </>
                ) : (
                  <>
                    Kaspersky received the <strong style={{ color: "var(--neon-green)" }}>ADVANCED+</strong>{" "}
                    certification level, which is the highest certification level awarded by
                    AV-Comparatives.
                  </>
                )}
              </li>
              <li>
                <strong>{data.importance}</strong>
                {lang === "zh"
                  ? "誤報分數越低，表示產品在區分乾淨檔案和惡意檔案方面越準確，能夠減少對正常業務運作的干擾。"
                  : "The lower the false positive score, the more accurate the product is at distinguishing between clean and malicious files, reducing interference with normal business operations."}
              </li>
            </ul>
          </div>

          <div
            style={{
              background: "rgba(5, 5, 9, 0.85)",
              borderRadius: "12px",
              padding: "20px 24px",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              marginTop: 32,
            }}
          >
            <h3 style={{ fontSize: "1.2rem", marginBottom: 12, fontWeight: 600 }}>
              {data.aboutTest}
            </h3>
            <p style={{ lineHeight: 1.7, color: "var(--text-muted)", marginBottom: 12 }}>
              {data.aboutTestDesc1}
            </p>
            <p style={{ lineHeight: 1.7, color: "var(--text-muted)" }}>{data.aboutTestDesc2}</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function FalsePositivesPage() {
  return (
    <Suspense fallback={
      <div className="page-root">
        <div className="container" style={{ padding: "40px", textAlign: "center", color: "#ffffff" }}>
          <div>載入中...</div>
        </div>
      </div>
    }>
      <FalsePositivesPageContent />
    </Suspense>
  );
}

