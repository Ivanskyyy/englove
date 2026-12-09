(() => {
  "use strict";
  // #id|Title|Role A|Role B — then speaking role|recorded model|learner cue.
  const source=`
#hello|Новенький на занятии|Новенький|Местный
A|Hi, I’m Alex.|Ты новенький. Поздоровайся и назови себя: Алекс.
B|Hi, I’m Mia. Nice to meet you! I live in York.|Представься как Миа, поприветствуй новенького и скажи, что живёшь в Йорке.
A|Nice to meet you, too. I’m from London, but I live in York now.|Ответь на приветствие. Скажи, что ты из Лондона, но сейчас живёшь в том же городе, что и Миа.
B|Oh, I’m from York.|Объясни разницу: ты не только живёшь в Йорке, ты оттуда.
#questions|Не расслышали имя|Знакомишься первым|Новый знакомый
A|Hi! What’s your name?|Поздоровайся и спроси имя.
B|My name’s Leo.|Назови своё имя: Лео.
A|Sorry, could you spell that?|Попроси назвать имя по буквам.
B|Sure. L, E, O.|Продиктуй три буквы своего имени.
A|Thanks. Where are you from?|Поблагодари и спроси, откуда собеседник.
B|I’m from Bath.|Ты из Бата. Ответь собеседнику.
#introduce|Знакомим Нору с Беном|Знакомишь двоих|Новый знакомый
A|Hi, Ben. This is Nora.|Поздоровайся с Беном и представь Нору.
B|Oh, is she from York?|Уточни у того, кто представил Нору, из Йорка ли она.
A|No, she isn’t. She’s from Leeds.|Скажи, что Нора не из Йорка, а из Лидса.
B|Oh, I’m from Leeds, too.|Скажи, что ты тоже из того города, который назвали.
#family|Чья сумка?|Ищешь хозяина сумки|Знаешь, чьи вещи
A|Do you have a sister?|Спроси, есть ли сестра.
B|Yes, I have a sister. She has a blue bag.|Ответь, что сестра есть, и скажи, что у неё синяя сумка.
A|Is this her bag?|Спроси, её ли это сумка.
B|No, it’s mine. That’s her bag.|Скажи, что эта сумка твоя, не повторяя bag. Покажи, что сумка сестры вон там.
#details|Возраст и выдуманный телефон|Записываешь контакт|Даёшь контакт
A|How old are you?|Спроси возраст.
B|I’m twenty-four.|Скажи, что тебе 24.
A|And what’s your phone number?|Спроси номер телефона.
B|It’s five, zero, eight, two, six, nine.|Продиктуй выдуманный номер 508269 по одной цифре.
A|Five, zero, eight, two, six, nine.|Повтори услышанный номер по цифрам.
B|Yes, that’s right.|Подтверди, что номер записали правильно.
#first-final|Первое занятие|Новенький|Помогаешь на занятии
A|Hi! I’m Alex. What’s your name?|Поздоровайся, назови себя Алексом и спроси имя.
B|I’m Max. I’m from Bristol, but I live in York.|Представься как Макс. Ты из Бристоля, но живёшь в Йорке.
A|Nice to meet you. Is this your notebook?|Скажи, что рад знакомству, и спроси, его ли тетрадь.
B|No, this is my sister’s notebook. My number is two, six, zero, three, eight, one.|Скажи, что это тетрадь твоей сестры. Продиктуй номер 260381.
A|Two, six, zero, three, eight, one.|Повтори услышанный номер по цифрам.
B|Yes, that’s right.|Подтверди, что номер совпал.
#things|Выбираем сумку|Угадываешь по описанию|Видишь сумку
A|Is it a big bag?|Уточни, большая ли сумка.
B|No, it’s a small blue bag.|Уточни: сумка маленькая и синяя.
A|Is the blue bag small?|Проверь, правильно ли услышал размер синей сумки.
B|Yes, it’s small.|Подтверди размер короткой фразой.
#plural|Сверяем коробки и сумки|Сверяешь список|Видишь вещи
A|I see a box.|Ты видишь одну коробку. Скажи об этом.
B|I see two boxes and three bags.|У тебя другой ракурс: видишь две коробки и три сумки.
A|Two boxes and three bags?|Переспроси, правильно ли расслышал количество обеих вещей.
B|Yes. Two boxes and three bags.|Подтверди и повтори оба количества.
#articles|Ищем лампу|Ищешь лампу|Видишь стол
A|I see a lamp.|Впервые упомяни, что видишь лампу.
B|Is the lamp on the table?|Спроси об этой же лампе: она на известном вам столе?
A|Yes, the lamp is on the table.|Подтверди про ту же лампу и стол.
B|Thanks. I can see the lamp now.|Поблагодари и скажи, что теперь тоже видишь ту самую лампу.
#this-that|Ближнее и дальнее|Показываешь на вещи|Знаешь, чьи вещи
A|Is this your cup?|Покажи на ближайшую чашку и уточни, принадлежит ли она собеседнику.
B|Yes, this is my cup.|Подтверди: эта чашка твоя.
A|Are those your books?|Покажи на дальние книги и спроси, его ли они.
B|No, those are your books.|Скажи, что дальние книги принадлежат ему, не тебе.
#there|Что есть в комнате?|Задаёшь вопросы|Описываешь комнату
A|Is there a mirror?|Спроси, есть ли зеркало.
B|Yes, there’s a mirror.|Подтверди, что зеркало есть.
A|Are there two chairs?|Спроси, есть ли два стула.
B|No, there’s one chair.|Исправь количество: стул только один.
#place|Ключи и сумка|Ищешь вещи|Знаешь, где вещи
A|Where are the keys?|Спроси, где ключи.
B|The keys are on the table.|Объясни: ключи лежат на столе.
A|And where is the bag?|Теперь спроси, где сумка.
B|The bag is under the table.|Скажи: сумка под столом.
#routine|Работа и тренировки|Рассказываешь о себе|Сравниваешь привычки
A|I work at home and train on Mondays.|Ты работаешь дома и тренируешься по понедельникам. Расскажи об этом.
B|I train on Tuesdays.|Сравни со своим графиком: ты тренируешься по вторникам.
A|My sister trains on Tuesdays, too.|Скажи, что твоя сестра тоже тренируется в этот день.
B|My brother works at home, too.|Добавь, что твой брат тоже работает дома, как собеседник.
#do-does|Кто работает дома?|Уточняешь привычки|Знаешь свой график и график Норы
A|Do you work at home?|Спроси, работает ли собеседник дома.
B|No, I don’t. I work here.|Ответь коротким «нет». Скажи, что работаешь здесь.
A|Does Nora work at home?|Спроси, работает ли Нора дома.
B|Yes, she does.|Дай короткий утвердительный ответ про Нору.
#clock|Сверяем расписание|Уточняешь время|Сообщаешь расписание
A|When do you leave?|Спроси, во сколько собеседник уходит.
B|I leave at seven thirty on Monday.|Скажи, что уходишь в понедельник в 7:30.
A|At seven thirty on Monday morning?|Уточни услышанное: речь о 7:30 в понедельник утром?
B|Yes, on Monday morning.|Подтверди день и часть дня.
#frequency|Как часто?|Рассказываешь о еде|Сравниваешь привычки
A|I usually have lunch at home.|Скажи, что обычно обедаешь дома.
B|I never have lunch at home.|Скажи, что ты никогда не обедаешь дома.
A|I’m sometimes busy in the evening.|Добавь, что иногда по вечерам занят.
B|I’m usually busy in the morning.|У тебя иначе: обычно занят утром.
#hobbies|Спорт и умения|Ищешь партнёра для спорта|Рассказываешь, что умеешь
A|I like tennis. Can you play?|Скажи, что любишь теннис, и спроси, умеет ли собеседник играть.
B|I can’t play tennis, but I can swim.|Ответь: в теннис не играешь, зато умеешь плавать.
A|I can swim, too.|Скажи, что тоже умеешь плавать.
B|Great! I like swimming.|Скажи, что тебе нравится плавать.
#order|Делаем заказ|Посетитель|Официант
A|Can I have tea and a sandwich, please?|Вежливо попроси чай и сэндвич.
B|Tea and a sandwich. Anything else?|Повтори заказ и спроси, нужно ли что-то ещё.
A|No, thank you. Can I have the bill, please?|Откажись от добавки и попроси счёт.
B|Of course. Here’s the bill.|Скажи, что можешь принести счёт. Подай его.
#count|Порции на двоих|Заказываешь порции|Сверяешь заказ
A|A cup of coffee and two apples, please.|Попроси чашку кофе и два яблока.
B|One cup of coffee and two apples?|Повтори и уточни количество.
A|Yes. And a glass of water, please.|Подтверди и попроси стакан воды.
B|One glass of water. Okay.|Повтори порцию воды, которую добавили.
#some-any|Есть ли яблоки и молоко?|Покупатель|Продавец
A|Do you have any apples?|Спроси, есть ли яблоки.
B|Yes, we have some apples, but we don’t have any milk.|Яблоки есть, молока нет. Объясни покупателю.
A|How many apples do you have?|Спроси, сколько яблок у продавца.
B|We have six apples.|Ответь: шесть яблок.
#price|Другой цвет и оплата|Покупатель|Продавец
A|Do you have it in blue?|Уточни, есть ли эта вещь в синем цвете.
B|Yes. It’s twenty pounds.|Подтверди и назови цену: двадцать фунтов.
A|Can I pay by card?|Уточни, можно ли оплатить картой.
B|Yes, you can pay by card.|Подтверди, что можно оплатить картой.
#town|Ищем аптеку|Гость в городе|Знаешь район
A|Is there a pharmacy near here?|Спроси, есть ли поблизости аптека.
B|Yes, there’s a pharmacy near the bus stop.|Скажи, что есть аптека рядом с остановкой.
A|Where is the bus stop?|Уточни, где остановка.
B|It’s next to the station.|Объясни: она рядом со станцией.
#directions|Как пройти к аптеке?|Спрашиваешь дорогу|Объясняешь маршрут
A|Excuse me. Where is the pharmacy?|Вежливо спроси, где аптека.
B|Go straight and turn left at the bank.|Объясни: идти прямо, повернуть налево у банка.
A|Turn left at the bank?|Переспроси, нужно ли поворачивать налево у банка.
B|Yes. Don’t turn here.|Подтверди и предупреди, что здесь сворачивать не надо.
#weather|Что взять на улицу?|Собираешься выйти|Видишь погоду
A|Is it cold outside?|Уточни, холодно ли на улице.
B|Yes, it’s cold. Take a jacket.|Подтверди и предложи взять куртку.
A|Is it raining, too?|Уточни, идёт ли ещё и дождь.
B|Yes, it’s raining. Take an umbrella.|Подтверди и предложи взять зонт.
#meet|Не подходит время|Назначаешь встречу|Предлагаешь другое время
A|Are you free on Saturday? Let’s meet at six.|Спроси про субботу и предложи встретиться в шесть.
B|Sorry, I can’t at six. How about seven?|В шесть не можешь. Предложи семь.
A|Okay. Let’s meet at seven at the station.|Согласись и предложи встретиться у станции в семь.
B|See you at seven at the station.|Подтверди услышанные время и место.
#message|Уточняем договорённость|Знаешь часы кафе|Не можешь в пять
A|The café closes at six. Let’s meet at five.|Предупреди, что кафе закрывается в шесть. Предложи пять.
B|I can’t at five. Let’s meet at four.|В пять не можешь. Предложи четыре.
A|At the entrance or in the café?|Уточни, у входа или внутри кафе.
B|At the entrance at four.|Подтверди место и время: у входа в четыре.
#block-1|Проверка: описываем комнату|Рисуешь по ответам|Видишь комнату
A|Is there a chair next to the window?|Уточни, есть ли стул рядом с окном.
B|No, there’s a lamp next to the window.|Поправь: у окна лампа, а не стул.
A|Where is the bag?|Уточни, где сумка.
B|The bag is under the table.|Объясни: она под столом.
#block-2|Проверка: обычный день|Рассказываешь привычку|Сверяешь время
A|I train on Tuesdays. What about you?|Скажи, что тренируешься по вторникам. Спроси, как у собеседника.
B|I usually train on Mondays.|Скажи, что обычно тренируешься по понедельникам.
A|Do you train in the morning?|Узнай, тренируется ли собеседник по утрам.
B|Yes, I usually train at seven.|Подтверди и назови обычное время: семь.
#block-3|Проверка: заказ в кафе|Гость кафе|Принимаешь заказ
A|I’d like a cup of tea and two sandwiches, please.|Вежливо попроси чашку чая и два сэндвича.
B|One cup of tea and two sandwiches?|Повтори заказ, чтобы проверить количество.
A|Yes. Can I have the bill, please?|Подтверди и попроси счёт.
B|Of course. Here’s the bill.|Подай счёт.
#block-4|Проверка: где и во сколько|Предлагаешь встречу|Не можешь в шесть
A|Let’s meet at six at the station.|Предложи встретиться у станции в шесть.
B|I can’t at six. How about seven?|Скажи, что в шесть не можешь, и предложи семь.
A|Okay. At the station at seven.|Согласись и подтверди место и новое время.
B|See you there at seven.|Подтверди, что будешь там в семь.
#final-a1|Встреча в кафе|Приглашаешь на встречу|Подтверждаешь встречу и заказываешь
A|Hi! Let’s meet at five outside the café. I’m coming by bus.|Предложи встретиться в пять снаружи кафе. Скажи, что едешь на автобусе.
B|See you at five outside the café.|Подтверди услышанные место и время.
A|What would you like?|Вы уже в кафе. Спроси, что закажет собеседник.
B|I’d like tea, please. Can I have the bill?|Вежливо закажи чай и попроси счёт.
`;
  const plans={};
  let key="";
  for(const row of source.trim().split("\n")){
    if(row.startsWith("#")){
      const [id,title,A,B]=row.slice(1).split("|");key=id;plans[id]={title,roles:{A,B},turns:[],full:"roles-"+id+"-full"};
    }else{
      const [speaker,en,cue]=row.split("|");const turns=plans[key].turns;
      turns.push({speaker,en,cue,file:"roles-"+key+"-"+(turns.length+1)});
    }
  }
  globalThis.engSpeakingPlans=plans;
})();
