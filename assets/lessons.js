(() => {
  "use strict";
  const data = window.engArticles;
  const grader = window.engWritingCheck;
  const sequence = ["definite","indefinite","zero","fixed"].map(id=>data.lessons.find(l=>l.id===id));
  const key = "englove_articles_a1a2_v1";
  const by = id => document.getElementById(id);
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined) n.textContent = txt;
    return n;
  };
  const makeButton = (text, onClick, cls = "eng-secondary") => {
    const b = el("button", cls, text);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  };
  let database = {};
  let chosen = sequence[0].id;
  let cursor = 0;
  let reviewId = null;
  let storageFailed = false;
  try {
    const raw = JSON.parse(engStore.getItem(key) || "{}");
    if (raw && typeof raw === "object" && !Array.isArray(raw)) database = raw;
  } catch { storageFailed = true; }
  const read = () => {
    const state = database.together ??= {read:{}, test:{}, drafts:{}, cards:{}, passed:null};
    state.writtenGrader ??= {};
    return state;
  };
  const write = () => {
    try { engStore.setItem(key, JSON.stringify(database)); storageFailed = false; }
    catch { storageFailed = true; }
  };
  const date = () => new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Yakutsk"});
  const after = (day, offset) => {
    const d = new Date(day + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + offset);
    return d.toISOString().slice(0,10);
  };
  const quizStats = state => {
    const choices = data.test.filter(q => q.type === "choice");
    const writing = data.test.filter(q => q.type === "write");
    return { answered: choices.filter(q => q.id in state.test).length + writing.filter(q => q.id in state.writtenGrader).length,
      right: choices.filter(q => state.test[q.id] === q.answer).length, total: choices.length,
      writing: writing.filter(q => state.writtenGrader[q.id]?.verdict === "correct").length, writtenTotal: writing.length };
  };
  const remaining = state => data.review.filter(q => state.cards[q.id]?.due <= date());
  const canFocus = document.querySelector.bind(document);
  const go = (next, reset = true) => {
    chosen = next;
    if (reset) { cursor = 0; reviewId = null; }
    render();
    canFocus("#engLessonBody h2")?.focus({preventScroll:true});
  };
  const heading = (body, text) => {
    const h = el("h2", "", text);
    h.tabIndex = -1;
    body.append(h);
  };
  function render() {
    const menu = by("engLessonMenu"), body = by("engLessonBody"), banner = by("engLessonStatus");
    if (!menu || !body || !banner) return;
    menu.replaceChildren();
    body.replaceChildren();
    const state = read();
    const count = sequence.filter(row => state.read[row.id]).length;
    banner.textContent = `${engMode.mode==="solo"?"Мой прогресс":"Общий прогресс"} · ${count}/${sequence.length} урока · ${state.passed ? "Модуль пройден · к повторению: " + remaining(state).length : "Модуль в процессе"}${storageFailed ? " · Не удалось сохранить в браузере" : ""}`;
    const destinations = [...sequence.map((row, i) => [row.id, `${state.read[row.id] ? "✓" : (i+1)+"."} ${row.title}`]), ["guide","Все правила и исключения"], ["test","Итоговый тест"], ["sentence","Составить предложения"], ["review","К повторению ↗"]];
    for (const [id,label] of destinations) {
      const btn = makeButton(label, () => id==="review" ? switchTab("studyReview") : id==="sentence" ? window.engStudy.openPractice(data.id,"indefinite") : go(id), "");
      btn.dataset.lesson = id;
      if (chosen === id) btn.setAttribute("aria-current","true");
      menu.append(btn);
    }
    if (chosen === "test") return renderTest(body,state,count);
    if (chosen === "review") return renderReview(body,state);
    if (chosen === "sentence") return window.engStudy.drawPractice(body);
    if (chosen === "guide") {
      heading(body,"Справочник по артиклям");
      body.append(el("p","eng-help",data.scope));
      for (const row of sequence) {
        const d = el("details");
        d.append(el("summary","",row.title),el("p","",row.theory), examples(row.examples),pitfalls(row.pitfalls));
        window.engA1.articleNotes(d,row.id);
        body.append(d);
      }
      return;
    }
    const row = sequence.find(item => item.id === chosen) ?? sequence[0];
    const i = sequence.indexOf(row);
    heading(body,row.title);
    if(row.id==="definite")body.append(examples([
      {en:"There’s a lamp in the room. The lamp is next to the window.",ru:"В комнате есть лампа. Лампа стоит рядом с окном."}
    ]),el("p","eng-help","Сначала a lamp вводит предмет. Затем the lamp говорит о той же лампе. Сейчас потренируем именно этот переход."));
    body.append(el("p","",row.theory),el("h3","","Примеры с озвучкой"),examples(row.examples));
    const details = el("details");
    details.append(el("summary","","Частые ошибки"),pitfalls(row.pitfalls));
    const nuances=el("details");nuances.append(el("summary","","Нюансы и исключения"));
    window.engA1.articleNotes(nuances,row.id);
    body.append(details,nuances,el("h3","","Применить"),el("p","",row.practice));
    if (!state.drafts[row.practiceCheck.id] && state.drafts[row.id]) state.drafts[row.practiceCheck.id] = state.drafts[row.id];
    renderQuestion(body,state,row.practiceCheck,"practice",null);
    const actions = el("div","eng-actions");
    actions.append(makeButton(state.read[row.id] ? "Пройдено · дальше" : "Отметить пройденным",()=>{
      state.read[row.id] = true; write(); go(sequence[i+1]?.id ?? "test");
    },"eng-primary"));
    actions.append(makeButton("Составить предложения по правилу",()=>window.engStudy.openPractice(data.id,row.id)));
    body.append(actions);
  }
  function examples(items) {
    const group = el("div","eng-examples");
    for (const example of items) {
      const block = el("div","eng-example");
      const sentence = el("strong","",example.en);
      sentence.lang = "en";
      block.append(sentence,el("span","",example.ru),makeButton("🔊 Послушать", () => {
        if (typeof speak === "function" && "speechSynthesis" in window) speak(example.en);
      }));
      group.append(block);
    }
    return group;
  }
  function pitfalls(values) {
    const ul = el("ul");
    for (const value of values) ul.append(el("li","",value));
    return ul;
  }
  function renderTest(body,state,readCount) {
    heading(body,"Итоговый тест");
    if(state.passed)window.engFirstBlockUi?.conversation(body,"articles");
    if (readCount < sequence.length) {
      body.append(el("p","","Сначала отметь все четыре урока пройденными."));
      body.append(makeButton("Открыть следующий урок", () => go(sequence.find(q => !state.read[q.id]).id), "eng-primary"));
      return;
    }
    if (cursor >= data.test.length) {
      const stats = quizStats(state);
      body.append(el("p","",`Выбор: ${stats.right}/${stats.total}. Свои фразы: ${stats.writing}/${stats.writtenTotal}.`));
      const actions = el("div","eng-actions");
      if (stats.answered === data.test.length && stats.right >= 8 && stats.writing === stats.writtenTotal) {
        body.append(el("p","","Готово. Для завершения нужно не меньше 8 из 10 ответов с выбором и обе свои фразы с верной оценкой."));
        actions.append(makeButton(state.passed ? "К повторению" : "Завершить модуль", () => {
          if (!state.passed) {
            state.passed = date();
            for (const q of data.review) state.cards[q.id] = {due:after(date(),1), level:0};
            write();window.engStudy.articlePass(state.passed);
            render();body.querySelector(".eng-speaking")?.scrollIntoView({block:"start"});return;
          }
          window.engStudy.articlePass(state.passed);
          switchTab("studyReview");
        },"eng-primary"));
      } else {
        body.append(el("p","","Для завершения нужно не меньше 8 из 10 ответов с выбором и обе свои фразы с верной оценкой."));
      }
      actions.append(makeButton("Пройти тест ещё раз", () => { state.test = {}; state.writtenGrader = {}; write(); go("test"); }));
      body.append(actions);
      return;
    }
    const q = data.test[cursor];
    body.append(el("p","eng-help",`Задание ${cursor+1} из ${data.test.length}`),el("p","",q.prompt));
    renderQuestion(body,state,q,"test", () => { cursor++; render(); canFocus("#engLessonBody h2")?.focus({preventScroll:true}); });
  }
  function renderReview(body,state) {
    heading(body,"Повторение");
    body.append(el("p","eng-help","Это локальная очередь сайта. Telegram в этой копии не подключён."));
    if (!state.passed) {
      body.append(el("p","","Заверши модуль: затем здесь появятся новые задания по тем же правилам."));
      return;
    }
    const due = remaining(state);
    if (!due.length) {
      const next = Object.values(state.cards).map(row => row.due).sort()[0];
      body.append(el("p","","Сегодня на повторение ничего нет."), el("p","eng-help",next ? "Следующие задания: " + next.split("-").reverse().join(".") + "." : ""));
      return;
    }
    const q = due.find(q => q.id === reviewId) || due[0];
    reviewId = q.id;
    body.append(el("p","eng-help",`На сегодня: ${due.length}`),el("p","",q.prompt));
    renderQuestion(body,state,q,"review",(right)=>{
      const card = state.cards[q.id];
      card.level = right ? Math.min(card.level + 1,4) : 0;
      card.due = after(date(),right ? [1,2,4,7,14][card.level] : 1);
      delete state.drafts[q.id];
      reviewId = null;
      write();
      render();
      canFocus("#engLessonBody h2")?.focus({preventScroll:true});
    });
  }
  function renderQuestion(body,state,q,mode,finish) {
    const isTest = mode === "test";
    const optionBox = el("div","eng-options");
    const feedbackArea = el("div");
    feedbackArea.setAttribute("aria-live","polite");
    let completed = false;
    const next = makeButton("Дальше",()=>finish?.(completed),"eng-primary");
    next.hidden = true;
    if (q.type === "choice") {
      for (const choice of q.options) optionBox.append(makeButton(choice,()=>revealChoice(choice,true),"eng-option"));
      body.append(optionBox,feedbackArea,next);
      function revealChoice(choice,explicit=false) {
        completed = q.answer === choice;
        if (isTest) { state.test[q.id] = choice; write(); if(explicit)window.engStudy.articleAnswer(q.id,completed?"correct":"incorrect"); }
        for (const button of optionBox.children) {
          button.disabled = true;
          if (button.textContent === q.answer) button.dataset.result = "correct";
          else if (button.textContent === choice) button.dataset.result = "wrong";
        }
        feedbackArea.replaceChildren(el("div","eng-feedback",(completed ? "Верно. " : "Правильный вариант: " + q.answer + ". ") + q.why));
        next.hidden = false;
      }
      if (isTest && q.id in state.test) revealChoice(state.test[q.id]);
      return;
    }
    const text = el("textarea");
    text.rows = 3; text.maxLength = 600;
    text.setAttribute("aria-label","Ответ своим предложением");
    text.value = state.drafts[q.id] || "";
    const actions = el("div", "eng-actions");
    const note = el("p","eng-help","Проверка смотрит на целевое правило и смысл, а не только на совпадение с образцом.");
    const compare = makeButton("Проверить ответ", () => {
      if (!text.value.trim()) return;
      const result=grader.local(q.id,text.value);
      if(result.verdict==="uncertain"){
        const typo=window.engA1.spell({accept:q.example?[q.example]:[]},text.value);
        if(typo){feedbackArea.replaceChildren(window.engSpelling.feedback(typo));return;}
      }
      display(result);
    }, "eng-primary");
    const retry = makeButton("Исправить ответ", () => reset());
    retry.hidden = true;
    next.className = "eng-secondary";
    const remote = makeButton("Проверить с ИИ",async () => {
      const submitted=text.value.trim();
      text.readOnly=true;
      compare.disabled=true;
      remote.disabled=true;
      retry.hidden=true;
      feedbackArea.textContent="Проверяю…";
      const result = await grader.remote(q.id,submitted);
      if (text.isConnected) display(result,true);
    });
    remote.hidden = true;
    compare.disabled = !text.value.trim();
    text.oninput = () => {
      state.drafts[q.id] = text.value;
      if (isTest) delete state.writtenGrader[q.id];
      write();
      if (!text.readOnly) {compare.disabled = !text.value.trim(); remote.hidden = true; feedbackArea.replaceChildren();}
    };
    function reset() {
      text.readOnly = false;
      compare.disabled = !text.value.trim();
      compare.hidden = false;
      retry.hidden = true;
      remote.hidden = true;
      next.hidden = true;
      feedbackArea.replaceChildren();
      text.focus();
    }
    function display(result,isRemote=false,restored=false) {
      const verdict = result.verdict;
      const title = {correct:"Верно",incorrect:"Нужно исправить",uncertain:"Не могу оценить уверенно"}[verdict];
      completed = verdict === "correct";
      text.readOnly = true;
      compare.hidden = true;
      retry.hidden = completed && mode !== "practice";
      retry.textContent = completed ? "Написать ещё" : "Исправить ответ";
      remote.hidden = true;
      remote.disabled = false;
      const comment = el("div","eng-feedback");
      comment.dataset.verdict = verdict;
      comment.append(el("strong","",title),el("p","",result.explanation));
      if (result.correction) comment.append(el("p","","Вариант: " + result.correction));
      const why=window.engExplain.panel(result.correction||q.example,"articles",result.explanation);
      if(why)comment.append(why);
      feedbackArea.replaceChildren(comment);
      if (verdict === "uncertain") {
        next.hidden = true;
        if (!isRemote) {
          grader.serverAvailable().then(available => {
            if (!available || !comment.isConnected) return;
            remote.hidden = false;
            comment.append(el("p","eng-help","По кнопке на сервер отправится текущая фраза, без имени и других ответов."));
          });
        }
        return;
      }
      next.hidden = mode === "practice";
      if (!restored&&(isTest||mode==="practice"))window.engStudy.articleAnswer(q.id,verdict);
      if (isTest) {
        state.writtenGrader[q.id] = result;
        write();
      }
    }
    actions.append(compare,retry,remote,next);
    body.append(note,text,actions,feedbackArea);
    if (isTest && grader.isResult(state.writtenGrader[q.id])) display(state.writtenGrader[q.id],false,true);
  }
  window.engLessons = {render, goPractice:()=>go("sentence"), articlePassed:()=>read().passed, reset:()=>{chosen=sequence[0].id;cursor=0;reviewId=null;}};
})();
