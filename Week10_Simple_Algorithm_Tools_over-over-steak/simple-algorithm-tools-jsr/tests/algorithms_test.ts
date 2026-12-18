import * as a from '../mod.ts';
declare const Deno: {test(name:string,fn:()=>void):void};
function eq(actual:unknown,expected:unknown):void{if(JSON.stringify(actual)!==JSON.stringify(expected))throw new Error(`${JSON.stringify(actual)} != ${JSON.stringify(expected)}`);}
for(const sort of [a.bubbleSort,a.selectionSort,a.insertionSort,a.mergeSort,a.quickSort])for(const input of [[],[1],[3,2,1],[2,2,1],[-3,5,0],[1,2,3]])Deno.test(`${sort.name} ${JSON.stringify(input)}`,()=>{const copy=[...input];eq(sort(input),[...copy].sort((x,y)=>x-y));eq(input,copy);});
Deno.test('linear',()=>eq(a.linearSearch([1,2],2),1));
Deno.test('linear absent',()=>eq(a.linearSearch([],2),-1));
Deno.test('binary duplicates',()=>eq(a.binarySearch([1,2,2,3],2),1));
Deno.test('binary absent',()=>eq(a.binarySearch([1,3],2),-1));
const g={A:['B','C'],B:['D'],C:['D'],D:['A']};
Deno.test('dfs',()=>eq(a.dfs(g,'A'),['A','B','D','C']));
Deno.test('bfs',()=>eq(a.bfs(g,'A'),['A','B','C','D']));
const w={A:[['B',5],['C',1]],C:[['B',2]]} as const;
for(const fn of [a.astar,a.dijkstra,a.bellmanFord]){Deno.test(fn.name,()=>eq(fn(w,'A','B'),[3,['A','C','B']]));Deno.test(fn.name+' unreachable',()=>{const r=fn(w,'B','A');if(r[0]!==Infinity)throw Error('distance');eq(r[1],[]);});}
Deno.test('maze',()=>eq(a.solveMaze([[0,0],[1,0]],[0,0],[1,1]),[[0,0],[0,1],[1,1]]));
Deno.test('blocked',()=>eq(a.solveMaze([[1]],[0,0],[0,0]),[]));
Deno.test('knapsack',()=>eq(a.greedyKnapsack([[10,60],[20,100],[30,120]],50)[0],240));
Deno.test('hill',()=>eq(a.hillClimbing(x=>x*x,5,x=>[x-1,x+1]),[0,0]));
Deno.test('annealing',()=>eq(a.simulatedAnnealing(x=>x*x,5,x=>[x-1],5,10,.99,()=>0),[0,0]));
Deno.test('tsp',()=>eq(a.tsp2opt([[0,0],[1,1],[1,0],[0,1]])[1],4));
Deno.test('time',()=>{if(a.measureTime(()=>1)<0)throw Error('time');});
Deno.test('memory',()=>{let n=0;eq(a.measureMemory(()=>{n=10;},()=>n),10);});
Deno.test('compare',()=>eq(a.compareAlgorithms({x:()=>1}).x.heapDeltaBytes,null));
Deno.test('text',()=>eq(a.mazeText([[0,0],[1,0]],[[0,0],[0,1],[1,1]]),'S*\n#E'));
