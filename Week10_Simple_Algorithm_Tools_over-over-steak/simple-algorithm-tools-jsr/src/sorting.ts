/** Sort numbers without mutating the input. */
export function bubbleSort(values: readonly number[]): number[] { const a=[...values]; for(let i=a.length-1;i>0;i--){let changed=false;for(let j=0;j<i;j++)if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];changed=true;}if(!changed)break;}return a; }
/** Selection sort. */
export function selectionSort(values: readonly number[]): number[] {const a=[...values];for(let i=0;i<a.length;i++){let m=i;for(let j=i+1;j<a.length;j++)if(a[j]<a[m])m=j;[a[i],a[m]]=[a[m],a[i]];}return a;}
/** Insertion sort. */
export function insertionSort(values: readonly number[]): number[] {const a=[...values];for(let i=1;i<a.length;i++){const v=a[i];let j=i;while(j>0&&a[j-1]>v){a[j]=a[j-1];j--;}a[j]=v;}return a;}
/** Stable merge sort. */
export function mergeSort(values: readonly number[]): number[] {if(values.length<2)return [...values];const m=values.length>>1,l=mergeSort(values.slice(0,m)),r=mergeSort(values.slice(m));let i=0,j=0;const out:number[]=[];while(i<l.length&&j<r.length)out.push(l[i]<=r[j]?l[i++]:r[j++]);return out.concat(l.slice(i),r.slice(j));}
/** Iterative quick sort. */
export function quickSort(values: readonly number[]): number[] {const a=[...values],s=[[0,a.length-1]];while(s.length){const [l,r]=s.pop()!;if(l>=r)continue;let i=l,j=r;const p=a[(l+r)>>1];while(i<=j){while(a[i]<p)i++;while(a[j]>p)j--;if(i<=j){[a[i],a[j]]=[a[j],a[i]];i++;j--;}}s.push([l,j],[i,r]);}return a;}
