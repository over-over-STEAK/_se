# 第10週：公開套件開發與發布

## 專案資訊

- 名稱：Simple Algorithm Tools
- 套件：@over-over-steak/simple-algorithm-tools
- 版本：1.0.0
- 語言：TypeScript，使用 Deno
- 平台：JSR
- 預計正式網址：<https://jsr.io/@over-over-steak/simple-algorithm-tools@1.0.0>
- 授權：MIT

## 動機與功能

將演算法課程中的排序、搜尋、路徑規劃、最佳化及效能測量組成可重複利用的套件。20 項核心函式及迷宮文字展示透過 mod.ts 匯出；deno.json 設定版本與發布範圍。index.html 是獨立排序展示。

## 實際驗證

本次保留原始 TypeScript 實作並更新新 Scope。Node 相容測試結果見 TEST_RESULTS.txt；Deno 原生測試與公開套件發布需要在本人電腦完成。

## 發布步驟

1. 確認 JSR 中已建立 over-over-steak scope 和 simple-algorithm-tools。
2. 在本資料夾執行 deno check mod.ts、deno test tests/、deno task demo。
3. 執行 deno publish --dry-run。
4. 執行 deno publish 並依提示授權。
5. 執行 deno run test_jsr.ts，驗證公開套件。
6. 補上 images/ 的真實截圖與 GitHub 連結。

## 成果證明（完成操作後補上）

- JSR 正式頁面：待驗證
- GitHub 原始碼：待上傳
- Deno 原生測試：待執行
- 新 Scope 公開套件引用：待執行

## 學習重點

正確的模組介面、版本、授權與可重現測試是公開套件的重要組成。只有成功發布並透過套件識別符獨立引用後，才能證明其他使用者可正常使用公開套件。
