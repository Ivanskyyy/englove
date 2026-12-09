(() => {
  "use strict";
  const content=globalThis.engFirstBlock;
  const labels=["Послушать","Разобрать","Написать","Разговор"];
  const mk=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
  const b=(t,f,primary=false)=>{const n=mk("button",t,primary?"eng-primary":"eng-secondary");n.type="button";n.onclick=f;return n;};
  const actions=(...items)=>{const n=mk("div",undefined,"eng-actions");n.append(...items);return n;};
  const help=s=>mk("p",s,"eng-help");
  const live=()=>{const n=mk("div");n.setAttribute("role","status");return n;};
  function h(parent,title,text){parent.append(mk("h3",title),...(text?[help(text)]:[]));}
  function details(title,...children){const d=mk("details");d.append(mk("summary",title),...children);return d;}
  function words(s){const n=mk("p",s);n.lang="en";return n;}

  let playing=null;
  new MutationObserver(()=>{if(playing&&!playing.isConnected){playing.pause();playing=null;}}).observe(document.body,{subtree:true,childList:true});
  const stamp=t=>Number.isFinite(t)?Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0"):"0:00";
  function player(id,text,api){
    const wrapper=mk("div",undefined,"eng-first-player");
    const audio=mk("audio");
    audio.preload="metadata";audio.src="assets/a1-audio/"+id+".mp3";
    audio.hidden=true;audio.setAttribute("aria-label","Диалог");
    const status=live();
    const fallback=b("Системная озвучка",()=>api.speak(text));fallback.hidden=true;
    const playButton=b("",()=>{if(audio.paused)start();else audio.pause();},true);
    playButton.className="eng-audio-play";playButton.title="Воспроизвести";playButton.setAttribute("aria-label","Воспроизвести");
    const slider=mk("input");slider.type="range";slider.min="0";slider.max="1";slider.step="0.05";slider.value="0";slider.disabled=true;
    slider.className="eng-audio-range";slider.setAttribute("aria-label","Позиция в записи");
    const clock=mk("span","0:00 / 0:00","eng-audio-clock");clock.setAttribute("aria-hidden","true");
    const track=mk("div",undefined,"eng-audio-track");track.append(slider,clock);
    const speedBox=mk("div",undefined,"eng-audio-speeds");speedBox.setAttribute("role","group");speedBox.setAttribute("aria-label","Скорость записи");
    const speed=[];
    for(const [text,rate,label] of [["1×",1,"Обычная скорость"],["0,8×",.8,"Медленнее"]]){
      const btn=b(text,()=>{
        audio.defaultPlaybackRate=rate;audio.playbackRate=rate;
        for(const row of speed)row.btn.setAttribute("aria-pressed",String(row.rate===rate));
      });
      btn.setAttribute("aria-label",label);btn.setAttribute("aria-pressed",String(rate===1));btn.title=label;
      speed.push({btn,rate});speedBox.append(btn);
    }
    const layout=mk("div",undefined,"eng-audio-layout");layout.append(playButton,track,speedBox);
    function start(){audio.play().catch(fail);}
    function fail(){
      playButton.disabled=true;slider.disabled=true;fallback.hidden=false;
      status.textContent="Не удалось проиграть запись. Можно открыть текст или выбрать системное чтение.";
    }
    function sync(){
      const max=Number.isFinite(audio.duration)?audio.duration:0;
      const t=audio.currentTime;
      slider.disabled=!max;slider.max=max||1;slider.value=Math.min(t,max);
      slider.style.setProperty("--eng-audio-progress",(max?100*t/max:0).toFixed(2)+"%");
      slider.setAttribute("aria-valuetext",stamp(t)+" из "+stamp(max));
      clock.textContent=stamp(t)+" / "+stamp(max);
    }
    function playState(){
      const isPaused=audio.paused||audio.ended;
      playButton.dataset.playing=String(!isPaused);
      playButton.title=isPaused?"Воспроизвести":"Пауза";playButton.setAttribute("aria-label",playButton.title);
    }
    slider.addEventListener("input",()=>{if(Number.isFinite(audio.duration))audio.currentTime=+slider.value;sync();});
    for(const event of ["loadedmetadata","timeupdate","seeked","durationchange"])audio.addEventListener(event,sync);
    audio.addEventListener("play",()=>{if(playing&&playing!==audio)playing.pause();playing=audio;playState();});
    for(const event of ["pause","ended"])audio.addEventListener(event,playState);
    audio.addEventListener("error",fail);
    wrapper.append(audio,layout,fallback,status);return wrapper;
  }
  function dialogue(parent,id,d,api){
    h(parent,"Сначала только на слух","Послушайте один раз без текста. Затем ответьте на вопросы. Можно слушать несколько раз.");
    parent.append(player(id,d.scene.map(l=>l.en).join(" "),api));
    const transcript=d.scene.map(l=>{
      const row=mk("li"),label=mk("strong",l.speaker+": "), en=mk("span",l.en);en.lang="en";
      row.append(label,en);const why=api.explain(l.en);if(why)row.append(why);return row;
    });
    const ol=mk("ol",undefined,"eng-first-transcript");ol.append(...transcript);
    const translations=mk("ul",undefined,"eng-first-transcript");translations.append(...d.scene.map(l=>mk("li",l.speaker+": "+l.ru)));
    parent.append(details("Текст диалога",ol,details("Показать перевод",translations)));
  }
  function choice(parent,q,s,key,safe,api,onProgress){
    const box=mk("div",undefined,"eng-first-task");
    box.append(mk("p",q.prompt,"eng-study-prompt"));
    const msg=live(), seen=new Set(),row=mk("div",undefined,"eng-options");
    const correctText=q.options[q.right];
    const hasEnglish=/[a-z]{2}/i.test(correctText)&&!/[а-яё]/i.test(correctText);
    const refresh=()=>{
      if(s[key]!==true)return;
      [...row.children].forEach((btn,i)=>{btn.disabled=true;if(i===q.right)btn.dataset.result="correct";});
      msg.replaceChildren(mk("strong","Верно. "),document.createTextNode(q.why));
      const detail=hasEnglish?api.explain(correctText,q.why):null;if(detail)msg.append(detail);
    };
    q.options.forEach((value,i)=>{
      const btn=b(value,()=>{
        if(i!==q.right){
          btn.dataset.result="wrong";
          msg.textContent="Пока нет. "+(safe?"Послушайте ещё раз или откройте текст.":q.why);
          if(!seen.has(i)){seen.add(i);api.onWrong();}
          return;
        }
        s[key]=true;
        api.save();refresh();onProgress();
      });
      btn.className="eng-option";row.append(btn);
    });
    box.append(row,msg);parent.append(box);refresh();
  }
  function writing(parent,q,s,key,api,onProgress){
    const box=mk("div",undefined,"eng-first-task");
    box.append(mk("p",q.prompt,"eng-study-prompt"));
    const msg=live(),input=mk("textarea");
    input.rows=2;input.maxLength=400;input.lang="en";input.setAttribute("aria-label",q.prompt);
    let noted=false,why=api.explain(q.accept[0],q.why);
    function exact(value){
      const same=q.accept.find(t=>globalThis.engA1Practice.normalize(t)===globalThis.engA1Practice.normalize(value))??q.accept[0];
      const refreshed=api.explain(same,q.why);
      if(refreshed&&why){why.replaceWith(refreshed);why=refreshed;}
    }
    const run=b("Проверить предложение",()=>{
      if(!input.value.trim())return;
      const verdict=api.grade(q,input.value);
      msg.replaceChildren();
      if(verdict==="correct"){
        s[key]=true;api.save();msg.textContent="Верно. "+q.why;exact(input.value);
        input.readOnly=true;run.disabled=true;onProgress();return;
      }
      if(verdict==="incorrect"||verdict==="english"){
        msg.textContent=verdict==="english"?"Напишите ответ по-английски.":"Исправьте правило. "+q.why;
        if(verdict==="incorrect"&&!noted){noted=true;api.onWrong();}
        return;
      }
      const typo=api.spell(q,input.value);
      if(typo)msg.append(globalThis.engSpelling.feedback(typo));
      else msg.textContent="Этот вариант не получилось проверить офлайн. Можно свериться с образцом или немного переформулировать.";
    },true);
    input.addEventListener("input",()=>msg.replaceChildren());
    if(s[key]===true){input.value=q.accept[0];input.readOnly=true;run.disabled=true;msg.textContent="Задание зачтено. Здесь показан образец.";}
    box.append(globalThis.engExplain.beside(input,why),actions(run),msg,details("Показать образец",words(q.accept[0])));parent.append(box);
  }
  let preferredMode=engMode.mode;
  try{const saved=engStore.getItem("englove_speaking_mode");if(engMode.mode==="pair"&&(saved==="solo"||saved==="pair"))preferredMode=saved;}catch{}
  function fullDialog(area,plan,api){
    area.append(player(plan.full,plan.turns.map(t=>t.en).join(" "),{speak:api?.speak??(text=>globalThis.speak?.(text))}));
    const list=mk("ol",undefined,"eng-first-transcript");
    for(const t of plan.turns){
      const li=mk("li"),en=mk("span",t.en);
      en.lang="en";li.append(mk("strong",plan.roles[t.speaker]+": "),en);
      const why=api?.explain?.(t.en)??globalThis.engExplain?.panel(t.en);
      if(why)li.append(why);
      list.append(li);
    }
    area.append(details("Текст полного диалога",list));
  }
  function solo(parent,plan,api){
    const area=mk("section",undefined,"eng-speaking-turn");
    parent.append(area);
    let own=null,i=0,slow=false;
    function clear(){
      if(playing&&area.contains(playing)){playing.pause();playing=null;}
      area.replaceChildren();
    }
    function choose(){
      clear();own=null;i=0;
      h(area,"Выбери свою роль","В записи прозвучит только собеседник. Свои реплики говори вслух. Можно пройти любую одну роль.");
      const row=actions(...["A","B"].map(key=>{
        const choice=b(plan.roles[key],()=>begin(key));choice.setAttribute("aria-label",plan.roles[key]);
        const first=plan.turns[0]?.speaker===key;
        choice.append(mk("small",first?"Начинаешь разговор":"Отвечаешь собеседнику"));
        return choice;
      }));
      row.classList.add("eng-speaking-role-choices");area.append(row);
    }
    function focus(){area.querySelector("h3")?.focus({preventScroll:true});}
    function begin(key){own=key;i=0;draw();focus();}
    function next(){i++;draw();focus();}
    function draw(previous=null){
      clear();
      const head=(title,text)=>{h(area,title,text);area.querySelector("h3").tabIndex=-1;};
      if(i>=plan.turns.length){
        head("Диалог завершён","Сверь свою версию с примером. Не обязательно было ответить слово в слово.");
        fullDialog(area,plan,api);
        const other=own==="A"?"B":"A";
        area.append(actions(b("Сменить роль: "+plan.roles[other],()=>begin(other),true),b("Повторить свою роль",()=>begin(own)),b("К выбору роли",choose)));return;
      }
      const t=plan.turns[i];
      if(t.speaker===own){
        head("Твоя реплика","Ход "+(i+1)+" из "+plan.turns.length+" · "+plan.roles[own]);
        const cue=mk("div",undefined,"eng-speaking-cue");cue.append(help(t.cue));
        const forward=b(i===plan.turns.length-1?"Ответил · свериться":"Ответил · дальше",next,true);
        area.append(cue,actions(forward,b("К выбору роли",choose)));
        if(previous){
          const replay=player(previous.file,previous.en,{speak:api?.speak??(text=>globalThis.speak?.(text))});
          area.append(details("Ещё раз послушать собеседника",replay));
        }
      } else {
        head("Говорит собеседник","Ход "+(i+1)+" из "+plan.turns.length+" · "+plan.roles[t.speaker]);
        const record=mk("audio");record.src="assets/a1-audio/"+t.file+".mp3";record.preload="none";record.hidden=true;record.playbackRate=slow ? .8 : 1;
        const msg=live();
        const fail=()=>{msg.textContent="Запись не запустилась. Открой текст реплики, чтобы продолжить.";};
        const move=()=>{i++;draw(t);focus();};
        const forward=b(i===plan.turns.length-1?"К сверке":"К моей реплике",move,true);forward.hidden=true;
        const transcript=details("Показать текст реплики",words(t.en));
        transcript.ontoggle=()=>{if(transcript.open)forward.hidden=false;};
        const play=b("▶ Послушать собеседника",()=>{
          if(playing&&playing!==record)playing.pause();
          if(!record.paused){record.pause();return;}
          if(record.ended)record.currentTime=0;
          record.play().catch(fail);
        },true);
        record.onplay=()=>{playing=record;play.textContent="Пауза";msg.textContent="Говорит собеседник.";};
        record.onpause=()=>{play.textContent="▶ Послушать собеседника";};
        record.onended=move;
        const speed=b("0,8×",()=>{
          slow=!slow;record.playbackRate=slow ? .8 : 1;speed.setAttribute("aria-pressed",String(slow));
        });
        speed.setAttribute("aria-label","Медленнее");speed.setAttribute("aria-pressed",String(slow));
        record.onerror=fail;
        area.append(record,actions(play,speed,forward,b("К выбору роли",choose)),msg,transcript);
      }
    }
    choose();
  }
  function conversation(parent,id,api={}){
    const plan=globalThis.engSpeakingPlans?.[id];if(!plan)return;
    const frame=mk("section",undefined,"eng-speaking");
    const header=mk("div",undefined,"eng-speaking-head");
    h(header,plan.title,"Один диалог, две роли. Микрофон не нужен: приложение не записывает и не оценивает голос.");
    const menu=actions(),body=mk("div");
    const soloButton=b("Один",()=>draw("solo"),true),pairButton=b("Вдвоём",()=>draw("pair"));
    menu.classList.add("nb-speaking-modes");menu.setAttribute("role","group");menu.setAttribute("aria-label","Режим разговора");
    menu.append(soloButton,pairButton);if(engMode.mode==="solo")menu.hidden=true;
    frame.append(header,menu,body);parent.append(frame);
    function draw(mode){
      preferredMode=mode;try{engStore.setItem("englove_speaking_mode",mode);}catch{}
      for(const [which,btn] of [["solo",soloButton],["pair",pairButton]]){
        btn.className=which===mode?"eng-primary":"eng-secondary";
        btn.setAttribute("aria-pressed",String(which===mode));
      }
      if(playing&&body.contains(playing)){playing.pause();playing=null;}
      body.replaceChildren();
      if(mode==="pair"){
        body.append(help("Каждый открывает только свою роль. А начинает. Чередуйте реплики; запись не нужна."));
        for(const [key,prefix] of [["A","А"],["B","Б"]]){
          const list=mk("ol",undefined,"eng-first-transcript");
          for(const [i,t] of plan.turns.entries())if(t.speaker===key)list.append(mk("li","Ход "+(i+1)+": "+t.cue));
          body.append(details("Роль "+prefix+" · "+plan.roles[key],list));
        }
        const compare=b("Сыграли · свериться",()=>{compare.remove();fullDialog(body,plan,api);});body.append(compare);
      }else solo(body,plan,api);
    }
    draw(preferredMode);
  }
  function role(parent,plan,s,api,onProgress,id){
    conversation(parent,id,api);
    const list=mk("div",undefined,"eng-first-checklist");
    plan.check.forEach((text,i)=>{
      const label=mk("label"),input=mk("input");input.type="checkbox";
      input.checked=s["role"+i]===true;
      input.onchange=()=>{s["role"+i]=input.checked;api.save();onProgress();};
      label.append(input,mk("span",text));list.append(label);
    });
    parent.append(help("После разговора отметьте, что получилось без образца."),list);
  }
  const done=(s,prefix,n)=>Array.from({length:n},(_,i)=>s[prefix+i]===true).every(Boolean);
  function stage(d,s){
    if(!done(s,"l",d.listening.length))return 0;
    if(s.rule!==true)return 1;
    if(!done(s,"g",d.guided.length))return 2;
    return 3;
  }
  function lesson(parent,id,progress,api,requested){
    const d=content.lessons[id];if(!d)return;
    const s=(progress[id]??={answers:{},step:0}), answers=s.answers??={};
    function draw(which){
      const available=stage(d,answers);
      const n=Math.max(0,Math.min(which??s.step??0,available));
      s.step=n;api.save();
      parent.replaceChildren();
      parent.append(mk("h2",d.title),help(d.goal));
      if(s.finished)parent.append(help("✓ Расширенная практика темы зачтена. Сюда можно возвращаться."));
      const bar=mk("div",undefined,"eng-first-stages");
      for(const [i,t] of labels.entries()){
        const btn=b("",()=>draw(i),i===n);
        const num=mk("span",String(i+1).padStart(2,"0"),"nb-stage-number");num.setAttribute("aria-hidden","true");
        btn.setAttribute("aria-label",(i+1)+". "+t);btn.append(num,mk("span",t));
        if(i===n)btn.setAttribute("aria-current","step");
        btn.disabled=i>available;bar.append(btn);
      }
      parent.append(bar);
      const body=mk("div",undefined,"eng-first-step");parent.append(body);
      function jump(i){draw(i);body.parentNode?.scrollIntoView?.({block:"start"});parent.scrollIntoView({block:"start"});}
      if(n===0){
        dialogue(body,id,d,api);
        let next;
        d.listening.forEach((q,i)=>choice(body,q,answers,"l"+i,true,api,()=>{next.disabled=!done(answers,"l",d.listening.length);bar.children[1].disabled=next.disabled;}));
        next=b("К разбору",()=>jump(1),true);next.disabled=!done(answers,"l",d.listening.length);body.append(actions(next));
      }else if(n===1){
        h(body,"Разбираем по шагам","Сначала прочитайте примеры целиком. Затем проверьте, как меняется смысл или порядок слов.");
        d.rules.forEach(r=>{
          const g=mk("section",undefined,"eng-first-rule");
          g.append(mk("h4",r.title),mk("p",r.text));
          for(const ex of r.examples){
            const sample=mk("p",ex,"eng-first-example");g.append(sample);
            const en=ex.split(" → ")[0];
            const detail=/[.!?]$/.test(en)?api.explain(en):null;
            if(detail)sample.append(detail);
          }
          body.append(g);
        });
        body.append(details("Нюанс",mk("p",d.note),api.queueButton()),details("Частые ошибки",mk("p",d.mistake)));
        if(d.extra)body.append(details(d.extra.title,words(d.extra.text),player(d.extra.file,d.extra.text,api)));
        let next;
        choice(body,d.safe,answers,"rule",false,api,()=>{next.disabled=!answers.rule;bar.children[2].disabled=next.disabled;});
        next=b("К заданиям",()=>jump(2),true);next.disabled=!answers.rule;body.append(actions(next));
      }else if(n===2){
        h(body,"От выбора к своему ответу","Три коротких задания на различия и два полных письменных ответа. С подсказкой можно разобраться и попробовать снова.");
        let next;
        d.guided.forEach((q,i)=>{
          const on=()=>{next.disabled=!done(answers,"g",d.guided.length);bar.children[3].disabled=next.disabled;};
          if(q.options)choice(body,q,answers,"g"+i,false,api,on);
          else writing(body,q,answers,"g"+i,api,on);
        });
        next=b("К разговору",()=>jump(3),true);next.disabled=!done(answers,"g",d.guided.length);body.append(actions(next));
      }else{
        h(body,"Сначала свои фразы",d.own);
        const area=mk("textarea");area.maxLength=700;area.rows=3;area.lang="en";
        area.setAttribute("aria-label","Черновик своих фраз");
        const model=api.explain(d.sample);
        body.append(area,globalThis.engExplain.beside(details("Посмотреть пример",words(d.sample)),model),help("Черновик не сохраняется и не проверяется автоматически."));
        h(body,"Теперь разговор");
        let finish;
        role(body,d,answers,api,()=>{finish.disabled=!done(answers,"role",d.check.length);},id);
        finish=b(s.finished?"Подтвердить повторение":"Завершить тему",()=>{
          if(!done(answers,"role",d.check.length))return;
          s.finished=api.today();api.complete();api.save();
          draw(3);
        },true);
        finish.disabled=!done(answers,"role",d.check.length);
        body.append(actions(finish));
      }
      body.append(actions(api.wordsButton(),...(api.completed()?[api.practiceButton()]:[]),
        ...(s.finished?[api.nextButton(),api.mapButton()].filter(Boolean):[])));
    }
    draw(requested);
  }
  function checkpoint(parent,progress,api){
    const d=content.final;
    const s=progress["first-final"]??={answers:{},step:0},answers=s.answers??={};
    parent.replaceChildren();parent.append(mk("h2",d.title),help(d.goal));
    if(api.remaining){
      parent.append(help("До проверки пройдите все пять тем блока. Осталось: "+api.remaining+"."),api.mapButton());
      return;
    }
    function draw(which){
      parent.replaceChildren();parent.append(mk("h2",d.title),help(d.goal));
      if(which===0){
        dialogue(parent,"first-final",d,api);let next;
        d.listening.forEach((q,i)=>choice(parent,q,answers,"l"+i,true,api,()=>{next.disabled=!done(answers,"l",d.listening.length);}));
        next=b("К разговору",()=>{s.step=1;api.save();draw(1);parent.scrollIntoView({block:"start"});},true);
        next.disabled=!done(answers,"l",d.listening.length);parent.append(actions(next));
      }else{
        h(parent,"Сценка без текста","Выберите роль и сыграйте новый диалог. Попробуйте без подсказки из предыдущего аудио.");
        let finish;
        role(parent,d,answers,api,()=>{finish.disabled=!done(answers,"role",d.check.length);},"first-final");
        finish=b(s.finished?"Итог зачтён":"Отметить итог пройденным",()=>{
          if(!done(answers,"role",d.check.length))return;
          s.finished=api.today();api.complete();api.save();draw(1);
        },true);
        finish.disabled=!!s.finished||!done(answers,"role",d.check.length);
        if(s.finished)parent.append(help("Итог блока сохранён. Теперь можно идти к темам о доме и вещах."));
        parent.append(actions(finish,b("Снова к диалогу",()=>{s.step=0;api.save();draw(0);}),...(s.finished?[api.nextButton()]:[])));
      }
    }
    draw(s.step===1&&done(answers,"l",d.listening.length)?1:0);
  }
  globalThis.engFirstBlockUi={lesson,checkpoint,conversation};
})();
