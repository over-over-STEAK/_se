/** First matching index, or -1. */
export function linearSearch<T>(a: readonly T[],target:T):number{return a.indexOf(target);}
/** First matching index in ascending sorted numbers, or -1. */
export function binarySearch(a:readonly number[],target:number):number{let l=0,r=a.length;while(l<r){const m=(l+r)>>1;if(a[m]<target)l=m+1;else r=m;}return a[l]===target?l:-1;}
/** Adjacency list. */
export type Graph=Readonly<Record<string,readonly string[]>>;
/** Depth-first traversal. */
export function dfs(g:Graph,start:string):string[]{const seen=new Set<string>(),out:string[]=[],s=[start];while(s.length){const n=s.pop()!;if(seen.has(n))continue;seen.add(n);out.push(n);s.push(...[...(g[n]??[])].reverse());}return out;}
/** Breadth-first traversal. */
export function bfs(g:Graph,start:string):string[]{const seen=new Set([start]),q=[start];for(let i=0;i<q.length;i++)for(const v of g[q[i]]??[])if(!seen.has(v)){seen.add(v);q.push(v);}return q;}
