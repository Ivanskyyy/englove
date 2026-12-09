(() => {
  "use strict";
  const l=(speaker,en,ru,spoken)=>({speaker,en,ru,spoken});
  const q=(prompt,options,right,why)=>({prompt,options:options.split("|"),right,why});
  const w=(prompt,accept,wrong,why)=>({prompt,accept:accept.split("|"),wrong:wrong.split("|").filter(Boolean),why});
  const r=(title,text,examples)=>({title,text,examples:examples.split("|")});
  const lessons={
    hello:{
      title:"Имя и город", goal:"Назвать своё имя и не путать, откуда вы и где живёте сейчас.",
      scene:[
        l("A","Hi! I’m Mia.","Привет! Я Миа."), l("B","Hey, I’m Daniel. Nice to meet you.","Привет, я Дэниел. Приятно познакомиться."),
        l("A","Nice to meet you, too. I’m from London, but I live in York now.","Мне тоже приятно. Я из Лондона, но сейчас живу в Йорке."),
        l("B","Oh, I live in York, too.","О, я тоже живу в Йорке.")],
      listening:[
        q("Откуда Миа?","Из Лондона|Из Йорка|Она не сказала",0,"Миа говорит I’m from London."),
        q("Где Миа живёт сейчас?","В Лондоне|В Йорке|Она не сказала",1,"But I live in York now: сейчас она живёт в Йорке.")],
      rules:[
        r("Назовите имя: первая форма to be","I’m — это I am. Am — форма глагола to be с I. В русском «я Миа» обходится без отдельного слова, в английском am нельзя пропустить. My name is — другой способ представиться.","I’m Mia. → Я Миа.|My name is Mia. → Меня зовут Миа."),
        r("Откуда и где живёте — не одно и то же","I’m from + город — откуда вы. I live in + город — где вы живёте. В I live уже есть глагол live, так что перед ним не ставим am. Города могут совпадать, а могут быть разными.","I’m from London. → Я из Лондона.|I live in York. → Я живу в Йорке."),
        r("Приветствие и короткий ответ","Hi и Hello подходят для обычного знакомства. Nice to meet you! говорят при первой встрече. Ответ: Nice to meet you, too. Too — «тоже» в конце.","Hi! → Привет!|Nice to meet you, too. → Мне тоже приятно познакомиться.")],
      note:"В обычной записи I и названия городов пишут с заглавной. Запятая перед too в примере возможна, но не обязательна.",
      mistake:"Не пропускайте am в I am from London. Перед live не добавляйте am: I live in York, не I am live in York.",
      safe:q("Какая фраза говорит, где человек живёт сейчас?","I’m from York.|I live in York.|My name is York.",1,"Live in — жить в городе. From — откуда человек."),
      guided:[
        q("Выберите «Я из Лондона».","I’m in London.|I’m from London.|I live from London.",1,"I’m from + город происхождения."),
        q("Выберите ответ на Nice to meet you.","Nice to meet you, too.|I’m live in York.|My name York.",0,"Too в конце означает «тоже»."),
        q("Что означает I’m from London, but I live in York?","Живу в Лондоне, родом из Йорка.|И родом из Йорка, и живу там.|Родом из Лондона, живу в Йорке.",2,"From сообщает происхождение, live in — место жительства."),
        w("Напишите: «Привет, меня зовут Алекс».","Hi, I’m Alex.|Hello, I’m Alex.|Hi, my name is Alex.|Hello, my name is Alex.","Hi, I Alex.|Hi, my name Alex.","После I здесь нужно am, после My name — is."),
        w("Напишите: «Я из Лондона. Я живу в Йорке».","I’m from London. I live in York.|I’m from London, and I live in York.|I’m from London, but I live in York.","I from London. I live in York.|I’m from London. I am live in York.|I’m from London. I live from York.","I’m from для происхождения и I live in для города, где живёте.")],
      own:"Напишите по 2–3 фразы о себе: имя, откуда, где живёте. Если город один, можно не повторять его.", sample:"Hi, I’m Alex. I’m from Kazan. I live in Moscow.",
      roles:["А: вы новенький. Поздоровайтесь и назовите имя. Когда Б скажет «Приятно познакомиться», ответьте, что вам тоже приятно. Вы живёте в том же городе, что и Б, но родом из другого. Расскажите об этом.",
        "Б: вы местный. Услышав имя А, представьтесь и скажите «Приятно познакомиться». Назовите город, в котором живёте, и выслушайте ответ А."],
      check:["Сказали имя и город без образца.","Использовали from и live in по смыслу."]},
    questions:{
      title:"Вопросы при знакомстве",goal:"Задать вопрос об имени и городе и переспросить, если не расслышали.",
      scene:[
        l("A","Hi! What’s your name?","Привет! Как тебя зовут?"),l("B","My name’s Leo.","Меня зовут Лео."),
        l("A","Sorry, could you spell that?","Извини, можешь назвать по буквам?"), l("B","Sure. L, E, O.","Конечно. L, E, O.","Sure. L. E. O."),
        l("A","Thanks. Where are you from?","Спасибо. Откуда ты?"),l("B","I’m from Bath.","Я из Бата.")],
      listening:[
        q("Что попросила сделать собеседница?","Повторить город|Назвать имя по буквам|Назвать номер",1,"Could you spell that? — «Можешь назвать по буквам?»"),
        q("Откуда Лео?","Из Бата|Из Лондона|Из Йорка",0,"Он говорит I’m from Bath.")],
      rules:[
        r("Вопрос без вопросительного слова","You are from here — утверждение. В вопросе переставьте are перед you: Are you from here?","You are from here. → Ты местный.|Are you from here? → Ты отсюда?"),
        r("Вопросительное слово ставится первым","Where — где/откуда по контексту. What — что/какой. В Where are you from? слово from остаётся в конце.","Where are you from? → Откуда ты?|What’s your name? → Как тебя зовут?"),
        r("Когда не расслышали","Could you say that again? просит повторить. Could you spell that? просит назвать по буквам. Это готовые вежливые фразы.","Sorry, could you say that again? → Извини, можешь повторить?|Could you spell that? → Можешь назвать по буквам?")],
      note:"В коротком Yes, I am форма am остаётся полной. В No, I’m not сокращение допустимо.",
      mistake:"Не оставляйте порядок утверждения: Where you are from? → Where are you from? В обычном вопросе Are you from here? не нужно do.",
      extra:{title:"Алфавит для имени по буквам",text:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z",file:"alphabet"},
      safe:q("Когда нужно Could you spell that?","Когда надо написать имя по буквам|Когда надо узнать возраст|Когда надо узнать город",0,"Spell — произнести или записать по буквам."),
      guided:[
        q("Выберите «Ты отсюда?»","You are from here?|Are you from here?|Do you are from here?",1,"Ставим are перед you, do не нужен."),
        q("Как попросить именно повторить?","Where are you from?|Could you spell that?|Could you say that again?",2,"Say that again — сказать ещё раз; spell — назвать по буквам."),
        q("Короткий ответ на Are you from here?","Yes, I’m.|Yes, I am.|Yes, you are.",1,"В таком утвердительном ответе сохраняется полная форма I am."),
        w("Спросите: «Откуда ты?»","Where are you from?|Where do you come from?","Where you are from?|Where you from?","В вопросе с to be: Where + are + you + from?"),
        w("Спросите: «Как тебя зовут?»","What’s your name?|What is your name?","What your name is?|What your name?","What ставим первым, затем is, затем your name.")],
      own:"Запишите два вопроса для знакомства: имя и город. Добавьте просьбу повторить или назвать имя по буквам.",sample:"What’s your name? Where are you from? Sorry, could you spell that?",
      roles:["А: спросите имя и город. Попросите повторить одну деталь.","Б: ответьте, а затем задайте те же вопросы партнёру."],
      check:["Задали два вопроса с правильным порядком слов.","Переспросили по-английски."]},
    introduce:{
      title:"Представляю партнёра",goal:"Представить человека и сообщить, откуда он или она.",
      scene:[
        l("A","Hi, Ben. This is my friend, Nora.","Привет, Бен. Это моя подруга Нора."),
        l("B","Hi, Nora. Nice to meet you. Is she from York, too?","Привет, Нора. Приятно познакомиться. Она тоже из Йорка?"),
        l("A","No, she isn’t. She’s from Leeds. She lives in York now.","Нет. Она из Лидса. Сейчас она живёт в Йорке."),
        l("B","Oh, I see. Welcome, Nora!","Понятно. Добро пожаловать, Нора!")],
      listening:[
        q("Кого представляют Бену?","Нору|Миа|Лео",0,"This is my friend, Nora."),
        q("Что верно про Нору?","Она из Йорка и живёт в Лидсе.|Она из Лидса и живёт в Йорке.|Она из Лондона.",1,"She’s from Leeds. She lives in York now.")],
      rules:[
        r("Представляем человека","This is + имя или my friend + имя. Про самого себя говорим I’m, а не This is…, если стоим перед собеседником.","This is Nora. → Это Нора.|This is my friend, Nora. → Это моя подруга Нора."),
        r("Он и она","He is / He’s — «он». She is / She’s — «она». Используйте их вместо имени в следующем предложении.","This is Ben. He’s from York.|This is Nora. She’s from Leeds."),
        r("Короткое «да» и «нет»","Is she from York? — Yes, she is / No, she isn’t. В коротком «да» не сокращаем she is до she’s.","Yes, she is. → Да.|No, she isn’t. → Нет.")],
      note:"She lives in York — готовый пример. Почему lives получает -s, разберём в блоке про обычный день.",
      mistake:"О себе: I’m Nora. О другом человеке: This is Nora. После he или she ставим is, не are.",
      safe:q("Где представляют другого человека?","I’m Nora.|This is my friend, Nora.|My name is Nora.",1,"Для знакомства с другим человеком используем This is…"),
      guided:[
        q("Выберите «Он из Йорка».","She’s from York.|He are from York.|He’s from York.",2,"He = он; he is сокращается до he’s."),
        q("Как коротко ответить «да» на Is she from Leeds?","Yes, she is.|Yes, she’s.|Yes, she are.",0,"В коротком утвердительном ответе нужна полная форма is."),
        q("Выберите правильное начало вопроса об Иване.","Does he is from here?|Is he from here?|He is from here?",1,"Ставим is перед he."),
        w("Представьте Нору, потом скажите, что она из Лидса.","This is Nora. She’s from Leeds.|This is Nora, and she’s from Leeds.","This is Nora. He’s from Leeds.|This is Nora. She are from Leeds.","Про Нору используем she is или she’s."),
        w("Спросите: «Он из Йорка?»","Is he from York?","He is from York?|Do he is from York?","Is ставится перед he, без do.")],
      own:"Напишите короткое представление партнёра из двух предложений: имя и откуда он или она.",sample:"This is Alex. He’s from Kazan.",
      roles:["А: узнайте у партнёра имя и город.","Б: по его ответам представьте его воображаемому новому знакомому. Поменяйтесь ролями."],
      check:["Представили человека через This is или поняли, кого вам представили.","Использовали is в вопросе или в ответе, говоря о другом человеке."]},
    family:{
      title:"Семья и чья вещь",goal:"Рассказать о семье и не путать my bag с mine.",
      scene:[
        l("A","Do you have a sister?","У тебя есть сестра?"),l("B","Yes. I have a sister. Her name is Lily.","Да. У меня есть сестра. Её зовут Лили."),
        l("A","Is this her bag?","Это её сумка?"),l("B","No, this one is mine. Her bag is blue.","Нет, эта моя. Её сумка синяя."),
        l("A","Oh, is that her bag?","А вон та — её сумка?"),l("B","Yes, that’s hers.","Да, вон та её.")],
      listening:[
        q("Кто Лили?","Подруга|Сестра|Мама",1,"I have a sister. Her name is Lily."),
        q("Чья сумка в первой реплике про сумку: This one is mine?","Лили|Говорящего|Друга",1,"Mine означает, что сумка принадлежит самому говорящему.")],
      rules:[
        r("Шаг 1: кто есть в семье","I / you / we / they + have. He / she + has. Вопрос Do you have a sister? можно запомнить целиком; do/does будет отдельной темой.","I have a sister. → У меня есть сестра.|She has a brother. → У неё есть брат."),
        r("Шаг 2: чья вещь, если называем её","Перед предметом используем my, your, his, her, our, their. После такой формы второй определитель не нужен: my bag, не the my bag.","This is my bag. → Это моя сумка.|Is this her bag? → Это её сумка?"),
        r("Если вещь уже назвали","Mine, yours, hers, ours, theirs заменяют сочетание «чья + вещь» и не ставятся перед существительным. Форма his одинаковая: his bag и It’s his.","This is mine. → Это моё.|That bag is hers. → Та сумка её.|This is his bag. It’s his. → Это его сумка. Она его.")],
      note:"У his одна форма в обоих случаях: his bag, но и It’s his.",
      mistake:"Whose означает «чей», а Who’s — сокращение. Перед названием вещи пишем my bag, не mine bag. Без bag можно сказать It’s mine.",
      safe:q("Перед словом bag какое слово подходит?","mine|hers|my",2,"My стоит перед названием вещи. Mine заменяет всё сочетание."),
      guided:[
        q("Выберите «У неё есть брат».","She have a brother.|She has a brother.|Her has a brother.",1,"С she используем has."),
        q("Как сказать «Это моя сумка»?","This is my bag.|This is mine bag.|This is me bag.",0,"My + bag, но отдельно можно This is mine."),
        q("Закончите: That bag is ___. (её)","she|her|hers",2,"После is без названия вещи используем hers."),
        w("Напишите: «У меня есть сестра. У неё есть брат».","I have a sister. She has a brother.","I has a sister. She have a brother.|I have a sister. She have a brother.","I have, she has."),
        w("Напишите: «Это моя сумка. Та — твоя».","This is my bag. That one is yours.|This is my bag. That is yours.|This is my bag, and that one is yours.","This is mine bag. That one is your.|This is my bag. That one is your.","Перед bag пишем my. Если вещь повторно не называем, используем yours.")],
      own:"Назовите одного родственника или вымышленного персонажа и опишите две вещи рядом: как вы скажете, чьи они?",sample:"I have a sister. This is my cup. That one is hers.",
      roles:["А: назовите человека из семьи. Покажите на одну вещь и спросите, чья она.","Б: ответьте полным вариантом (my bag), а потом без повтора вещи (mine). Поменяйтесь ролями."],
      check:["Различили have и has в вопросе или ответе.","Уточнили или поняли, чья вещь, по her bag или mine."]},
    details:{
      title:"Возраст и телефон",goal:"Сказать возраст и продиктовать или записать выдуманный телефон.",
      scene:[
        l("A","How old are you, Sam?","Сколько тебе лет, Сэм?"),l("B","I’m twenty-four.","Мне двадцать четыре."),
        l("A","And what’s your phone number?","А какой у тебя номер телефона?"),
        l("B","It’s five, zero, eight, two, six, nine.","Пять, ноль, восемь, два, шесть, девять.","It’s five. Zero. Eight. Two. Six. Nine."),
        l("A","Five, zero, eight, two, six, nine. Got it.","Пять, ноль, восемь, два, шесть, девять. Записала.","Five. Zero. Eight. Two. Six. Nine. Got it.")],
      listening:[
        q("Сколько лет Сэму?","24|42|28",0,"Twenty-four — двадцать четыре."),
        q("Какой номер продиктовал Сэм?","580269|508296|508269",2,"Five, zero, eight, two, six, nine: 5-0-8-2-6-9.")],
      rules:[
        r("Возраст с to be","В английском возраст говорят с am/is/are, не с have. Years old можно добавить, но без него фраза тоже полная.","I’m twenty-four. → Мне 24.|She’s twenty-four years old. → Ей 24 года."),
        r("Вопросы","How old are you? — о возрасте. What’s your phone number? — о номере. На второй вопрос можно начать ответ с It’s…","How old are you? → Сколько тебе лет?|What’s your phone number? → Какой у тебя номер?"),
        r("Цифры и десятки","Номер произносим по цифрам. В номере zero может звучать как oh. В fourteen ударение ближе к концу, в forty — в начале; различайте 14 и 40.","0 zero · 1 one · 2 two · 3 three · 4 four · 5 five|6 six · 7 seven · 8 eight · 9 nine|14 fourteen · 40 forty")],
      note:"Если не успели записать выдуманный номер, спросите: Could you say that more slowly? В номере вместо zero иногда говорят oh.",
      mistake:"Возраст говорим с am, а не с have: I’m twenty-four, не I have twenty-four years. В номере не пропускайте ноль.",
      extra:{title:"Послушать цифры и контраст 14 / 40",text:"Zero, one, two, three, four, five, six, seven, eight, nine. Fourteen. Forty.",file:"digits"},
      safe:q("Какая фраза правильно говорит «Мне 24»?","I have 24 years.|I’m 24.|I 24.",1,"Возраст в английском говорит конструкция I am."),
      guided:[
        q("Что значит How old are you?","Который час?|Откуда ты?|Сколько тебе лет?",2,"How old спрашивает возраст."),
        q("Как прочитать 507 по одной цифре?","Five, zero, seven.|Five, seven, zero.|Fifty-seven.",0,"Номер читаем по цифрам, ноль не пропускаем."),
        q("Как сказать «Ей 24 года»?","She has twenty-four years.|She is twenty-four years old.|She are twenty-four.",1,"После she ставим is."),
        w("Напишите: «Мне двадцать четыре».","I’m twenty-four.|I am twenty four.|I am twenty-four years old.|I’m 24.|I am 24 years old.","I have twenty-four years.|I have 24 years.|I twenty-four.","Возраст — I am / I’m."),
        w("Спросите: «Какой у тебя номер телефона?»","What’s your phone number?|What is your phone number?","What your phone number?|What are your phone number?","What + is + your phone number.")],
      own:"Придумайте возраст и шестизначный номер. Запишите вопрос о возрасте или номере, затем по очереди продиктуйте номер вслух.",sample:"I’m twenty-four. My phone number is five, zero, eight, two, six, nine.",
      roles:["А: придумайте шестизначный номер и продиктуйте его по одной цифре, не показывая экран.","Б: запишите услышанное и прочитайте обратно. Если не совпало, переспросите и поменяйтесь ролями."],
      check:["Задали или поняли вопрос о возрасте или номере.","Правильно сверили продиктованный номер."]}
  };
  const final={
    title:"Итог блока: знакомство на занятии",goal:"Из нового диалога вынести сведения и провести свой разговор без сценария.",
    scene:[
      l("A","Hi! I’m Eva. What’s your name?","Привет! Я Ева. Как тебя зовут?"),
      l("B","I’m Max. I’m from Bristol, but I live in York.","Я Макс. Я из Бристоля, но живу в Йорке."),
      l("A","Nice to meet you. Is this your notebook?","Приятно познакомиться. Это твоя тетрадь?"),
      l("B","No, mine is green. This is my sister’s notebook.","Нет, моя зелёная. Это тетрадь моей сестры."),
      l("A","Got it. What’s your phone number?","Поняла. Какой у тебя номер телефона?"),
      l("B","It’s three, six, zero, eight, one, four.","Три, шесть, ноль, восемь, один, четыре.","It’s three. Six. Zero. Eight. One. Four.")],
    listening:[
      q("Как зовут собеседника Евы?","Лео|Макс|Сэм",1,"Он представляется: I’m Max."),
      q("Где он живёт сейчас?","В Бристоле|В Лидсе|В Йорке",2,"I live in York."),
      q("Чья тетрадь у Евы?","Сестры Макса|Макса|Евы",0,"This is my sister’s notebook."),
      q("Какой номер продиктовал Макс?","360814|306814|360184",0,"Three, six, zero, eight, one, four.")],
    roles:["А: вы на первом занятии. Придумайте имя, родной город и другой город, в котором живёте. Один из вас также придумывает возраст и номер.",
      "Б: узнайте имя и город, задайте ещё вопрос, представьте партнёра и уточните, чья вещь перед вами. Поменяйтесь ролями."],
    check:["Задали вопрос при знакомстве и поняли ответ.","Представили другого человека и различили, откуда он и где живёт.","Уточнили, чья вещь, и сверили выдуманный номер."]};
  globalThis.engFirstBlock={lessons,final,
    extras:{alphabet:"A. B. C. D. E. F. G. H. I. J. K. L. M. N. O. P. Q. R. S. T. U. V. W. X. Y. Z.",digits:"Zero. One. Two. Three. Four. Five. Six. Seven. Eight. Nine. Fourteen. Forty."}};
})();
