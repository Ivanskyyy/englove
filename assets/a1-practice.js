(() => {
  "use strict";
  // A bounded set of slots keeps word choice, grammar, and expected meanings consistent.
  const table=s=>s.split("|").map(x=>x.split(":"));
  const places=table("station:станция|bus stop:автобусная остановка|pharmacy:аптека|bank:банк|library:библиотека|park:парк|museum:музей|supermarket:супермаркет|café:кафе|hotel:отель");
  const home=table("lamp:лампа:lamps:лампы|chair:стул:chairs:стулья|book:книга:books:книги|box:коробка:boxes:коробки|shelf:полка:shelves:полки|mirror:зеркало:mirrors:зеркала|key:ключ:keys:ключи|cup:чашка:cups:чашки|bag:сумка:bags:сумки|window:окно:windows:окна");
  const family=table("brother:брат|sister:сестра|son:сын|daughter:дочь|cousin:двоюродный брат или сестра|uncle:дядя|aunt:тётя|friend:друг|neighbour:сосед|child:ребёнок");
  const actions=table("work:работать:works:работает|study:учиться:studies:учится|train:тренироваться:trains:тренируется|cook:готовить:cooks:готовит|read:читать:reads:читает|walk:гулять:walks:гуляет|swim:плавать:swims:плавает|dance:танцевать:dances:танцует|run:бегать:runs:бегает|drive:водить машину:drives:водит машину");
  const countries=table("Russia:Россия|China:Китай|Canada:Канада|Japan:Япония|France:Франция|Spain:Испания|Italy:Италия|Brazil:Бразилия|Germany:Германия|India:Индия");
  const days=table("Monday:понедельник|Tuesday:вторник|Wednesday:среда|Thursday:четверг|Friday:пятница|Saturday:суббота|Sunday:воскресенье");
  const ages=table("eighteen:18|nineteen:19|twenty:20|twenty-one:21|twenty-two:22|twenty-three:23|twenty-four:24|twenty-five:25|thirty:30|forty:40");
  const food=table("apple:яблоко:apples:яблок|egg:яйцо:eggs:яиц|banana:банан:bananas:бананов|sandwich:сэндвич:sandwiches:сэндвичей|orange:апельсин:oranges:апельсинов|carrot:морковь:carrots:морковок");
  const drinks=table("tea:чай:чая|coffee:кофе:кофе|water:вода:воды|milk:молоко:молока|juice:сок:сока");
  const colours=table("blue:синий|black:чёрный|white:белый|red:красный|green:зелёный|yellow:жёлтый|brown:коричневый|pink:розовый|orange:оранжевый|purple:фиолетовый");
  const weather=table("cold:холодно|hot:жарко|sunny:солнечно|windy:ветрено|cloudy:облачно|warm:тепло");
  const clothes=table("jacket:куртка|coat:пальто|umbrella:зонт|hat:шляпа|scarf:шарф|sweater:свитер");
  const freq=table("usually:обычно|often:часто|sometimes:иногда|always:всегда|never:никогда");
  const article=w=>/^[aeiou]/i.test(w)?"an":"a"; // only curated nouns with regular first sounds below
  const anchors=table("table:стол:столом:столе|desk:письменный стол:письменным столом:письменном столе|shelf:полка:полкой:полке|window:окно:окном:окне|door:дверь:дверью:двери");
  const local=(words,build)=>({words,build});
  const data={
    hello:local(countries,([w,r])=>[`Поздоровайтесь, представьтесь как Alex и скажите, что вы из этой страны: «${r}».`,
      [`Hi, I’m Alex. I’m from ${w}.`,`Hello, I am Alex. I am from ${w}.`,`Hi, my name is Alex. I’m from ${w}.`],[`Hi, I Alex. I from ${w}.`]]),
    questions:local(countries,([w,r])=>[`Уточните у собеседника: «Вы из этой страны? (${r})».`,
      [`Are you from ${w}?`,`Do you come from ${w}?`],[`Is you from ${w}?`,`Do you are from ${w}?`]]),
    introduce:local(countries,([w,r],i)=>{const [n,p]=i%2?["Anna","She"]:["Mark","He"];return [`Представьте ${n} и скажите, что она или он из этой страны: «${r}».`,
      [`This is ${n}. ${p} is from ${w}.`,`This is ${n}. ${p}’s from ${w}.`],[`This is ${n}. ${p} are from ${w}.`]];}),
    family:local(family,([w,r],i)=>{const [en,ru]=i%2?["He","У него"]:["She","У неё"];return [`Скажите: «${ru} есть ${r}».`,
      [`${en} has ${article(w)} ${w}.`,`${en} has got ${article(w)} ${w}.`],[`${en} have ${article(w)} ${w}.`]];}),
    details:local(ages,([w,r],i)=>{const [en,ru]=i%2?["She is","Ей"]:["I am","Мне"];return [`Скажите: «${ru} ${r}».`,
      [`${en} ${w}.`,`${en} ${r}.`,`${en} ${r} years old.`,`${en} ${w} years old.`],[`${en==="I am"?"I have":"She has"} ${r} years.`]];}),
    things:local(home,([w,r],i)=>{const [a,b]=i%2?["small","небольшой размер"]:["large","большой размер"];return [`Опишите предмет: «${r}», ${b}. Начните со слова «Это».`,
      [`It is a ${a} ${w}.`,`This is a ${a} ${w}.`,...(a==="large"?[`It is a big ${w}.`,`This is a big ${w}.`]:[])],[`It is a ${w} ${a}.`]];}),
    plural:local(home,([w,r,plural,rp],i)=>{const [n,nr]=i%2?["three","3"]:["two","2"];return [`Скажите, что видите ${nr} предмета. Слово в единственном числе: «${r}».`,
      [`I see ${n} ${plural}.`,`I can see ${n} ${plural}.`,`I see ${nr} ${plural}.`],[`I see ${n} ${w}.`]];}),
    articles:local([...home,...food.filter(([w])=>w==="egg"||w==="apple")],([w,r,plural,rp],i,anchor)=>{
      const [spot,ru,adj,on]=anchor??anchors[0];
      if(i===2)return [`Скажите, что видите один предмет: «${r}». Упомяните его впервые.`,
        [`I see ${article(w)} ${w}.`,`I can see ${article(w)} ${w}.`],[`I see ${article(w)==="an"?"a":"an"} ${w}.`,`I see ${w}.`],"Перед одним впервые названным предметом нужен a/an. Выбираем по звуку."];
      if(i===3)return [`Скажите, что вам нравятся «${rp}» вообще, не какие-то конкретные.`,
        [`I like ${plural}.`],[`I like the ${plural}.`],"Во множественном числе, когда говорим вообще, здесь артикль не нужен."];
      const en=i%2?"I see":"I found",intro=i%2?"Я вижу предмет":"Я нашёл предмет",prep=spot==="door"||spot==="window"?"by":"on",location=prep==="by"?"рядом с "+adj:"на "+on;
      return [`${intro}: «${r}». Вторым предложением скажите, что он находится ${location}. Снова назовите предмет, не заменяйте его на it.`,
        [`${en} ${article(w)} ${w}. The ${w} is ${prep} the ${spot}.`,...(prep==="by"?[`${en} ${article(w)} ${w}. The ${w} is next to the ${spot}.`]:[])],
        [`${en} ${article(w)} ${w}. A ${w} is ${prep} the ${spot}.`],"Первый раз вводим предмет через a/an, потом говорим об этом же предмете через the."];
    }),
    "this-that":local(home,([w,r,plural,rp],i)=>{const near=i%2;return [`Покажите на несколько предметов ${near?"рядом":"вдали"} («${rp}») и скажите, что они ваши.`,
      [`${near?"These":"Those"} ${plural} are mine.`,`${near?"These":"Those"} are my ${plural}.`],[`${near?"This":"That"} ${plural} are mine.`,`${near?"Those":"These"} ${plural} are mine.`]];}),
    there:local(home,([w,r,plural,rp],i)=>[i%2?`Скажите, что в комнате есть один предмет: «${r}».`:`Скажите, что в комнате есть ${rp} (две штуки).`,
      i%2?[`There is ${article(w)} ${w} in the room.`]:[`There are two ${plural} in the room.`,`There are 2 ${plural} in the room.`],
      i%2?[`There are ${article(w)} ${w} in the room.`]:[`There is two ${plural} in the room.`]]),
    place:local(home,([w,r],i,anchor)=>{const [spot,ru,adj]=anchor??anchors.at(-1),[en,local]=i%2?["next to","рядом с "+adj]:["near","недалеко от этого предмета: «"+ru+"»"];return [`Скажите, что предмет «${r}» находится ${local}.`,
      [`The ${w} is ${en} the ${spot}.`,...(i%2?[`The ${w} is beside the ${spot}.`]:[])],[`The ${w} are ${en} the ${spot}.`]];}),
    routine:local(actions,([w,r,third,rr],i)=>{const [en,ru]=i%2?["He","Он"]:["She","Она"];return [`Скажите: «${ru} ${rr} каждый день».`,[`${en} ${third} every day.`,`${en} ${third} daily.`],[`${en} ${w} every day.`]];}),
    "do-does":local(actions,([w,r,third,rr],i)=>{const [en,ru]=i%2?["he","он"]:["she","она"];return [`Спросите: «${ru} ${rr} каждый день?»`,[`Does ${en} ${w} every day?`,`Does ${en} ${w} daily?`],[`Does ${en} ${third} every day?`,`Do ${en} ${w} every day?`]];}),
    clock:local(days,([w,r],i)=>{const [n,nn]=i%2?["six","6"]:["seven","7"];return [`Скажите, что начинаете работать в ${nn} в этот день: «${r}».`,[`I start work at ${n} on ${w}.`,`I start working at ${nn} on ${w}.`,`I start work on ${w} at ${n}.`],[`I start work on ${n} at ${w}.`,`I start work at ${n} in ${w}.`]];}),
    frequency:local(actions,([w,r,third,rr],i)=>{const [a,b]=freq[i%freq.length];return [`Скажите: «Она ${b} ${rr}».`,[`She ${a} ${third}.`,...(a==="sometimes"?[`Sometimes she ${third}.`]:[])],[`She ${a} ${w}.`,...(a==="never"?[`She doesn’t never ${w}.`]:[])]];},freq),
    hobbies:local(actions.slice(4),([w,r,third],i)=>{const [en,ru]=i%2?["She","Она"]:["I","Я"];return [`Скажите: «${ru} ${en==="I"?"умею":"умеет"} ${r}».`,[`${en} can ${w}.`,`${en} ${en==="I"?"am":"is"} able to ${w}.`],[`${en} can to ${w}.`,`${en} can ${third}.`]];}),
    order:local([...drinks,...food],([w,r],i)=>{const en=drinks.some(([a])=>a===w)?w:`${article(w)} ${w}`;return [`Вежливо попросите это в кафе: «${r}». Употребите please.`,[`Can I have ${en}, please?`,`Could I have ${en}, please?`,`I’d like ${en}, please.`,`Can I get ${en}, please?`],[]];}),
    count:local([...drinks,...food],([w,r,form,ruPlural],i)=>{const drink=drinks.some(([a])=>a===w),count=i%2?"a cup":"a glass";return [drink?`Попросите ${i%2?"чашку":"стакан"} напитка: «${r}». Используйте please.`:`Попросите две штуки: «${r}». Используйте please.`,
      drink?[`${count} of ${w}, please.`,`Can I have ${count} of ${w}, please?`,`I’d like ${count} of ${w}, please.`]:[`Two ${form}, please.`,`Can I have two ${form}, please?`,`I’d like two ${form}, please.`],
      drink?[`${count} ${w}, please.`,`Can I have ${count} ${w}, please?`]:[`Two ${w}, please.`]];}),
    "some-any":local([...drinks,...food],([w,r,pl],i)=>{const drink=drinks.some(([a])=>a===w),en=drink?w:pl,p=drink?"much":"many";return [i%2?`Спросите: «Сколько (по количеству) нам нужно?». Продукт: «${r}».`:`Спросите продавца, есть ли у него продукт «${r}». Не указывайте количество.`,i%2?[`How ${p} ${en} do we need?`]:[`Do you have any ${en}?`,`Have you got any ${en}?`],i%2?[`How ${drink?"many":"much"} ${en} do we need?`]:[]];}),
    price:local(colours,([w,r])=>[`В магазине спросите: «У вас есть это в таком цвете?». Цвет: «${r}».`,[`Do you have it in ${w}?`,`Have you got it in ${w}?`,`Do you have this in ${w}?`],[`Do you have it on ${w}?`]]),
    town:local(places,([w,r],i)=>[i%2?`Спросите, где находится конкретное место: «${r}».`:`Спросите, есть ли поблизости такое место: «${r}».`,
      i%2?[`Where is the ${w}?`]:[`Is there a ${w} near here?`,`Is there a ${w} nearby?`,`Is there a ${w} around here?`],
      i%2?[`Where are the ${w}?`]:[`Are there a ${w} near here?`]]),
    directions:local(places,([w,r],i)=>{const [en,ru]=i%2?["right","направо"]:["left","налево"];return [`Объясните, что нужно повернуть ${ru} у этого места: «${r}».`,[`Turn ${en} at the ${w}.`,`Take a ${en} at the ${w}.`],[`Turn to ${en} at the ${w}.`]];}),
    weather:local(weather,([w,r],i)=>{const [garment,gr]=clothes[i%clothes.length],a=article(garment);return [`Скажите: «На улице ${r}». Потом попросите взять вещь: «${gr}».`,[`It is ${w} outside. Take ${a} ${garment}.`,`It is ${w} outside. Bring ${a} ${garment}.`],[`Is ${w} outside. Take ${a} ${garment}.`]];},clothes),
    meet:local(places,([w,r],i)=>{const [n,nn]=i%2?["six","6"]:["seven","7"];return [`Предложите встретиться в ${nn} у этого места: «${r}».`,[`Let’s meet at the ${w} at ${n}.`,`Let’s meet by the ${w} at ${n}.`,`Let’s meet at ${n} at the ${w}.`,`Let’s meet at the ${w} at ${nn}.`],[`Let’s to meet at the ${w} at ${n}.`]];}),
    message:local(places,([w,r],i)=>{const [n,nn]=i%2?["six","6"]:["seven","7"];return [`Напишите короткое сообщение: в пять не можете; предложите встретиться в ${nn} у места «${r}».`,[`I can’t at five. Let’s meet at the ${w} at ${n}.`,`I can’t meet at five. Let’s meet at the ${w} at ${n}.`,`I can’t at five. Let’s meet at ${n} at the ${w}.`],[`I don’t can at five. Let’s meet at the ${w} at ${n}.`]];})
  };
  const key=s=>s.toLowerCase().replace(/é/g,"e");
  const findMark=(marks,w)=>marks[w]??marks[key(w)]??marks[w.toLowerCase()];
  const extras=globalThis.engA1Extra??{};
  const practiceWords=id=>[...new Map([...(data[id]?.words??[]),...(data[id]?.extra??[]),
    ...(extras[id]??[]).map(({word,ru})=>[word,ru])].map(row=>[key(row[0]),row])).values()];
  data.frequency.extra=freq;
  data.weather.extra=clothes;
  data.articles.extra=anchors;
  data.place.extra=anchors;
  const links={frequency:freq,weather:clothes};
  function candidatesFor(id,marks={},seen=[],seed=0,exhaustive=false){
    const model=data[id];
    if(!model)return [];
    const hash=s=>[...s].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,(2166136261^seed)>>>0)/2**32;
    const pool=[];
    for(const word of model.words){
      // Try both ordinary contexts in each new series. Avoid repeating a target within a round.
      const anchorList=["articles","place"].includes(id)?anchors.filter(row=>row[0]!==word[0]&&(exhaustive||["solid","mastered"].includes(findMark(marks,row[0])))):[];
      const fallback=anchors.find(row=>row[0]!==word[0]);
      const choices=links[id]?.map((row,i)=>({i,extra:row[0]}))??(id==="articles"?[0,1,2,3]:[0,1]).flatMap(i=>{
        if(!["articles","place"].includes(id)||(id==="articles"&&i>=2))return [{i}];
        const bank=anchorList.length?anchorList:[fallback];
        return bank.map(anchor=>({i,extra:anchor[0],anchor}));
      });
      for(const {i,extra,anchor} of choices){
        const [prompt,accept,wrong,why]=model.build(word,i,anchor);
        const idKey=id+":"+word[0]+":"+i+(anchor?":"+anchor[0]:"");
        const main=findMark(marks,word[0]), second=extra&&findMark(marks,extra);
        pool.push({id:idKey,prompt,accept,wrong,why,word:word[0],aux:extra,mark:main,
          support:second==="solid"?24:second==="mastered"?14:0,
          novelty:-(seen.includes(idKey)?33:0)+10*hash(idKey)});
      }
    }
    for(const entry of extras[id]??[])for(const [i,row] of entry.rows.entries()){
      const idKey=id+":extra:"+entry.word+":"+i;
      const bonus=row.support.reduce((sum,w)=>sum+({solid:16,mastered:9}[findMark(marks,w)]??0),0);
      pool.push({...row,id:idKey,word:entry.word,mark:findMark(marks,entry.word),support:Math.min(32,bonus),
        novelty:-(seen.includes(idKey)?42:0)+10*hash(idKey)});
    }
    return pool.map(q=>({...q,topic:id}));
  }
  const weights={learning:5,mastered:2,solid:1};
  const allStatuses=Object.keys(weights);
  const weighted=(rows,weight,rng)=>{
    const sum=rows.reduce((n,x)=>n+weight(x),0);
    let point=rng()*sum;
    for(const x of rows){point-=weight(x);if(point<0)return x;}
    return rows.at(-1);
  };
  function pick(pool,seen,seed,limit,opts){
    const focus=new Set((opts.words??(opts.focus?[opts.focus]:[])).map(key));
    let rand=seed>>>0;
    const rng=opts.rng??(()=>{rand=(Math.imul(rand,1664525)+1013904223)>>>0;return rand/2**32;});
    const selected=[],used=new Set();
    while(selected.length<limit){
      const available=pool.filter(x=>!used.has(x.prompt)&&(!focus.size||focus.has(key(x.word))));
      const count=q=>selected.filter(x=>key(x.word)===key(q.word)).length;
      const viable=focus.size?available:available.filter(q=>count(q)<2);
      if(!viable.length)break;
      const topicCount=q=>selected.filter(x=>x.topic===q.topic).length;
      const minTopic=Math.min(...viable.map(topicCount));
      const evenTopics=opts.mix?viable.filter(q=>topicCount(q)===minTopic):viable;
      const present=allStatuses.filter(mark=>evenTopics.some(q=>q.mark===mark));
      const goal=!present.length?null:weighted(present,mark=>weights[mark],rng);
      const even=goal?evenTopics.filter(q=>q.mark===goal):evenTopics;
      const minWord=Math.min(...even.map(count));
      const freshTargets=even.filter(q=>count(q)===minWord);
      const unseen=even.filter(q=>!seen.includes(q.id));
      const freshUnseen=freshTargets.filter(q=>!seen.includes(q.id));
      const misses=q=>opts.misses?.[q.topic]?.[key(q.word)]?.count??0;
      const candidates=freshUnseen.length?freshUnseen:unseen.length?unseen:freshTargets.length?freshTargets:even;
      const next=weighted(candidates,q=>Math.max(1,12+q.support+9*Math.min(3,misses(q))+q.novelty*.1),rng);
      if(!next)break;
      selected.push(next);used.add(next.prompt);
    }
    return selected;
  }
  function batch(id,marks={},seen=[],seed=0,limit=8,opts={}){
    return pick(candidatesFor(id,marks,seen,seed,!!opts.focus),seen,seed,limit,opts);
  }
  function mix(ids,marks={},seen=[],seed=0,limit=8,opts={}){
    const pool=[...new Set(ids)].flatMap(id=>candidatesFor(id,marks,seen,seed,!!opts.words?.length));
    return pick(pool,seen,seed,limit,{...opts,mix:true});
  }
  function catalog(){
    const out=[];
    for(const id of Object.keys(data)){
      const rows=new Map();
      for(const q of candidatesFor(id,{},[],0,true)){
        const k=key(q.word);
        if(!rows.has(k))rows.set(k,new Set());
        rows.get(k).add(q.prompt);
      }
      out.push(...Array.from(rows,([word,prompts])=>({topic:id,word,count:prompts.size})));
    }
    return out;
  }
  const assignments=new Map(), eligibleTopics=new Map();
  for(const q of catalog()){
    if(!eligibleTopics.has(q.word))eligibleTopics.set(q.word,[]);
    eligibleTopics.get(q.word).push(q.topic);
    if(q.count<5)continue;
    if(!assignments.has(q.word))assignments.set(q.word,[]);
    assignments.get(q.word).push(q.topic);
  }
  const topicsForWord=w=>assignments.get(key(w))??[];
  const norm=s=>globalThis.engStudyEngine.normalize(s).normalize("NFD").replace(/\p{Diacritic}/gu,"").replace(/[.!?;,]+\s*/g," ").replace(/\b(\w+)'(m|s|re)\b/g,(match,w,t)=>{
      if(w==="i"&&t==="m")return "i am";
      if(["he","she","it","there","where","this","that"].includes(w)&&t==="s")return w+" is";
      return match;
    }).replace(/\bdoes not\b/g,"doesn't").replace(/\bdo not\b/g,"don't").replace(/\bcan not\b|\bcannot\b/g,"can't").replace(/\blet us\b/g,"let's").replace(/[‐‑-]/g," ").replace(/\s+/g," ").trim();
  function verdict(task,answer){
    const text=norm(answer);
    if(!/[a-z]/.test(text))return "english";
    if(task.accept.some(x=>norm(x)===text))return "correct";
    if(task.wrong.some(x=>norm(x)===text))return "incorrect";
    return "uncertain";
  }
  globalThis.engA1Practice={words:practiceWords,batch,mix,verdict,normalize:norm,wordTopics:topicsForWord,eligibleWordTopics:w=>eligibleTopics.get(key(w))??[],key,catalog,weights};
})();
