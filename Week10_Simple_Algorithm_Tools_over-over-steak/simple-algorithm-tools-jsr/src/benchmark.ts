/** Median synchronous execution time in seconds. */
export function measureTime(fn:()=>unknown,repeats=5):number{if(!Number.isInteger(repeats)||repeats<1)throw new RangeError('Invalid repeats');const a:number[]=[];for(let i=0;i<repeats;i++){const t=performance.now();fn();a.push((performance.now()-t)/1000);}a.sort((x,y)=>x-y);const m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2;}
/** Signed heap usage delta in bytes, not peak allocation; null if unsupported. Supply a runtime heap sampler. */
export function measureMemory(fn:()=>unknown,heapUsed?:()=>number):number|null{if(!heapUsed){fn();return null;}const before=heapUsed();fn();return heapUsed()-before;}
/** Timing and optional heap delta. */
export interface BenchmarkResult {seconds:number;heapDeltaBytes:number|null;}
/** Compare synchronous algorithms. */
export function compareAlgorithms(functions:Readonly<Record<string,()=>unknown>>,repeats=5,heapUsed?:()=>number):Record<string,BenchmarkResult>{return Object.fromEntries(Object.entries(functions).map(([name,fn])=>[name,{seconds:measureTime(fn,repeats),heapDeltaBytes:measureMemory(fn,heapUsed)}]));}
