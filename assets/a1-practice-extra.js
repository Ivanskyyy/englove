(() => {
  "use strict";
  const lists={};
  function add(topic,word,ru,rows){
    const list=lists[topic]??=[];
    let entry=list.find(x=>x.word===word);
    if(!entry){entry={word,ru,rows:[]};list.push(entry);}
    entry.rows.push(...rows.map(([prompt,answer,wrong=[],support=[]])=>({
      prompt,accept:Array.isArray(answer)?answer:[answer],wrong,support
    })));
  }
  // Complements are selected per verb. The five grammatical forms never substitute a verb into an incompatible sentence.
  const verbs=[
    ["blush","краснеть","краснею","краснеет","blushes","when I’m nervous","когда нервничаю","when she’s nervous","когда нервничает",[]],
    ["smirk","ухмыляться","ухмыляюсь","ухмыляется","smirks","when I win","когда выигрываю","when she wins","когда выигрывает",[]],
    ["grab","схватить / быстро взять","беру","берёт","grabs","my bag","свою сумку","her bag","свою сумку",["bag"]],
    ["trust","доверять","доверяю","доверяет","trusts","my brother","своему брату","her brother","своему брату",["brother"]],
    ["admit","признавать","признаю","признаёт","admits","my mistakes","свои ошибки","her mistakes","свои ошибки",[]],
    ["agree","соглашаться","соглашаюсь","соглашается","agrees","with my sister","со своей сестрой","with her sister","со своей сестрой",["sister"]],
    ["answer","отвечать","отвечаю","отвечает","answers","my phone","на звонок","her phone","на звонок",["phone"]],
    ["ask","спрашивать","спрашиваю","спрашивает","asks","my teacher for help","своего учителя о помощи","her teacher for help","своего учителя о помощи",["teacher","help"]],
    ["exclaim","восклицать","восклицаю","восклицает","exclaims","in surprise","от удивления","in surprise","от удивления",[]],
    ["explain","объяснять","объясняю","объясняет","explains","the rule","правило","the rule","правило",[]],
    ["frown","хмуриться","хмурюсь","хмурится","frowns","when I’m tired","когда устаю","when she’s tired","когда устаёт",[]],
    ["gasp","ахать","ахаю","ахает","gasps","in surprise","от удивления","in surprise","от удивления",[]],
    ["giggle","хихикать","хихикаю","хихикает","giggles","at that joke","над этой шуткой","at that joke","над этой шуткой",[]],
    ["greet","приветствовать","приветствую","приветствует","greets","my friends","своих друзей","her friends","своих друзей",["friend"]],
    ["grin","широко улыбаться","широко улыбаюсь","широко улыбается","grins","when I’m happy","когда радуюсь","when she’s happy","когда радуется",["happy"]],
    ["groan","стонать","стону","стонет","groans","in pain","от боли","in pain","от боли",[]],
    ["guess","угадывать","угадываю","угадывает","guesses","the answer","ответ","the answer","ответ",["answer"]]
  ];
  for(const [w,ru,i,s,third,x,xru,y,yru,support] of verbs){
    const forYou=x.replace(/\bmy\b/g,"your").replace(/\bI’m\b/g,"you’re").replace(/\bI win\b/g,"you win");
    const forYouRu=xru.replace(/нервничаю/g,"нервничаешь").replace(/выигрываю/g,"выигрываешь").replace(/устаю/g,"устаёшь").replace(/радуюсь/g,"радуешься");
    const forHim=y.replace(/\bher\b/g,"his").replace(/\bshe’s\b/g,"he’s").replace(/\bshe wins\b/g,"he wins");
    const second={blush:"краснеешь",smirk:"ухмыляешься",grab:"берёшь",trust:"доверяешь",admit:"признаёшь",agree:"соглашаешься",answer:"отвечаешь",ask:"спрашиваешь",exclaim:"восклицаешь",explain:"объясняешь",frown:"хмуришься",gasp:"ахаешь",giggle:"хихикаешь",greet:"приветствуешь",grin:"широко улыбаешься",groan:"стонешь",guess:"угадываешь"}[w];
    const row=(prompt,answer,wrong)=>[prompt,answer,wrong,support];
    add("routine",w,ru,[
      row(`Я обычно ${i} ${xru}.`,[`I usually ${w} ${x}.`,`Usually I ${w} ${x}.`],[`I usually ${third} ${x}.`]),
      row(`Она ${s} ${yru}.`,`She ${third} ${y}.`,[`She ${w} ${y}.`]),
      row(`Она часто ${s} ${yru}.`,`She often ${third} ${y}.`,[`She often ${w} ${y}.`]),
      row(`Я иногда ${i} ${xru}.`,[`I sometimes ${w} ${x}.`,`Sometimes I ${w} ${x}.`],[`I sometimes ${third} ${x}.`]),
      row(`Она всегда ${s} ${yru}.`,`She always ${third} ${y}.`,[`She always ${w} ${y}.`]),
      row(`Он ${s} ${yru}.`,`He ${third} ${forHim}.`,[`He ${w} ${forHim}.`]),
      row(`Я часто ${i} ${xru}.`,`I often ${w} ${x}.`,[`I often ${third} ${x}.`]),
      row(`Она иногда ${s} ${yru}.`,[`She sometimes ${third} ${y}.`,`Sometimes she ${third} ${y}.`],[`She sometimes ${w} ${y}.`]),
      row(`Он обычно ${s} ${yru}.`,[`He usually ${third} ${forHim}.`,`Usually he ${third} ${forHim}.`],[`He usually ${w} ${forHim}.`]),
      row(`Ты часто ${second} ${forYouRu}. Это утверждение.`,`You often ${w} ${forYou}.`,[`You often ${third} ${forYou}.`])
    ]);
    // This bank belongs to the later Do/Does lesson, not the introductory affirmatives lesson.
    add("do-does",w,ru,[
      row(`Ты ${second} ${forYouRu}?`,`Do you ${w} ${forYou}?`,[`Does you ${w} ${forYou}?`]),
      row(`Она ${s} ${yru}?`,`Does she ${w} ${y}?`,[`Does she ${third} ${y}?`]),
      row(`Она часто ${s} ${yru}?`,`Does she often ${w} ${y}?`,[`Do she often ${w} ${y}?`]),
      row(`Я не ${i} ${xru}.`,`I don’t ${w} ${x}.`,[`I doesn’t ${w} ${x}.`]),
      row(`Она не ${s} ${yru}.`,`She doesn’t ${w} ${y}.`,[`She doesn’t ${third} ${y}.`]),
      row(`Почему ты ${second} ${forYouRu}?`,`Why do you ${w} ${forYou}?`,[`Why does you ${w} ${forYou}?`]),
      row(`Почему она ${s} ${yru}?`,`Why does she ${w} ${y}?`,[`Why does she ${third} ${y}?`]),
      row(`Он ${s} ${yru}?`,`Does he ${w} ${forHim}?`,[`Does he ${third} ${forHim}?`]),
      row(`Ты обычно ${second} ${forYouRu}?`,`Do you usually ${w} ${forYou}?`,[`Do you usually ${third} ${forYou}?`]),
      row(`Он не ${s} ${yru}.`,`He doesn’t ${w} ${forHim}.`,[`He doesn’t ${third} ${forHim}.`])
    ]);
  }
  const bank=(topic,w,ru,s)=>add(topic,w,ru,s.trim().split("\n").map(line=>{
    const [prompt,ok,wrong,support]=line.trim().split("|");
    return [prompt,ok.split(";;"),wrong?wrong.split(";;"):[],support?support.split(","):[]];
  }));
  bank("do-does","about","о, об",`
    Ты спрашиваешь о работе?|Do you ask about work?|Does you ask about work?|work
    Она спрашивает о школе?|Does she ask about school?|Does she asks about school?|school
    Он говорит о своей семье?|Does he talk about his family?|Does he talks about his family?|family
    Мы не говорим об этом.|We don’t talk about it.|We doesn’t talk about it.|
    Она не говорит о своём брате.|She doesn’t talk about her brother.|She doesn’t talks about her brother.|brother
  `);
  bank("place","above","выше, над (без касания)",`
    Лампа над столом.|The lamp is above the table.|The lamp are above the table.|lamp,table
    Полка над диваном.|The shelf is above the sofa.|The shelf are above the sofa.|shelf,sofa
    Картина над кроватью.|The picture is above the bed.|The picture are above the bed.|picture,bed
    Часы над дверью.|The clock is above the door.|The clock are above the door.|clock,door
    Зеркало над раковиной.|The mirror is above the sink.|The mirror are above the sink.|mirror,sink
  `);
  bank("clock","after","после",`
    Я тренируюсь после работы.|I train after work.;;I work out after work.||work,train
    Я открываю магазин после девяти.|I open the shop after nine.;;I open the store after nine.||open,shop
    Я читаю после ужина.|I read after dinner.||read,dinner
    Я гуляю после школы.|I walk after school.;;I go for a walk after school.||walk,school
    Я звоню ей после завтрака.|I call her after breakfast.||call,breakfast
  `);
  bank("message","actually","вообще-то, на самом деле",`
    Вообще-то я свободен в шесть.|Actually, I’m free at six.;;I’m actually free at six.||
    Вообще-то мы встречаемся дома.|Actually, we’re meeting at home.;;Actually, we meet at home.||home
    На самом деле магазин закрывается в семь.|Actually, the shop closes at seven.;;The shop actually closes at seven.||shop,close
    Вообще-то сегодня я работаю.|Actually, I’m working today.;;I’m actually working today.||work,today
    Вообще-то я могу прийти после обеда.|Actually, I can come after lunch.;;I can actually come after lunch.||come,lunch
  `);
  bank("message","apparently","похоже, судя по всему",`
    Похоже, магазин закрыт.|Apparently, the shop is closed.;;The shop is apparently closed.||shop
    Похоже, автобус опаздывает.|Apparently, the bus is late.;;The bus is apparently late.||bus
    Похоже, она сегодня работает.|Apparently, she’s working today.;;Apparently, she works today.||work,today
    Похоже, встреча в семь.|Apparently, the meeting is at seven.;;The meeting is apparently at seven.||
    Похоже, он дома.|Apparently, he’s at home.;;He’s apparently at home.||home
  `);
  bank("some-any","attention","внимание",`
    Мне нужно немного внимания.|I need some attention.||need
    Нам не нужно никакого внимания.|We don’t need any attention.||need
    Им нужно немного внимания.|They need some attention.||need
    Это требует внимания. Используйте some.|This needs some attention.||need
    Мне нужно больше внимания.|I need more attention.||need
  `);
  bank("some-any","chance","шанс",`
    У нас есть хоть какой-нибудь шанс?|Do we have any chance?;;Have we got any chance?||
    У меня нет ни единого шанса.|I don’t have any chance.;;I have no chance.||
    У нас есть хороший шанс.|We have a good chance.;;We’ve got a good chance.||
    Есть ли хоть какой-нибудь шанс?|Is there any chance?||
    У неё нет шансов.|She has no chance.;;She doesn’t have any chance.||
  `);
  bank("articles","conversation","разговор",`
    Это разговор. Упомяните его впервые.|It’s a conversation.;;This is a conversation.|It’s conversation.|
    Я хочу поговорить с тобой. Используйте have и conversation.|I want to have a conversation with you.|I want to have conversation with you.|want,have
    Начни разговор. О каком именно, пока не сказано.|Start a conversation.|Start conversation.|start
    Этот разговор важный. Используйте the, не this.|The conversation is important.|A conversation is important.|
    Разговор о работе. Речь об уже известном разговоре.|The conversation is about work.|A conversation is about work.|work
  `);
  bank("articles","deal","сделка",`
    Это выгодная сделка. Упомяните её впервые.|It’s a good deal.;;This is a good deal.|It’s good deal.|
    Это честная сделка. Упомяните её впервые.|It’s a fair deal.;;This is a fair deal.|It’s fair deal.|
    Я хочу заключить сделку. Используйте make.|I want to make a deal.|I want to make deal.|want
    Мы заключили сделку. Используйте made. О сделке говорим впервые.|We made a deal.|We made deal.|
    Сделка уже известна. Скажите, что она важна, через the.|The deal is important.|Deal is important.|
  `);
  bank("order","excuse","извинять; excuse me — простите",`
    Привлеките внимание официанта и попросите воды: «Простите, можно мне воды?»|Excuse me, can I have some water?;;Excuse me, could I have some water?||water
    Скажите: «Простите, можно мне чаю?»|Excuse me, can I have some tea?;;Excuse me, could I have some tea?||
    Попросите счёт, начав с «Простите».|Excuse me, can I have the bill?;;Excuse me, could I have the bill?||
    Скажите: «Простите, можно мне кофе?»|Excuse me, can I have a coffee?;;Excuse me, could I have a coffee?;;Excuse me, can I have some coffee?||coffee
    Начните с «Простите» и спросите, можно ли оплатить картой.|Excuse me, can I pay by card?;;Excuse me, could I pay by card?||card
  `);
  bank("articles","expression","выражение, фраза",`
    Это полезное выражение. Назовите его впервые.|It’s a useful expression.;;This is a useful expression.|It’s an useful expression.|
    Это английское выражение. Назовите его впервые.|It’s an English expression.;;This is an English expression.|It’s a English expression.|
    Это распространённое выражение. Назовите его впервые.|It’s a common expression.;;This is a common expression.|It’s an common expression.|
    Мы учим одно новое выражение. Упомяните его впервые.|We’re learning a new expression.;;We are learning a new expression.|We’re learning new expression.|
    Выражение уже назвали. Скажите, что оно простое, через the.|The expression is simple.|Expression is simple.|
  `);
  bank("articles","form","форма, бланк",`
    Мне нужен бланк. Какой именно, пока не сказано.|I need a form.|I need form.|need
    Это онлайн-форма. Упомяните её впервые.|It’s an online form.;;This is an online form.|It’s a online form.|
    Это новая форма. Упомяните её впервые.|It’s a new form.;;This is a new form.|It’s an new form.|
    Это старый бланк. Упомяните его впервые.|It’s an old form.;;This is an old form.|It’s a old form.|
    Бланк уже назвали. Скажите, что он на столе, через the.|The form is on the table.|Form is on the table.|table
  `);
  bank("family","boyfriend","парень, молодой человек",`
    Это мой парень.|This is my boyfriend.|This is mine boyfriend.|
    У моей сестры есть парень.|My sister has a boyfriend.|My sister have a boyfriend.|sister
    У неё есть парень.|She has a boyfriend.;;She’s got a boyfriend.|She have a boyfriend.|
    Это её парень.|This is her boyfriend.|This is hers boyfriend.|
    Это твой парень?|Is this your boyfriend?|Is this yours boyfriend?|
  `);
  bank("do-does","about","о, об",`
    Ты говоришь о своей семье?|Do you talk about your family?|Does you talk about your family?|family
    Она спрашивает об уроке?|Does she ask about the lesson?|Does she asks about the lesson?|
    Я не спрашиваю о его работе.|I don’t ask about his work.|I doesn’t ask about his work.|work
    Он часто говорит о школе?|Does he often talk about school?|Does he often talks about school?|school
    Почему ты спрашиваешь о моей работе?|Why do you ask about my work?|Why does you ask about my work?|work
  `);
  bank("place","above","выше, над (без касания)",`
    Часы висят над окном.|The clock is above the window.|The clock are above the window.|clock,window
    Полка над столом. Используй above.|The shelf is above the table.|The shelf are above the table.|shelf,table
    Картины над диваном.|The pictures are above the sofa.|The pictures is above the sofa.|picture,sofa
    Зеркало не над кроватью.|The mirror isn’t above the bed.;;The mirror is not above the bed.|The mirror aren’t above the bed.|mirror,bed
    Лампа над дверью? Используй above.|Is the lamp above the door?|Are the lamp above the door?|lamp,door
  `);
  bank("clock","after","после",`
    Мы встречаемся после урока.|We meet after class.;;We’re meeting after class.||class
    Она работает после обеда.|She works after lunch.||work,lunch
    После школы я иду домой.|After school, I go home.;;I go home after school.||school,home
    Он пьёт воду после тренировки.|He drinks water after training.;;He drinks water after his workout.||drink,water
    Я сплю после десяти. Используй sleep.|I sleep after ten.||sleep
  `);
  bank("message","actually","вообще-то, на самом деле",`
    Вообще-то у меня нет времени сегодня.|Actually, I don’t have time today.;;I actually don’t have time today.||have,today
    Вообще-то она в школе.|Actually, she’s at school.;;She’s actually at school.||school
    Вообще-то я хочу чаю.|Actually, I want some tea.;;I actually want some tea.||want
    Вообще-то автобус приходит в шесть.|Actually, the bus arrives at six.;;The bus actually arrives at six.||bus
    Вообще-то мне нужен ключ.|Actually, I need the key.;;I actually need the key.||need,key
  `);
  bank("message","apparently","похоже, судя по всему",`
    Похоже, дверь открыта.|Apparently, the door is open.;;The door is apparently open.||door,open
    Похоже, завтра она в городе.|Apparently, she’ll be in town tomorrow.;;Apparently, she will be in town tomorrow.||tomorrow
    Похоже, урок отменили.|Apparently, the class is cancelled.;;Apparently, the class is canceled.||class
    Похоже, кафе открывается в восемь.|Apparently, the café opens at eight.;;The café apparently opens at eight.||open
    Похоже, он сегодня занят.|Apparently, he’s busy today.;;He’s apparently busy today.||today
  `);
  bank("some-any","attention","внимание",`
    Ей нужно немного внимания.|She needs some attention.||need
    Нам нужно больше внимания.|We need more attention.||need
    Он не обращает на это никакого внимания. Используй pay attention.|He doesn’t pay any attention to it.||
    Она получает много внимания.|She gets a lot of attention.||
    Это не требует никакого внимания.|This doesn’t need any attention.||need
  `);
  bank("some-any","chance","шанс",`
    У него много шансов. Используй a lot of.|He has a lot of chances.;;He’s got a lot of chances.||
    Есть ли у тебя ещё шансы? Используй any more.|Do you have any more chances?;;Have you got any more chances?||
    Сколько у нас шансов? Используй how many.|How many chances do we have?||
    Есть ли у неё шанс выиграть?|Does she have a chance to win?;;Has she got a chance to win?||
    У них есть ещё один шанс.|They have another chance.;;They’ve got another chance.||
  `);
  bank("articles","conversation","разговор",`
    Это интересный разговор. Назовите его впервые.|It’s an interesting conversation.;;This is an interesting conversation.|It’s a interesting conversation.|
    Это короткий разговор. Назовите его впервые.|It’s a short conversation.;;This is a short conversation.|It’s short conversation.|
    Я слышу разговор. Назовите его впервые.|I hear a conversation.;;I can hear a conversation.|I hear conversation.|hear
    Этот разговор начинается сейчас. Используйте the.|The conversation starts now.|Conversation starts now.|start
    Этот разговор закончился. Используй is over и the.|The conversation is over.|Conversation is over.|
  `);
  bank("articles","deal","сделка",`
    У нас есть сделка. Упомяните её впервые.|We have a deal.;;We’ve got a deal.|We have deal.|have
    Это странная сделка. Упомяните её впервые.|It’s a strange deal.;;This is a strange deal.|It’s strange deal.|
    Это действительно выгодная сделка. Упомяните её впервые.|It’s a really good deal.;;This is a really good deal.|It’s really good deal.|really
    Известная вам сделка хорошая. Используйте the.|The deal is good.|Deal is good.|
    Сделка уже известна. Скажите, что она заключена, через the и is done.|The deal is done.|Deal is done.|
  `);
  bank("order","excuse","извинять; excuse me — простите",`
    Простите, можно мне меню?|Excuse me, can I have the menu?;;Excuse me, could I have the menu?||
    Простите, можно мне чашку чая?|Excuse me, can I have a cup of tea?;;Excuse me, could I have a cup of tea?||cup
    Простите, у вас есть молоко?|Excuse me, do you have any milk?;;Excuse me, have you got any milk?||
    Простите, сколько это стоит?|Excuse me, how much is this?;;Excuse me, how much is it?||
    Простите, можно мне яблоко?|Excuse me, can I have an apple?;;Excuse me, could I have an apple?||
  `);
  bank("articles","expression","выражение, фраза",`
    Это необычное выражение. Назовите его впервые.|It’s an unusual expression.;;This is an unusual expression.|It’s a unusual expression.|
    Это короткое выражение. Назовите его впервые.|It’s a short expression.;;This is a short expression.|It’s short expression.|
    Мне нравится это выражение. Используйте the, не this.|I like the expression.|I like expression.|
    Мы услышали незнакомое выражение. Используй heard и упомяни выражение впервые.|We heard an unfamiliar expression.|We heard a unfamiliar expression.|
    Выражение уже назвали. Скажите, что оно длинное, через the.|The expression is long.|Expression is long.|
  `);
  bank("articles","form","форма, бланк",`
    Это регистрационная форма. Используйте registration form и упомяните её впервые.|It’s a registration form.;;This is a registration form.|It’s registration form.|
    Это официальный бланк. Упомяните его впервые.|It’s an official form.;;This is an official form.|It’s a official form.|
    Я заполняю бланк. Какой именно, пока не сказано. Используйте fill out.|I’m filling out a form.|I’m filling out form.|
    Известный нам бланк здесь. Скажите это через the.|The form is here.|Form is here.|
    Известный нам бланк в сумке. Используйте the для бланка.|The form is in the bag.|Form is in the bag.|bag
  `);
  bank("family","boyfriend","парень, молодой человек",`
    Это мой парень, а это твой. Используй one.|This is my boyfriend, and that one is yours.|This is mine boyfriend, and that one is your.|
    У моей подруги есть парень.|My friend has a boyfriend.;;My friend’s got a boyfriend.|My friend have a boyfriend.|friend
    У тебя есть парень.|You have a boyfriend.;;You’ve got a boyfriend.|You has a boyfriend.|
    Это парень Анны. Используй притяжательное 's.|This is Anna’s boyfriend.|This is Anna boyfriend.|
    Где её парень?|Where is her boyfriend?;;Where’s her boyfriend?|Where is hers boyfriend?|
  `);
  globalThis.engA1Extra=lists;
})();
