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
      const en=i%2?"I see":"I can see",intro=i%2?"Я вижу предмет":"Скажите, что видите предмет (используйте can see)",prep=spot==="door"||spot==="window"?"by":"on",location=prep==="by"?"рядом с "+adj:"на "+on;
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
  // Every family asks for a different use of language from the completed lesson.
  const lessonTask=(family,word,ru,prompt,accept,wrong,why)=>({family,word,ru,prompt,accept:accept.split("|"),wrong:wrong.split("|"),why});
  const T=lessonTask;
  const early={
    hello:[
      T("introduce","name","имя","Поприветствуйте и скажите: «Привет, я Миа». Используйте I.",
        "Hi, I’m Mia.|Hello, I am Mia.|Hey, I’m Mia.","Hi, I Mia.|Hi, I is Mia.","I’m = I am. Без am предложение «Я Миа» не получается."),
      T("name","name","имя","Скажите: «Меня зовут Дэниел». Начните с My name.",
        "My name is Daniel.|My name’s Daniel.","My name Daniel.|My name am Daniel.","После My name ставим is. Его можно сократить: My name’s Daniel."),
      T("origin","London","Лондон","Напишите только: «Я из Лондона».",
        "I am from London.|I’m from London.","I from London.|I live in London.|I am in London.","I’m from сообщает, откуда вы; I live in сообщает, где живёте."),
      T("residence","live","жить","Напишите: «Я живу в Йорке».",
        "I live in York.","I am live in York.|I live from York.|I am from York.","Live уже глагол, поэтому am не нужен. Для города проживания используем in."),
      T("residence","live","жить","Напишите: «Я живу в Москве».",
        "I live in Moscow.","I am live in Moscow.|I live from Moscow.|I am from Moscow.","Перед live не ставим am. Для города проживания используем in."),
      T("contrast","live","жить","Скажите одной фразой: «Я из Лондона, но сейчас живу в Йорке».",
        "I’m from London, but I live in York now.|I am from London, but now I live in York.",
        "I’m from London, but I am live in York now.|I’m from York, but I live in London now.","From — откуда, live in — где живёте, but — «но», now — «сейчас»."),
      T("contrast","live","жить","Скажите одной фразой: «Я из Йорка, но сейчас живу в Лондоне».",
        "I’m from York, but I live in London now.|I’m from York, but now I live in London.",
        "I’m from York, but I am live in London now.|I’m from York, but I live from London now.","Сначала назовите родной город через from. После but скажите, где живёте: I live in."),
      T("greet","meet","познакомиться","Вы впервые встретились. Напишите: «Приятно познакомиться!»",
        "Nice to meet you!|It’s nice to meet you!","Nice meet you!|Nice to met you!","Nice to meet you — готовая фраза при знакомстве; после to используем meet."),
      T("greet-back","too","тоже","Вам сказали Nice to meet you. Ответьте: «Мне тоже приятно познакомиться».",
        "Nice to meet you, too.|It’s nice to meet you, too.",
        "Nice too meet you.|Nice to meet you to.","Too в конце означает «тоже»; to перед meet — другое слово."),
      T("also-live","too","тоже","Собеседник живёт в Йорке. Скажите: «Я тоже живу в Йорке». Используйте too.",
        "I live in York, too.","I live too in York.|I am live in York, too.|I live in York to.","Порядок из диалога: I live in York, затем too («тоже»).")
    ],
    questions:[
      T("yes-no","here","здесь / отсюда","Спросите: «Ты отсюда?»",
        "Are you from here?","You are from here?|Is you from here?|Do you are from here?","В обычном вопросе с to be ставим are перед you."),
      T("name-q","name","имя","Спросите: «Как тебя зовут?»",
        "What’s your name?|What is your name?","What your name?|What your name is?|What are your name?","Вопрос: What + is + your name. What’s — сокращение What is."),
      T("origin-q","from","из / от","Спросите: «Откуда ты?»",
        "Where are you from?|Where do you come from?","Where you are from?|Where you from?|Where is you from?","В варианте из урока после Where ставим are, потом you. From остаётся в конце."),
      T("spell","spell","назвать по буквам","Вы услышали имя, но не знаете его написания. Попросите: «Можешь назвать по буквам?»",
        "Could you spell that?|Could you spell it?|Can you spell that?|Can you spell it?|Could you spell your name?",
        "Could you to spell that?|Could you say that again?","Spell — назвать по буквам. После could — you и глагол spell без to."),
      T("repeat","again","снова","Имя не расслышали. Попросите: «Можешь повторить?» Не просите по буквам.",
        "Could you say that again?|Can you say that again?|Could you repeat that?|Could you say it again?|Sorry, could you say that again?",
        "Could you spell that?|Could you to say that again?","Say that again — повторить; spell that — назвать по буквам."),
      T("short-yes","yes","да","Are you from here? Ответьте коротким «да» с I.",
        "Yes, I am.","Yes, I’m.|Yes, you are.|Yes, I is.","В коротком «да» после I пишем полную форму am: Yes, I am."),
      T("short-no","no","нет","Are you from here? Ответьте коротким «нет» с I.",
        "No, I’m not.|No, I am not.","No, I not.|No, I amn't.|No, you aren’t.","Отрицание I am not можно сократить до I’m not."),
      T("question-pair","name","имя","Задайте два вопроса в этом порядке: «Как тебя зовут? Откуда ты?»",
        "What’s your name? Where are you from?|What is your name? Where are you from?|What’s your name? Where do you come from?",
        "What your name? Where are you from?|What’s your name? Where you are from?","What + is + your name. Where + are + you + from."),
      T("repeat","again","снова","Вежливо переспросите целиком: «Извини, можешь повторить?»",
        "Sorry, could you say that again?|Sorry, can you say that again?|Sorry, could you repeat that?|Sorry, could you say it again?",
        "Sorry, could you spell that?|Sorry, could you to say that again?","Sorry привлекает внимание; could you + say that again просит повторить.")
    ]
  };
  // Curated practice follows the structures explained within each existing topic.
  const lessonUses=`
introduce|question|from|из|Спросите: «Она из Йорка?»|Is she from York?|She is from York?;Are she from York?|Ставим is перед she; from сохраняется.
introduce|short-positive|yes|да|Is he from York? Коротко ответьте «да».|Yes, he is.|Yes, he’s.;Yes, he are.|В коротком «да» is не сокращаем.
introduce|short-negative|no|нет|Is she from Leeds? Коротко ответьте «нет».|No, she isn’t.;No, she is not.;No, she’s not.|No, she not.;No, she aren’t.|В отрицательном ответе is ставим перед not.
introduce|introduce-only|friend|друг|Познакомьте собеседника с другом: «Это мой друг Бен».|This is my friend Ben.|I’m my friend Ben.;This are my friend Ben.|Чтобы представить другого, используем This is.
family|have-first|sister|сестра|Скажите: «У меня есть сестра».|I have a sister.;I’ve got a sister.|I has a sister.|С I используем have, а не has.
family|possessive-adjective|bag|сумка|Покажите на сумку: «Это её сумка».|This is her bag.|This is hers bag.;This is the her bag.|Перед названием вещи: her bag, без артикля.
family|possessive-pronoun|mine|мой|Сумка уже упомянута. Скажите: «Эта — моя», не повторяя bag.|This one is mine.;This is mine.|This one is my.|Без названия вещи используем mine, а не my.
family|whose|bag|сумка|Спросите: «Чья эта сумка?»|Whose bag is this?;Whose is this bag?|Who’s bag is this?;Whose bag this is?|Whose значит «чей» и не равно who’s.
details|age-question|old|лет / старый|Спросите: «Сколько тебе лет?»|How old are you?|How old you are?;How many years are you?|Возраст спрашивают конструкцией How old are you?
details|phone-question|phone number|номер телефона|Спросите: «Какой у тебя номер телефона?»|What’s your phone number?;What is your phone number?|What your phone number?;What are your phone number?|После What используем is: phone number в единственном числе.
details|digits|zero|ноль|Назовите выдуманный номер: «Пять, ноль, восемь». Начните с It’s, цифры запишите словами.|It’s five, zero, eight.;It is five, oh, eight.|It’s five, eight.;It’s fifty-eight.|Телефон читаем по одной цифре; zero можно заменить на oh.
details|slow|slowly|медленно|Номер продиктовали быстро. Попросите: «Можешь сказать медленнее?»|Could you say that more slowly?;Could you say it more slowly?|Could you to say that more slowly?|После could глагол say идёт без to.
things|after-be|small|маленький|Опишите уже названный стол: «Стол маленький».|The table is small.|The small is table.;The table are small.|В этом варианте прилагательное small стоит после is.
things|two-adjectives|bag|сумка|Назовите вещь: «Это большая синяя сумка».|It’s a big blue bag.;This is a big blue bag.;It’s a large blue bag.;This is a large blue bag.|It’s a blue bag big.;This is a bag big blue.|Перед существительным сначала размер, затем цвет: big blue bag.
things|plural-adjective|white|белый|Опишите цвет: «Стулья белые».|The chairs are white.|The chairs are whites.;The chairs is white.|Со chairs используем are; прилагательное white не меняется.
plural|y-ies|city|город|Скажите: «Я вижу два города».|I see two cities.;I can see two cities.;I see 2 cities.|I see two citys.;I see two city.|После согласной y превращается в ies: city → cities.
plural|irregular|child|ребёнок|Скажите: «Я вижу троих детей».|I see three children.;I can see three children.;I see 3 children.|I see three childs.;I see three childrens.|У child особая форма children; ещё одно -s не нужно.
plural|f-ves|shelf|полка|Скажите: «Я вижу три полки».|I see three shelves.;I can see three shelves.;I see 3 shelves.|I see three shelfs.;I see three shelf.|В shelf меняем f на ves: shelves.
plural|f-s|roof|крыша|Скажите: «Я вижу две крыши».|I see two roofs.;I can see two roofs.;I see 2 roofs.|I see two roof.;I see two roofes.|В roof сохраняется f: roofs, не по образцу shelves.
articles|vowel-sound|hour|час|С немым h: «Я вернусь через час».|I’ll be back in an hour.;I will be back in an hour.|I’ll be back in a hour.|Hour начинается с гласного звука, хотя первая буква h.
articles|consonant-sound|university|университет|Скажите: «Это университет».|It’s a university.;This is a university.|It’s an university.;This is university.|В начале university слышно /j/, поэтому a.
articles|profession|engineer|инженер|Скажите: «Она инженер».|She is an engineer.;She’s an engineer.|She is engineer.;She is a engineer.|Перед названием одной профессии нужен a/an, а engineer начинается с гласного звука.
articles|identifiable|window|окно|В комнате одно окно. Вежливо скажите: «Закрой окно, пожалуйста».|Please close the window.;Close the window, please.|Please close a window.;Please close window.|По ситуации понятно, какое окно, поэтому the.
articles|possessive|notebook|тетрадь|Скажите: «Вон та — моя тетрадь».|That’s my notebook.;That is my notebook.|That’s the my notebook.;That’s a my notebook.|My уже указывает владельца; рядом артикль не нужен.
articles|institution|school|школа|Скажите: «Том ходит в школу по понедельникам». Он туда ходит учиться.|Tom goes to school on Mondays.;Tom goes to school every Monday.|Tom goes to the school on Mondays.;Tom go to school on Mondays.|Go to school без артикля передаёт обычный смысл «ходить учиться».
articles|geography|France|Франция|Скажите: «Она живёт во Франции».|She lives in France.|She lives in the France.|С France артикль не нужен, в отличие от the Netherlands.
this-that|near-singular|cup|чашка|Покажите на предмет в руке: «Это моя чашка».|This is my cup.|These are my cup.;That is my cup.;This are my cup.|Для одной близкой вещи: this is.
this-that|far-singular|bag|сумка|Покажите на сумку вдали: «Вон та сумка — её».|That bag is hers.;That is her bag.|Those bag is hers.;This bag is hers.;That bag is her.|Для одной далёкой вещи: that + is.
this-that|no-article|book|книга|Покажите на книги поблизости: «Вот эти книги — твои». Поставьте указательное слово непосредственно перед books.|These books are yours.|The these books are yours.;These books is yours.;Those books are yours.|Перед these books не нужен артикль.
there|question-single|mirror|зеркало|Спросите: «В комнате есть зеркало?»|Is there a mirror in the room?|There is a mirror in the room?;Are there a mirror in the room?|Вопрос об одном предмете начинается с Is there.
there|question-several|chair|стул|Спросите: «В комнате есть два стула?»|Are there two chairs in the room?;Are there 2 chairs in the room?|Is there two chairs in the room?;There are two chairs in the room?|С двумя предметами в вопросе: Are there.
there|uncountable|water|вода|Скажите: «В чашке есть вода».|There is water in the cup.;There’s water in the cup.;There is some water in the cup.|There are water in the cup.;There is a water in the cup.|Water здесь неисчисляемое: there is, без a.
place|inside|key|ключ|Скажите: «Ключи в коробке».|The keys are in the box.;The keys are inside the box.|The keys are on the box.;The keys is in the box.|Когда вещь внутри, используем in.
place|surface|book|книга|Скажите: «Книга на столе».|The book is on the table.|The book is in the table.;The book are on the table.|На поверхности — on; book в единственном числе.
place|under|bag|сумка|Скажите: «Сумка под стулом».|The bag is under the chair.;The bag is beneath the chair.|The bag is on the chair.;The bag are under the chair.|Под предметом — under.
place|between|lamp|лампа|Скажите: «Лампа между столом и окном».|The lamp is between the table and the window.;The lamp is between the window and the table.|The lamp is between the table to the window.;The lamp are between the table and the window.|Between X and Y: между двумя ориентирами.
routine|plain|train|тренироваться|Скажите: «Я тренируюсь по понедельникам».|I train on Mondays.;I train every Monday.|I trains on Mondays.|После I — train, без -s.
routine|ies|study|учиться|Скажите: «Она учится дома».|She studies at home.;She studies from home.|She studys at home.;She study at home.|Study превращается в studies после she.
routine|es|go|ходить|Скажите: «Он ходит на работу по понедельникам».|He goes to work on Mondays.;He goes to work every Monday.|He gos to work on Mondays.;He go to work on Mondays.|Go принимает форму goes после he.
routine|has|lunch|обед|Скажите: «Она обедает дома». Используйте have lunch.|She has lunch at home.|She haves lunch at home.;She have lunch at home.|После she: has lunch.
do-does|do-question|train|тренироваться|Спросите: «Ты тренируешься каждый день?»|Do you train every day?;Do you train daily?|Does you train every day?;Do you trains every day?|С you используем Do; train без окончания.
do-does|negative-do|breakfast|завтрак|Скажите: «Я не завтракаю дома».|I don’t have breakfast at home.;I do not have breakfast at home.;I don’t eat breakfast at home.|I doesn’t have breakfast at home.|С I используем don’t.
do-does|negative-does|work|работать|Скажите: «Она не работает дома».|She doesn’t work at home.;She does not work at home.;She doesn’t work from home.|She don’t work at home.;She doesn’t works at home.|После doesn’t глагол work, не works.
do-does|short-answer|yes|да|Does he work here? Коротко ответьте «да».|Yes, he does.|Yes, he do.;Yes, he is.|В коротком ответе повторяем вспомогательный does.
do-does|be-question|home|дома|Спросите: «Она дома?»|Is she at home?;Is she home?|Does she be at home?;She is at home?|С to be глагол is переставляем перед she, без does.
clock|time|seven|семь|Скажите: «Я ухожу в семь тридцать».|I leave at seven thirty.;I leave at 7:30.;I leave at half past seven.|I leave in seven thirty.;I leave on seven thirty.|С конкретным временем используем at.
clock|day|Monday|понедельник|Скажите: «Я работаю в понедельник».|I work on Monday.;I work Monday.|I work at Monday.;I work in Monday.|Перед днём недели обычно on.
clock|part-day|morning|утро|Скажите: «Я работаю утром».|I work in the morning.;I work in the mornings.|I work at the morning.;I work on the morning.|С morning без дня недели здесь используем in the.
clock|night|night|ночь|Скажите: «Я работаю ночью».|I work at night.|I work in night.;I work on night.|Устойчивое сочетание at night.
clock|zero-preposition|tomorrow|завтра|Скажите: «Я работаю завтра».|I work tomorrow.;Tomorrow I work.|I work on tomorrow.;I work at tomorrow.|Перед tomorrow предлог не нужен.
frequency|be|busy|занят|Скажите: «Вечером я иногда занят».|I’m sometimes busy in the evening.;Sometimes I’m busy in the evening.;In the evening I’m sometimes busy.;I’m sometimes busy in the evenings.|I’m sometimes busy in evening.|В нейтральном варианте sometimes ставим после am; допустимо также в начале.
frequency|never|never|никогда|Скажите: «Я никогда туда не хожу».|I never go there.|I don’t never go there.;I never goes there.|Never уже передаёт отрицание; don’t добавлять не нужно.
frequency|initial|sometimes|иногда|Скажите: «Иногда я читаю дома». Начните со слова «Иногда».|Sometimes I read at home.|Sometimes I reads at home.;Sometimes read I at home.|Sometimes может стоять в начале. После I используем read.
hobbies|cant|drive|водить|Скажите: «Я не умею водить машину».|I can’t drive.;I can’t drive a car.;I cannot drive a car.|I can’t to drive.;I don’t can drive.|После can’t используем drive без to.
hobbies|like-activity|swim|плавать|Скажите: «Мне нравится плавать». Назовите плавание как занятие.|I like swimming.;I enjoy swimming.;I like to swim.|I like swim.;I like swims.|Если назвали занятие как вещь, после like подходит форма swimming.
hobbies|contrast|tennis|теннис|Скажите: «Мне нравится теннис, но я не умею играть».|I like tennis, but I can’t play.;I like tennis, but I can’t play it.;I like tennis, but I can’t play tennis.|I like tennis, but I can’t to play.|But соединяет контраст; после can’t — play без to.
order|bill|bill|счёт|Попросите счёт в кафе.|Can I have the bill, please?;Could I have the bill, please?;The bill, please.;Can I have the check, please?;Could I have the check, please?|Can I have bill, please?;Can I has the bill, please?|Уместна вежливая просьба Can I have the bill? В США также говорят check.
order|preference|tea|чай|Скажите: «Я люблю чай вообще», не делая заказ.|I like tea.;I love tea.|I’d like tea, please.;I like a tea.|I like — предпочтение; I’d like — хочу сейчас.
order|two-items|sandwich|сэндвич|Попросите сэндвич и чай одним заказом.|I’d like a sandwich and tea, please.;Can I have a sandwich and tea, please?;Could I have a sandwich and tea, please?;A sandwich and tea, please.|I like a sandwich and tea.;I’d like sandwich and tea, please.|I’d like или Can I have для заказа; a sandwich — один сэндвич.
order|detail|sugar|сахар|Уточните заказ: «Без сахара в чае, пожалуйста».|No sugar in the tea, please.;No sugar in my tea, please.;Tea without sugar, please.|Some sugar in the tea, please.|No sugar — короткий способ сказать, что сахар добавлять не нужно.
count|slice|bread|хлеб|Попросите два ломтика хлеба.|Two slices of bread, please.;Can I have two slices of bread, please?;Could I have two slices of bread, please?;I’d like two slices of bread, please.|Two breads, please.;Two slice of bread, please.|Считаем slices, а bread остаётся без -s.
count|one-count|apple|яблоко|Попросите одно яблоко.|An apple, please.;One apple, please.;Can I have an apple, please?;Could I have an apple, please?;I’d like an apple, please.|A apple, please.;Can I have apple, please?|Одно яблоко: an apple или one apple.
count|general-drink|coffee|кофе|Скажите: «Я люблю кофе вообще», не про порцию.|I like coffee.;I love coffee.|I like a coffee.;I like the coffee.|Когда говорим о напитке вообще, coffee без артикля.
count|mixed-order|tea|чай|Попросите чашку чая и два яблока.|A cup of tea and two apples, please.;Can I have a cup of tea and two apples, please?;Could I have a cup of tea and two apples, please?;I’d like a cup of tea and two apples, please.|A cup tea and two apple, please.|A cup of tea: считаем чашку; целые яблоки считаем напрямую.
some-any|affirmative|milk|молоко|Скажите: «У нас есть немного молока».|We have some milk.;We’ve got some milk.;We have a little milk.|We have any milk.;We have some milks.|В этом обычном утверждении подходит some; milk неисчисляемое.
some-any|negative|apple|яблоко|Скажите: «У нас нет яблок». Используйте any.|We don’t have any apples.;We do not have any apples.;We haven’t got any apples.|We don’t have some apples.;We don’t have any apple.|Any подходит к нейтральному отрицанию; apples во множественном числе.
some-any|offer|tea|чай|Предложите гостю чай. Используйте some.|Would you like some tea?;Would you like to have some tea?|Would you like some a tea?;Do you some tea?|В предложении гостю используем Would you like some…?
some-any|request|water|вода|Попросите воды. Используйте some.|Can I have some water?;Could I have some water?;May I have some water?|Can I some water?;Can I have some waters?|В просьбе о воде подойдёт some; water в этом значении без -s.
price|single-price|price|цена|Покажите продавцу одну вещь. Спросите: «Сколько это стоит?»|How much is it?;How much is this?;How much does it cost?;How much does this cost?|How many is it?;How much are it?|О цене спрашиваем How much; про одну вещь — is.
price|plural-price|these|эти|Укажите на несколько вещей. Спросите: «Сколько стоят эти?»|How much are these?;How much do these cost?|How many are these?;How much is these?|Цена: how much даже во множественном числе. С these используем are.
price|size|size|размер|Спросите про одну вещь: «У вас есть это в размере M?»|Do you have it in size M?;Do you have this in size M?;Do you have it in a medium?;Have you got it in size M?|Do you have it on size M?;Do you have it size M?|Используем in для размера.
price|payment|card|карта|Спросите: «Можно оплатить картой?»|Can I pay by card?;Could I pay by card?;Can I pay with a card?;Can I pay with my card?|Can I pays by card?;Can I pay on card?|Устойчивое сочетание pay by card; также with a card.
town|mode|bus|автобус|Скажите: «Я добираюсь до работы на автобусе».|I go to work by bus.;I get to work by bus.;I take the bus to work.|I go to work by a bus.;I go to work at bus.|В выражении by bus артикль не нужен: речь о способе передвижения.
town|on-board|bus|автобус|Скажите по телефону: «Я в автобусе», то есть уже на борту.|I’m on the bus.;I am on a bus.|I’m by bus.;I’m at the bus.|On the bus — вы уже в автобусе, а by bus — способ передвижения.
town|foot|foot|нога / пешком|Скажите: «Я хожу на работу пешком». Используйте foot.|I go to work on foot.;I get to work on foot.|I go to work by foot.;I go to work on feet.|Устойчивое выражение on foot.
directions|straight|straight|прямо|Скажите: «Идите прямо».|Go straight.;Go straight ahead.;Keep going straight.|You straight.;Go to straight.|Инструкцию начинаем с глагола go; straight без to.
directions|negative|turn|поворачивать|Предупредите: «Здесь не поворачивайте».|Don’t turn here.;Do not turn here.|Not turn here.;Don’t to turn here.|Отрицательная инструкция: don’t + turn.
directions|location|left|слева|Скажите: «Магазин находится слева». Это не указание повернуть.|The shop is on the left.;The store is on the left.|Turn left at the shop.;The shop is turn left.|On the left показывает положение; turn left — команда.
directions|sequence|bank|банк|Дайте два шага в одной фразе: «Идите прямо и поверните направо у банка».|Go straight and turn right at the bank.;Go straight ahead and turn right at the bank.|Go straight and turn to right at the bank.|Оба действия начинаются с глагола; направление turn right без to.
weather|condition|cold|холодно|Сообщите: «На улице холодно».|It’s cold outside.;It is cold out.;It’s cold out.|Is cold outside.;There is cold outside.|В английской фразе о погоде нужно подлежащее it.
weather|rain|rain|дождь|Сообщите: «Идёт дождь».|It’s raining.;It is raining.|Is raining.;There is raining.|It’s raining — готовая фраза о дожде сейчас.
weather|bring|umbrella|зонт|На улице дождь. Скажите только: «Возьми зонт».|Take an umbrella.;Bring an umbrella.;Take your umbrella.;Bring your umbrella.|Take a umbrella.;Take umbrella.|Инструкция начинается с Take. Перед umbrella нужен an или другое уточнение, например your.
meet|availability|Saturday|суббота|Спросите: «Ты свободен в субботу?»|Are you free on Saturday?;Are you free Saturday?|You are free on Saturday?;Do you free on Saturday?|Are перед you делает нейтральный вопрос; on Saturday — день.
meet|decline|six|шесть|Вежливо откажитесь: «Извини, в шесть не могу».|Sorry, I can’t at six.;Sorry, I can’t meet at six.;Sorry, I can’t at 6.;Sorry, I’m not free at six.|Sorry, I don’t can at six.;Sorry, I can’t on six.|Can’t выражает невозможность; с точным временем at.
meet|alternative|seven|семь|Ответьте коротко: «А как насчёт семи?» Используйте How about.|How about seven?;How about 7?|How about in seven?|How about seven? — короткое встречное предложение.
message|clarify-time|six|шесть|Переспросите в чате: «В шесть или в семь?»|At six or seven?;At 6 or 7?;At six or at seven?;Six or seven?|On six or seven?|At — точное время; повторять его перед seven необязательно.
message|clarify-place|entrance|вход|У кафе несколько входов. Переспросите: «Какой вход?»|Which entrance?;Which entrance do you mean?|Where entrance?;Which the entrance?|Which выбирает один из нескольких входов.
message|closing-time|café|кафе|Сообщите: «Кафе закрывается в шесть».|The café closes at six.;The cafe closes at 6.;The café closes at six o’clock.|The café close at six.;The café closes in six.|The café — одно место, поэтому closes; точное время с at.
message|confirm-place|entrance|вход|Подтвердите встречу: «Встречаемся в пять у входа», не внутри кафе.|Let’s meet at five at the entrance.;Let’s meet at the entrance at five.;Let’s meet at 5 at the entrance.;Let’s meet at five by the entrance.;Let’s meet by the entrance at five.;See you at the entrance at five.;See you at five at the entrance.|Let’s meet at five in the café.;Let’s meet in the entrance on five.|At the entrance — у входа; in the café — внутри кафе.
`;
  for(const row of lessonUses.trim().split("\n")){
    const [topic,family,word,ru,prompt,accept,wrong,why]=row.split("|");
    if(!why)throw new Error("Missing practice explanation: "+topic);
    (early[topic]??=[]).push(T(family,word,ru,prompt,accept.replaceAll(";","|"),wrong.replaceAll(";","|"),why));
  }
  const baseFamilies={
    hello:"introduce",questions:"yes-no",introduce:"introduce-plus-origin",family:"have-third",
    details:["age-first","age-third"],things:"before-noun",plural:"regular-plural",
    articles:["reference","reference","indefinite","general"],"this-that":["far-plural","near-plural"],
    there:["plural","singular"],place:["near","next-to"],routine:"third-person",
    "do-does":"does-question",clock:"time-and-day",frequency:"main-verb",hobbies:"can",
    order:"item-request",count:"quantity","some-any":["availability","amount"],
    price:"colour",town:["nearby","known-place"],directions:"turn",weather:"weather-and-item",
    meet:"suggestion",message:"reschedule"
  };
  function baseUse(topic,i,word){
    if(topic==="plural"){
      if(word[2]?.endsWith("ves"))return "f-ves";
      if(word[2]===word[0]+"es")return "es";
    }
    if(topic==="count"&&drinks.some(([drink])=>drink===word[0]))return "portion";
    if(topic==="some-any"&&i===1)return drinks.some(([drink])=>drink===word[0])?"much":"many";
    const tag=baseFamilies[topic];
    return typeof tag==="string"?tag:tag[i%tag.length];
  }
  // Existing personalised word rows share the closest established construction;
  // an unclassified row never counts as a new construction on its own.
  function extraUse(topic,row){
    const text=row.accept[0].trim().toLowerCase();
    if(topic==="routine"){
      if(text.startsWith("i ")||text.startsWith("we "))return "plain";
      if(/^she studies |^he studies /.test(text))return "ies";
      if(/^she goes |^he goes /.test(text))return "es";
      if(/^she has |^he has /.test(text))return "has";
      return "third-person";
    }
    if(topic==="do-does"){
      if(text.startsWith("do "))return "do-question";
      if(text.startsWith("does "))return "does-question";
      if(/does(?:n’t|n't| not) /.test(text))return "negative-does";
      if(/do(?:n’t|n't| not) /.test(text))return "negative-do";
    }
    if(topic==="there"){
      if(text.startsWith("are there "))return "question-several";
      if(text.startsWith("is there "))return "question-single";
      return text.startsWith("there are ")?"plural":"singular";
    }
    if(topic==="articles"){
      if(/the.*(?:is|are) /.test(text)&&text.includes(". "))return "reference";
      if(text.startsWith("i like "))return "general";
      return "indefinite";
    }
    if(topic==="this-that")return text.startsWith("these ")?"near-plural":text.startsWith("those ")?"far-plural":text.startsWith("this ")?"near-singular":"far-singular";
    const tag=baseFamilies[topic];
    return typeof tag==="string"?tag:tag[0];
  }
  const practiceWords=id=>[...new Map([...(data[id]?.words??[]),...(data[id]?.extra??[]),
    ...(extras[id]??[]).map(({word,ru})=>[word,ru]),...(early[id]??[]).map(({word,ru})=>[word,ru])].map(row=>[key(row[0]),row])).values()];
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
        pool.push({id:idKey,prompt,accept,wrong,why,word:word[0],aux:extra,mark:main,family:baseUse(id,i,word),
          support:second==="solid"?24:second==="mastered"?14:0,
          novelty:-(seen.includes(idKey)?33:0)+10*hash(idKey)});
      }
    }
    for(const [i,row] of (early[id]??[]).entries()){
      const idKey=id+":lesson-use:"+i;
      pool.push({...row,id:idKey,mark:findMark(marks,row.word),support:0,
        novelty:-(seen.includes(idKey)?42:0)+10*hash(idKey)});
    }
    for(const entry of extras[id]??[])for(const [i,row] of entry.rows.entries()){
      const idKey=id+":extra:"+entry.word+":"+i;
      const bonus=row.support.reduce((sum,w)=>sum+({solid:16,mastered:9}[findMark(marks,w)]??0),0);
      pool.push({...row,id:idKey,word:entry.word,family:extraUse(id,row),mark:findMark(marks,entry.word),support:Math.min(32,bonus),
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
      const topicBalanced=opts.mix?viable.filter(q=>topicCount(q)===minTopic):viable;
      const familyCount=q=>q.family?selected.filter(x=>x.topic===q.topic&&x.family===q.family).length:0;
      const minFamily=new Map();
      for(const q of topicBalanced)minFamily.set(q.topic,Math.min(minFamily.get(q.topic)??Infinity,familyCount(q)));
      const evenTopics=topicBalanced.filter(q=>familyCount(q)===minFamily.get(q.topic));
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
      if(["he","she","it","there","where","what","name","this","that"].includes(w)&&t==="s")return w+" is";
      return match;
    }).replace(/\bdoes not\b/g,"doesn't").replace(/\bdo not\b/g,"don't").replace(/\bcan not\b|\bcannot\b/g,"can't").replace(/\blet us\b/g,"let's").replace(/[‐‑-]/g," ").replace(/\s+/g," ").trim();
  function verdict(task,answer){
    if(task.family==="short-yes"&&/^yes[\s,]*i['’]m[\s.!?]*$/i.test(answer.trim()))return "incorrect";
    if(task.topic==="introduce"&&task.family==="short-positive"&&/^yes[\s,]*(?:he|she)['’]s[\s.!?]*$/i.test(answer.trim()))return "incorrect";
    const text=norm(answer);
    if(!/[a-z]/.test(text))return "english";
    if(task.accept.some(x=>norm(x)===text))return "correct";
    if(task.wrong.some(x=>norm(x)===text))return "incorrect";
    return "uncertain";
  }
  globalThis.engA1Practice={words:practiceWords,batch,mix,verdict,normalize:norm,wordTopics:topicsForWord,eligibleWordTopics:w=>eligibleTopics.get(key(w))??[],key,catalog,weights};
})();
