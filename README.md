# Kaspersky Endpoint Security Comparison 2026

端點安全比較網站 - Kaspersky vs AsiaInfo Security vs Leagsoft

## 功能特點

- 🌐 多語言支持（英文/繁體中文）
- 📊 視覺化對比圖表
- 🔍 詳細功能比較
- 📱 響應式設計
- 🎨 現代化 UI 設計（霓虹風格）

## 技術棧

- **框架**: Next.js 14.1.0
- **語言**: TypeScript
- **樣式**: CSS Modules
- **部署**: Vercel

## 本地開發

```bash
# 安裝依賴
npm install

# 啟動開發服務器
npm run dev

# 構建生產版本
npm run build

# 啟動生產服務器
npm start
```

## 部署到 Vercel

1. 將代碼推送到 Git 倉庫（GitHub/GitLab/Bitbucket）
2. 在 [Vercel](https://vercel.com) 導入項目
3. Vercel 會自動檢測 Next.js 並配置構建設置
4. 點擊部署即可

### 部署前檢查清單

- [ ] 確保所有圖片文件都在 `public` 目錄中
- [ ] 運行 `npm run build` 確保構建成功
- [ ] 檢查所有頁面鏈接是否正確
- [ ] 確認語言切換功能正常

## 項目結構

```
├── app/
│   ├── page.tsx              # 主頁面
│   ├── layout.tsx            # 根布局
│   ├── globals.css           # 全局樣式
│   ├── variety-of-functions/ # 功能種類頁面
│   ├── false-positives/      # 誤報率頁面
│   ├── data-leak-ransomware/ # 防洩漏頁面
│   ├── transparency/         # 透明度頁面
│   └── ai-model-security/    # AI 模型安全頁面
├── public/                   # 靜態資源
└── package.json
```

## 環境要求

- Node.js 18+ 
- npm 或 yarn

## 許可證

Private

