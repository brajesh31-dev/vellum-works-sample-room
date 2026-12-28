import assert from 'node:assert/strict';
class El{constructor(){this.value='';this.textContent='';this.dataset={};this.hidden=false;this.handlers={};this.attrs={};this.children=new Map()}querySelector(k){if(!this.children.has(k))this.children.set(k,new El());return this.children.get(k)}addEventListener(k,v){this.handlers[k]=v}fire(k,e={}){this.handlers[k]?.(e)}setAttribute(k,v){this.attrs[k]=v}getAttribute(k){return this.attrs[k]??null}focus(){}}
const nodes=new Map(),get=k=>{if(!nodes.has(k))nodes.set(k,new El());return nodes.get(k)};
globalThis.location={search:'?paper=slate'};globalThis.document={querySelector:get,addEventListener(){}};
await import('../src/app.mjs');const a=get('[data-slot="a"]'),b=get('[data-slot="b"]');
const read=el=>el.querySelector('[data-summary]').textContent;
assert.equal(read(a),'Slate / Portrait folio / Carbon');assert.equal(read(b),'Dune / Landscape folio / Cobalt');
function input(el,key,value){const control=el.querySelector('[data-'+key+']');control.value=value;control.fire('input')}
input(a,'format','square');input(a,'ink','ivory');assert.equal(read(a),'Slate / Square study / Ivory');assert.equal(read(b),'Dune / Landscape folio / Cobalt');assert.deepEqual(a.querySelector('[data-preview]').dataset,{paper:'slate',format:'square',ink:'ivory'});assert.match(a.querySelector('[data-note]').textContent,/Higher simulated/);
get('[data-copy]').fire('click');assert.equal(read(a),read(b));assert.match(get('[data-difference]').textContent,/All three/);input(b,'format','landscape');assert.match(get('[data-difference]').textContent,/1 of 3/);get('[data-swap]').fire('click');assert.equal(read(a),'Slate / Landscape folio / Ivory');assert.equal(read(b),'Slate / Square study / Ivory');get('[data-reset]').fire('click');assert.equal(read(a),'Chalk / Portrait folio / Carbon');assert.equal(read(b),'Dune / Landscape folio / Cobalt');
console.log('PASS actual app synthetic DOM: query initialization, independent slot values, preview datasets, simulated contrast, copy/swap/reset.');
