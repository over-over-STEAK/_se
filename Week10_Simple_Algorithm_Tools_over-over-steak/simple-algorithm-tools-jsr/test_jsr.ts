// Run only AFTER v1.0.0 is published to the new scope.
// @ts-ignore JSR imports are resolved by Deno when the file is run.
import { quickSort, binarySearch, dijkstra } from "jsr:@over-over-steak/simple-algorithm-tools@1.0.0";

const original = [64, 25, 12, 22, 11];
const sorted = quickSort(original);
console.log("原始資料：", original);
console.log("排序結果：", sorted);
if (JSON.stringify(sorted) !== JSON.stringify([11,12,22,25,64])) throw Error("排序失敗");
if (binarySearch(sorted, 22) !== 2) throw Error("搜尋失敗");
const result = dijkstra({A:[["B",5],["C",1]], C:[["B",2]]}, "A", "B");
console.log("最短路徑：", result);
if (JSON.stringify(result) !== JSON.stringify([3,["A","C","B"]])) throw Error("路徑測試失敗");
console.log("JSR 公開套件引用成功！");
