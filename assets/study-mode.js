(() => {
  "use strict";
  const key="englove_learning_mode_v1", valid=v=>v==="solo"||v==="pair";
  let saved=null;
  try{const value=localStorage.getItem(key);if(valid(value))saved=value;}catch{}
  const mode=saved??"pair"; // Legacy/shared keys are untouched until the learner selects a mode.
  const nativeKey=k=>mode==="solo"?"englove_solo_v1:"+k:k;
  document.documentElement.dataset.studyMode=mode;
  globalThis.engStore=Object.freeze({
    getItem:k=>localStorage.getItem(nativeKey(k)),
    setItem:(k,v)=>localStorage.setItem(nativeKey(k),v),
    removeItem:k=>localStorage.removeItem(nativeKey(k)),
  });
  function open(){
    const dialog=document.getElementById("engModeDialog");
    const settings=document.getElementById("syncModal");
    if(settings?.open)settings.close();
    if(!dialog?.open)dialog?.showModal();
  }
  globalThis.engMode=Object.freeze({mode,open});
  document.addEventListener("DOMContentLoaded",()=>{
    const dialog=document.getElementById("engModeDialog");
    const close=document.getElementById("engModeClose");
    const out=document.getElementById("engModeMessage");
    const label=mode==="solo"?"Один":"Вдвоём";
    document.querySelectorAll("[data-mode-label]").forEach(n=>{n.textContent=label;});
    for(const node of dialog.querySelectorAll("[data-choose-mode]")){
      const target=node.dataset.chooseMode;
      node.setAttribute("aria-pressed",String(saved===target));
      node.addEventListener("click",()=>{
        if(!valid(target))return;
        try{localStorage.setItem(key,target);}
        catch{out.textContent="Браузер заблокировал сохранение. Откройте Englove в обычном окне и попробуйте снова.";return;}
        const same=target===mode;
        saved=target;
        if(!same){location.reload();return;}
        close.hidden=false;node.setAttribute("aria-pressed","true");dialog.close();
      });
    }
    close.hidden=!saved;
    close.onclick=()=>dialog.close();
    dialog.addEventListener("cancel",e=>{if(!saved)e.preventDefault();});
    if(!saved)open();
  },{once:true});
})();
