(()=>{
 const selector='.apps .app, .shelf .album, .library button[data-note="4"], .studentFolder, a[data-book], .cv a, html[data-files="library"] main button, html[data-files="media"] .grid figure';
 const style=document.createElement('style');
 style.textContent=':is('+selector+'){touch-action:manipulation}body .fileChosen.fileChosen{outline:2px solid #ab599d!important;outline-offset:-2px;background-color:#f6dcf9!important}';
 document.head.append(style);
 let chosen=null,at=0;
 function clear(){chosen?.classList.remove('fileChosen');chosen=null;at=0}
 document.addEventListener('click',e=>{
   const file=e.target.closest(selector);
   if(!file||!e.isTrusted||e.detail===0){clear();return}
   const now=performance.now();
   if(file===chosen&&now-at<=550){clear();return}
   clear();chosen=file;at=now;file.classList.add('fileChosen');
   e.preventDefault();e.stopImmediatePropagation();
 },true);
 document.addEventListener('keydown',clear,true);
 window.addEventListener('blur',clear);
})();