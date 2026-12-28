import {DEFAULT_A,DEFAULT_B,normalize,contrast,describe,differences} from './model.mjs';
const $=s=>document.querySelector(s);
const menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 const params=new URLSearchParams(location.search),paper=params.get('paper');
 let a=normalize({...DEFAULT_A,paper}),b={...DEFAULT_B};
 const fields=['paper','format','ink'];
 const slot=id=>document.querySelector('[data-slot="'+id+'"]');
 function renderSlot(id,value){
  const el=slot(id),preview=el.querySelector('[data-preview]');for(const key of fields){el.querySelector('select[data-'+key+']').value=value[key];preview.dataset[key]=value[key]}
  el.querySelector('[data-summary]').textContent=describe(value);
  const ratio=contrast(value);el.querySelector('[data-ratio]').textContent=ratio.toFixed(2)+':1';el.querySelector('[data-note]').textContent=ratio>=4.5?'Higher simulated contrast for normal-size marks.':'Lower simulated contrast; keep marks decorative rather than reading text.';
 }
 function render(){renderSlot('a',a);renderSlot('b',b);const changed=differences(a,b);$('[data-difference]').textContent=changed.length?changed.length+' of 3 visual choices differ: '+changed.join(', ')+'.':'All three visual choices match.'}
 for(const id of ['a','b'])for(const key of fields){const input=slot(id).querySelector('select[data-'+key+']');input.addEventListener('input',()=>{if(id==='a')a=normalize({...a,[key]:input.value});else b=normalize({...b,[key]:input.value},DEFAULT_B);render()})}
 $('[data-copy]').addEventListener('click',()=>{b={...a};render();$('[data-status]').textContent='Sample A copied to Sample B.'});
 $('[data-swap]').addEventListener('click',()=>{[a,b]=[b,a];render();$('[data-status]').textContent='Sample configurations exchanged.'});
 $('[data-reset]').addEventListener('click',()=>{a={...DEFAULT_A};b={...DEFAULT_B};render();$('[data-status]').textContent='Original sample choices restored.'});
 render();bench.hidden=false;
}
