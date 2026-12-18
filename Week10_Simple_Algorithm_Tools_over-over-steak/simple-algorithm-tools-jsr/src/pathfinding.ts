/** Weighted adjacency list. */
export type WeightedGraph=Readonly<Record<string,readonly (readonly [string,number])[]>>;
/** Distance and ordered path; Infinity means unreachable. */
export type PathResult=[number,string[]];
function edges(g:WeightedGraph,positive:boolean):[string,string,number][]{const e:[string,string,number][]=[];for(const [u,vs] of Object.entries(g))for(const [v,w] of vs){if(!Number.isFinite(w)||(positive&&w<0))throw new RangeError('Invalid weight');e.push([u,v,w]);}return e;}
function result(d:Map<string,number>,p:Map<string,string>,s:string,t:string):PathResult{if(!d.has(t)||d.get(t)===Infinity)return [Infinity,[]];const a=[t];while(a[a.length-1]!==s)a.push(p.get(a[a.length-1])!);return [d.get(t)!,a.reverse()];}
/** A* with an admissible heuristic that is zero at the goal. */
export function astar(g:WeightedGraph,s:string,t:string,h:(a:string,b:string)=>number=()=>0):PathResult{edges(g,true);const d=new Map([[s,0]]),p=new Map<string,string>(),q:[string,number,number][]=[[s,0,h(s,t)]];while(q.length){q.sort((a,b)=>b[2]-a[2]);const [u,c]=q.pop()!;if(c!==d.get(u))continue;if(u===t)return result(d,p,s,t);for(const [v,w] of g[u]??[]){const n=c+w;if(n<(d.get(v)??Infinity)){d.set(v,n);p.set(v,u);q.push([v,n,n+h(v,t)]);}}}return [Infinity,[]];}
/** Shortest path for nonnegative weights. */
export function dijkstra(g:WeightedGraph,s:string,t:string):PathResult{return astar(g,s,t);}
/** Shortest path with negative edges; rejects reachable negative cycles. */
export function bellmanFord(g:WeightedGraph,s:string,t:string):PathResult{const e=edges(g,false),nodes=new Set([s,t,...Object.keys(g),...e.map(x=>x[1])]),d=new Map<string,number>([[s,0]]),p=new Map<string,string>();for(let i=1;i<nodes.size;i++){let changed=false;for(const [u,v,w] of e){const n=(d.get(u)??Infinity)+w;if(n<(d.get(v)??Infinity)){d.set(v,n);p.set(v,u);changed=true;}}if(!changed)break;}if(e.some(([u,v,w])=>(d.get(u)??Infinity)+w<(d.get(v)??Infinity)))throw new Error('Reachable negative cycle');return result(d,p,s,t);}
/** Grid coordinate: row, column. */
export type Point=readonly [number,number];
/** Shortest four-direction path through zero-valued cells. */
export function solveMaze(grid:readonly (readonly number[])[],s:Point,t:Point):Point[]{if(!grid.length||!grid[0].length||grid.some(r=>r.length!==grid[0].length))throw new Error('Rectangular grid required');const valid=([r,c]:Point)=>grid[r]?.[c]===0;if(!valid(s)||!valid(t))return [];const q:Point[]=[s],p=new Map<string,Point>(),seen=new Set([s.join(',')]);for(let i=0;i<q.length;i++){const u=q[i];if(u.join(',')===t.join(',')){const out=[u];while(out[out.length-1].join(',')!==s.join(','))out.push(p.get(out[out.length-1].join(','))!);return out.reverse();}const [r,c]=u;for(const v of [[r+1,c],[r-1,c],[r,c+1],[r,c-1]] as Point[]){const k=v.join(',');if(valid(v)&&!seen.has(k)){seen.add(k);p.set(k,u);q.push(v);}}}return [];}
