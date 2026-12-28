export const PAPERS=Object.freeze({chalk:{name:'Chalk',rgb:[232,228,216]},dune:{name:'Dune',rgb:[200,167,121]},slate:{name:'Slate',rgb:[88,104,115]}});
export const FORMATS=Object.freeze({portrait:'Portrait folio',square:'Square study',landscape:'Landscape folio'});
export const INKS=Object.freeze({carbon:{name:'Carbon',rgb:[23,26,32]},cobalt:{name:'Cobalt',rgb:[24,75,231]},ivory:{name:'Ivory',rgb:[255,243,215]}});
export const DEFAULT_A=Object.freeze({paper:'chalk',format:'portrait',ink:'carbon'});
export const DEFAULT_B=Object.freeze({paper:'dune',format:'landscape',ink:'cobalt'});
export function normalize(input,fallback=DEFAULT_A){const v=input&&typeof input==='object'?input:{};return {paper:Object.hasOwn(PAPERS,v.paper)?v.paper:fallback.paper,format:Object.hasOwn(FORMATS,v.format)?v.format:fallback.format,ink:Object.hasOwn(INKS,v.ink)?v.ink:fallback.ink}}
function luminance(rgb){return rgb.map(v=>{const n=v/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0)}
export function contrast(input){const v=normalize(input),a=luminance(PAPERS[v.paper].rgb),b=luminance(INKS[v.ink].rgb);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
export function describe(input){const v=normalize(input);return PAPERS[v.paper].name+' / '+FORMATS[v.format]+' / '+INKS[v.ink].name}
export function differences(a,b){a=normalize(a);b=normalize(b,DEFAULT_B);return ['paper','format','ink'].filter(k=>a[k]!==b[k])}
