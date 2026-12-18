import type { Point } from './pathfinding.ts';
/** Render a maze and its path as ASCII. */
export function mazeText(grid:readonly (readonly number[])[],path:readonly Point[]=[]):string{const keys=path.map(p=>p.join(',')),marked=new Set(keys);return grid.map((row,r)=>row.map((v,c)=>{const k=`${r},${c}`;return k===keys[0]?'S':k===keys[keys.length-1]?'E':marked.has(k)?'*':v?'#':'.';}).join('')).join('\n');}
