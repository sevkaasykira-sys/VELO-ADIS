/* Penyesuaian untuk browser lama, misalnya browser bawaan TV. Di browser baru berkas ini tidak mengubah apa pun. */
(function(){
 if(!Array.prototype.at)Object.defineProperty(Array.prototype,'at',{value:function(n){n=Math.trunc(n)||0;return this[n<0?this.length+n:n]}});
 if(!Object.fromEntries)Object.fromEntries=function(a){var o={};for(var x of a)o[x[0]]=x[1];return o};
 if(!('inert' in HTMLElement.prototype))Object.defineProperty(HTMLElement.prototype,'inert',{configurable:true,get:function(){return this.hasAttribute('inert')},set:function(v){v?this.setAttribute('inert',''):this.removeAttribute('inert')}});
 var root=document.documentElement;
 /* jarak antar-elemen flex */
 var d=document.createElement('div');d.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';d.appendChild(document.createElement('i'));d.appendChild(document.createElement('i'));
 root.appendChild(d);var fg=d.scrollHeight===1;root.removeChild(d);if(!fg)root.classList.add('no-fg');
 /* tanda pilihan untuk browser tanpa :has() */
 var has=false;try{has=CSS.supports('selector(:has(a))')}catch(e){}
 if(has)return;root.classList.add('no-has');
 function mark(){document.querySelectorAll('.mood,.sc5 label').forEach(function(l){var i=l.querySelector('input'),f=document.activeElement===i;if(!i)return;if(l.classList.contains('hc')!==i.checked)l.classList.toggle('hc',i.checked);if(l.classList.contains('hf')!==f)l.classList.toggle('hf',f)})}
 ['change','focusin','focusout','click'].forEach(function(e){document.addEventListener(e,function(){setTimeout(mark)},true)});
 document.addEventListener('DOMContentLoaded',function(){new MutationObserver(mark).observe(document.body,{childList:true,subtree:true});mark()});
})();
