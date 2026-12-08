(() => {
  "use strict";
  const people=["vanya","alina"], valid=new Set(["solid","mastered","learning"]);
  const record=val=>val&&typeof val==="object"&&!Array.isArray(val);
  function clean(value,allowEmpty=false){
    if(!record(value)||!people.some(p=>Object.hasOwn(value,p)&&record(value[p])))throw Error("Это не выгрузка слов Englove.");
    const result={vanya:{},alina:{}};
    for(const p of people)if(record(value[p]))for(const [word,status] of Object.entries(value[p])){
      if(!word.trim()||word.length>160||/[\x00-\x1f<>]/.test(word)||Object.hasOwn(Object.prototype,word)||word==="prototype"||!valid.has(status))continue;
      result[p][word]=status;
    }
    if(!allowEmpty&&!people.some(p=>Object.keys(result[p]).length))throw Error("В файле нет сохранённых отметок Englove.");
    return result;
  }
  function merge(current,incoming,allowEmpty=false){
    const safe=clean(incoming,allowEmpty), output={vanya:{},alina:{}};
    let added=0, conflicts=0;
    for(const p of people){
      const existing=current[p]??{};
      for(const [w,s] of Object.entries(safe[p])){
        if(!Object.hasOwn(existing,w))added++;
        else if(existing[w]!==s)conflicts++;
      }
      output[p]={...safe[p],...existing};
    }
    return {output,added,conflicts};
  }
  const backupKeys={course:"englove_a1_course_v1",articles:"englove_articles_a1a2_v1",review:"englove_study_v1"};
  const name="englove-study-backup";
  const safeName=k=>k.length<=200&&!/[\x00-\x1f<>]/.test(k)&&!Object.hasOwn(Object.prototype,k)&&k!=="prototype";
  const date=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))?v:undefined;
  const text=(v,n=600)=>typeof v==="string"?v.slice(0,n):undefined;
  const int=(v,max=1000)=>Number.isInteger(v)&&v>=0?Math.min(v,max):undefined;
  const bool=v=>typeof v==="boolean"?v:undefined;
  const rowOf=(v,test)=>record(v)?Object.fromEntries(Object.entries(v).slice(0,600).filter(([k])=>safeName(k)).map(([k,x])=>[k,test(x,k)]).filter(([,x])=>x!==undefined)):{};
  const picks=(v,limit)=>Array.isArray(v)?[...new Set(v.filter(x=>typeof x==="string"&&safeName(x)))].slice(0,limit):undefined;
  const due=r=>record(r)&&date(r.due)?{due:r.due,level:int(r.level,20)??0,errors:int(r.errors)??0,...(int(r.attempt)!==undefined?{attempt:int(r.attempt)}:{})}:undefined;
  const testResult=r=>record(r)&&["correct","incorrect","uncertain"].includes(r.verdict)&&text(r.explanation,550)&&typeof r.correction==="string"?
    {verdict:r.verdict,explanation:text(r.explanation,550),correction:text(r.correction,350)}:undefined;
  const shape={
    course:v=>({done:rowOf(v.done,date),checks:rowOf(v.checks,date),queue:rowOf(v.queue,due),
      firstBlock:rowOf(v.firstBlock,x=>record(x)?{finished:date(x.finished),step:int(x.step,3)??0,
        answers:rowOf(x.answers,(answer,k)=>/^(?:rule|[lg]\d+|role\d+)$/.test(k)?bool(answer):undefined)}:undefined),
      practiceSeen:picks(v.practiceSeen,300),practiceMisses:rowOf(v.practiceMisses,row=>rowOf(row,x=>
        record(x)&&date(x.due)&&text(x.word,160)?{due:x.due,word:text(x.word,160),count:int(x.count,12)??0}:undefined))}),
    articles:v=>({read:rowOf(v.read,bool),test:rowOf(v.test,x=>text(x)),drafts:rowOf(v.drafts,x=>text(x)),
      cards:rowOf(v.cards,due),passed:date(v.passed),writtenGrader:rowOf(v.writtenGrader,testResult)}),
    review:v=>({words:rowOf(v.words,x=>["known","solid","learning","recognize"].includes(x)?x:undefined),seen:picks(v.seen,220),
      wordErrors:rowOf(v.wordErrors,x=>int(x,12)),topics:rowOf(v.topics,x=>record(x)?{
        passed:date(x.passed),rules:rowOf(x.rules,due),done:rowOf(x.done,val=>date(val)??bool(val)),answers:rowOf(x.answers,val=>bool(val)??text(val))
      }:undefined)})
  };
  function sanitise(kind,data){
    const from=record(data)?data:{},out={};
    for(const p of ["vanya","alina","together"])if(record(from[p]))out[p]=shape[kind](from[p]);
    if(kind==="course"&&from.sharedMigrated===true)out.sharedMigrated=true;
    return out;
  }
  function combine(incoming,local){
    const result={...local};
    for(const [k,v] of Object.entries(incoming)){
      const old=local[k];
      if(v===undefined)continue;
      if(old===undefined||old===null)result[k]=v;
      else if(Array.isArray(v)&&Array.isArray(old))result[k]=[...new Set([...old,...v])].slice(0,k==="seen"?220:300);
      else if(record(v)&&record(old))result[k]=combine(v,old);
    }
    return result;
  }
  function access(storage,key){try{return JSON.parse(storage.getItem(key)??"{}");}catch{return {};}}
  function exportStudy(words,storage){
    return {format:name,version:1,words:clean(words,true),
      study:Object.fromEntries(Object.entries(backupKeys).map(([field,key])=>[field,sanitise(field,access(storage,key))]))};
  }
  const isStudy=value=>value?.format===name;
  function importStudy(value,current,storage){
    if(!isStudy(value)||value.version!==1||!record(value.study))throw Error("Этот формат полной копии Englove не поддерживается.");
    const merged=merge(current,value.words,true);
    const writes=[["top1000_v4_state",JSON.stringify(merged.output)]];
    for(const [kind,key] of Object.entries(backupKeys)){
      const here=access(storage,key), incoming=sanitise(kind,value.study[kind]);
      writes.push([key,JSON.stringify(combine(incoming,record(here)?here:{}))]);
    }
    const before=writes.map(([key])=>[key,storage.getItem(key)]);
    try{for(const [k,v] of writes)storage.setItem(k,v);}
    catch{
      for(const [k,v] of before)try{if(v===null)storage.removeItem(k);else storage.setItem(k,v);}catch{}
      throw Error("Браузер не смог сохранить полную копию. Проверьте доступ к хранилищу и повторите.");
    }
    return merged;
  }
  globalThis.engProgressTransfer={clean,merge,exportStudy,isStudy,importStudy};
})();
