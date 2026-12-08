(() => {
  "use strict";
  const groups = new Map([
    ["Дом и вещи",["base-home","Дом и вещи","🏠"]],
    ["Семья и люди",["base-family","Семья и люди","👥"]],
    ["Еда и кафе",["base-food","Еда и кафе","☕"]],
    ["День и действия",["base-day","День и действия","🗓"]],
    ["Магазин и город",["base-town","Магазин и город","🛍"]],
    ["Покупки и поездки",["base-travel","Покупки и поездки","🧳"]],
    ["Дома и на работе",["base-work","Дома и на работе","💼"]]
  ]);
  const groupIcons={
    "Знакомство и общение":"👋","Кухня и продукты":"🥕","Распорядок дня":"⏰",
    "Одежда и аксессуары":"👕","Город и дорога":"🏙️","Учёба и принадлежности":"📒",
    "Время и планы":"🗓️","Природа и животные":"🌿","Спорт и досуг":"⚽",
    "Покупки и оплата":"🛒","Кафе и заказ еды":"🍽️","Транспорт и билеты":"🚆",
    "Аэропорт и гостиница":"✈️","Здоровье и самочувствие":"🩺","Работа и переписка":"📨",
    "Телефон и интернет":"📱","Занятия и спортзал":"🏋️","Быт и уход за домом":"🧹",
    "Договорённости и встречи":"🤝","Описания и чувства":"🎨"
  };
  const articles = ["room","window","lamp","shelf","chair","kettle","umbrella","bottle","cup","plate","apple","water","milk","bread","engineer"];
  const statuses = [["learning","Учим"],["mastered","Знаю"],["solid","100% знаю"]];
  const norm=en=>en.trim().toLowerCase().replace(/’/g,"'");
  function merge(words,top,study){
    const map=new Map(words.map(row=>[norm(row.word),row]));
    let added=0;
    for(const entry of study){
      if(!groups.has(entry.group))groups.set(entry.group,["base-extra-"+groups.size,entry.group,groupIcons[entry.group]??"📚"]);
      const [group]=groups.get(entry.group);
      const old=map.get(norm(entry.en));
      if(old){old.wordbookTopic=group;old.wordbookGloss=entry.ru;old.wordLevel=entry.level;continue;}
      const item={word:entry.en,topic:group,wordbookTopic:group,wordbookGloss:entry.ru,wordLevel:entry.level,
        pos:entry.level,meanings:[{def:entry.ru,en:"",ru:""}]};
      map.set(norm(entry.en),item);words.push(item);added++;
    }
    const a=top.shift();
    top.unshift(a,...Array.from(groups.values(),([id,label,icon])=>({id,name:icon?icon+" "+label:label,label,icon})),
      {id:"lesson-articles",name:"Артикли · слова темы",label:"Артикли · слова темы",icon:"✦"});
    return added;
  }
  function matches(w,topic){
    return topic==="all"||w.topic===topic||w.wordbookTopic===topic||(topic==="lesson-articles"&&articles.includes(norm(w.word)));
  }
  const levelMatches=(w,level)=>level==="all"||(w.wordLevel??"unrated")===level;
  function combined(v,a){
    if(v==="solid"&&a==="solid")return "solid";
    if(["solid","mastered"].includes(v)&&["solid","mastered"].includes(a))return "mastered";
    return v||a?"learning":undefined;
  }
  function prioritize(rows,marks,random=Math.random){
    return rows.map(w=>{
      const rank={solid:.09,mastered:.55,learning:3}[marks[w.word]]??1;
      return {w,time:-Math.log(1-Math.max(1e-8,random()))/rank};
    }).sort((a,b)=>a.time-b.time).map(x=>x.w);
  }
  function migrate(data,layer){
    let changed=false;
    for(const p of ["vanya","alina"]){
      const marks=data[p]??={};
      for(const [w,s] of Object.entries(layer[p]?.words??{})){
        const value={known:"mastered",learning:"learning",solid:"solid"}[s];
        if(value&&marks[w]!=="solid"&&marks[w]!==value){marks[w]=value;changed=true;}
      }
    }
    return changed;
  }
  globalThis.engWordbook={merge,matches,levelMatches,combined,prioritize,articles,statuses,migrate};
})();
