(() => {
  "use strict";
  const safeTokens=s=>String(s).toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").match(/[a-z]+(?:'[a-z]+)?|\d+/g)??[];
  // Keep grammar-bearing tokens, standard forms, and real vocabulary separate from spelling.
  const protectedForms=new Set("a an the i me my mine you your yours he him his she her hers it its we us our ours they them their theirs am is are was were be been being have has had do does did not don't doesn't didn't can could can't couldn't cannot should would will shall must may might what where when who whom whose this that these those as at by in on over under near from to for of off out with without and but or nor is isn't aren't wasn't weren't here there then than good better best four fourth hear heard quite quiet some same thing think want won't three tree there their form from these those choose chose close closed read red sweet sweat lose loose seat set sit ship sheep live life leave light right write wait believe belief".split(" "));
  const commonEndings=["s","es","ies","ed","d","ing","er","est","'s"];
  const isInflection=(x,y)=>{
    const [short,long]=x.length<=y.length?[x,y]:[y,x];
    const a=long.slice(short.length);
    return long.startsWith(short)&&commonEndings.includes(a)
      ||short.endsWith("y")&&long===short.slice(0,-1)+"ies"
      ||short.endsWith("e")&&long===short.slice(0,-1)+"ing";
  };
  function oneEdit(a,b){
    if(a===b||Math.abs(a.length-b.length)>1)return false;
    let i=0;while(i<Math.min(a.length,b.length)&&a[i]===b[i])i++;
    if(a.length===b.length){
      if(a.slice(i+1)===b.slice(i+1))return true;
      return a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2);
    }
    const [small,big]=a.length<b.length?[a,b]:[b,a];
    return small.slice(i)===big.slice(i+1);
  }
  function detect(task,input,normalize,lexicon){
    if(!input||!Array.isArray(task.accept)||typeof normalize!=="function")return null;
    const tokens=s=>safeTokens(normalize(s));
    const inputTokens=tokens(input);
    if(!inputTokens.length||inputTokens.length>60||/[\p{Script=Cyrillic}]/u.test(input))return null;
    const known=w=>protectedForms.has(w)||lexicon?.has(w);
    const pool=[...task.accept.map(s=>[s,true]),...(task.wrong??[]).map(s=>[s,false])];
    const proposals=[];
    for(const [sample,grammar] of pool){
      const expected=tokens(sample);
      if(expected.length!==inputTokens.length)continue;
      const edits=[];
      for(let pos=0;pos<expected.length;pos++){
        const from=inputTokens[pos], to=expected[pos];
        if(from===to)continue;
        if(!/^[a-z]+$/.test(from)||!/^[a-z]+$/.test(to)||Math.min(from.length,to.length)<4||known(from)||isInflection(from,to)||!oneEdit(from,to)){
          edits.length=0;break;
        }
        edits.push({from,to,pos});
        if(edits.length>2){edits.length=0;break;}
      }
      if(edits.length)proposals.push({grammar,edits,sample});
    }
    if(!proposals.length)return null;
    const best=Math.min(...proposals.map(p=>p.edits.length));
    const closest=proposals.filter(p=>p.edits.length===best);
    const signature=p=>p.edits.map(e=>e.pos+":"+e.from+"→"+e.to).join("|");
    if(new Set(closest.map(signature)).size!==1){
      // A slip can be one edit away from both the base and the inflected form.
      // Give the form expected in this sentence, without claiming their grammar was clear.
      const accepted=closest.filter(p=>p.grammar);
      if(!accepted.length||new Set(accepted.map(signature)).size!==1)return null;
      const bestMatch=accepted[0];
      if(!closest.filter(p=>!p.grammar).every(p=>p.edits.every((e,i)=>
        e.pos===bestMatch.edits[i].pos && (e.to===bestMatch.edits[i].to||isInflection(e.to,bestMatch.edits[i].to)))))return null;
      return {verdict:"spelling",edits:bestMatch.edits,grammar:"uncertain"};
    }
    return {verdict:"spelling",edits:closest[0].edits,
      grammar:closest.every(p=>p.grammar)? "correct":closest.every(p=>!p.grammar)?"incorrect":"uncertain"};
  }
  function index(words,include=[]){
    const out=new Set();
    for(const s of [...words,...include])for(const w of safeTokens(s))out.add(w);
    return out;
  }
  function feedback(result){
    const d=document.createElement("div");d.className="eng-feedback";d.dataset.verdict="spelling";
    const title=document.createElement("strong");title.textContent="Опечатка в слове";d.append(title);
    for(const {from,to} of result.edits){
      const p=document.createElement("p"),bad=document.createElement("del"),ok=document.createElement("strong");
      bad.lang=ok.lang="en";bad.textContent=from;ok.textContent=to;
      p.append(bad," → ",ok);d.append(p);
    }
    const tip=document.createElement("p");
    tip.textContent=result.grammar==="correct"?"Правило применено верно. Исправьте написание и проверьте ещё раз.":result.grammar==="incorrect"?
      "Помимо опечатки, есть ошибка в правиле. Исправьте написание и проверьте грамматику.":"Исправьте написание и проверьте ответ ещё раз.";
    d.append(tip);return d;
  }
  globalThis.engSpelling={detect,index,feedback,oneEdit};
})();
