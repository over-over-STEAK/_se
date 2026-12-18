import {quickSort,binarySearch,dijkstra,solveMaze,mazeText,tsp2opt,compareAlgorithms,bubbleSort} from '../mod.ts';
console.log('Sorting:',quickSort([64,25,12,22,11]));
console.log('Search:',binarySearch([10,20,30],20));
console.log('Graph:',dijkstra({A:[['B',5],['C',1]],C:[['B',2]]},'A','B'));
const grid=[[0,0,1],[1,0,0],[0,0,0]];
console.log(mazeText(grid,solveMaze(grid,[0,0],[2,2])));
console.log('TSP:',tsp2opt([[0,0],[1,1],[1,0],[0,1]]));
console.log('Benchmark:',compareAlgorithms({bubble:()=>bubbleSort([3,2,1]),quick:()=>quickSort([3,2,1])}));
