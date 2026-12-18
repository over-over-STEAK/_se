# Simple Algorithm Tools

## 輕量、模組化的 TypeScript 演算法工具套件

Simple Algorithm Tools 整合常用排序、搜尋、圖形路徑規劃、最佳化與效能分析演算法，提供統一的函式介面。適合演算法學習、程式設計練習，以及需要基礎演算法元件的 TypeScript 專案。

- 20 項核心演算法與分析函式
- 額外提供迷宮文字視覺化功能
- TypeScript 型別支援
- 無第三方執行期依賴
- MIT 開源授權

[JSR 套件頁面](https://jsr.io/@over-over-steak/simple-algorithm-tools)

## 安裝與使用

在 Deno 專案中安裝：

```bash
deno add jsr:@over-over-steak/simple-algorithm-tools
```

也可以直接透過 JSR 引用函式，不需要下載整個原始碼專案。

```ts
import { quickSort, binarySearch } from "jsr:@over-over-steak/simple-algorithm-tools";

const numbers = [64, 25, 12, 22, 11];
const sorted = quickSort(numbers);

console.log(sorted);                    // [11, 12, 22, 25, 64]
console.log(binarySearch(sorted, 22));   // 2
console.log(numbers);                   // [64, 25, 12, 22, 11]
```

將範例儲存為 `main.ts` 後執行：

```bash
deno run main.ts
```

## 功能與 API

| 類別 | 函式 | 說明 |
| --- | --- | --- |
| 排序 | `bubbleSort` | 氣泡排序 |
| 排序 | `selectionSort` | 選擇排序 |
| 排序 | `insertionSort` | 插入排序 |
| 排序 | `mergeSort` | 合併排序 |
| 排序 | `quickSort` | 快速排序 |
| 搜尋 | `linearSearch` | 線性搜尋 |
| 搜尋 | `binarySearch` | 二元搜尋 |
| 搜尋 | `dfs` | 深度優先搜尋 |
| 搜尋 | `bfs` | 廣度優先搜尋 |
| 路徑 | `astar` | A* 最短路徑搜尋 |
| 路徑 | `dijkstra` | 非負權重最短路徑 |
| 路徑 | `bellmanFord` | 可處理負權重的最短路徑 |
| 路徑 | `solveMaze` | 四方向迷宮求解 |
| 最佳化 | `greedyKnapsack` | 分數背包問題 |
| 最佳化 | `hillClimbing` | 爬山法 |
| 最佳化 | `simulatedAnnealing` | 模擬退火 |
| 最佳化 | `tsp2opt` | TSP 路線改善 |
| 效能 | `measureTime` | 測量同步函式執行時間 |
| 效能 | `measureMemory` | 估算堆積記憶體前後差值 |
| 效能 | `compareAlgorithms` | 比較演算法效能 |

另提供 `mazeText`，將迷宮與路徑轉換為可讀的文字。

## 使用範例

### 1. 排序與搜尋

```ts
import { mergeSort, binarySearch } from "jsr:@over-over-steak/simple-algorithm-tools";

const sorted = mergeSort([8, 3, 1, 9, 5]);
console.log(sorted);                  // [1, 3, 5, 8, 9]
console.log(binarySearch(sorted, 5));  // 2
```

### 2. 圖形遍歷

```ts
import { bfs, dfs } from "jsr:@over-over-steak/simple-algorithm-tools";

const graph = {
  A: ["B", "C"],
  B: ["D"],
  C: ["D"],
  D: [],
};

console.log(bfs(graph, "A")); // ["A", "B", "C", "D"]
console.log(dfs(graph, "A")); // ["A", "B", "D", "C"]
```

### 3. 最短路徑

```ts
import { dijkstra, type WeightedGraph } from "jsr:@over-over-steak/simple-algorithm-tools";

const graph: WeightedGraph = {
  A: [["B", 5], ["C", 1]],
  C: [["B", 2]],
};

const [distance, path] = dijkstra(graph, "A", "B");
console.log(distance); // 3
console.log(path);     // ["A", "C", "B"]
```

### 4. 迷宮求解與文字展示

```ts
import { solveMaze, mazeText } from "jsr:@over-over-steak/simple-algorithm-tools";

const maze = [
  [0, 0],
  [1, 0],
];

const path = solveMaze(maze, [0, 0], [1, 1]);
console.log(path); // [[0, 0], [0, 1], [1, 1]]
console.log(mazeText(maze, path));
```

輸出：

```text
S*
#E
```

### 5. 效能分析

```ts
import { compareAlgorithms, bubbleSort, quickSort } from "jsr:@over-over-steak/simple-algorithm-tools";

const data = [42, 7, 18, 2, 91, 3];

console.log(compareAlgorithms({
  bubble: () => bubbleSort(data),
  quick: () => quickSort(data),
}));
```

執行時間以秒表示，實際結果會因資料及執行環境而異。

### API 使用注意事項

- 排序函式不修改原始陣列；二元搜尋要求輸入已依升冪排序。
- 圖形節點採字串；加權圖以 `[目的節點, 權重]` 表示邊。
- Dijkstra 與 `A*` 使用非負權重；`A*` 的啟發函式必須符合可採納條件，且在目標為零。
- Bellman-Ford 支援負權重，但會拒絕可達的負權重循環。不可達路徑回傳 `[Infinity, []]`。
- 迷宮必須為矩形，0 代表可通行、1 代表障礙，僅允許四方向移動。
- 分數背包允許分割物品，並非 0/1 背包；爬山法、模擬退火及 2-opt 不保證全域最佳解。
- 效能分析適用於同步函式；記憶體分析需提供 heap sampler，測量前後差值，而非尖峰記憶體。未提供時相關欄位為 null。

## 授權

本專案採用 MIT License，詳細內容請參閱 LICENSE。
