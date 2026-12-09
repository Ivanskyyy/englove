(() => {
  "use strict";
  const E=window.engStudyEngine,A=window.engArticles, by=id=>document.getElementById(id);
  const ARTICLE=A.id, storage="englove_study_v1";
  const d=(tag,value,cls)=>{const n=document.createElement(tag);if(value!==undefined)n.textContent=value;if(cls)n.className=cls;return n;};
  const b=(name,action,primary=false)=>{const n=d("button",name,primary?"eng-primary":"eng-secondary");n.type="button";n.onclick=action;return n;};
  const help=t=>d("p",t,"eng-help");
  const actions=(...nodes)=>{const n=d("div",undefined,"eng-actions");n.append(...nodes);return n;};
  const head=(node,title,subtitle)=>node.append(d("h2",title),...(subtitle?[help(subtitle)]:[]));
  const resultLabels={correct:"Верно",incorrect:"Нужно исправить",uncertain:"Не могу оценить уверенно"};
  const originalRules={t01:"indefinite",t02:"indefinite",t03:"indefinite",t04:"definite",t05:"definite",t06:"indefinite",t07:"zero",t08:"zero",t09:"fixed",t10:"fixed",t11:"definite",t12:"zero",
    p01:"indefinite",p02:"definite",p03:"zero",p04:"fixed",r01:"indefinite",r02:"indefinite",r03:"definite",r04:"zero",r05:"fixed",r06:"fixed",r07:"definite",r08:"zero"};
  let db={};
  let storageProblem=false;
  try {const raw=JSON.parse(engStore.getItem(storage)||"{}");if(raw&&typeof raw==="object"&&!Array.isArray(raw))db=raw;} catch{storageProblem=true;}
  const person=()=>"together";
  const get=()=>db.together??=E.newState();
  const moduleList=()=>[{id:ARTICLE,title:"Артикли",level:"A1–A2"}];
  const title=id=>moduleList().find(m=>m.id===id)?.title??id;
  const save=()=>{
    try {engStore.setItem(storage,JSON.stringify(db));storageProblem=false;}
    catch{storageProblem=true;}
    for(const n of document.querySelectorAll(".eng-study-storage"))n.textContent=storageProblem?"Браузер не смог сохранить изменения. Не закрывай эту страницу до восстановления доступа к хранилищу.":"Прогресс сохраняется в этом браузере.";
  };
  const courseState=(s,id)=>s.topics[id]??=E.newTopic();
  const forRule=(id,q)=>id===ARTICLE?originalRules[q.id]:q.rule;
  const types=id=>id===ARTICLE?Object.keys(E.articleRules):[];
  let lessonOpen=false,practice=null,repeat=null;
  let nonce=0;
  function showTopics(){
    lessonOpen=false;practice=null;
    window.engA1.showTopics();
  }
  function openArticles(){
    lessonOpen=true;practice=null;window.engLessons.reset();showLessons();window.scrollTo(0,0);
  }
  function showLessons() {
    if(!lessonOpen)return window.engA1.rerender();
    const host=by("engStudyCourse");
    host.replaceChildren();
    by("engLegacyCourse").hidden=false;
    const row=actions(b("← Все темы",showTopics),b("Слова по теме",()=>openLessonWords()),...(window.engA1.completed("articles")?[b("Составить предложения по теме",()=>window.engA1.startPractice("articles"),true)]:[]));
    row.classList.add("eng-course-tools");host.append(row);
    const nav=window.engA1.lessonNav("articles");if(nav)host.append(nav);
    const imported=window.engLessons.articlePassed?.();
    if(imported&&!courseState(get(),ARTICLE).passed)complete(ARTICLE,imported,A.review.map(q=>forRule(ARTICLE,q)));
    window.engLessons.render();
  }
  function complete(id,day,rules) {
    if(!person())return;
    const t=courseState(get(),id);if(t.passed)return;
    const hadErrors=Object.values(t.rules).some(x=>(x.errors??0)>0);
    t.passed=day;
    for(const r of new Set(rules))t.rules[r]??={due:E.after(day,hadErrors?1:0),level:0,errors:0};
    for(const row of Object.values(t.rules))if(row.errors>0)row.due=day;
    save();
  }
  function track(id,rule,q,verdict,mode) {
    if(!person()||!rule||verdict==="uncertain")return;
    if(mode==="daily")return;
    const s=get(),t=courseState(s,id);
    if(q.word) {
      if(verdict==="incorrect")s.wordErrors[q.word]=Math.min(12,(s.wordErrors[q.word]??0)+1);
      else if(s.wordErrors[q.word])s.wordErrors[q.word]--;
    }
    const row=t.rules[rule]??{level:0,errors:0,due:E.date()};
    if(verdict==="incorrect")t.rules[rule]={level:0,errors:(row.errors??0)+1,due:E.date()};
    save();
  }
  function question(host,q,onAnswer) {
    const area=d("div",undefined,"eng-study-question");
    area.append(d("p",q.prompt,"eng-study-prompt"));
    if(q.scaffold)area.append(help("Слово с подсказкой: пока не отмечено в твоём активном словаре."));
    const feedback=d("div");feedback.setAttribute("aria-live","polite");
    const tools=actions();
    const next=b("Дальше",()=>onAnswer(last),true);next.hidden=true;
    let last=null;
    const display=(result, allowSample=false)=>{
      last=result;
      const note=d("div",undefined,"eng-feedback");note.dataset.verdict=result.verdict;
      note.append(d("strong",resultLabels[result.verdict]),d("p",result.explanation));
      if(result.correction)note.append(d("p","Вариант: "+result.correction));
      else if(allowSample&&result.verdict==="uncertain"&&q.sample){
        const details=d("details");details.append(d("summary","Показать образец"),d("p",q.sample));note.append(details);
      }
      const model=q.type==="choice"?null:window.engExplain.panel(result.correction||q.sample||q.example,"articles",q.why);
      if(model)note.append(model);
      feedback.replaceChildren(note);next.hidden=false;
    };
    if(q.type==="choice") {
      const choices=d("div",undefined,"eng-options");
      for(const a of q.options){
        const pick=b(a,()=>{
          for(const btn of choices.children){btn.disabled=true;if(btn.textContent===q.answer)btn.dataset.result="correct";else if(btn===pick)btn.dataset.result="wrong";}
          display({verdict:a===q.answer?"correct":"incorrect",explanation:q.why,correction:a===q.answer?"":q.answer});
        });
        pick.className="eng-option";choices.append(pick);
      }
      area.append(choices);tools.append(next);
    } else {
      const input=d("textarea");input.rows=3;input.maxLength=600;input.setAttribute("aria-label","Ответ по-английски");input.lang="en";
      const check=b("Проверить",()=>{
        if(!input.value.trim())return;
        const result=q.legacy?window.engWritingCheck.local(q.id,input.value):E.grade(q,input.value);
        if(result.verdict==="uncertain"){
          const typo=window.engA1.spell({accept:q.accept??[q.example??q.sample].filter(Boolean)},input.value);
          if(typo){feedback.replaceChildren(window.engSpelling.feedback(typo));return;}
        }
        input.readOnly=true;check.hidden=true;retry.hidden=false;
        display(result,true);
        if(result.verdict==="incorrect")failed=true;
        if(result.verdict==="uncertain"){
          window.engWritingCheck.serverAvailable().then(available=>{if(available&&input.isConnected&&input.readOnly)remote.hidden=false;});
        }
      },true);
      let failed=false;
      const nextAction=next.onclick;
      next.onclick=()=>{if(last&&failed)last.hadError=true;nextAction();};
      const retry=b("Изменить ответ",()=>{
        input.readOnly=false;check.hidden=false;retry.hidden=true;remote.hidden=true;next.hidden=true;feedback.replaceChildren();input.focus();
      });retry.hidden=true;
      const remote=b("Уточнить с ИИ",async()=>{
        remote.disabled=true;retry.disabled=true;next.disabled=true;
        feedback.textContent="Проверяю…";
        try {
          const value=input.value.trim();
          const result=q.legacy?await window.engWritingCheck.remote(q.id,value):await remoteGrade(q,value);
          if(result.verdict==="incorrect")failed=true;
          display(result,true);
        } finally {remote.disabled=false;remote.hidden=true;retry.disabled=false;next.disabled=false;}
      });remote.hidden=true;
      input.oninput=()=>{check.disabled=!input.value.trim();if(!input.readOnly)feedback.replaceChildren();};check.disabled=true;
      area.append(input);tools.append(check,retry,remote,next);
    }
    area.append(feedback,tools);host.append(area);
  }
  async function remoteGrade(q,answer){
    try {
      const response=await fetch("/englove-api/check-practice",{method:"POST",cache:"no-store",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({task:{prompt:q.prompt,sample:q.sample,rubric:q.why},answer}),signal:AbortSignal.timeout(12000)});
      const v=await response.json();if(window.engWritingCheck.isResult(v))return v;
    } catch {}
    return {verdict:"uncertain",explanation:"ИИ-проверка сейчас недоступна.",correction:""};
  }
  function openPractice(id,type) {
    if(!person())return;
    const opts=id===ARTICLE&&Object.hasOwn(E.articleRules,type)?[type]:types(id);
    practice={mode:"practice",id,type,opts,items:bank(id,opts,10,false).map(q=>({...q,topic:id})),i:0,counts:{correct:0,incorrect:0,uncertain:0}};
    window.engLessons.goPractice(type);
  }
  function bank(id,types_,limit,review,prefer=[]){
    return E.makeBatch({state:{...get(),words:{}},old:getTogetherWordMarks(),types:types_,limit,review,prefer,nonce:++nonce});
  }
  function drawPractice(host){
    if(!practice){head(host,"Составить предложения","Выбери, какое правило потренировать.");return;}
    const p=practice;
    head(host,"Составить предложения","Фразы меняются по мере того, как ты отмечаешь слова и отвечаешь на задания.");
    if(p.id===ARTICLE){
      host.append(actions(...Object.entries(E.articleRules).map(([k,t])=>b(t,()=>openPractice(ARTICLE,k),p.type===k))));
    }
    host.append(actions(b("Слова по теме",()=>openLessonWords()), b("Новая серия",()=>openPractice(p.id,p.type),true)));
    if(!p.items.length){host.append(help("Для этого правила пока нет подходящих упражнений."));return;}
    showSession(host,p,()=>drawAgain(host));
    function drawAgain(target){if(p.id===ARTICLE&&target.isConnected){target.replaceChildren();drawPractice(target);}else showLessons();}
  }
  function updateWordError(s,q,verdict){
    if(q.word&&verdict==="incorrect")s.wordErrors[q.word]=Math.min(12,(s.wordErrors[q.word]??0)+1);
    else if(q.word&&verdict==="correct"&&s.wordErrors[q.word])s.wordErrors[q.word]--;
  }
  function showSession(host,session,rerender){
    if(session.i>=session.items.length){
      const c=session.counts;
      if(session.mode==="daily")finishDaily(session);
      host.append(d("h3","Серия завершена"),d("p",`Верно: ${c.correct} · с ошибкой: ${c.incorrect} · без оценки: ${c.uncertain}.`));
      return;
    }
    const q=session.items[session.i];
    host.append(help(`Задание ${session.i+1} из ${session.items.length}${session.mode==="practice"?"":" · "+title(q.topic)}`));
    question(host,q,result=>{
      const s=get(),verdict=result.hadError?"incorrect":result.verdict;
      session.counts[result.verdict]++;session.i++;
      if(result.verdict!=="uncertain"){
        const id=q.topic+"/"+q.id;s.seen=[id,q.id,...s.seen.filter(x=>x!==id&&x!==q.id)].slice(0,220);
      }
      track(q.topic,q.courseRule??q.rule,q,verdict,session.mode);
      if(session.mode==="daily"){
        updateWordError(s,q,verdict);
        session.outcomes.push({topic:q.topic,rule:q.courseRule??q.rule,verdict});
      }
      save();
      rerender();
    });
  }
  function reviewPool(id,limit=50) {
    const staticBank=A.review.map(q=>({...q,legacy:true,rule:forRule(id,q)}));
    const s=get(),t=courseState(s,id);
    const fresh=[...staticBank].sort((a,b)=>weight(b)-weight(a));
    const dynamic=bank(id,types(id),limit,true);
    const dynamicV=dynamic;
    // Mix hand-written diagnostics and differently worded writing tasks.
    const all=[];
    while(fresh.length||dynamicV.length){if(fresh.length)all.push(fresh.shift());if(dynamicV.length)all.push(dynamicV.shift());}
    return all.slice(0,limit).map(q=>({...q,topic:id}));
    function weight(q){
      return (t.rules[q.rule]?.errors??0)*2+(s.seen.includes(id+"/"+q.id)?0:20);
    }
  }
  const makeSession=(mode,items)=>({mode,items,i:0,counts:{correct:0,incorrect:0,uncertain:0}});
  function finishDaily(session){
    if(session.finished)return;
    session.finished=true;
    const s=get(),results=new Map();
    for(const row of session.outcomes){
      if(row.verdict==="uncertain")continue;
      const key=row.topic+"/"+row.rule;
      const previous=results.get(key);
      results.set(key,{...row,wrong:!!previous?.wrong||row.verdict==="incorrect"});
    }
    for(const row of results.values()){
      const t=courseState(s,row.topic);t.rules[row.rule]=E.schedule(t.rules[row.rule],row.wrong,session.day);
    }
    save();
  }
  function takeMixed(banks,limit){
    const out=[];
    while(out.length<limit&&banks.some(x=>x.length)){
      for(const x of banks)if(x.length&&out.length<limit)out.push(x.shift());
    }
    return out;
  }
  let reviewPane="daily";
  function reviewShell(pane=reviewPane){
    reviewPane=pane;
    const host=by("engStudyReview");host.replaceChildren();
    const header=d("header",undefined,"nb-page-intro");header.append(d("p","ЗАКРЕПЛЕНИЕ","nb-kicker"),d("h1","Повторение"),help("Вернитесь к пройденному или попробуйте новое предложение."));
    host.append(header);
    const menu=actions(...[["daily","Задания","По пройденному"],["practice","Практика предложений","Написать самому"],["errors","Частые ошибки","Исправить своё"],["nuances","Нюансы","Правила и исключения"]].map(([id,label,subtitle])=>{
      const control=b(label,()=>showReview(id),id===pane);
      control.setAttribute("aria-label",label);control.append(d("small",subtitle));
      control.setAttribute("aria-pressed",String(id===pane));return control;
    }));
    menu.classList.add("eng-review-nav");menu.setAttribute("role","group");menu.setAttribute("aria-label","Разделы повторения");host.append(menu);
    const body=d("div",undefined,"eng-review-body");host.append(body);
    const extras=d("div",undefined,"nb-review-extras");
    extras.append(b("Квизы по словам →",()=>switchTab("quiz")));
    host.append(extras);return body;
  }
  function showReview(pane=reviewPane){
    if(pane==="practice")return window.engA1.showHub();
    const host=reviewShell(pane);
    if(pane==="nuances"||pane==="errors")return window.engA1.reviewPanel(host,pane);
    const s=get(),passed=moduleList().filter(m=>s.topics[m.id]?.passed);
    if(!passed.length){host.append(d("h2","Пока нет заданий на сегодня"),help("Здесь появятся задания после проверки по артиклям. Другие пройденные темы можно повторить в практике предложений."),actions(b("Открыть практику",()=>showReview("practice"),true),b("К урокам",()=>switchTab("lessons"))));return;}
    const today=E.date();
    if(repeat?.mode==="daily"&&repeat.day!==today)repeat=null;
    if(s.daily?.day===today&&s.daily.items.every(x=>x.topic===ARTICLE)&&(!repeat||repeat.mode==="daily"))repeat=s.daily;
    const tbar=actions(b("На сегодня",()=>{
      if(s.daily?.day===today&&s.daily.items.every(x=>x.topic===ARTICLE)){repeat=s.daily;showReview();return;}
      const candidates=passed.map(m=>reviewPool(m.id,50).filter(q=>s.topics[m.id].rules[q.courseRule??q.rule]?.due<=today));
      for(const bank of candidates)bank.sort((a,b)=>(s.topics[b.topic].rules[b.courseRule??b.rule]?.errors??0)-(s.topics[a.topic].rules[a.courseRule??a.rule]?.errors??0));
      const items=takeMixed(candidates,8);
      if(!items.length){repeat={mode:"empty"};showReview();return;}
      repeat=s.daily={...makeSession("daily",items),day:today,outcomes:[]};save();showReview();
    },true),b("Контрольная по блоку",()=>{
      repeat=makeSession("block",takeMixed(passed.map(m=>reviewPool(m.id)),50));showReview();
    }));
    for(const m of passed)tbar.append(b("По теме: "+m.title,()=>{
      repeat=makeSession("topic",reviewPool(m.id,10));showReview();
    }));
    host.append(tbar);
    if(repeat?.mode==="empty"){host.append(help("Сегодня ничего не запланировано. Можно потренировать любую пройденную тему отдельно."));return;}
    if(!repeat){host.append(help("Открой короткое повторение на сегодня, выбери тему или начни контрольную по пройденному блоку."));return;}
    if(repeat.mode==="block")host.append(help("Контрольная по блоку · "+repeat.items.length+" заданий"));
    if(repeat.mode==="daily")host.append(help("На сегодня · "+(repeat.finished?"уже пройдено":repeat.items.length+" заданий")));
    showSession(host,repeat,showReview);
  }
  window.engStudy={reviewShell,showTopics,showLessons,openArticles,showReview,openPractice,drawPractice,
    articlePass:day=>complete(ARTICLE,day,Object.keys(E.articleRules)),
    articleAnswer:(id,verdict)=>{if(originalRules[id])track(ARTICLE,originalRules[id],{},verdict,"test");window.engA1.recordArticle(id,verdict);}};
})();
