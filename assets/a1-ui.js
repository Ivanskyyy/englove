(() => {
  "use strict";
  const blocks=window.engA1Blocks, checks=window.engA1Checks, nuances=window.engA1Nuances;
  const E=window.engStudyEngine, all=blocks.flatMap(b=>b.lessons);
  const by=id=>document.getElementById(id);
  const store="englove_a1_course_v1";
  let db={};try{db=JSON.parse(engStore.getItem(store)||"{}")||{};}catch{}
  let active=null,phase="learn",finished=false,session=null,a1Opened=false;
  const first=window.engFirstBlock,firstUi=window.engFirstBlockUi;
  const isExpanded=id=>Object.hasOwn(first.lessons,id);
  const extraNuances={
    hello:["Как обычно пишут «Я живу в Йорке»?","I live in York.","i live in york.","I live in york."],
    questions:["На Are you from here? какой короткий утвердительный ответ подходит?","Yes, I am.","Yes, I’m.","Yes, you are."],
    introduce:["Вы говорите об Анне. Что означает «Она живёт в Йорке»?","She lives in York.","She’s from York.","I live in York."],
    family:["На вопрос Whose bag is this? ответьте «Это его», не повторяя bag.","It’s his.","It’s he.","It’s him bag."],
    details:["Номер произнесли слишком быстро. Как попросить говорить медленнее?","Could you say that more slowly?","How old are you?","What’s your name?"]
  };
  for(const [id,[prompt,answer,...wrong]] of Object.entries(extraNuances)){
    const lesson=first.lessons[id];
    nuances.push({id:"detail-"+id,rule:null,title:"Нюанс: "+lesson.title,note:lesson.note,links:[],variants:[{prompt,answer,options:[answer,...wrong]}]});
  }
  const practice=window.engA1Practice;
  const explain=(value,id,why)=>window.engExplain.panel(value,id,why);
  const state=()=>db.together??={done:{},queue:{},checks:{}};
  // Keep old personal records; carry over completed work only when both had finished it.
  if(!db.sharedMigrated){
    const shared=state(),v=db.vanya??{},a=db.alina??{};
    for(const key of ["done","checks"]){
      for(const [id,date] of Object.entries(v[key]??{}))
        if(a[key]?.[id])shared[key][id]??=[date,a[key][id]].sort().at(-1);
    }
    for(const legacy of [v,a]){
      for(const [id,row] of Object.entries(legacy.queue??{})){
        const old=shared.queue[id];
        if(!old)shared.queue[id]={...row};
        else shared.queue[id]={...(old.due<=row.due?old:row),errors:Math.max(old.errors??0,row.errors??0)};
      }
    }
    db.sharedMigrated=true;
    try{engStore.setItem(store,JSON.stringify(db));}catch{}
  }
  const item=id=>all.find(l=>l.id===id);
  let spellIndex;
  function spell(task,input){
    const helper=window.engSpelling;
    spellIndex??=helper.index(typeof WORDS_DATA==="undefined"?[]:WORDS_DATA.map(x=>x.word),practice.catalog().map(x=>x.word));
    return helper.detect(task,input,practice.normalize,spellIndex);
  }
  const inReview=()=>document.body.dataset.activeTab==="studyReview";
  const jumpPractice=()=>{if(!inReview())switchTab("studyReview");showHub();};
  const goLesson=(id)=>{switchTab("lessons");if(id)open(id);};
  const practiceHost=()=>{if(!inReview())switchTab("studyReview");return window.engStudy.reviewShell("practice");};
  const passedIds=()=>all.filter(isDone).map(l=>l.id);
  const recentRandom=()=>(Math.random()*2**32)>>>0;
  const note=id=>nuances.find(x=>x.id===id);
  const save=()=>{try{engStore.setItem(store,JSON.stringify(db));return true;}catch{return false;}};
  const dom=(tag,t,cl)=>{const a=document.createElement(tag);if(t!==undefined)a.textContent=t;if(cl)a.className=cl;return a;};
  const b=(label,fn,primary=false)=>{const a=dom("button",label,primary?"eng-primary":"eng-secondary");a.type="button";a.onclick=fn;return a;};
  const help=t=>dom("p",t,"eng-help");
  const act=(...rows)=>{const a=dom("div",undefined,"eng-actions");a.append(...rows);return a;};
  const heading=(parent,title,subtitle)=>parent.append(dom("h2",title),...(subtitle?[help(subtitle)]:[]));
  const isDone=l=>l.id==="articles"?!!window.engLessons.articlePassed():!!state().done[l.id];
  const completed=id=>item(id)?isDone(item(id)):false;
  const wordsButton=l=>b("Слова по теме",()=>openCourseWordList(l.id,l.title));
  const practiceButton=l=>b("Составить предложения",()=>startPractice(l.id),true);
  const stages=["Послушать","Разобрать","Написать","Разговор"];
  const nextLesson=()=>all.find(l=>!isDone(l));
  function homeSummary(){
    const next=nextLesson(), count=all.filter(isDone).length;
    by("nbNextLabel").textContent=next?"A1 · СЛЕДУЮЩАЯ ТЕМА":"A1 · МАРШРУТ ЗАВЕРШЁН";
    by("nbNextTitle").textContent=next?.title??"Все темы пройдены";
    const step=Number(state().firstBlock?.[next?.id]?.step);
    const n=Number.isInteger(step)&&step>=0&&step<4?step:0;
    by("nbNextStep").textContent=!next?"Можно вернуться к темам и закрепить пройденное.":isExpanded(next.id)?`Шаг ${n+1} из 4 · ${stages[n]}`:next.id==="articles"?"Правила и практика":"Правило, своё предложение и разговор";
    by("nbContinue").firstChild.nodeValue=next?"Продолжить ":"Открыть уроки ";
    by("nbProgress").max=all.length;by("nbProgress").value=count;
    by("nbProgressCopy").textContent=`${count} / ${all.length} тем`;
  }
  function continueCourse(){
    const next=nextLesson();
    switchTab("lessons");
    if(next)open(next.id);
  }
  const speakExample=text=>{if(typeof speak==="function")speak(text);};
  function showTopics(){
    const host=by("engStudyCourse");
    active=null;phase="learn";finished=false;
    host.replaceChildren();by("engLegacyCourse").hidden=true;
    const count=all.filter(isDone).length;
    const top=dom("header",undefined,"eng-panel eng-level-intro");
    top.append(dom("span","МАРШРУТ","nb-kicker"),dom("h1","Уроки"),help("От первых фраз к самостоятельному разговору."));
    host.append(top);
    const level=(code,title,meta)=>{
      const row=dom("details",undefined,"eng-level");
      const summary=dom("summary");
      const label=dom("span",undefined,"eng-level-title");label.append(dom("strong",title),dom("small",meta));
      const arrow=dom("span",undefined,"eng-level-arrow");arrow.setAttribute("aria-hidden","true");
      summary.append(dom("span",code,"eng-level-code"),label,arrow);
      const inner=dom("div",undefined,"eng-level-inner");row.append(summary,inner);host.append(row);
      return [row,inner];
    };
    const [a1,body]=level("A1","Базовый английский",count+" из "+all.length+" тем пройдено");
    a1.open=a1Opened;a1.ontoggle=()=>{a1Opened=a1.open;};
    const next=nextLesson();
    const hero=dom("div",undefined,"nb-map-overview");
    const meter=dom("progress");meter.max=all.length;meter.value=count;meter.className="eng-a1-progress";
    meter.setAttribute("aria-label","Общий прогресс A1");
    const current=dom("div",undefined,"eng-a1-next");
    current.append(dom("span",`${engMode.mode==="solo"?"Мой прогресс":"Общий прогресс"} · ${count} / ${all.length}`),dom("strong",next?.title??"Все темы пройдены"),meter);
    hero.append(current,...(next?[b("Продолжить",()=>open(next.id),true)]:[]));body.append(hero);
    const pane=dom("div",undefined,"eng-panel eng-a1-map");
    for(const [i,block] of blocks.entries()){
      const wrap=dom("details",undefined,"eng-a1-block");wrap.open=block.lessons.includes(next);
      const n=block.lessons.filter(isDone).length;
      const title=dom("summary");
      title.append(dom("span",String(i+1).padStart(2,"0"),"eng-a1-number"),dom("strong",block.title),dom("span",`${n} из ${block.lessons.length} пройдено`,"eng-a1-count"));
      wrap.append(title,help(block.goal));

      for(const l of block.lessons){
        const done=isDone(l);
        const row=b(l.title,()=>open(l.id));
        row.classList.add("eng-a1-topic");
        if(done)row.append(dom("span","✓ Пройдено","eng-a1-mark"));
        if(l===next) {row.dataset.next="true";const marker=dom("span","→","nb-topic-next");marker.setAttribute("aria-hidden","true");row.append(marker);}
        wrap.append(row);
      }
      wrap.append(b("Проверка блока",()=>open("check:"+i)));
      pane.append(wrap);
    }
    pane.append(b("Итог A1: проверка навыков",renderFinal));
    body.append(pane);
    for(const [code,title,items] of [
      ["A2","Английский в бытовых ситуациях",["Описываю, что происходит сейчас","Рассказываю о прошлом","Договариваюсь о встречах и планах","Ориентируюсь в поездках и сравниваю варианты"]],
      ["B1","Английский для общения",["Рассказываю об опыте","Рассказываю истории","Обсуждаю проблемы и решения","Объясняю свою точку зрения"]]
    ]){
      const [,preview]=level(code,title,"План · уроки ещё не открыты");
      const list=dom("ul",undefined,"eng-level-preview");
      for(const entry of items)list.append(dom("li",entry));
      preview.append(list);
    }
  }
  function open(id,where="learn") {
    a1Opened=true;active=id;phase=where;finished=false;
    if(id==="articles"){window.engStudy.openArticles();return;}
    renderLesson();
    window.scrollTo(0,0);
  }
  function rerender(){if(phase==="hub")return showHub();if(phase==="practice"&&session)return drawPractice();if(active==="articles")return; if(active)renderLesson();else showTopics();}
  
  function lessonNav(id){
    const l=item(id),block=blocks.find(b=>b.lessons.includes(l));
    if(!block)return null;
    const nav=dom("nav",undefined,"eng-panel eng-a1-local-nav");
    nav.setAttribute("aria-label","Темы текущего блока");nav.append(dom("h3",block.title));
    const links=dom("div",undefined,"eng-lesson-tabs");
    for(const [i,entry] of block.lessons.entries()){
      const link=b("",()=>open(entry.id));
      const icon=dom("span",String(i+1).padStart(2,"0"),"nb-topic-number");icon.setAttribute("aria-hidden","true");
      link.append(icon,dom("span",entry.title));
      if(isDone(entry))link.append(dom("small","✓"));
      if(entry===l)link.setAttribute("aria-current","step");
      links.append(link);
    }
    nav.append(links);
    requestAnimationFrame(()=>{
      const current=links.querySelector('[aria-current="step"]');
      if(!current||!links.isConnected)return;
      const linkRect=current.getBoundingClientRect(),navRect=links.getBoundingClientRect();
      if(linkRect.right>navRect.right)links.scrollLeft+=linkRect.right-navRect.right+5;
      if(linkRect.left<navRect.left)links.scrollLeft-=navRect.left-linkRect.left+5;
    });
    return nav;
  }
  function renderLesson(){
    if(!active)return showTopics();
    const host=by("engStudyCourse");
    host.replaceChildren();by("engLegacyCourse").hidden=true;
    const back=b("← Карта A1",showTopics);
    const tools=act(back);tools.classList.add("eng-course-tools");host.append(tools);
    if(active==="check:0"){
      const panel=dom("div",undefined,"eng-panel eng-a1-lesson");host.append(panel);
      return firstUi.checkpoint(panel,state().firstBlock??={},{
        remaining:blocks[0].lessons.filter(l=>!isDone(l)).length,
        onWrong:()=>{},save,today:E.date,speak:speakExample,explain:(text,why)=>explain(text,null,why),
        complete:()=>{state().checks[0]??=E.date();},
        mapButton:()=>b("К темам первого блока",()=>{showTopics();by("engStudyCourse").querySelector("details.eng-a1-block").open=true;}),
        nextButton:()=>b("Следующий блок: дом и вещи",()=>open(blocks[1].lessons[0].id),true)
      });
    }
    if(active.startsWith("check:"))return renderBlockCheck(host,+active.slice(6));
    const l=item(active);if(!l)return showTopics();
    const layout=dom("div",undefined,"eng-a1-layout");
    const aside=lessonNav(l.id);
    const panel=dom("div",undefined,"eng-panel eng-a1-lesson");layout.append(aside,panel);host.append(layout);
    if(isExpanded(l.id))return firstUi.lesson(panel,l.id,state().firstBlock??={},{
      onWrong:()=>queue("core-"+l.id,true),save,today:E.date,speak:speakExample,
      grade:practice.verdict,spell,explain:(text,why)=>explain(text,l.id,why),
      queueButton:()=>queueButtons("detail-"+l.id),
      wordsButton:()=>wordsButton(l),practiceButton:()=>practiceButton(l),completed:()=>isDone(l),
      mapButton:()=>b("К карте A1",showTopics),
      nextButton:()=>{
        const lessons=blocks[0].lessons,next=lessons[lessons.indexOf(l)+1];
        return next?b("Следующая тема",()=>open(next.id),true):b("Проверка блока",()=>open("check:0"),true);
      },
      complete:()=>{
        const s=state(),today=E.date(),key="core-"+l.id;
        s.done[l.id]??=today;
        if(note(key)&&!s.queue[key])s.queue[key]={due:E.after(today,1),level:0,errors:0,attempt:0};
      }
    });
    heading(panel,l.title);
    if(phase==="learn"){
      const example=dom("div",undefined,"eng-example");
      const sentence=dom("strong",l.en);sentence.lang="en";
      example.append(sentence,dom("span",l.ru),b("Послушать",()=>speakExample(l.en)));
      const model=explain(l.en,l.id,l.rule);if(model)example.append(model);
      panel.append(example,dom("h3","Одно правило"),dom("p",l.rule));
      const extra=dom("details");extra.append(dom("summary","На что обратить внимание"),dom("p",l.note),queueButtons("core-"+l.id));panel.append(extra);
      if(l.id==="questions"||l.id==="details"){
        const extra=dom("details");extra.append(dom("summary",l.id==="questions"?"Алфавит для имени по буквам":"Цифры для телефона"));
        if(l.id==="questions"){
          extra.append(dom("p","A B C D E F G H I J K L M N O P Q R S T U V W X Y Z"),
            b("Послушать буквы",()=>speakExample("A. B. C. D. E. F. G. H. I. J. K. L. M. N. O. P. Q. R. S. T. U. V. W. X. Y. Z.")));
        }else extra.append(dom("p","0 zero · 1 one · 2 two · 3 three · 4 four · 5 five · 6 six · 7 seven · 8 eight · 9 nine"),b("Послушать цифры",()=>speakExample("Zero, one, two, three, four, five, six, seven, eight, nine.")));
        panel.append(extra);
      }
      panel.append(act(b("Попробовать без подсказки",()=>open(l.id,"write"),true),wordsButton(l),...(isDone(l)?[practiceButton(l),b("К разговору",()=>{phase="write";finished=true;renderLesson();})]:[])));
      return;
    }
    if(finished) {
      heading(panel,"Письменный шаг пройден","Теперь скажите похожее про себя или разыграйте ситуацию. Разговор приложение не оценивает.");
      const next=all[all.indexOf(l)+1];
      firstUi.conversation(panel,l.id);
      panel.append(act(wordsButton(l),practiceButton(l),...(next?[b("Следующая тема",()=>goLesson(next.id))]:[]),b("К карте A1",showTopics)));return;
    }
    const task=l;
    panel.append(dom("p",task.prompt,"eng-study-prompt"));
    const textarea=dom("textarea");textarea.rows=2;textarea.lang="en";textarea.maxLength=500;textarea.setAttribute("aria-label","Ответ по-английски");
    const feedback=dom("div");feedback.setAttribute("aria-live","polite");
    let accepted=false;
    const reset=()=>{accepted=false;feedback.replaceChildren();next.hidden=true;textarea.readOnly=false;};
    const check=b("Проверить",()=>{
      if(!textarea.value.trim())return;
      const verdict=grade(task,textarea.value);
      accepted=verdict==="correct";
      feedback.replaceChildren();
      if(accepted){
        const card=dom("div",undefined,"eng-feedback");card.dataset.verdict="correct";
        card.append(dom("strong","Верно"),dom("p",l.rule));
        const detail=explain(l.accept.find(t=>practice.normalize(t)===practice.normalize(textarea.value))??l.accept[0],l.id,l.rule);
        if(detail)card.append(detail);feedback.append(card);
        textarea.readOnly=true;next.hidden=false;
      }else if(verdict==="incorrect"){
        const card=dom("div",undefined,"eng-feedback");card.dataset.verdict="incorrect";
        card.append(dom("strong","Нужно исправить"),dom("p",l.rule));feedback.append(card);
        queue("core-"+l.id,true);
      }else{
        const typo=spell(l,textarea.value);
        if(typo){feedback.replaceChildren(window.engSpelling.feedback(typo));return;}
        const card=dom("div",undefined,"eng-feedback");card.dataset.verdict="uncertain";
        card.append(dom("strong","Не могу подтвердить эту формулировку офлайн"),dom("p","Проверь, что ответ передаёт всё задание, или посмотри образец и попробуй ещё раз."));
        const details=dom("details");details.append(dom("summary","Образец"),dom("p",task.accept[0]));card.append(details);feedback.append(card);
      }
    },true);
    const next=b("Завершить шаг",()=>{
      if(!accepted)return;
      const pstate=state(),today=E.date(),key="core-"+l.id;
      pstate.done[l.id]=today;
      if(note(key)&&!pstate.queue[key])pstate.queue[key]={due:E.after(today,1),level:0,errors:0,attempt:0};
      save();finished=true;renderLesson();
    },true);next.hidden=true;
    textarea.oninput=reset;
    const model=explain(task.accept[0],l.id,l.rule);
    panel.append(window.engExplain.beside(textarea,model),act(check,next,b("Назад к примеру",()=>{phase="learn";renderLesson();})),feedback);
  }
  function showHub(mode="mixed",picked=[]){
    active=null;phase="hub";
    const host=practiceHost();
    heading(host,"Практика предложений","Составляйте целые предложения из ваших слов и пройденных правил.");
    const passed=passedIds();
    const box=dom("div",undefined,"eng-panel eng-a1-lesson eng-practice-hub");
    host.append(box);
    if(!passed.length){
      heading(box,"Сначала пройдите одну тему","После короткой проверки сможете тренироваться здесь, не открывая урок заново.");
      box.append(b("Открыть первый урок",()=>goLesson(all[0].id),true));
      return;
    }
    const tabs=act(...[["mixed","Смешать пройденное"],["topic","По теме"],["words","По своим словам"]].map(([id,label])=>{
      const control=b(label,()=>showHub(id,picked),id===mode);
      control.setAttribute("aria-pressed",String(id===mode));return control;
    }));
    box.append(tabs);
    if(mode==="mixed"){
      heading(box,"Смешать пройденное","До 8 заданий. Правило заранее не подсказываем, чтобы вы сами узнали ситуацию.");
      box.append(help("Пройденных тем: "+passed.length),b("Начать смешанную серию",()=>startSeries({mode,ids:passedIds()}),true));
    }else if(mode==="topic"){
      heading(box,"Выберите правило","Задания будут только по выбранной теме.");
      box.append(act(...passed.map(id=>b(item(id).title,()=>startSeries({mode,ids:[id]})))));
    }else drawWordPicker(box,passed,picked);
  }
  function drawWordPicker(box,passed,picked){
    const list=typeof WORDS_DATA==="undefined"?[]:WORDS_DATA;
    const marks=getTogetherWordMarks(), allowed=new Set(passed);
    const candidates=[...new Map(list.filter(w=>practice.eligibleWordTopics(w.word).some(t=>allowed.has(t))).map(w=>[practice.key(w.word),w])).values()];
    const weight={learning:0,mastered:1,solid:2};
    candidates.sort((a,b)=>(weight[marks[a.word]]??3)-(weight[marks[b.word]]??3)||a.word.localeCompare(b.word));
    heading(box,"Выберите до трёх слов","Показываем слова, для которых есть упражнения хотя бы в одной вашей пройденной теме.");
    if(!candidates.length){box.append(help("Пока нет слов для этой подборки. Можно начать серию по теме."));return;}
    const selected=new Set(picked.filter(w=>candidates.some(x=>x.word===w)).slice(0,3));
    const filters=dom("div",undefined,"eng-practice-word-filters");
    const find=dom("input");find.type="search";find.placeholder="Поиск слова или перевода";find.setAttribute("aria-label","Найти слово для практики");filters.append(find);
    const chosen=act(), items=dom("div",undefined,"eng-practice-word-options"), info=help("");
    info.setAttribute("role","status");
    const go=b("Начать практику слов",()=>startSeries({mode:"words",ids:passedIds(),words:[...selected]}),true);
    function drawSelection(){
      chosen.replaceChildren(...[...selected].map(w=>b(w+" ×",()=>{selected.delete(w);draw();find.focus();})));
      go.disabled=!selected.size;
      info.textContent="Выбрано: "+selected.size+" из 3.";
    }
    function draw(){
      drawSelection();
      const query=find.value.trim().toLowerCase();
      const matching=candidates.filter(w=>!query||w.word.toLowerCase().includes(query)||(w.wordbookGloss??w.meanings[0]?.def??"").toLowerCase().includes(query));
      items.replaceChildren(...matching.slice(0,28).map(row=>{
        const label=dom("label",undefined,"eng-practice-word-option"), input=dom("input");input.type="checkbox";
        input.checked=selected.has(row.word);input.disabled=!input.checked&&selected.size>=3;
        input.onchange=()=>{
          if(input.checked&&selected.size<3)selected.add(row.word);
          else selected.delete(row.word);
          for(const node of items.querySelectorAll("input"))node.disabled=!node.checked&&selected.size>=3;
          drawSelection();
        };
        label.append(input,dom("span",row.word),dom("small",{learning:"Учим",mastered:"Знаю",solid:"100% знаю"}[marks[row.word]]??"Без отметки"));return label;
      }));
      if(!matching.length)items.append(help("В пройденных темах таких слов пока нет."));
    }
    find.oninput=draw;draw();
    box.append(filters,chosen,info,items,act(go));
  }
  function startSeries(config){
    const ids=config.ids.filter(completed);
    if(!ids.length)return showHub(config.mode,config.words);
    const shared=state();
    const marks=getTogetherWordMarks(),seen=shared.practiceSeen??[],seed=recentRandom(), limit=config.mode==="words"&&config.words?.length===1?10:8;
    const items=config.mode==="topic"?practice.batch(ids[0],marks,seen,seed,limit,{misses:shared.practiceMisses}):
      practice.mix(ids,marks,seen,seed,limit,{words:config.words,misses:shared.practiceMisses});
    if(!items.length)return showHub(config.mode,config.words);
    session={l:config.mode==="topic"?item(ids[0]):null,config,items,i:0,right:0,skipped:0};
    active=null;phase="practice";drawPractice();window.scrollTo(0,0);
  }
  function chooseWord(word,from){
    const ids=practice.wordTopics(word).filter(completed);
    if(from&&ids.includes(from))return startPractice(from,word);
    if(ids.length===1)return startPractice(ids[0],word);
    if(!ids.length)return jumpPractice();
    const host=practiceHost();
    const panel=dom("section",undefined,"eng-panel eng-a1-lesson");host.append(panel);
    heading(panel,"Потренировать слово: "+word,"Выберите одну из уже пройденных тем.");
    panel.append(act(...ids.map(id=>b(item(id).title,()=>startPractice(id,word),true)),b("← К словарю",()=>switchTab("list"))));
  }
  function startPractice(id,focus=null){
    const l=item(id);if(!l)return jumpPractice();
    if(!isDone(l))return goLesson(id);
    const shared=state(), seed=recentRandom();
    session={l,focus,items:practice.batch(id,getTogetherWordMarks(),shared.practiceSeen??[],seed,focus?10:8,{focus,misses:shared.practiceMisses}),i:0,right:0,skipped:0};
    active=id;phase="practice";
    drawPractice();window.scrollTo(0,0);
  }
  function drawPractice(){
    const host=practiceHost(),s=session,q=s.items[s.i],l=s.l??(q?item(q.topic):null);
    const panel=dom("section",undefined,"eng-panel eng-a1-lesson");host.append(panel);
    if(s.config)panel.append(act(b("← К практике",()=>showHub(s.config.mode,s.config.words)),b("К карте A1",()=>goLesson())));
    else panel.append(act(b("← К уроку",()=>goLesson(l.id)),wordsButton(l)));
    const subtitle=s.config?.mode==="mixed"?"Смешанная серия":s.config?.mode==="words"?s.config.words.join(" · "):l.title+(s.focus?" · "+s.focus:"");
    heading(panel,"Составить предложения",subtitle);
    if(!q){
      const again=b("Новая серия",()=>s.config?startSeries(s.config):startPractice(l.id,s.focus),true);
      const next=!s.config?all[all.indexOf(l)+1]:null;
      panel.append(help(`Готово: ${s.right} из ${s.items.length} решено · пропущено: ${s.skipped}.`),
        act(again,...(next?[b("Следующая тема",()=>goLesson(next.id))]:[]),b("К карте A1",()=>goLesson())));
      return;
    }
    const rows=practice.words(l.id);
    panel.append(help(`Задание ${s.i+1} из ${s.items.length}. Напишите полный ответ, не вставляйте одно слово.`),dom("p",q.prompt,"eng-study-prompt"));
    const key=w=>w.toLowerCase().replace(/é/g,"e");
    const clues=[q.word,q.aux].filter(Boolean).map(w=>rows.find(row=>key(row[0])===key(w))).filter(Boolean);
    if(clues.length){
      const hint=dom("details");hint.append(dom("summary","Подсказка: слова к заданию"),dom("p",clues.map(([w,r])=>r+" → "+w).join(" · ")));panel.append(hint);
    }
    const input=dom("textarea");input.rows=2;input.lang="en";input.maxLength=500;input.setAttribute("aria-label","Ответ для практики");
    const fb=dom("div");fb.setAttribute("aria-live","polite");let resolved=false,wasWrong=false;
    let detail=explain(q.accept[0],l.id,q.why??l.rule);
    function replaceDetail(answer){
      const chosen=q.accept.find(t=>practice.normalize(t)===practice.normalize(answer))??q.accept[0];
      const replacement=explain(chosen,l.id,q.why??l.rule);
      if(detail&&replacement){detail.replaceWith(replacement);detail=replacement;}
    }
    const next=b("Дальше",()=>advance(false),true);next.hidden=true;
    const skip=b("Пропустить",()=>advance(true));
    const check=b("Проверить предложение",()=>{
      if(!input.value.trim()||resolved)return;
      const result=practice.verdict(q,input.value);
      if(result==="uncertain"){
        const typo=spell(q,input.value);
        if(typo){fb.replaceChildren(window.engSpelling.feedback(typo));return;}
      }
      const note=dom("div",undefined,"eng-feedback");note.dataset.verdict=result==="english"?"incorrect":result;
      if(result==="correct"){
        resolved=true;replaceDetail(input.value);input.readOnly=true;check.hidden=true;skip.hidden=true;next.hidden=false;
        note.append(dom("strong","Верно"),dom("p",q.why??l.rule??"Предложение соответствует заданию."));
      }else if(result==="incorrect"||result==="english"){
        note.append(dom("strong",result==="english"?"Напишите ответ по-английски":"Проверьте правило"),
          dom("p",result==="english"?"Составьте полное предложение.":q.why??l.rule??"Проверьте, где речь о новом предмете, а где об уже известном."));
        if(result==="incorrect"&&!wasWrong){
          wasWrong=true;
          const shared=state(), word=practice.key(q.word);
          const due=(shared.practiceMisses??={})[l.id]??={};
          due[word]={count:Math.min(3,(due[word]?.count??0)+1),due:E.after(E.date(),1),word};
          queue(l.id==="articles"?"a-reference":"core-"+l.id,true);
        }
      }else note.append(dom("strong","Не могу подтвердить эту формулировку офлайн"),dom("p","Не считаю ответ ошибкой. Можно свериться с образцом, переформулировать или пропустить."));
      fb.replaceChildren(note);
    },true);
    function advance(skipped){
      if(!skipped&&!resolved)return;
      const shared=state();shared.practiceSeen=[q.id,...(shared.practiceSeen??[]).filter(id=>id!==q.id)].slice(0,300);
      if(skipped)s.skipped++;
      else{
        s.right++;
        const words=shared.practiceMisses?.[l.id], w=practice.key(q.word);
        if(!wasWrong&&words?.[w]?.due<=E.date())delete words[w];
      }
      s.i++;save();drawPractice();
    }
    input.oninput=()=>fb.replaceChildren();
    const sample=dom("details");sample.append(dom("summary","Свериться с примером"),dom("p",q.accept[0]));
    panel.append(window.engExplain.beside(input,detail),act(check,next,skip),fb,sample);
  }
  function grade(l,input){
    const norm=s=>E.normalize(s).normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/[.!?;,]+\s*/g," ").replace(/\s+/g," ").trim();
    if(l.accept.some(x=>norm(x)===norm(input)))return "correct";
    if(l.wrong?.some(x=>norm(x)===norm(input)))return "incorrect";
    return "uncertain";
  }
  function renderBlockCheck(host,i){
    const c=checks[i],block=blocks[i];if(!c||!block)return showTopics();
    const panel=dom("div",undefined,"eng-panel eng-a1-lesson");host.append(panel);
    heading(panel,"Проверка блока",block.title);
    if(finished){
      panel.append(help("Аудиозадание зачтено. Теперь примените тему вслух."));
      firstUi.conversation(panel,"block-"+i);
      return;
    }
    panel.append(b("Послушать диалог",()=>speakExample(c.en),true));
    const fallback=dom("details");fallback.append(dom("summary","Показать текст вместо аудио"),dom("p",c.en));panel.append(fallback,dom("p",c.prompt,"eng-study-prompt"));
    const row=act(),result=help("");result.setAttribute("aria-live","polite");
    for(const offset of [1,0,2]){
      const idx=(offset+i)%c.options.length;
      row.append(b(c.options[idx],()=>{
        if(idx!==c.right){result.textContent="Не совсем. Послушай ещё раз и обрати внимание на деталь.";return;}
        state().checks[i]=E.date();save();
        result.textContent="Верно.";
        for(const node of row.children)node.disabled=true;
        panel.append(b("К ролевой задаче",()=>{finished=true;renderLesson();},true));
      }));
    }
    panel.append(row,result);
  }
  function renderFinal(){
    active=null;
    const host=by("engStudyCourse");host.replaceChildren();
    const panel=dom("div",undefined,"eng-panel eng-a1-lesson");
    panel.append(act(b("← Карта A1",showTopics)));
    heading(panel,"Итог A1: встреча в кафе","Пройдите четыре части самостоятельно или вдвоём. Это самопроверка навыков, не экзамен или сертификат.");
    const n="Зачтено аудиопроверок: "+Object.keys(state().checks).length+"/5.";
    panel.append(help(n),dom("p","1. Прочитай: Café open 10:00–18:00. Last orders 17:30. Что означает второе время?"),
      b("2. Послушать сообщение",()=>speakExample("Hi! Let’s meet at five outside the café. I’m coming by bus.")),
      dom("p","3. Подтверди место встречи и закажи напиток в разговоре ниже."),
      dom("p","4. Напиши короткое подтверждение: во сколько встретитесь, где и что ты хочешь заказать."));
    firstUi.conversation(panel,"final-a1");
    const key=dom("details");key.append(dom("summary","Сверить себя"),dom("p","Последний заказ принимают в 17:30. В аудио встреча в пять снаружи кафе, человек едет на автобусе. В письме проверь, что время и место совпали."));panel.append(key);
    host.append(panel);
  }
  function queue(id,wrong=false){
    if(!note(id))return false;
    const row=state().queue[id];
    state().queue[id]={due:E.date(),level:wrong?0:row?.level??0,errors:(row?.errors??0)+(wrong?1:0),attempt:row?.attempt??0};
    return save();
  }
  function queueButtons(id){
    const row=act(),message=help("");message.setAttribute("aria-live","polite");
    row.append(b("В повторение",()=>{
      message.textContent=queue(id)?"Добавлено в общее повторение.":"Браузер не смог сохранить отметку.";
    }));
    row.append(message);return row;
  }
  function articleNotes(parent,rule=null){
    for(const n of nuances.filter(x=>x.rule&&(!rule||x.rule===rule))){
      const panel=dom("details");panel.append(dom("summary",n.title),dom("p",n.note),queueButtons(n.id));parent.append(panel);
    }
  }
  function recordArticle(id,verdict){
    if(verdict!=="incorrect")return;
    const n=nuances.find(n=>n.links.includes(id));if(!n)return;
    queue(n.id,true);
  }
  function ready(errors){
    return Object.entries(state().queue).filter(([id,v])=>note(id)&&v.due<=E.date()&&((v.errors??0)>0)===errors)
      .sort((a,b)=>(b[1].errors??0)-(a[1].errors??0));
  }
  function reviewPanel(host,pane){
    const errors=pane==="errors";
    const panel=dom("section",undefined,"eng-a1-nuances");host.append(panel);
    heading(panel,errors?"Частые ошибки":"Нюансы и исключения",errors?
      "Здесь только то, в чём вы ошибались: правила и слова, которые пора перепроверить.":
      "Тонкие случаи из уроков и сохранённые исключения. Ваши ошибки вынесены отдельно.");
    if(errors){
      const now=E.date();
      const words=Object.entries(state().practiceMisses??{}).flatMap(([topic,rows])=>completed(topic)?Object.values(rows).filter(x=>x.due<=now).map(x=>({topic,word:x.word})):[]);
      if(words.length){
        panel.append(dom("h3","Слова для перепроверки"),help("То же слово в другом предложении."),act(...words.slice(0,6).map(x=>
          b(x.word+" · "+item(x.topic).title,()=>startPractice(x.topic,x.word)))));
      }
    }
    const selected=ready(errors)[0];
    if(!selected){
      panel.append(help(errors?"На сегодня нет правил с ошибками для перепроверки.":"На сегодня нет нюансов для повторения. В уроках их можно сохранить кнопкой «В повторение»."));return;
    }
    const [id,s]=selected,n=note(id),q=n.variants[(s.attempt??0)%n.variants.length];
    panel.append(dom("h3",errors?(n.title.replace(/^Нюанс: /,"")):n.title),dom("p",q.prompt,"eng-study-prompt"));
    const options=act(),result=dom("div");result.setAttribute("aria-live","polite");
    const choices=q.options.slice();
    const rotate=choices.length?((s.attempt??0)+1)%choices.length:0;
    for(const pick of [...choices.slice(rotate),...choices.slice(0,rotate)])options.append(b(pick,()=>{
      const correct=pick===q.answer;
      const row=E.schedule(s,!correct);
      state().queue[id]={...row,attempt:(s.attempt??0)+1};save();
      for(const node of options.children)node.disabled=true;
      result.append(dom("strong",correct?"Верно.":"Ответ: "+q.answer),dom("p",errors&&id.startsWith("core-")?(first.lessons[id.slice(5)]?.mistake??n.note):n.note),
        b(errors?"Следующая ошибка":"Следующий нюанс",()=>window.engStudy.showReview(pane),true));
    }));
    panel.append(options,result);
  }
  window.engA1={homeSummary,continueCourse,lessonNav,showTopics,rerender,open,completed,startPractice,chooseWord,showHub,jumpPractice,spell,articleNotes,recordArticle,reviewPanel,grade};
})();
