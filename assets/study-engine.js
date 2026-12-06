(() => {
  "use strict";
  const words = globalThis.engStudyWords;
  const byWord = new Map(words.map(w => [w.en,w]));
  const normalize = value => String(value).normalize("NFKC").toLowerCase().replace(/[‘’]/g,"'").trim().replace(/\s+/g," ").replace(/\s+([,.!?])/g,"$1").replace(/[.!?]+$/,"");
  const articleRules = {
    indefinite:"a / an по звуку",
    definite:"Первое и повторное упоминание",
    zero:"Общее значение без артикля",
    fixed:"Устойчивые выражения"
  };
  const clauses = {
    see:{en:"I can see", alt:["I see"], ru:"Скажи, что видишь"},
    have:{en:"I have", alt:["I've got","I have got"],ru:"Скажи, что у тебя есть"},
    need:{en:"I need",alt:[],ru:"Скажи, что тебе нужен один предмет"},
    want:{en:"I want",alt:["I'd like","I would like"],ru:"Скажи, что хочешь"},
    there:{en:"There is",alt:["There's"],ru:"Скажи, что здесь есть"}
  };
  const allowedTypes = new Set(["indefinite","definite","zero","fixed","plural","have"]);
  const date = () => new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Yakutsk"});
  const after = (day,n) => {
    const d=new Date(day+"T00:00:00Z");
    d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);
  };
  function status(state,old,w) {
    return state.words[w] ?? ({mastered:"known",learning:"learning",solid:"solid"}[old[w]]) ?? "unset";
  }
  function allWords(state,old) {
    return [...words,...Object.keys(old).filter(w=>!byWord.has(w)&&["mastered","learning","solid"].includes(old[w])&&w.length<=60)
      .map(en=>({en,ru:"Из твоего списка «Слова»",group:"Мои слова",level:"",article:"-",plural:""}))];
  }
  function fixedTask(id,prompt,sample,why,accepted=[],word="") {
    return {id,prompt,sample,why,accept:[sample,...accepted],rule:"fixed",word};
  }
  function variantsFor(w,type) {
    const {en,ru,article,plural}=w;
    const people=w.group==="Семья и люди", objects=w.group==="Дом и вещи";
    const hint=`Целевое слово: ${en} (${ru}).`;
    const tasks=[];
    const make=(key,prompt,frames,tail="",why="",pattern="")=>{
      const accept=frames.map(f=>f+" "+tail);
      tasks.push({id:`${type}:${en}:${key}`,rule:type,prompt,word:en,accept,sample:accept[0]+".",why,pattern});
    };
    if (type==="indefinite" && article!=="-") {
      const keys=people?["see","there"]:["see","have","need","want","there"];
      for (const k of keys) {
        const c=clauses[k];
        make(k,`${c.ru}: «${ru}». Это один неуточнённый предмет или человек. ${hint}`,
          [c.en,...c.alt],`${article} ${en}${k==="there"?" here":""}`,`Здесь нужен «${article} ${en}»: выбор a/an зависит от первого звука.`,"article");
      }
    }
    if (type==="definite" && article!== "-" && (objects || people || ["ticket","passport","suitcase","backpack","wallet","receipt","envelope","package","sandwich","apple","egg","orange"].includes(en))) {
      for (const k of (people?["see","there"]:["see","have","there"])) {
        for (const [place,ruPlace] of [["here","здесь"],["there","там"]]) {
          if(k==="there"&&place==="here") continue;
          const c=clauses[k];
          const firstTail=article+" "+en+(k==="there"?" here":"");
          // Avoid a contradictory location or a bare spatial prompt for a person.
          if(k==="there")continue;
          const starts=[c.en,...c.alt];
          const accept=starts.flatMap(start=>[`${start} ${firstTail}. The ${en} is ${place}`,`${start} ${firstTail}, and the ${en} is ${place}`,`${start} ${firstTail} and the ${en} is ${place}`]);
          tasks.push({id:`${type}:${en}:${k}:${place}`,rule:type,word:en,accept,sample:accept[0]+".",
            prompt:`${c.ru}: «${ru}». Затем скажи, что тот же предмет или человек ${ruPlace}. Во второй части снова назови его существительным, без it. ${hint}`,
            why:`Сначала «${firstTail}», потом «the ${en}», если ты называешь этот же предмет ещё раз.`,pattern:"pair"});
        }
      }
    }
    if(type==="zero" && w.group==="Еда и кафе" && !["breakfast","lunch","dinner","menu","glass"].includes(en)) {
      const object=article==="-"?en:plural;
      make("like",`Скажи, что тебе нравится «${ru}» вообще, не конкретная порция или конкретный предмет. ${hint}`,["I like","I love","I enjoy"],object,`В общем значении здесь «${object}» без артикля.`,"zero");
      make("dislike",`Скажи, что тебе не нравится «${ru}» вообще. ${hint}`,["I don't like","I do not like","I dislike"],object,`Ты говоришь в общем, поэтому «${object}» без артикля.`,"zero");
    }
    if(type==="plural" && article!=="-") {
      for (const [n,ruN] of [["two","два"],["three","три"],["four","четыре"]]) {
        make(n,`Напиши: «Я вижу ${ruN}» + слово «${ru}» во множественном числе. ${hint}`,
          ["I see "+n,"I can see "+n],plural,`После «${n}» нужна форма «${plural}».`,"plural");
      }
    }
    return tasks;
  }
  const fixed = [
    fixedTask("fixed:school","Скажи, что ходишь в школу как ученик. Используй «go».","I go to school.","В значении «учиться в школе» ставим school без артикля.",["I go to school every day"],"school"),
    fixedTask("fixed:bed","Напиши: «Я хочу лечь спать». Используй «go».","I want to go to bed.","Выражение go to bed означает «лечь спать».",["I'd like to go to bed"],"bed"),
    fixedTask("fixed:breakfast","Скажи, что завтракаешь дома. Используй «have».","I have breakfast at home.","С названием обычного приёма пищи артикль не нужен.",["I eat breakfast at home"],"breakfast")
  ];
  const sampleByType={
    indefinite:["lamp","umbrella","book","egg","engineer","receipt"], definite:["lamp","window","book","shelf","friend","umbrella"],
    zero:["water","apple","milk","coffee","banana","tea"], plural:["box","shelf","woman","child","egg","book"], fixed:[]
  };
  const forWord=(w,rule)=>rule==="fixed"?fixed.filter(q=>q.word===w.en):variantsFor(w,rule);
  const knownTypes = new Set(["correct","incorrect","uncertain"]);
  function grade(q,input) {
    const answer=normalize(input);
    const ok = text => ({verdict:"correct",explanation:text,correction:""});
    const bad = text => ({verdict:"incorrect",explanation:text,correction:q.sample});
    const uncertain = explanation=>({verdict:"uncertain",explanation,correction:""});
    if(!/[a-z]/.test(answer))return bad("Напиши ответ по-английски.");
    const accept=q.accept.map(normalize);
    if(accept.includes(answer)) {
      return ok(q.why);
    }
    const w=byWord.get(q.word);
    if(w && q.pattern) {
      // Only mark a known grammatical error when the rest matches an allowed meaning.
      const re = text=>text.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
      if(["article","pair","zero"].includes(q.pattern)) {
        const nouns=[w.en,w.plural].filter(Boolean).map(re).join("|");
        const swap = str => str.replace(new RegExp(`\\b(?:(?:a|an|the) )?(${nouns})(?=$|[^a-z])`,"g"),"~$1");
        if(accept.some(a=>swap(a)===swap(answer)))return bad(q.why);
      }
      if(q.pattern==="plural"&&accept.some(a=>a.endsWith(" "+w.plural)&&a.slice(0,-w.plural.length)+w.en===answer))return bad(q.why);
    }
    return uncertain("Не могу надёжно оценить эту формулировку офлайн. Не записываю её как ошибку. Попробуй более короткий вариант или посмотри образец.");
  }
  function pairContext(target,place){
    if(target.en===place.en||!["Дом и вещи","Еда и кафе","Магазин и город","Покупки и поездки","Дома и на работе"].includes(target.group)||target.article==="-")return null;
    const prefix=target.article+" "+target.en;
    const suffix="The "+target.en+" is next to the "+place.en;
    const accept=["I see","I can see","I can spot"].flatMap(v=>[`${v} ${prefix}. ${suffix}`,`${v} ${prefix}, and ${suffix.toLowerCase()}`]);
    return {id:"definite:"+target.en+":near:"+place.en,rule:"definite",word:target.en,sample:accept[0]+".",accept,
      prompt:`Скажи, что видишь «${target.ru}». Затем уточни, что этот предмет находится рядом с «${place.ru}». Повтори существительное во второй части. Слова: ${target.en}, next to, ${place.en}.`,
      why:`Сначала «${prefix}», затем «the ${target.en}»: это тот же предмет.`,pattern:"pair",pairContext:true};
  }
  function makeBatch({state,old,types,limit=10,review=false,prefer=[],nonce=0}) {
    const uniq=[...new Set(types)].filter(x=>allowedTypes.has(x));
    const pool=words.filter(w=>["known","learning","solid"].includes(status(state,old,w.en)));
    // Include a labelled starter bank when reviewing, or when the marked words do not support a rule.
    const options=new Map();
    for(const rule of uniq) {
      let tasks=pool.flatMap(w=>forWord(w,rule));
      if(rule==="definite"){
        const places=pool.filter(x=>["window","door","table","shelf","bed","sofa","sink"].includes(x.en)&&status(state,old,x.en)==="known");
        tasks.push(...pool.flatMap(w=>places.map(place=>pairContext(w,place)).filter(Boolean)));
      }
      if(review || tasks.filter(q=>status(state,old,q.word)!=="solid").length<3) {
        const fallback=(review?words:sampleByType[rule]??[]).flatMap(w=>{
          const word=typeof w==="string"?byWord.get(w):w;return word?forWord(word,rule):[];
        });
        tasks.push(...fallback);
        if(rule==="fixed")tasks.push(...fixed);
      }
      options.set(rule,[...new Map(tasks.map(q=>[q.id,q])).values()]);
    }
    const selected=[], used=new Set(), wordCount={};
    const hash=s=>[...s].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,(2166136261^nonce)>>>0);
    for(let i=0;i<limit;i++) {
      const rule=(i<prefer.length&&options.has(prefer[i]))?prefer[i]:uniq[(i-prefer.length+uniq.length*limit)%uniq.length];
      const candidates=[...(options.get(rule)??[]),...[...options].filter(([r])=>r!==rule).flatMap(([,a])=>a)].filter(q=>!used.has(q.id));
      const target=i%10<7;
      const weight=q=>{
        const st=status(state,old,q.word);
        const misses=state.wordErrors[q.word]??0;
        const seen=state.seen.indexOf(q.id);
        return (q.rule===rule?40:0)+(q.pairContext?3:0)+(st==="learning"?(target?67:26):st==="known"?(target?34:67):st==="solid"?(i%10===9?19:-99):0)
          +Math.min(3,misses)*6 - (seen<0?0:44*(1-seen/Math.max(1,state.seen.length))) - (wordCount[q.word]??0)*30 + hash(q.id)/2**32;
      };
      candidates.sort((a,b)=>weight(b)-weight(a));
      const q=candidates[0];if(!q)break;
      used.add(q.id);wordCount[q.word]=(wordCount[q.word]??0)+1;
      selected.push({...q,scaffold:!["known","learning","solid"].includes(status(state,old,q.word))});
    }
    return selected;
  }
  const newState=()=>({words:{},seen:[],wordErrors:{},topics:{},daily:null});
  const newTopic=()=>({done:{},answers:{},passed:null,rules:{}});
  function schedule(row,wrong,day=date()) {
    const level=wrong?0:Math.min((row?.level??0)+1,4);
    return {level,due:after(day,wrong?1:[1,2,4,7,14][level]),errors:wrong?(row?.errors??0)+1:Math.max(0,(row?.errors??0)-1)};
  }
  function safeText(x,max=1000){return typeof x==="string"&&x.trim().length>0&&x.length<=max;}
  const validId=x=>typeof x==="string"&&/^[a-z][a-z0-9-]{0,49}$/.test(x)&&!["constructor","prototype","tostring","en-articles-a1-a2"].includes(x);
  function renderDrill(template,word){return template.replace(/\{\{(en|ru|plural|article)\}\}/g,(_,k)=>word[k]);}
  const asAction = new Set("wake up|work|study|train|rest|have|want|need|buy|open|close|listen|wait|forget|read|write|eat|drink|walk|wash|sleep|live|borrow|lend|repair|return|prepare|tidy up|book a room|pay by card".split("|"));
  const drillWordOK=(v,w)=>(!v.group||v.group===w.group)&&(v.kind==="count"?w.article!=="-":v.kind==="action"?asAction.has(w.en):true);
  function drills(m,{state,old,limit=10,review=false,nonce=0}){
    if(!m.drills?.length)return [];
    const opts=[];
    for(const v of m.drills)for(const w of words.filter(w=>drillWordOK(v,w))){
      const st=status(state,old,w.en);
      const scaffold=!(st==="known"||st==="learning");
      const fill=template=>renderDrill(template,w);
      opts.push({id:v.id+":"+w.en,topic:m.id,rule:v.rule,word:w.en,scaffold,
        prompt:fill(v.prompt),sample:fill(v.sample),why:fill(v.why),accept:v.accept.map(fill)});
    }
    const used=new Set(),counts=new Map(),output=[];
    function hash(s){return [...s].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,(2166136261^nonce)>>>0)/2**32;}
    while(output.length<limit&&output.length<opts.length){
      const onLearning=output.length%10<7;
      const weight=q=>{
        const st=status(state,old,q.word),i=state.seen.indexOf(q.id);
        return (st==="learning"?(onLearning?68:32):st==="known"?(onLearning?42:68):-72)
          +Math.min(3,state.wordErrors[q.word]??0)*6-(counts.get(q.word)??0)*30-(i<0?0:30*(1-i/Math.max(1,state.seen.length)))+hash(q.id);
      };
      const q=opts.filter(q=>!used.has(q.id)).sort((a,b)=>weight(b)-weight(a))[0];
      if(!q||(!review&&q.scaffold&&output.length>=5))break;
      used.add(q.id);counts.set(q.word,(counts.get(q.word)??0)+1);output.push(q);
    }
    return output;
  }
  function validateModule(m) {
    if(!m||m.version!==1||!validId(m.id)||!safeText(m.title,100)||!["A1","A2","B1"].includes(m.level)||!safeText(m.goal,500))return false;
    if(!Array.isArray(m.lessons)||m.lessons.length<1||m.lessons.length>12||!Array.isArray(m.test)||m.test.length<3||m.test.length>50||!Array.isArray(m.review)||m.review.length<4||m.review.length>80)return false;
    const ids=new Set();
    function unique(x){if(!validId(x)||ids.has(x))return false;ids.add(x);return true;}
    const lessonOK=x=>x&&unique(x.id)&&safeText(x.title,110)&&safeText(x.theory,6000)&&Array.isArray(x.examples)&&x.examples.length>0&&x.examples.length<=20&&x.examples.every(e=>e&&safeText(e.en,400)&&safeText(e.ru,400))&&Array.isArray(x.pitfalls)&&x.pitfalls.length<=20&&x.pitfalls.every(p=>safeText(p,750));
    const rules=new Set(m.lessons.map(x=>x?.id));
    const taskOK=q=>q&&unique(q.id)&&rules.has(q.rule)&&safeText(q.prompt,500)&&safeText(q.why,500)&&(
      (q.type==="choice"&&Array.isArray(q.options)&&q.options.length>=2&&q.options.length<=6&&new Set(q.options).size===q.options.length&&q.options.every(a=>safeText(a,220))&&q.options.includes(q.answer))||
      (q.type==="write"&&Array.isArray(q.accept)&&q.accept.length>=1&&q.accept.length<=30&&q.accept.every(a=>safeText(a,350))&&q.accept.includes(q.sample))
    );
    const vocabOK = m.vocabulary===undefined || (Array.isArray(m.vocabulary)&&m.vocabulary.length<=24&&m.vocabulary.every(w=>byWord.has(w)));
    const drillOK = v=>v&&unique(v.id)&&rules.has(v.rule)&&["count","action","any"].includes(v.kind)
      &&(v.group===undefined||words.some(w=>w.group===v.group))&&words.some(w=>drillWordOK(v,w))
      &&safeText(v.prompt,450)&&/\{\{(?:en|ru)\}\}/.test(v.prompt)&&safeText(v.sample,300)
      &&/\{\{(?:en|plural)\}\}/.test(v.sample)&&safeText(v.why,450)&&Array.isArray(v.accept)&&v.accept.length>0&&v.accept.length<=12
      &&v.accept.includes(v.sample)&&[v.sample,v.prompt,v.why,...v.accept].every(x=>safeText(x,450)&&!/[{}]/.test(x.replace(/\{\{(?:en|ru|plural|article)\}\}/g,"")));
    const drillsOK=m.drills===undefined||(Array.isArray(m.drills)&&m.drills.length>=1&&m.drills.length<=25);
    return vocabOK&&drillsOK&&m.lessons.every(lessonOK)&&m.test.every(taskOK)&&m.review.every(taskOK)&&(m.drills??[]).every(drillOK)&&m.lessons.every(l=>[m.test,m.review].every(bank=>bank.some(q=>q.rule===l.id)))&&(m.practice===undefined||m.practice==="plural");
  }
  globalThis.engStudyEngine={words,allWords,status,articleRules,date,after,grade,makeBatch,newState,newTopic,schedule,validateModule,normalize,knownTypes,drills};
})();
