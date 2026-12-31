(function(){
 const figures=Array.from(document.querySelectorAll(".pj-gallery [data-img]"));
 for(const img of figures){const src=window.IMG&&window.IMG[img.dataset.img];if(src)img.src=src;}
 const lb=document.getElementById("lightbox");let active=-1,trigger=null;
 const stage=lb.querySelector(".lb-stage img"), counter=lb.querySelector(".lb-count"), closeBtn=lb.querySelector(".lb-close");
 function show(i){if(!figures.length)return;active=(i+figures.length)%figures.length;const img=figures[active];stage.src=img.src;stage.alt=img.alt;counter.textContent=(active+1)+" / "+figures.length;lb.hidden=false;document.body.style.overflow="hidden";closeBtn.focus();}
 function close(){lb.hidden=true;stage.removeAttribute("src");document.body.style.overflow="";if(trigger)trigger.focus();active=-1;}
 document.querySelectorAll("[data-lb]").forEach(el=>{const open=()=>{trigger=el;show(Number(el.dataset.lb));};el.addEventListener("click",open);el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});});
 closeBtn.addEventListener("click",close);
 lb.querySelectorAll("[data-dir]").forEach(el=>el.addEventListener("click",()=>show(active+Number(el.dataset.dir))));
 lb.querySelector(".lb-stage").addEventListener("click",e=>{if(e.target===e.currentTarget)close();});
 document.addEventListener("keydown",e=>{if(lb.hidden)return;if(e.key==="Escape")close();else if(e.key==="ArrowLeft")show(active-1);else if(e.key==="ArrowRight")show(active+1);});
})();