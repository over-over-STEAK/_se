# 第 13 週習題：用 AI 和 Minilib 學習 Lean 數學證明

## 我看懂了 Lean 在證明什麼？

我選的是 Minilib 的 `Minilib.and_comm`，也就是命題邏輯中「且」的交換律。給定任意兩個命題 `P` 和 `Q`，Lean 要證明 `P ∧ Q ↔ Q ∧ P`。例如，把 `P` 想成「已完成作業」、把 `Q` 想成「已上傳檔案」，把兩個條件的順序對調後，仍然需要同一組證據。這個定理描述的是兩個合取命題在邏輯上等價。

Minilib 原始碼用兩個匿名函數一起建立雙向證明。我在 [Week13.lean](Week13.lean) 裡用 `constructor`、`intro`、`exact` 展開同一個證明，好讓每一步的目標可以在 Lean Infoview 裡看見。

| 證明步驟 | 手上有的證據 | 目前要完成的目標 |
|---|---|---|
| `constructor` | 任意命題 `P Q : Prop` | 產生 `P ∧ Q → Q ∧ P` 和 `Q ∧ P → P ∧ Q` 兩個子目標 |
| 正向的 `intro h` | `h : P ∧ Q`，所以 `h.left : P`、`h.right : Q` | `Q ∧ P` |
| 正向的 `exact ⟨h.right, h.left⟩` | 先交出 `Q` 的證明，再交出 `P` 的證明 | 完成 `Q ∧ P` |
| 反向的 `intro h` | `h : Q ∧ P`，所以 `h.left : Q`、`h.right : P` | `P ∧ Q` |
| 反向的 `exact ⟨h.right, h.left⟩` | 先交出 `P` 的證明，再交出 `Q` 的證明 | 完成 `P ∧ Q` |

我在讀這個證明時特別注意到，兩行 `exact ⟨h.right, h.left⟩` 長得一樣，但兩個分支裡的 `h` 各自有不同型別。`h.left` 和 `h.right` 取得的是**各自分支中**合取命題的左、右兩份證明。

## 為什麼這樣就算證明完畢？

要得到 `P ∧ Q ↔ Q ∧ P`，Lean 需要兩個方向的證明。每次執行 `intro h`，就是假設該方向的前件有一份證明，接著必須產生後件的證明。由於 `∧` 的證明要同時提供左、右兩邊的證據，`⟨h.right, h.left⟩` 正好按照目標要求的順序把證據組起來。

當兩個方向都交出正確型別的證明，tactic 產生的完整證明項就能交給 Lean 核心檢查。這正是「命題即型別、證明即項」的意思。檔案也直接引用 `Minilib.and_comm` 證明同一個命題，並用 `#print axioms` 查看兩份證明的公理依賴。

可以做一個小實驗：把正向分支的 `⟨h.right, h.left⟩` 改成 `⟨h.left, h.right⟩`。此時它會先交出 `P` 的證明，可是目標 `Q ∧ P` 的第一份證據必須是 `Q`，所以 Lean 會回報型別不符。這可以幫助理解 Lean 在檢查什麼。

## AI 協助與核對

我用 ChatGPT 拆解 Minilib 的原始證明，釐清兩個方向裡 `h` 的型別，並協助整理成逐步版。核對時可以把游標放在兩個 `exact` 前，對照 Infoview 中的假設和目標。若單獨看其中一行，容易漏掉這兩行處在不同的證明分支。

## 如何執行

1. 安裝 Lean 4，下載或 clone [lean-minilib](https://github.com/ccc-lean/lean-minilib/)，並使用專案 `lean-toolchain` 指定的版本。
2. 解壓縮後，把 `Week13.lean` 複製到 `lean-minilib` 專案根目錄，與 `lakefile.toml` 放在同一層。
3. 在專案根目錄執行：

   ```bash
   lake build +Minilib.Logic
   lake env lean Week13.lean
   ```

   第二行會檢查兩份證明並列出公理依賴。也可以用 VS Code 開啟整個 `lean-minilib` 資料夾，在 Infoview 觀察每一步。

## 實際驗證結果

使用 Lean 4.36.0 和 Minilib commit `39d265d` 執行上述指令，兩個定理都通過檢查。Lean 回報兩份證明都沒有公理依賴。

```text
'Week13.andCommStepByStep' does not depend on any axioms
'Week13.andCommUsingMinilib' does not depend on any axioms
```

我也在另一份暫存檔裡故意寫反正向分支的證據順序。如預期，Lean 在 `h.left` 的位置回報 `Application type mismatch`，因為收到的是 `P`，當時需要的是 `Q`。

## 參考資料

- [第 13 週習題 #21](https://github.com/ccc115a/_se/issues/21)
- [Minilib 原始碼：Minilib.and_comm](https://github.com/ccc-lean/lean-minilib/blob/main/Minilib/Logic.lean)
- [《用 Lean 學 AI 數學證明》](https://cccbook.github.io/cccbook2026/%E9%9B%BB%E8%85%A6/%E6%95%B8%E5%AD%B8/%E7%94%A8Lean%E5%AD%B8AI%E6%95%B8%E5%AD%B8%E8%AD%89%E6%98%8E/)，第 3.3、4.2、9.4 節。
