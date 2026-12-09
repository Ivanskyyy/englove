(() => {
  "use strict";
  const key="englove_palette_v1";
  // Names map to explicitly themed tokens in notebook.css, never arbitrary CSS.
  const themes={lilac:"#f8f6fc",sage:"#f4f8f4",sky:"#f3f7fc",peach:"#fcf6f2"};
  let active="lilac";
  try{
    const saved=localStorage.getItem(key);
    if(Object.hasOwn(themes,saved))active=saved;
  }catch{}
  function apply(name){
    active=name;
    document.documentElement.dataset.palette=name;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",themes[name]);
  }
  apply(active);
  document.addEventListener("DOMContentLoaded",()=>{
    const field=document.getElementById("engPalette");
    const selection=field?.querySelector('input[value="'+active+'"]');
    if(selection)selection.checked=true;
    field?.addEventListener("change",event=>{
      const choice=event.target;
      if(!choice.matches('input[name="eng-palette"]')||!Object.hasOwn(themes,choice.value))return;
      apply(choice.value);
      try{localStorage.setItem(key,active);}catch{
        const hint=document.getElementById("engPaletteHint");
        if(hint)hint.textContent="Цвет изменён. Браузер не смог запомнить настройку.";
      }
    });
  },{once:true});
})();
