# 第12週：從 LLM API 到 AI Agent

## From LLM API to Autonomous AI Agent — UAV Engineering Agent

## 一、作業目標

本專案以老師 Issue #20 的「對話 → 實作 → 對話 → 整理教材」為學習方式，從基本模型呼叫開始，逐步加入上下文、工具、知識檢索、記憶、規劃、反思與角色分工。最後以無人機知識查詢作為應用案例，而不是直接控制無人機。

核心迴圈由 Python 標準函式庫實作，不依賴完整 Agent 框架；Gradio 僅作為展示介面。

> 預設為離線 Mock LLM：規則式的可重現教學替身，不是真實模型推論。真實 API 模式需自行設定可用模型與金鑰。

## 二、架構

```mermaid
flowchart TD
 U[使用者目標] --> C[組裝 messages 與工具定義]
 C --> M[Mock 或 LLM API]
 M --> D{有工具呼叫?}
 D -->|否| F[回傳答案]
 D -->|是| V[驗證名稱與參數]
 V --> T[執行白名單工具]
 T --> O[保存結果與 trace]
 O --> G{步數或重複動作限制?}
 G -->|否| C
 G -->|是| S[停止並回報部分成果]
```

LLM 本身產生文字或結構化工具請求；Python 應用程式才是真正執行工具、管理上下文與控制迴圈的部分。將 tool 結果與對應的 tool_call_id 加回歷史，下一輪模型才能利用結果。

## 三、程式實驗

| 檔案 | 學習重點 | 執行觀察 |
|---|---|---|
| 01_llm_api.py | 模型呼叫抽象 | 傳送 user message |
| 02_chatbot.py | 多輪對話 | 回覆名字 AgentStudent |
| 03_structured_output.py | JSON 解析 | 驗證 topic/level 欄位 |
| 04_tool_calling.py | 函式呼叫 | 8 × 7 = 56 |
| 05_tool_loop.py | 工具結果回填 | 正常計算、除零、步數限制 |
| 06_memory.py | JSON 持久化 | 重新載入記憶 |
| 07_rag.py | 字詞重疊檢索 | GPS、光流文件與來源 |
| 08_react_agent.py | 行動回饋 | trace 呈現工具與結果 |
| 09_planning.py | 任務規劃 | 產生三步清單 |
| 10_reflection.py | 檢查與修正 | 比較原回答、評估與修正版 |
| 11_multi_agent.py | 角色分工 | Planner、Worker、Reviewer |
| 12_complete_agent.py | 整合與 CLI | 任務、答案及執行紀錄 |

core.py 放共享元件；mock_llm.py 提供 MockLLM 入口；test_agent.py 驗證工具、迴圈、記憶等。

## 四、執行方式（Windows PowerShell）

安裝 Python 3.10 以上，解壓縮後進入 12 資料夾：

```powershell
cd 12
python --version
$env:LLM_MODE="mock"
python 01_llm_api.py
python 02_chatbot.py
python 05_tool_loop.py
python 12_complete_agent.py "查詢 Pixhawk GPS 與光流知識"
python -m unittest -v
```

以上離線程式不需額外套件或金鑰。

### Gradio 展示

```powershell
python -m pip install -r requirements.txt
python app.py
```

打開終端列出的本機網址；輸入任務、設定步數，按「執行 Agent」。可看到最終答案及 JSON trace。預設不建立公開分享網址。

### 真實 API 模式（選擇性）

使用支援 Chat Completions 和工具呼叫的模型，從你的供應商帳戶取得實際可用模型 ID。

```powershell
$env:LLM_MODE="api"
$env:LLM_API_KEY="你的金鑰"
$env:LLM_MODEL="你的可用模型 ID"
$env:LLM_API_URL="https://api.groq.com/openai/v1/chat/completions"
python 01_llm_api.py
python 12_complete_agent.py "計算 8*7"
```

在 macOS/Linux 使用 export VAR=value。程式直接讀取環境變數，並不自動讀取 .env.example。切回 mock 再執行離線測試。不要提交金鑰、截圖中的金鑰或私有資料。端點與模型支援可能變動；本次沒有使用真實金鑰驗證遠端 API。

## 五、測試與可重現成果

所有 12 組腳本在 Python 3.12 的離線模式實際執行；原始輸出位於 results/execution_log.txt。自動化測試位於 results/test_log.txt，共 17 項。

| 測試 | 預期 |
|---|---|
| (8+2)*7 | 70 |
| 1/0 | 工具錯誤，不執行任意程式 |
| 非白名單工具 | 拒絕 |
| 錯誤 JSON、錯誤參數 | 結構化錯誤 |
| 一般知識問題 | 直接回答 |
| max_steps=1 | max_steps |
| 反覆相同工具 | repeated_action |
| 記憶重新讀取 | 保留原名字 |
| GPS/光流檢索 | 回傳來源 |
| 角色分工 | planner/worker/reviewer 結果 |
| 介面 callback | 回覆及 JSON trace |

請自行執行並將真實終端與瀏覽器畫面截圖放入 images，作為個人操作證據；不提供偽造截圖。

## 六、學習分析

* API 是模型與程式的邊界，並不是 Agent 的全部。
* 記憶是程式保存並重送對話，不代表模型權重更新。
* Function Calling 只會提出結構化請求，執行權屬於宿主程式。
* RAG 讓回答可參考本地文件；檢索結果不一定完整或正確。
* Agent 迴圈使用回饋判斷後續動作，必須有停止機制。
* 規劃、反思與分工是教學原型。Mock 是規則輸出，並無自主推理能力；角色共用同一個模型，不是多個獨立部署服務。
* 系統只允許計算和讀取本地知識，沒有飛控操作。

## 七、學習循環與限制

conversations/ 包含此專案開始時的對話摘要及可自行追問的問題；book/ 包含十章原創學習整理。實驗曾修正 Mock 將「我叫什麼名字？」誤認為姓名的問題，改為只接受不含疑問詞的名稱宣告。這說明測試應驗證具體語意，而非只確認程式沒有崩潰。

本原型採簡易字詞重疊檢索、有限工具白名單與步數/重複動作限制；沒有向量資料庫、成本追蹤、真正長期語意記憑或生產環境治理。工具結果只供參考，不能作為執行指令。實際 Gradio 安裝/測試情況請見 results。

## 八、課程參考

* [Issue #20](https://github.com/ccc115a/_se/issues/20)
* [從 LLM 到 Agent](https://github.com/cccbook/cccbook2026/tree/main/電腦/軟體工程/從LLM到Agent)：第1–9章、第10–11章
* [線上書籍](https://cccbook.github.io/cccbook2026/電腦/軟體工程/從LLM到Agent/)
* [PX4 文件入口](https://docs.px4.io/main/en/)

### 本次 Gradio 檢驗

Gradio 6.34.0 已成功啟動本機服務，並透過 gradio_client 真實呼叫 HTTP API：輸入 3+4，取得結果 7 和 completed 狀態。詳見 results/gradio_test.txt。此環境的 Chromium 執行檔不完整，未能取得瀏覽器截圖；請在自己的電腦操作後補入 images/。
