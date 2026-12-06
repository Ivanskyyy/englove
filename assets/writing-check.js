(() => {
  "use strict";
  const normalize = text => String(text).normalize("NFKC").replace(/[‘’]/g,"'").trim().toLowerCase()
    .replace(/[“”"]/g,"").replace(/\s*[,;]\s*/g," ").replace(/\s+/g," ").replace(/[.!?]+$/,"");
  const out = (verdict, explanation, correction = "") => ({verdict, explanation, correction});
  const right = {
    p01: "В профессии правильно стоит a/an; во второй фразе артикль выбран по первому звуку прилагательного.",
    p02: "Сначала ты ввёл один предмет через a/an, а потом сослался на тот же предмет с the.",
    p03: "Ты различил общее значение без артикля и конкретный случай с the.",
    p04: "Ты правильно различил учёбу (go to school) и визит в конкретное здание (go to the school).",
    t11: "Сначала ты ввёл один предмет через a/an, а потом сослался на тот же предмет с the.",
    t12: "Вода вообще — water, а конкретная вода в бутылке — the water.",
    r02: "Перед honest нужен an: буква h не произносится.",
    r03: "Ты указал на понятное собеседнику окно: the window.",
    r06: "Go to bed без артикля — лечь спать; on the bed — на конкретной кровати.",
    r07: "A receipt вводит чек, а the receipt указывает на тот же чек.",
    r08: "Apples без артикля — яблоки вообще; the apples — именно эти яблоки."
  };
  const full = {
    p03: /^i (?:like|love|enjoy) (coffee|tea|milk|juice|water|apples) but the \1 (?:in|from|inside) (?:this|the|my) (?:cup|glass|bottle|bag) (?:is|are|tastes?) (?:cold|hot|warm|sour|sweet)$/,
    p04: /^(?:i go|we go|he goes|she goes|they go) to school(?: every day)?[.!]\s*(?:i|we|he|she|they) went to the school to (?:meet (?:his|her|my|our|their|the) teacher|pick up (?:some |the )?documents|visit (?:his|her|my|our|their|the) teacher)$/,

    t12: /^i (?:like|love|enjoy) (?:drinking )?water but the water in this bottle(?: is|'s| feels) (?:too |quite |a little |a bit )?warm$/,
    r02: /^(?:she is|she's) an honest (?:person|woman|girl|individual)$/,
    r03: /^(?:(?:please )?(?:(?:can|could|would) you )?(?:close|shut) the window(?: please)?|would you mind (?:closing|shutting) the window(?: please)?)$/,
    r06: /^i went to bed (?:and|but) (?:i )?left my (?:phone|mobile|cell phone) on the bed$/,
    r07: /^i (?:found|picked up) a receipt(?:[.!]\s*| and )the receipt(?: is|'s) (?:in|inside) my bag(?: now)?$/,
    r08: /^(?:i (?:usually|normally|generally) (?:like|love) apples|(?:usually|normally|generally) i (?:like|love) apples) but the apples (?:in|from|out of) this bag (?:are|taste) (?:too |quite |a little |a bit )?(?:sour|tart)$/
  };
  const objects = new Set("bag book bottle box chair clock coat cup desk door jacket key lamp letter map notebook pen pencil phone receipt ring shirt table ticket umbrella wallet watch window apple orange envelope egg".split(" "));
  const objectStartsWithVowel = new Set(["umbrella","apple","orange","envelope","egg"]);
  const sentenceCase = text => text.replace(/(^|[.!?] +)([a-z])/g, (_,prefix,letter)=>prefix+letter.toUpperCase()).replace(/\bi\b/g,"I") + ".";
  function pair(text) {
    const m=text.match(/^i (?:found|bought|saw|picked up|noticed|have|got|own|can see|see) (?:(a|an|the) )?([a-z]+)(?:[.!]\s*| and )(?:(a|an|the) )?([a-z]+) (?:is|was|looks|looked) (?:(?:very |really |a bit )?(?:old|new|red|blue|green|black|white|yellow|dirty|clean|wet|dry|cold|warm|broken|heavy|small|large|big|open|closed|cheap|expensive)|(?:in|inside|on|under|by|near) (?:the|my) (?:room|kitchen|bag|desk|door|window|table|bed))$/);
    if (!m || !objects.has(m[2]) || m[2] !== m[4]) return null;
    const [,article,noun,again] = m;
    const need = objectStartsWithVowel.has(noun) ? "an" : "a";
    const observations=[];
    let correction=text;
    if (article !== need) {
      observations.push(`При первом упоминании здесь нужно «${need} ${noun}».`);
      correction=correction.replace(new RegExp(`^(.+?)(?:(?:a|an|the) )?${noun}\\b`), `$1${need} ${noun}`);
    }
    if (again !== "the") {
      observations.push(`Во второй части речь о том же предмете: «the ${noun}».`);
      correction=correction.replace(new RegExp(`([.!]\\s*| and )(?:(?:a|an|the) )?${noun}\\b`), `$1the ${noun}`);
    }
    if (observations.length) return out("incorrect",observations.join(" "),sentenceCase(correction));
    return out("correct",right.t11);
  }
  const fixes = {
    p03: [[/^(i (?:like|love|enjoy)) the /,"$1 ","В общем значении артикля здесь нет."],[/\bbut (?!the )/,"but the ","Перед конкретным предметом нужен the."]],
    p04: [[/\b(go|goes) to the school/,"$1 to school","Если речь об учёбе: go to school."],[/\bwent to school/,"went to the school","Если это визит в конкретное здание: go to the school."]],

    t12: [[/\b(?:the|a|an) (water)(?= but)/,"$1","Про воду вообще: «water», без артикля."],[/\bbut (?:(?:a|an) )?(water in this bottle)\b/,"but the $1","Про конкретную воду: «the water in this bottle»."],[/\bwater in this bottle (?:are|be)\b/,"water in this bottle is","Water здесь неисчисляемое: нужно «is»."]],
    r02: [[/\b(?:(?:a|the) )?(honest (?:person|woman|girl|individual))\b/,"an $1","Начальный звук в honest гласный: «an honest …»."],[/^she are\b/,"she is","С she нужна форма «is»."]],
    r03: [[/\b(closing|shutting|close|shut) (?:(?:a|an) )?window\b/,"$1 the window","Нужно «the window»: собеседник понимает, какое окно." ]],
    r06: [[/\bwent to (?:the|a) bed\b/,"went to bed","В значении «лёг спать» используется «went to bed»."],[/\b(on) (?:(?:a|an) )?bed\b/,"$1 the bed","Для конкретной кровати здесь нужно «on the bed»." ]],
    r07: [[/\b(found|picked up) (?:(?:the|an) )?receipt\b/,"$1 a receipt","Впервые упоминаем чек: «a receipt»."],[/([.!]\s*| and )(?:(?:a|an) )?receipt\b/,"$1the receipt","Второй раз это тот же чек: «the receipt»." ]],
    r08: [[/\b(like|love) the apples\b/,"$1 apples","Если речь о яблоках вообще: «apples» без артикля."],[/\bbut apples\b/,"but the apples","Если речь об яблоках из этого пакета: «the apples»." ]]
  };
  function profession(text) {
    const m=text.match(/^((?:i am|i'm|she is|she's|he is|he's)) (?:(a|an|the) )?(teacher|trainer|doctor|engineer|artist|student|actor|accountant)[.!]\s*((?:i can see|i see|i have|i found|i bought|there is|there's)) (?:(a|an|the) )?(old|new|red|blue|open|empty|orange|small|large|big|useful|unusual) ([a-z]+)$/);
    if (!m || !objects.has(m[7])) return null;
    const [,sub,art,job,verb,art2,adj,noun]=m;
    const use=/^[aeiou]/.test(job) ? "an" : "a";
    const use2=adj === "useful" ? "a" : /^[aeiou]/.test(adj) ? "an" : "a";
    if (art===use && art2===use2) return out("correct",right.p01);
    return out("incorrect",`Для профессии здесь «${use} ${job}», а перед прилагательным «${use2} ${adj}».`,
      sentenceCase(`${sub} ${use} ${job}. ${verb} ${use2} ${adj} ${noun}`));
  }
  function local(id,input) {
    const s = normalize(input);
    if (!s || !right[id]) return out("uncertain","Эту фразу не удалось оценить.");
    if (!/[a-z]/.test(s)) return out("incorrect","Здесь нужен ответ по-английски.");
    if (id === "p01" || id === "t11" || id === "p02") {
      const match = id === "p01" ? profession(s) : pair(s);
      if (match) return match;
    } else {
      const rule = full[id];
      if (rule.test(s) && (id !== "p03" || /\bapples but the apples\b/.test(s) === /\b(?:are|taste)\b/.test(s))) return out("correct",right[id]);
      let changed = s;
      const reasons = [];
      for (const [pattern,replacement,reason] of fixes[id]) {
        const fixed = changed.replace(pattern,replacement);
        if (fixed !== changed) {changed=fixed;reasons.push(reason);}
      }
      if (changed !== s && rule.test(changed) && (id !== "p03" || /\bapples but the apples\b/.test(changed) === /\b(?:are|taste)\b/.test(changed))) return out("incorrect",reasons.join(" "),sentenceCase(changed));
    }
    return out("uncertain","Не могу надёжно оценить эту формулировку по правилам офлайн. Не записываю её как ошибку.");
  }
  function isResult(v) {
    return !!v && ["correct","incorrect","uncertain"].includes(v.verdict)
      && typeof v.explanation === "string" && v.explanation.trim().length > 0 && v.explanation.length <= 550
      && typeof v.correction === "string" && v.correction.length <= 350;
  }
  let serverCheck;
  function serverAvailable() {
    if (location.protocol !== "https:" && !["localhost","127.0.0.1"].includes(location.hostname)) return Promise.resolve(false);
    return serverCheck ??= fetch("/englove-api/status",{cache:"no-store", credentials:"same-origin",signal:AbortSignal.timeout(3500)})
      .then(async r=>r.ok && r.headers.get("content-type")?.includes("application/json") && (await r.json()).writing === true).catch(()=>false);
  }
  async function remote(id, answer) {
    if (!(await serverAvailable())) return out("uncertain","Серверная проверка не подключена. Оценку не сохраняю.");
    try {
      const r=await fetch("/englove-api/grade",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,answer}),signal:AbortSignal.timeout(16000)});
      if (!r.ok) throw Error();
      const f=await r.json();
      if (!isResult(f)) throw Error();
      return f;
    } catch {return out("uncertain","ИИ-проверка сейчас недоступна. Оценку не сохраняю.");}
  }
  const api = {local,serverAvailable,remote,isResult};
  if (typeof module !== "undefined" && module.exports) module.exports=api;
  if (typeof window !== "undefined") window.engWritingCheck=api;
})();
