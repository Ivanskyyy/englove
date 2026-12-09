(() => {
  "use strict";
  const heads={
    hello:"Разделите три мысли: кто я, откуда я и где живу.",
    questions:"Вопрос меняет порядок слов: служебная форма обычно идёт перед подлежащим.",
    introduce:"Сначала представьте человека, затем замените его имя на he или she.",
    family:"Различайте иметь что-то, назвать владельца перед предметом и заменить уже названную вещь.",
    details:"Возраст образуем с be; цифры телефона читаем по одной.",
    things:"Прилагательное перед существительным описывает его, а после is может быть сообщением о нём.",
    plural:"Количество влияет на форму существительного; выбор глагола зависит от структуры предложения.",
    articles:"Артикль показывает, как собеседник должен понять предмет: один из многих, конкретный или в общем смысле.",
    "this-that":"Указательные слова различают число и дистанцию.",
    there:"There is / are сообщает, что что-то есть. Форму is / are выбираем по тому, что перечисляем.",
    place:"Предлог показывает точное пространственное отношение между двумя предметами.",
    routine:"В обычных утверждениях Present Simple важен выбор формы глагола по подлежащему.",
    "do-does":"В вопросе или отрицании Present Simple показатель лица несёт do / does, а главный глагол остаётся в базовой форме.",
    clock:"Предлог зависит от того, говорим мы о времени, дне или отношении «после».",
    frequency:"Наречие частоты показывает регулярность; его место зависит от глагола.",
    hobbies:"После can / can’t идёт основной глагол без to и без -s.",
    order:"Формула просьбы делает заказ вежливым; дальше уточняем, что именно нужно.",
    count:"Отделяйте считаемые предметы от напитков и других веществ, где считаем порции.",
    "some-any":"Выбор some/any и much/many зависит от контекста и от того, что можно посчитать.",
    price:"Чтобы уточнить цвет, размер или способ оплаты, используем готовую конструкцию вопроса.",
    town:"Where is …? ищет конкретное место; Is there …? спрашивает, существует ли оно поблизости.",
    directions:"Короткая инструкция начинается с глагола. Здесь подлежащее you подразумевается.",
    weather:"Для погоды требуется формальное it, хотя по-русски подлежащего обычно нет.",
    meet:"Let’s + глагол предлагает совместное действие. Дальше уточняем место и время.",
    message:"Сообщение отделяет основную мысль от уточнений: где, когда и что поменялось."
  };
  const makeTable=s=>Object.fromEntries(s.trim().split("\n").map(row=>{
    const [key,title,why,contrast]=row.trim().split("|");return [key,{title,why,contrast}];
  }));
  const phrases=makeTable(`
nice to meet you too|Готовый ответ на знакомство|Nice to meet you — «приятно познакомиться». Тут пропущено It’s, это нормальная разговорная формула. To meet — инфинитив, you — тот, с кем знакомятся. Too относится ко всей фразе: «мне тоже».|Без too вы говорите «приятно познакомиться», но не «мне тоже».
nice to meet you|Формула при первой встрече|Это сокращение полной фразы It’s nice to meet you. To meet — инфинитив после nice, а you — дополнение.|После первой встречи чаще говорят Nice to see you: «рад снова видеть», а не «приятно познакомиться».
my name is|Вариант представления|My показывает владельца, name — одно имя, поэтому следом is. С вариантом My name’s происходит сокращение name is.|I’m Alex говорит то же короче. В My name Alex не хватает is.
what's your name|Вопрос об имени|What’s = what is. What ставится первым, is идёт перед your name. Your определяет, чьё имя.|В утверждении порядок обратный: Your name is Alex. Перед your не ставят the.
what is your name|Вопрос об имени|What спрашивает, какое имя; is стоит перед your name. The перед your не нужен.|What’s your name? — та же мысль с is в сокращении.
where are you from|Вопрос о происхождении|Where — вопросительное слово; are ставим перед you. From показывает происхождение и в обычном разговоре остаётся в конце.|Where are you? — «Где ты сейчас?», не «Откуда ты?».
where do you come from|Другой вариант «Откуда ты?»|Where идёт первым, затем do и you. Come — основной глагол, остаётся в базовой форме. From остаётся в конце.|Where are you from? передаёт тот же смысл через be; дополнительное do там не ставим.
could you spell that|Вежливая просьба произнести по буквам|Could перед you делает фразу вопросом-просьбой. После could стоит голая форма spell, без to. That ссылается на только что услышанное имя.|Could you say that again? просит повторить целиком, не по буквам.
could you say that again|Вежливая просьба повторить|Could you + say — просьба. That отсылает к сказанному, again означает «ещё раз» и здесь стоит в конце.|Could you spell that? просит назвать по буквам.
how old are you|Вопрос о возрасте|How old означает «сколько лет». Ставим его первым, затем are перед you. Мы спрашиваем про возраст через be, не have.|How are you? — «Как дела?», а не «Сколько тебе лет?».
phone number|Составное название|Phone поясняет, какого рода number; главным словом остаётся number. Phone перед number не надо переводить отдельным предложением.|Your phone number — «твой номер телефона», the phone number — «конкретный номер».
years old|Как добавляют «лет»|После числа years обозначает годы, old завершает выражение возраста. В «I’m 24» хвост years old можно опустить.|I have 24 years не используется как обычная фраза о возрасте.
next to|Предлог из двух слов|Next to означает «прямо рядом с», а не «следующий». За to идёт предмет, относительно которого указывают место.|Near означает «недалеко от» и не обязательно непосредственно рядом.
in front of|Предлог из трёх слов|In front of — «перед чем-то». Of входит в саму конструкцию, его нельзя выкинуть.|Behind — «позади, за».
a cup of|Считаем порции|Cup — измеряемая порция, of указывает содержимое. A относится к cup, а не к напитку.|Tea без cup — чай вообще или неопределённое количество; two cups of tea — две чашки.
a glass of|Считаем порции|Стакан можно посчитать, water как вещество в этом контексте — нет. Of связывает порцию с содержимым.|Two glasses of water — два стакана воды; two waters возможно в заказе как две порции, но это другой способ сказать.
a slice of|Считаем ломтики|Slice — то, что считаем; of связывает его с видом еды.|Two slices of bread, не two breads для двух ломтиков.
a lot of|Количество без точного числа|Эта конструкция подходит и к множественному числу, и к неисчисляемым словам.|Many употребляем с исчисляемым множественным, much — с неисчисляемым.
how many|Сколько штук|Many применяется к тому, что можно посчитать. Следующее существительное обычно во множественном числе.|How much milk? — сколько молока, не сколько отдельных штук.
how much|Сколько по объёму или цене|С неисчисляемым словом спрашивает количество. Без названия вещества в How much is it? спрашивает цену.|How many days? — сколько дней, их считаем по штукам.
pay by card|Способ оплаты|By card — способ платежа, без артикля. Card здесь часть устойчивой формулы.|Pay with a card также возможно, но тогда card — конкретный инструмент оплаты.
go to school|Школьная рутина|Без the фраза go to school обычно означает ходить учиться, а не просто посещать здание.|Go to the school может значить идти в конкретное здание школы.
went to the school|Визит в конкретную школу|Went — прошедшая форма go. The school здесь конкретное здание, а не само занятие учёбой.|Went to school может означать «ходил в школу / учился».
go to bed|Устойчивая фраза|Говорим go to bed без артикля, когда имеем в виду «лечь спать», не сам предмет.|On the bed — на конкретной кровати.
went to bed|Устойчивая фраза в прошлом|Went — прошедшая форма go. Bed без артикля здесь часть go to bed, «лечь спать».|Went to the bed — подошёл к конкретной кровати, не обязательно лёг спать.
on foot|Способ передвижения|On foot — «пешком», устойчивое сочетание без артикля.|By bus — «на автобусе» как способ добраться; on the bus — уже внутри автобуса.
at home|Где человек находится|At home — «дома», устойчивое сочетание без the.|Go home — «идти домой», в этом направлении to тоже не ставится.
go home|Домой, не дома|Home уже обозначает направление после go. To перед ним не нужно.|At home описывает, где человек находится.
after work|После работы|After указывает порядок событий. Work здесь деятельность, без a/the.|After the meeting — после конкретной встречи.
turn left|Команда и направление|Turn — начальная форма без явно названного you. Left здесь значит «налево» и не требует to.|On the left описывает, где что-то расположено.
turn right|Команда и направление|Turn — начальная форма повелительного предложения; right — куда повернуть.|Right в другом предложении может значить «правильный».
let's meet|Предложение что-то сделать вместе|Let’s — let us, устойчивое начало предложения «давай». После него meet стоит без to.|Can we meet? — вопрос о возможности, а Let’s meet — предложение.
near here|Поблизости|Near показывает близость, here уже значит «здесь». Не ставим дополнительный предлог перед here.|Near the station — место конкретно задано станцией.
i'd like|Вежливо «я бы хотел»|I’d = I would перед like. После like здесь называем желаемое: a cup of tea, some water. Можно добавить please.|I like tea — чай вообще нравится. I’d like tea — хочется сейчас.
i would like|Полный вариант вежливой просьбы|Would смягчает просьбу. После would ставим like без to, дальше называем желаемое.|I’d like сокращает would, но смысл тот же.
can i have|Вежливый вопрос-заказ|Can ставим перед I, потому что это вопрос; have остаётся в базовой форме. В кафе выражение значит «Можно мне…?».|Could I have…? звучит чуть мягче; I have — «у меня есть», не просьба.
could i have|Мягкий вопрос-заказ|Could перед I делает вежливую просьбу. Have здесь базовая форма; дальше называем, что хотим получить.|Can I have…? тоже подходит.
i am from|Происхождение|I — подлежащее, am — форма be с I, from вводит место происхождения. По-русски am здесь отдельно не произносим.|I live in … сообщает, где живу, а не откуда я родом.
i'm from|Происхождение и сокращение|I’m = I am: I — подлежащее, am — форма be. From показывает, откуда говорящий. Апостроф заменяет пропущенную a в am.|I live in … уже имеет глагол live, так что I am live in … неверно.
i live in|Где я живу|I — подлежащее, live — основной глагол, in вводит город или место проживания. Am здесь не ставится.|I’m from … говорит, откуда человек родом.
yes she is|Полный короткий ответ|Yes подтверждает; she повторяет подлежащее вопроса, is повторяет форму be. Дальше можно не повторять место или описание, оно понятно из вопроса.|Yes, she’s не используют как законченный короткий ответ.
excuse me|Вежливо привлечь внимание|В этой формуле подразумевается you: excuse — глагол, me — объект «меня». В начале реплики она отделяется паузой или запятой.|Sorry чаще извинение за случившееся или просьба повторить.
in the morning|Часть суток|С morning обычно in the: артикль входит в обычное обозначение части дня.|On Monday morning — добавили день недели; at night — другая устойчивая конструкция.
at night|Часть суток, устойчивая форма|At night — устойчивый вариант без the, хотя in the morning употребляется с the.|In the night может описывать что-то, что произошло среди конкретной ночи.
good morning|Формула приветствия|Good описывает morning; в приветствии это не полное предложение и артикль обычно не нужен.|Good night обычно говорят при прощании вечером, не при встрече.
`);
  const pers=makeTable(`
i|Подлежащее: я|I — тот, от чьего лица говорят. В английском учебном предложении подлежащее обычно не пропускают. I всегда с заглавной.|С I говорим am, не is.
you|Ты или вы|You подходит и одному человеку, и нескольким. Это может быть подлежащее или дополнение, форма та же.|Если you — подлежащее при be, используем are.
he|Подлежащее: он|He заменяет имя мужчины или мальчика.|С he — is и has; у обычного глагола в Present Simple часто -s.
she|Подлежащее: она|She заменяет имя женщины или девочки.|С she — is и has; у обычного глагола в Present Simple часто -s.
it|It зависит от ситуации|Может заменять уже названную вещь. В погоде и времени это формальное подлежащее, без перевода отдельным словом.|It’s cold — «холодно»; It’s mine — «это моё».
we|Подлежащее: мы|We включает говорящего и других людей.|С we — are и have.
they|Подлежащее: они|They отсылает к людям или вещам, о которых уже идёт речь.|С they — are и have.
him|Дополнение: его / ему|Him идёт после глагола или предлога, если это объект действия, а не исполнитель.|He trusts me. I trust him.
me|Дополнение: меня / мне|Me — объект действия или предлога, не подлежащее.|I trust her. She trusts me.
them|Дополнение: их / им|Them идёт после глагола или предлога.|They live here. I know them.
`);
  const small=makeTable(`
am|Форма be с I|Am связывает I с описанием, именем, возрастом или местом. В обычной русской фразе эквивалент «есть» часто не произносится.|I am from London, но I live in London: live уже основной глагол.
is|Форма be в единственном числе|Is связывает he/she/it либо одного человека или предмет с именем, признаком, местом и т. п.|The lamp is here; the lamps are here.
are|Форма be с you/we/they и множественным числом|Are согласуется с подлежащим; в прямом вопросе может стоять перед ним.|You are from here. Are you from here?
was|Прошедшая форма be|В прошедшем was используется с I, he, she, it и единственным числом.|С you, we, they в обычном прошлом — were.
were|Прошедшая форма be|В обычном прошлом were используется с you, we, they и множественным числом.|Where were you? — вопрос про прошлое. Where are you? — про настоящее.
isn't|Отрицание is not|Isn’t — сокращение is not. Апостроф показывает, что часть букв пропущена.|Утвердительная форма — is.
aren't|Отрицание are not|Aren’t — сокращение are not.|Утвердительная форма — are.
do|Служебное do в вопросе|С I/you/we/they в вопросе Present Simple ставим do перед подлежащим; главный глагол без to.|Do you live here? Но Are you here? — с be do не нужно.
does|Служебное does в вопросе|Does показывает 3-е лицо единственного числа. Смысловой глагол остаётся в базовой форме, без -s: Does she trust…?|She trusts… — утверждение, там does нет.
don't|Отрицание do not|Сокращение do not. Глагол после него стоит в обычной форме, не добавляем -s.|I don’t trust him. С she обычно doesn’t.
doesn't|Отрицание does not|После doesn’t не добавляем -s к смысловому глаголу: форма лица уже в does.|She doesn’t trust. Не She doesn’t trusts.
did|Служебное did в вопросе|Did показывает прошедшее время. Следующий смысловой глагол в начальной форме.|Did she go? Но She went.
can|Модальный глагол can|После can идёт базовая форма без to и без -s. В вопросе Can I…? ставим can первым.|She can swim, не She can swims.
can't|Отрицание can’t|После can’t также используется базовая форма без to.|Can’t = cannot; can — утвердительный вариант.
could|Could в просьбе|Could you…? или Could I…? здесь вежливый вопрос-просьба, не обязательно про прошлое. После could без to.|Could I have …? — более мягкий вариант Can I have …?
try|Побуждение или глагол действия|Если try начинается без подлежащего, это инструкция: «попробуй».|I try every day — уже сообщение о привычке.
here|Здесь / сюда|Here само обозначает место или направление, поэтому не ставим дополнительное in перед ним.|In the room — если называется само место, с in.
now|Сейчас|Now указывает на текущее время. Часто стоит в конце.|Then — тогда или потом, в зависимости от контекста.
too|Тоже или слишком|В конце утвердительной реплики too обычно «тоже»; перед прилагательным too warm означает «слишком тепло».|I live here, too; The tea is too hot.
also|Тоже|Also дополнительно сообщает похожий факт и обычно стоит ближе к глаголу.|Too часто удобнее в конце: I live here, too.
usually|Обычно|Обычно ставим перед смысловым глаголом, но после be.|She usually works. She is usually at home.
often|Часто|Наречие частоты обычно ставится перед смысловым глаголом, но после be; в начале или конце тоже возможно в подходящем контексте.|She often works. She is often busy.
sometimes|Иногда|Sometimes можно ставить перед смысловым глаголом или в начало предложения.|Sometimes I work at home = I sometimes work at home.
always|Всегда|В обычном порядке always стоит до смыслового глагола, но после be.|She always works. She is always busy.
never|Никогда|Само выражает отрицательный смысл. В нейтральном стандарте не добавляем don’t к never.|I never go there, не I don’t never go there.
every|Каждый|После every обычно стоит существительное в единственном числе: every day.|Every day — «каждый день»; everyday одним словом — прилагательное «повседневный».
actually|Вообще-то / на самом деле|В начале реплики вводит поправку и часто выделяется паузой. В середине предложения выделяет следующий факт.|Это не «сейчас»: для «сейчас» используйте now или at the moment.
apparently|Похоже / судя по всему|Не гарантирует факт, а передаёт вывод или то, что вы узнали.|Если уверены, можно назвать сам факт без apparently.
please|Вежливость|Please смягчает просьбу. Может стоять в начале или в конце, где часто отделяется запятой.|Фраза без please может быть грамматически правильной, но тон станет прямее.
sorry|Извинение или переспрос|В начале реплики Sorry может мягко подать просьбу повторить.|Excuse me также привлекает внимание перед просьбой.
what|Вопросительное слово: что / какой|What называет неизвестное в вопросе. Если вопрос об имени, за what следует is перед you или your name по структуре.|What is your name? В подтверждении Your name is Alex.
where|Вопросительное слово: где / куда / откуда|Where ставим первым. Предлог в конце оборота может менять смысл: from — откуда.|Where are you? — где ты; Where are you from? — откуда ты.
who|Вопрос о человеке|Who значит «кто» или «кого» в зависимости от позиции. В Who is…? спрашивает о личности.|Whose — «чей», это другое слово.
whose|Вопрос о владельце|Whose означает «чей / чья». Можно сказать Whose bag is this? или Whose is this?, если предмет понятен.|Who’s — сокращение who is или who has, не вопрос о владельце.
how|Вопрос о способе или степени|How спрашивает «как?», а с прилагательным уточняет степень: how old или how much.|How are you? про самочувствие, How old are you? про возраст.
has|Форма have или вспомогательная форма|С he/she/it в обычном значении «иметь» используем has. В has got «имеет» выражается всей связкой.|I have a sister. She has a sister. Does she have a sister? После does — have.
have|Иметь или часть выражения|Have может значит «иметь» или входить в готовую просьбу: Can I have …? — «Можно мне…?».|С he/she/it в утверждении обычно has, после can/does снова have.
hi|Приветствие|Hi — самостоятельная реплика; здесь не нужно полное предложение.|Hello чуть нейтральнее и тоже подходит при знакомстве.
hello|Приветствие|Hello — самостоятельная реплика-приветствие.|Good morning зависит от времени суток.
hey|Неформальное приветствие|Hey в разговоре может значить «привет».|Hello — нейтральнее в формальной ситуации.
yes|Короткий ответ|Yes вводит подтверждение. В полном коротком ответе сохраняется нужная форма: Yes, she is.|Yes, she’s как законченный короткий ответ здесь не используется.
no|Короткое отрицание|No вводит отрицательный ответ. Дальше можно уточнить с isn’t, aren’t и т. д.|No, she isn’t. Да: Yes, she is.
from|Откуда или из чего|Здесь from обозначает источник или происхождение; перед городом в from London не требуется артикль.|In London — где, from London — откуда.
in|Внутри, в городе или части дня|In обозначает нахождение внутри области: in the room, in York. В выражениях времени зависит от масштаба: in July, in the morning.|At the station — точка встречи, in the station — внутри здания.
on|На поверхности или в день|On указывает на поверхность, а перед днём недели — на день события.|On the table, on Monday; at six — время на часах.
at|Точка на карте или время|At перед временем показывает час, перед местом — точку.|At six, at the station. In the station — внутри.
by|Рядом или способ|By + место может значить «у»; в by card/by bus показывает способ.|By the door — у двери; next to the door — прямо рядом с дверью.
under|Под|Under показывает, что один предмет расположен под другим.|On — на поверхности, not under.
above|Над / выше|Above показывает, что предмет выше другого, не лежит на нём.|On the table — на столе с опорой на поверхность; above the table — над столом.
near|Недалеко от|Near показывает близость, не обязательно прямо рядом.|Next to уточняет, что предмет непосредственно рядом.
after|После|After ставит событие позже момента или другого события.|Before — до; at — в точно указанное время.
to|Направление или инфинитив|Перед местом обычно обозначает направление; перед глаголом может показывать инфинитив.|Go to school — куда; want to go — что хочется сделать.
of|Связь с содержимым или частью|Of связывает две части сочетания, например порцию с продуктом.|A glass of water — стакан воды; glass water не передаёт ту же конструкцию.
with|С кем-то или с помощью чего-то|With обозначает сопровождение, а в некоторых конструкциях средство или связь.|With you — с тобой; for you — для тебя.
for|Для / ради / на срок|Здесь for связывает действие с тем, кому оно адресовано, или с тем, что просят.|Ask for help — попросить помощи; ask about it — спросить об этом.
about|О, об|About обозначает тему речи или вопроса.|Talk about work — говорить о работе. Talk to her — говорить с ней.
but|Противопоставление|But связывает два разных или противопоставленных факта.|And просто добавляет факт, не подчёркивая контраст.
and|Добавление|And соединяет части высказывания; если два самостоятельных предложения, второе может иметь собственное подлежащее.|But использовали бы при противопоставлении.
because|Причина|Because вводит причину и отвечает на «почему?».|Because I’m tired — потому что я устал. So обычно вводит следствие.
when|Время или вопрос|When означает «когда». В середине может вводить обстоятельство; в начале прямого вопроса спрашивает о времени.|I blush when I’m nervous — не вопрос.
why|Почему|Why спрашивает о причине; в прямом вопросе за ним обычно следует вспомогательная форма.|Why does she…? Ответ часто начинается с Because…
some|Некоторое количество|Часто some ставим в утверждении, но также в просьбе или предложении, если ожидаем положительный ответ.|I have some milk. Can I have some milk?
any|Какое-нибудь / никакое|В базовом употреблении any часто в вопросе или отрицании. В вопросе не предполагает заданное количество.|Do you have any milk? We don’t have any milk.
many|Много считаемых|Many относится к исчисляемым словам во множественном числе.|Many apples; much water.
much|Много по объёму|Much сочетается с неисчисляемыми словами, часто в вопросе или отрицании.|Much water; many apples.
this|Этот, эта, это|This указывает на один близкий или текущий предмет. С this как подлежащим используется is.|These — несколько близких; that — один более отдалённый.
that|Тот, та, то|Как указательное слово that указывает на отдельный предмет или на то, о чём только что говорили.|Those — несколько более отдалённых.
these|Эти|These указывает на несколько близких предметов. С ним нельзя a/an.|This — только один.
those|Те|Those указывает на несколько более отдалённых предметов.|That — только один.
`);
  const owners={my:"мой",your:"твой / ваш",his:"его",her:"её",our:"наш",their:"их",its:"его / её (о предмете)"};
  const replaced={mine:"мой / моё",yours:"твой / ваше",hers:"её",ours:"наш / наше",theirs:"их"};
  const countries=new Set("russia china canada japan france spain italy brazil germany india".split(" "));
  const cities=new Set("london york leeds bath bristol kazan moscow blagoveshchensk".split(" "));
  const names=new Set("mia daniel leo ben nora lily sam eva max alex mark anna ivan alina".split(" "));
  const weekdays=new Set("monday tuesday wednesday thursday friday saturday sunday".split(" "));
  const numbers=new Set("zero one two three four five six seven eight nine ten two twenty thirty forty ninety fourteen eighteen nineteen".split(" "));
  const unusualPlural={children:"child",people:"person",feet:"foot",women:"woman",men:"man",teeth:"tooth",shelves:"shelf",boxes:"box",cities:"city",sandwiches:"sandwich"};
  const regularNouns=new Set("lamps chairs books shelves mirrors keys cups bags windows apples eggs bananas oranges carrots pictures chances rooms stations bottles schools days years clothes friends siblings children apples sons daughters brothers sisters tables teachers lessons sandwiches boxes forms deals expressions tickets buses classes".split(" "));
  const knownNouns=new Set("bag lamp window table door desk shelf bed sofa mirror sink water milk tea coffee juice room school station pharmacy bank library park museum cafe hotel sandwich apple egg banana orange carrot brother sister father mother friend book cup glass bill notebook number name class question shop teacher lesson rule answer form expression conversation deal floor station house lunch dinner breakfast work color colour".split(" "));
  const knownRoot=new Set("work study train cook read walk swim dance run drive trust blush smirk grab admit agree answer ask exclaim explain frown gasp giggle greet grin groan guess live have want need like take close open pay talk get meet say stand sit look see find hear come go turn start leave arrive wait sleep drink eat end fill play help use spell check choose make place wear wear remember know be try spend give show visit understand pick exercise call want learn listen love pay happen stop please welcome".split(" "));
  const inflected={has:"have",does:"do",goes:"go",studies:"study",guesses:"guess",blushes:"blush",is:"be"};
  const past={found:"find",went:"go",heard:"hear",made:"make",got:"get"};
  const infinitiveLikely=new Set([...knownRoot,"say","leave","appear"]);
  const vowelSounds=new Set(["honest","hour","heir","umbrella","apple","egg","orange","online","unusual","unfamiliar","official","old","interesting","empty","engineer","artist","accountant","english"]);
  const consonantSpecial=new Set(["university","useful","european","one"]);
  const groupFirst=Object.keys(phrases).map(key=>[key.split(" "),phrases[key]]).sort((a,b)=>b[0].length-a[0].length);
  let cachedWords;
  function analyse(text,topic){
    const tokens=String(text).match(/[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[’'][A-Za-z]+)?(?:-[A-Za-z]+)*|\d+|[.!?;,:]/g)??[];
    const norm=s=>s.toLowerCase().replace(/’/g,"'").normalize("NFD").replace(/\p{Diacritic}/gu,"");
    const lower=tokens.map(norm), output=[];
    const row=(chunk,title,why,contrast)=>output.push({chunk,title,why,contrast});
    const add=(chunk,x)=>row(chunk,x.title,x.why,x.contrast);
    let i=0;
    while(i<tokens.length){
      const label=tokens[i], x=lower[i], prev=lower[i-1]??"", next=lower[i+1]??"", before=lower[i-2]??"", last=lower[i+2]??"";
      const longest=groupFirst.find(([part])=>part.every((t,j)=>lower[i+j]===t));
      if(longest){add(tokens.slice(i,i+longest[0].length).join(" "),longest[1]);i+=longest[0].length;continue;}
      if(/^[.!?;,:]$/.test(x)){i++;continue;}
      if(x==="i'm"||x==="you're"||x==="we're"||x==="they're"||/^(he|she|it|this|that|there|where|what)'s$/.test(x)||x==="name's"){
        const base=x.split("'")[0];
        const verb=x.endsWith("'m")?"am":x.endsWith("'re")?"are":next==="got"?"has":"is";
        if(base==="there"){
          row(label,"There is в сокращении","There’s = there is: конструкция вводит то, что есть. Здесь there не означает «там».","There are two chairs — для нескольких стульев."); 
        }else row(label,"Сокращение с "+verb, label+" = "+base+" "+verb+". Апостроф показывает пропущенные буквы. "+
          (base==="i"?"В русском отдельное «есть» обычно опускается, а в английской фразе am нельзя просто выкинуть.":""), 
          x==="she's"?"В коротком ответе Yes, she is сохраняют полную форму is.":"Полная форма передаёт тот же смысл, но звучит менее сокращённо.");
      }else if(x.endsWith("'s")){
        row(label,"Что может значить ’s",next==="got"?"Здесь ’s = has в выражении has got.":(["from","at","in","here","there","not"].includes(next)?"Здесь ’s = is; следом указано место, происхождение или отрицание.":"Перед названием вещи ’s обычно показывает владельца: Anna’s bag — сумка Анны."),"Проверьте следующее слово: ’s перед предметом может обозначать владение; перед описанием часто означает is.");
      }else if(x==="there"&&["is","are","was","were"].includes(next)){
        row(label+" "+tokens[i+1],"Сообщаем, что что-то есть","В there is / are слово there начинает конструкцию и не переводится как «там». "+(next==="are"?"Are согласуется с несколькими предметами после глагола.":"Is подходит для одного предмета или неисчисляемой группы."),"The chair is here — про место уже известного стула, не про его наличие.");i+=2;continue;
      }else if(x==="her"&&(!next||/^[.!?,;]$/.test(next)||["brother","sister","phone","bag","work","mistakes","name","teacher","friends","friend","boyfriend","children","mother"].includes(next)===false&&knownRoot.has(prev))){
        row(label,"Дополнение: её / ей","Her относится к тому, на кого направлено действие или кому что-то говорят.","Her bag перед существительным означает «её сумка».");
      }else if(Object.hasOwn(owners,x)){
        row(label,"Чей предмет",x+" — «"+owners[x]+"». В обычном сочетании ставится перед существительным (или его прилагательным). Перед my/your/her не добавляем the.","My bag — моя сумка. Mine — моя, без повторения слова bag.");
      }else if(Object.hasOwn(replaced,x)){
        row(label,"Владение без повтора вещи",x+" — «"+replaced[x]+"». Эта самостоятельная форма заменяет целое сочетание вроде my bag. Не требует существительного после себя.","My bag, но The bag is mine. У hers/yours нет апострофа.");
      }else if(x==="a"||x==="an"){
        const explanation=vowelSounds.has(next)?"Первый звук в "+tokens[i+1]+" гласный, поэтому an.":consonantSpecial.has(next)?"Первый звук в "+tokens[i+1]+" согласный, даже если первая буква выглядит гласной; поэтому a.":(next&&/^[bcdfgjklmnpqrstvwxyz]/.test(next)?"Здесь следующее слово начинается с согласного звука, поэтому a.":"Смотрите на первый звук следующего слова, а не просто на его первую букву.");
        row(label,"Неопределённый артикль",explanation+" Относится к одному исчисляемому предмету, впервые вводимому или неспецифическому в этой ситуации.","The выбирают, когда понятно, какой предмет; plural или неисчисляемое слово вообще в a/an не нуждается.");
      }else if(x==="the"){
        const exists=lower.slice(0,i).includes(next);
        row(label,"Определённый артикль",exists?"Предмет уже называли или уточнили раньше в этой фразе; the отсылает к конкретному предмету.":"The указывает на конкретный предмет или место, известное из ситуации. В русском отдельного слова для этого обычно нет.","A/an ввело бы один неопределённый предмет. Перед my/this/their отдельный the не ставят.");
      }else if(Object.hasOwn(pers,x)){add(label,pers[x]);
      }else if(Object.hasOwn(small,x)&& !(x==="do"&&!/[?]/.test(String(text)))){
        if(["do","does","did"].includes(x)&&next==="not"){
          row(label,"Служебное слово в полном отрицании",label+" занимает место перед not, а основной глагол остаётся в базовой форме.","Does not можно сократить до doesn’t, do not до don’t.");
        }else if(["am","is","are"].includes(x)&&(/[?]\s*$/.test(String(text)))&&(i===0||["what","where","who","whose","old"].includes(prev))){
          row(label,"Форма be перед подлежащим",label+" стоит перед тем, о ком спрашивают. В вопросе не добавляем do/does, если be уже выполняет эту работу.", "You are from here. Are you from here? Where are you from?");
        }else add(label,small[x]);
      }else if(cities.has(x)||countries.has(x)){
        row(label,"Географическое название","Город или страна пишется с заглавной. В этом названии артикля нет.","Есть устойчивые исключения у других названий: the United States, the United Kingdom.");
      }else if(names.has(x)){
        row(label,"Имя","Личное имя обычно с заглавной буквы и без артикля.","My friend Mia — my относится к friend, не требует артикля перед Mia.");
      }else if(weekdays.has(x)){
        row(label,"День недели","Дни недели пишем с заглавной. Для события в этот день обычно ставим on.","At six — время на часах, on Monday — день.");
      }else if(/^\d+$/.test(x)||numbers.has(x)||/^(twenty|thirty|forty)-/.test(x)){
        row(label,"Число",next==="years"||next==="old"?"Это возраст. С подлежащим используем be; фраза years old необязательна.":prev==="at"?"Цифра или число обозначает время. После at мы называем час или момент.":"Число уточняет количество, время или цифру, в зависимости от фразы.","В телефонном номере цифры обычно называют отдельно; 0 можно читать zero или oh.");
      }else if(Object.hasOwn(unusualPlural,x)||regularNouns.has(x)){
        const base=unusualPlural[x]??x.slice(0,-1);
        row(label,"Форма множественного числа","Обозначает несколько предметов или людей. "+(unusualPlural[x]?"Сравните форму единственного числа: "+base+".":"В этом примере множественное число отмечено окончанием -s.")+" Не ставим a/an перед множественным числом.","Конкретную группу можно назвать с the, а в общем значении часто употребляют без артикля.");
      }else if(Object.hasOwn(past,x)){
        row(label,"Прошедшая форма глагола",x+" — неправильная прошедшая форма от "+past[x]+". Не добавляем обычное -ed.","В вопросе с did используем базовую форму: Did … "+past[x]+"?");
      }else {
        const stem=inflected[x]??(x.endsWith("es")&&knownRoot.has(x.slice(0,-2))&&!knownRoot.has(x.slice(0,-1))?x.slice(0,-2):x.endsWith("s")&&knownRoot.has(x.slice(0,-1))?x.slice(0,-1):null);
        if(stem&&prev!=="the"&&!Object.hasOwn(owners,prev)&&!["a","an","these","those"].includes(prev)){
          row(label,x==="has"?"Форма have для одного человека":"Форма Present Simple",label+" — форма от "+stem+" в утверждении про he/she/it или одного человека/предмет.","После does / doesn’t пишем "+stem+" без окончания.");
        }else if(infinitiveLikely.has(x)&&(["i","you","we","they","to","can","can't","could","would","don't","doesn't","please","usually","often","sometimes","never","always","let's"].includes(prev)||["do","does","can","could","did"].includes(before)||i===0)){
          const plain=["can","can't","could","would","doesn't","don't","let's"].includes(prev)||["do","does","can","could","did"].includes(before);
          row(label,plain?"Базовая форма после служебного слова":prev==="to"?"Инфинитив":i===0?"Действие в инструкции":"Основной глагол",
            plain?"Действие названо базовой формой, без дополнительного -s и без to.":prev==="to"?"To + базовая форма передаёт зависимое действие, например после want или need.":i===0?"В инструкции действие идёт первым. Адресат you понятен из ситуации.":"Это основной глагол: он уже называет действие, поэтому для простого утверждения перед ним не добавляем am/is/are.",
            plain?"She trusts, но Does she trust?":"I live in York, не I am live in York.");
        }else if(["red","blue","black","white","yellow","green","small","big","large","cold","hot","sunny","windy","cloudy","warm","happy","busy","free","open","closed","important","simple","common","interesting","new","old","short","long","official","useful","unusual","unfamiliar","fair","strange","good","nervous"].includes(x)){
          row(label,"Признак или состояние","Это слово описывает признак. В сочетании a blue bag стоит перед вещью, а через be становится сообщением: the bag is blue.","Прилагательное не получает -s из-за нескольких предметов.");
        }else if(knownNouns.has(x)){
          const mass=["water","milk","tea","coffee","juice"].includes(x), owns=Object.hasOwn(owners,prev);
          row(label,"Существительное",mass?"Название напитка или вещества. Если речь о количестве вообще, перед ним не ставим a/an; для порции можно сказать a cup of …":
            owns?"Называет сам предмет. Владелец уже показан словом "+tokens[i-1]+", отдельный артикль не нужен.":
            "Называет предмет, человека, место или понятие. Предшествующее служебное слово, если оно есть, подсказывает, как понимать этот предмет.",
            mass?"Coffee — напиток вообще; the coffee — конкретный кофе; a coffee в кафе — одна порция.":undefined);
        }else {
          const lexical=typeof WORDS_DATA==="undefined"?null:(cachedWords??=new Map(WORDS_DATA.map(item=>[norm(item.word),item]))).get(x);
          const gloss=lexical?.wordbookGloss??lexical?.meanings?.[0]?.def;
          row(label,"Слово в этой конструкции",gloss?"Значение в словаре: "+gloss+". Отдельное грамматическое правило для этого слова в текущем разборе не задано.":
            "Смысловая часть фразы. Смотрите на соседние куски, чтобы понять её роль. Для этого слова отдельное правило в текущем разборе не задано.",undefined);
        }
      }
      i++;
    }
    const p=[];
    if(tokens.includes("?"))p.push("Вопросительный знак отмечает вопрос. Для учебного прямого вопроса сравните также порядок слов, а не только знак.");
    if(tokens.includes(","))p.push("Запятая здесь отмечает паузу или границу частей. Проверка не требует идеального пробела после неё.");
    if(/[’']/.test(String(text)))p.push("Апостроф разбираем по месту: I’m — сокращение, Anna’s bag — владение, mine и hers — без апострофа.");
    if(p.length)row("Письмо","Знаки и оформление",p.join(" "));
    const exact=String(text).split(/[.!?;]+/).filter(Boolean).length;
    return {text:String(text),headline:heads[topic]??"Проверьте порядок слов и роль каждого кусочка.",rows:output,sentences:exact};
  }
  let overlay=null;
  function showExplanation(analysis,why,trigger){
    const n=(tag,text,cls)=>{const a=document.createElement(tag);if(text)a.textContent=text;if(cls)a.className=cls;return a;};
    if(!overlay){
      overlay=n("dialog",null,"eng-why-dialog");
      overlay.setAttribute("aria-labelledby","engWhyTitle");
      overlay.addEventListener("click",event=>{if(event.target===overlay)overlay.close();});
      document.body.append(overlay);
    }
    const outer=n("div",null,"eng-why");
    const header=n("header",null,"eng-why-header"), title=n("h2","Почему так?");
    title.id="engWhyTitle";
    const close=n("button","×","nb-close");close.type="button";close.setAttribute("aria-label","Закрыть пояснение");
    close.onclick=()=>overlay.close();
    header.append(title,close);outer.append(header,n("p",why??analysis.headline,"eng-why-takeaway"));
    const quote=n("p",analysis.text,"eng-why-sample");quote.lang="en";outer.append(quote);
    const inner=n("ol",null,"eng-why-rows");
    for(const entry of analysis.rows){
      const li=n("li"),en=n("strong",entry.chunk,"eng-why-chunk");en.lang=entry.chunk==="Письмо"?"ru":"en";
      li.append(en,n("span",entry.title,"eng-why-tag"),n("p",entry.why));
      if(entry.contrast)li.append(n("p",entry.contrast,"eng-why-contrast"));
      inner.append(li);
    }
    outer.append(inner);overlay.replaceChildren(outer);
    overlay.onclose=()=>{if(trigger.isConnected)trigger.focus({preventScroll:true});};
    overlay.showModal();overlay.scrollTop=0;close.focus({preventScroll:true});
  }
  function panel(example,topic,why){
    if(!example||typeof example!=="string"||!/[A-Za-z]/.test(example))return null;
    const analysis=analyse(example,topic);
    if(!analysis.rows.length)return null;
    const button=document.createElement("button");
    button.type="button";button.className="eng-why-trigger";button.textContent="?";
    button.title="Почему так?";button.setAttribute("aria-label","Почему так?");
    button.setAttribute("aria-haspopup","dialog");
    button.onclick=()=>showExplanation(analysis,why,button);
    return button;
  }
  function beside(field,trigger){
    if(!trigger)return field;
    const wrapper=document.createElement("div");wrapper.className="eng-why-field";wrapper.append(field,trigger);return wrapper;
  }
  globalThis.engExplain={analyse,panel,beside};
})();
