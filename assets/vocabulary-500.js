/* 500 deliberately selected, level-labelled additions. Levels are Englove guidance. */
(() => {
  const groups = [
  {
    "level": "A1",
    "group": "Знакомство и общение",
    "items": [
      [
        "first name",
        "имя",
        "-",
        ""
      ],
      [
        "last name",
        "фамилия",
        "-",
        ""
      ],
      [
        "full name",
        "имя и фамилия",
        "-",
        ""
      ],
      [
        "middle name",
        "второе имя",
        "-",
        ""
      ],
      [
        "nickname",
        "прозвище",
        "-",
        ""
      ],
      [
        "family name",
        "фамилия",
        "-",
        ""
      ],
      [
        "phone number",
        "номер телефона",
        "-",
        ""
      ],
      [
        "email address",
        "адрес электронной почты",
        "-",
        ""
      ],
      [
        "home address",
        "домашний адрес",
        "-",
        ""
      ],
      [
        "date of birth",
        "дата рождения",
        "-",
        ""
      ],
      [
        "birthday party",
        "вечеринка в день рождения",
        "-",
        ""
      ],
      [
        "birthplace",
        "место рождения",
        "-",
        ""
      ],
      [
        "home town",
        "родной город",
        "-",
        ""
      ],
      [
        "native language",
        "родной язык",
        "-",
        ""
      ],
      [
        "nice to meet you",
        "приятно познакомиться",
        "-",
        ""
      ],
      [
        "how are you",
        "как дела?",
        "-",
        ""
      ],
      [
        "I'm fine",
        "у меня всё хорошо",
        "-",
        ""
      ],
      [
        "not bad",
        "неплохо",
        "-",
        ""
      ],
      [
        "see you later",
        "увидимся позже",
        "-",
        ""
      ],
      [
        "see you tomorrow",
        "увидимся завтра",
        "-",
        ""
      ],
      [
        "good morning",
        "доброе утро",
        "-",
        ""
      ],
      [
        "good afternoon",
        "добрый день",
        "-",
        ""
      ],
      [
        "good evening",
        "добрый вечер",
        "-",
        ""
      ],
      [
        "good night",
        "спокойной ночи",
        "-",
        ""
      ],
      [
        "excuse me",
        "извините",
        "-",
        ""
      ]
    ]
  },
  {
    "level": "A1",
    "group": "Дом и вещи",
    "items": [
      [
        "front door",
        "входная дверь",
        "a",
        "front doors"
      ],
      [
        "door handle",
        "дверная ручка",
        "a",
        "door handles"
      ],
      [
        "doorbell",
        "дверной звонок",
        "a",
        "doorbells"
      ],
      [
        "house key",
        "ключ от дома",
        "a",
        "house keys"
      ],
      [
        "spare key",
        "запасной ключ",
        "a",
        "spare keys"
      ],
      [
        "side table",
        "приставной столик",
        "a",
        "side tables"
      ],
      [
        "coffee table",
        "журнальный столик",
        "a",
        "coffee tables"
      ],
      [
        "dining table",
        "обеденный стол",
        "a",
        "dining tables"
      ],
      [
        "bedside table",
        "прикроватная тумба",
        "a",
        "bedside tables"
      ],
      [
        "bookshelf",
        "книжная полка",
        "a",
        "bookshelves"
      ],
      [
        "bookcase",
        "книжный шкаф",
        "a",
        "bookcases"
      ],
      [
        "desk lamp",
        "настольная лампа",
        "a",
        "desk lamps"
      ],
      [
        "floor lamp",
        "торшер",
        "a",
        "floor lamps"
      ],
      [
        "light bulb",
        "лампочка",
        "a",
        "light bulbs"
      ],
      [
        "picture frame",
        "рамка для фотографии",
        "a",
        "picture frames"
      ],
      [
        "clothes hanger",
        "вешалка для одежды",
        "a",
        "clothes hangers"
      ],
      [
        "shoe rack",
        "полка для обуви",
        "a",
        "shoe racks"
      ],
      [
        "bath mat",
        "коврик для ванной",
        "a",
        "bath mats"
      ],
      [
        "bath towel",
        "банное полотенце",
        "a",
        "bath towels"
      ],
      [
        "hand towel",
        "полотенце для рук",
        "a",
        "hand towels"
      ],
      [
        "pillowcase",
        "наволочка",
        "a",
        "pillowcases"
      ],
      [
        "bedsheet",
        "простыня",
        "a",
        "bedsheets"
      ],
      [
        "bunk bed",
        "двухъярусная кровать",
        "a",
        "bunk beds"
      ],
      [
        "double bed",
        "двуспальная кровать",
        "a",
        "double beds"
      ],
      [
        "bathroom mirror",
        "зеркало в ванной",
        "a",
        "bathroom mirrors"
      ]
    ]
  },
  {
    "level": "A1",
    "group": "Кухня и продукты",
    "items": [
      [
        "salt shaker",
        "солонка",
        "a",
        "salt shakers"
      ],
      [
        "pepper mill",
        "мельница для перца",
        "a",
        "pepper mills"
      ],
      [
        "cheese slice",
        "ломтик сыра",
        "a",
        "cheese slices"
      ],
      [
        "loaf of bread",
        "буханка хлеба",
        "a",
        "loaves of bread"
      ],
      [
        "slice of bread",
        "ломтик хлеба",
        "a",
        "slices of bread"
      ],
      [
        "cup of tea",
        "чашка чая",
        "a",
        "cups of tea"
      ],
      [
        "cup of coffee",
        "чашка кофе",
        "a",
        "cups of coffee"
      ],
      [
        "glass of milk",
        "стакан молока",
        "a",
        "glasses of milk"
      ],
      [
        "water bottle",
        "бутылка для воды",
        "a",
        "water bottles"
      ],
      [
        "tea bag",
        "чайный пакетик",
        "a",
        "tea bags"
      ],
      [
        "coffee bean",
        "кофейное зерно",
        "a",
        "coffee beans"
      ],
      [
        "orange juice",
        "апельсиновый сок",
        "-",
        ""
      ],
      [
        "apple juice",
        "яблочный сок",
        "-",
        ""
      ],
      [
        "hot chocolate",
        "горячий шоколад",
        "-",
        ""
      ],
      [
        "black tea",
        "чёрный чай",
        "-",
        ""
      ],
      [
        "green tea",
        "зелёный чай",
        "-",
        ""
      ],
      [
        "sparkling water",
        "газированная вода",
        "-",
        ""
      ],
      [
        "still water",
        "негазированная вода",
        "-",
        ""
      ],
      [
        "whole milk",
        "цельное молоко",
        "-",
        ""
      ],
      [
        "oat milk",
        "овсяное молоко",
        "-",
        ""
      ],
      [
        "olive oil",
        "оливковое масло",
        "-",
        ""
      ],
      [
        "peanut butter",
        "арахисовая паста",
        "-",
        ""
      ],
      [
        "white bread",
        "белый хлеб",
        "-",
        ""
      ],
      [
        "rye bread",
        "ржаной хлеб",
        "-",
        ""
      ],
      [
        "brown rice",
        "бурый рис",
        "-",
        ""
      ]
    ]
  },
  {
    "level": "A1",
    "group": "Распорядок дня",
    "items": [
      [
        "have breakfast",
        "завтракать",
        "-",
        ""
      ],
      [
        "have lunch",
        "обедать",
        "-",
        ""
      ],
      [
        "have dinner",
        "ужинать",
        "-",
        ""
      ],
      [
        "make lunch",
        "готовить обед",
        "-",
        ""
      ],
      [
        "make dinner",
        "готовить ужин",
        "-",
        ""
      ],
      [
        "brush my teeth",
        "чистить зубы",
        "-",
        ""
      ],
      [
        "wash my face",
        "умывать лицо",
        "-",
        ""
      ],
      [
        "wash my hands",
        "мыть руки",
        "-",
        ""
      ],
      [
        "wash my hair",
        "мыть голову",
        "-",
        ""
      ],
      [
        "take a shower",
        "принимать душ",
        "-",
        ""
      ],
      [
        "take a bath",
        "принимать ванну",
        "-",
        ""
      ],
      [
        "make the bed",
        "заправлять кровать",
        "-",
        ""
      ],
      [
        "leave home",
        "выходить из дома",
        "-",
        ""
      ],
      [
        "get home",
        "добираться до дома",
        "-",
        ""
      ],
      [
        "go to school",
        "идти в школу",
        "-",
        ""
      ],
      [
        "get to work",
        "добираться до работы",
        "-",
        ""
      ],
      [
        "have a break",
        "делать перерыв",
        "-",
        ""
      ],
      [
        "take a walk",
        "прогуляться",
        "-",
        ""
      ],
      [
        "go for a walk",
        "идти гулять",
        "-",
        ""
      ],
      [
        "walk the dog",
        "выгуливать собаку",
        "-",
        ""
      ],
      [
        "feed the cat",
        "кормить кошку",
        "-",
        ""
      ],
      [
        "water the plants",
        "поливать растения",
        "-",
        ""
      ],
      [
        "do the dishes",
        "мыть посуду",
        "-",
        ""
      ],
      [
        "do the laundry",
        "стирать бельё",
        "-",
        ""
      ],
      [
        "take out the rubbish",
        "выносить мусор",
        "-",
        ""
      ]
    ]
  },
  {
    "level": "A1",
    "group": "Одежда и аксессуары",
    "items": [
      [
        "polo shirt",
        "рубашка поло",
        "a",
        "polo shirts"
      ],
      [
        "dress shirt",
        "классическая рубашка",
        "a",
        "dress shirts"
      ],
      [
        "tank top",
        "майка без рукавов",
        "a",
        "tank tops"
      ],
      [
        "sweatshirt",
        "толстовка",
        "a",
        "sweatshirts"
      ],
      [
        "hoodie",
        "толстовка с капюшоном",
        "a",
        "hoodies"
      ],
      [
        "cardigan",
        "кардиган",
        "a",
        "cardigans"
      ],
      [
        "school uniform",
        "школьная форма",
        "a",
        "school uniforms"
      ],
      [
        "raincoat",
        "плащ от дождя",
        "a",
        "raincoats"
      ],
      [
        "winter coat",
        "зимнее пальто",
        "a",
        "winter coats"
      ],
      [
        "denim jacket",
        "джинсовая куртка",
        "a",
        "denim jackets"
      ],
      [
        "leather jacket",
        "кожаная куртка",
        "a",
        "leather jackets"
      ],
      [
        "winter boots",
        "зимние ботинки",
        "-",
        ""
      ],
      [
        "running shoes",
        "беговые кроссовки",
        "-",
        ""
      ],
      [
        "trainers",
        "кроссовки, британский вариант",
        "-",
        ""
      ],
      [
        "sneakers",
        "кроссовки, американский вариант",
        "-",
        ""
      ],
      [
        "slippers",
        "тапочки",
        "-",
        ""
      ],
      [
        "sandals",
        "сандалии",
        "-",
        ""
      ],
      [
        "flip-flops",
        "шлёпанцы",
        "-",
        ""
      ],
      [
        "ankle socks",
        "короткие носки",
        "-",
        ""
      ],
      [
        "pajamas",
        "пижама",
        "-",
        ""
      ],
      [
        "tracksuit",
        "спортивный костюм",
        "a",
        "tracksuits"
      ],
      [
        "swimsuit",
        "купальник",
        "a",
        "swimsuits"
      ],
      [
        "swim shorts",
        "плавательные шорты",
        "-",
        ""
      ],
      [
        "bathrobe",
        "банный халат",
        "a",
        "bathrobes"
      ],
      [
        "bow tie",
        "галстук-бабочка",
        "a",
        "bow ties"
      ]
    ]
  },
  {
    "level": "A1",
    "group": "Город и дорога",
    "items": [
      [
        "town hall",
        "ратуша, мэрия",
        "a",
        "town halls"
      ],
      [
        "city centre",
        "центр города",
        "a",
        "city centres"
      ],
      [
        "main street",
        "главная улица",
        "a",
        "main streets"
      ],
      [
        "side street",
        "боковая улица",
        "a",
        "side streets"
      ],
      [
        "dead end",
        "тупик",
        "a",
        "dead ends"
      ],
      [
        "pedestrian crossing",
        "пешеходный переход",
        "a",
        "pedestrian crossings"
      ],
      [
        "footbridge",
        "пешеходный мост",
        "a",
        "footbridges"
      ],
      [
        "walking path",
        "пешеходная дорожка",
        "a",
        "walking paths"
      ],
      [
        "bike lane",
        "велосипедная полоса",
        "a",
        "bike lanes"
      ],
      [
        "car park",
        "парковка",
        "a",
        "car parks"
      ],
      [
        "parking meter",
        "паркомат",
        "a",
        "parking meters"
      ],
      [
        "bus lane",
        "полоса для автобусов",
        "a",
        "bus lanes"
      ],
      [
        "bus station",
        "автовокзал",
        "a",
        "bus stations"
      ],
      [
        "train station",
        "железнодорожный вокзал",
        "a",
        "train stations"
      ],
      [
        "tram stop",
        "трамвайная остановка",
        "a",
        "tram stops"
      ],
      [
        "metro station",
        "станция метро",
        "a",
        "metro stations"
      ],
      [
        "taxi rank",
        "стоянка такси",
        "a",
        "taxi ranks"
      ],
      [
        "bus driver",
        "водитель автобуса",
        "a",
        "bus drivers"
      ],
      [
        "bus route",
        "автобусный маршрут",
        "a",
        "bus routes"
      ],
      [
        "road sign",
        "дорожный знак",
        "a",
        "road signs"
      ],
      [
        "street light",
        "уличный фонарь",
        "a",
        "street lights"
      ],
      [
        "park bench",
        "скамейка в парке",
        "a",
        "park benches"
      ],
      [
        "traffic jam",
        "дорожная пробка",
        "a",
        "traffic jams"
      ],
      [
        "street corner",
        "угол улицы",
        "a",
        "street corners"
      ],
      [
        "playground",
        "детская площадка",
        "a",
        "playgrounds"
      ]
    ]
  },
  {
    "level": "A1",
    "group": "Учёба и принадлежности",
    "items": [
      [
        "school bag",
        "школьный рюкзак",
        "a",
        "school bags"
      ],
      [
        "pencil case",
        "пенал",
        "a",
        "pencil cases"
      ],
      [
        "pencil sharpener",
        "точилка",
        "a",
        "pencil sharpeners"
      ],
      [
        "eraser",
        "ластик",
        "an",
        "erasers"
      ],
      [
        "felt-tip pen",
        "фломастер",
        "a",
        "felt-tip pens"
      ],
      [
        "ballpoint pen",
        "шариковая ручка",
        "a",
        "ballpoint pens"
      ],
      [
        "colored pencil",
        "цветной карандаш",
        "a",
        "colored pencils"
      ],
      [
        "highlighter",
        "маркер для выделения текста",
        "a",
        "highlighters"
      ],
      [
        "glue stick",
        "клей-карандаш",
        "a",
        "glue sticks"
      ],
      [
        "sheet of paper",
        "лист бумаги",
        "a",
        "sheets of paper"
      ],
      [
        "piece of chalk",
        "кусочек мела",
        "a",
        "pieces of chalk"
      ],
      [
        "whiteboard",
        "белая доска",
        "a",
        "whiteboards"
      ],
      [
        "notice board",
        "доска объявлений",
        "a",
        "notice boards"
      ],
      [
        "chalkboard",
        "меловая доска",
        "a",
        "chalkboards"
      ],
      [
        "school bell",
        "школьный звонок",
        "a",
        "school bells"
      ],
      [
        "school desk",
        "школьная парта",
        "a",
        "school desks"
      ],
      [
        "reading book",
        "книга для чтения",
        "a",
        "reading books"
      ],
      [
        "exercise book",
        "тетрадь",
        "an",
        "exercise books"
      ],
      [
        "workbook",
        "рабочая тетрадь",
        "a",
        "workbooks"
      ],
      [
        "answer sheet",
        "бланк ответов",
        "an",
        "answer sheets"
      ],
      [
        "word list",
        "список слов",
        "a",
        "word lists"
      ],
      [
        "study group",
        "учебная группа",
        "a",
        "study groups"
      ],
      [
        "class photo",
        "фотография класса",
        "a",
        "class photos"
      ],
      [
        "school library",
        "школьная библиотека",
        "a",
        "school libraries"
      ],
      [
        "classroom door",
        "дверь класса",
        "a",
        "classroom doors"
      ]
    ]
  },
  {
    "level": "A1",
    "group": "Время и планы",
    "items": [
      [
        "right now",
        "прямо сейчас",
        "-",
        ""
      ],
      [
        "right away",
        "сразу же",
        "-",
        ""
      ],
      [
        "at noon",
        "в полдень",
        "-",
        ""
      ],
      [
        "at midnight",
        "в полночь",
        "-",
        ""
      ],
      [
        "half past two",
        "половина третьего",
        "-",
        ""
      ],
      [
        "a quarter past six",
        "четверть седьмого",
        "-",
        ""
      ],
      [
        "a quarter to ten",
        "без четверти десять",
        "-",
        ""
      ],
      [
        "in five minutes",
        "через пять минут",
        "-",
        ""
      ],
      [
        "ten minutes ago",
        "десять минут назад",
        "-",
        ""
      ],
      [
        "an hour ago",
        "час назад",
        "-",
        ""
      ],
      [
        "an hour later",
        "через час, час спустя",
        "-",
        ""
      ],
      [
        "this morning",
        "сегодня утром",
        "-",
        ""
      ],
      [
        "this afternoon",
        "сегодня днём",
        "-",
        ""
      ],
      [
        "this evening",
        "сегодня вечером",
        "-",
        ""
      ],
      [
        "last night",
        "прошлой ночью, вчера вечером",
        "-",
        ""
      ],
      [
        "tomorrow morning",
        "завтра утром",
        "-",
        ""
      ],
      [
        "the day before yesterday",
        "позавчера",
        "-",
        ""
      ],
      [
        "the day after tomorrow",
        "послезавтра",
        "-",
        ""
      ],
      [
        "every morning",
        "каждое утро",
        "-",
        ""
      ],
      [
        "every weekend",
        "каждые выходные",
        "-",
        ""
      ],
      [
        "once a week",
        "раз в неделю",
        "-",
        ""
      ],
      [
        "twice a week",
        "два раза в неделю",
        "-",
        ""
      ],
      [
        "three times a day",
        "три раза в день",
        "-",
        ""
      ],
      [
        "on weekdays",
        "по будням",
        "-",
        ""
      ],
      [
        "on the weekend",
        "на выходных",
        "-",
        ""
      ]
    ]
  },
  {
    "level": "A1",
    "group": "Природа и животные",
    "items": [
      [
        "kitten",
        "котёнок",
        "a",
        "kittens"
      ],
      [
        "puppy",
        "щенок",
        "a",
        "puppies"
      ],
      [
        "guinea pig",
        "морская свинка",
        "a",
        "guinea pigs"
      ],
      [
        "goldfish",
        "золотая рыбка",
        "a",
        "goldfish"
      ],
      [
        "squirrel",
        "белка",
        "a",
        "squirrels"
      ],
      [
        "hedgehog",
        "ёж",
        "a",
        "hedgehogs"
      ],
      [
        "butterfly",
        "бабочка",
        "a",
        "butterflies"
      ],
      [
        "ladybug",
        "божья коровка",
        "a",
        "ladybugs"
      ],
      [
        "dragonfly",
        "стрекоза",
        "a",
        "dragonflies"
      ],
      [
        "grasshopper",
        "кузнечик",
        "a",
        "grasshoppers"
      ],
      [
        "bumblebee",
        "шмель",
        "a",
        "bumblebees"
      ],
      [
        "starfish",
        "морская звезда",
        "a",
        "starfish"
      ],
      [
        "seagull",
        "чайка",
        "a",
        "seagulls"
      ],
      [
        "woodpecker",
        "дятел",
        "a",
        "woodpeckers"
      ],
      [
        "pine tree",
        "сосна",
        "a",
        "pine trees"
      ],
      [
        "oak tree",
        "дуб",
        "an",
        "oak trees"
      ],
      [
        "palm tree",
        "пальма",
        "a",
        "palm trees"
      ],
      [
        "tree branch",
        "ветка дерева",
        "a",
        "tree branches"
      ],
      [
        "tree trunk",
        "ствол дерева",
        "a",
        "tree trunks"
      ],
      [
        "flower bed",
        "цветочная клумба",
        "a",
        "flower beds"
      ],
      [
        "garden pond",
        "садовый пруд",
        "a",
        "garden ponds"
      ],
      [
        "river bank",
        "берег реки",
        "a",
        "river banks"
      ],
      [
        "waterfall",
        "водопад",
        "a",
        "waterfalls"
      ],
      [
        "seashore",
        "морское побережье",
        "a",
        "seashores"
      ],
      [
        "sandy beach",
        "песчаный пляж",
        "a",
        "sandy beaches"
      ]
    ]
  },
  {
    "level": "A1",
    "group": "Спорт и досуг",
    "items": [
      [
        "football field",
        "футбольное поле",
        "a",
        "football fields"
      ],
      [
        "basketball court",
        "баскетбольная площадка",
        "a",
        "basketball courts"
      ],
      [
        "tennis court",
        "теннисный корт",
        "a",
        "tennis courts"
      ],
      [
        "tennis racket",
        "теннисная ракетка",
        "a",
        "tennis rackets"
      ],
      [
        "tennis ball",
        "теннисный мяч",
        "a",
        "tennis balls"
      ],
      [
        "table tennis",
        "настольный теннис",
        "-",
        ""
      ],
      [
        "ping-pong table",
        "стол для пинг-понга",
        "a",
        "ping-pong tables"
      ],
      [
        "jump rope",
        "скакалка",
        "a",
        "jump ropes"
      ],
      [
        "yoga mat",
        "коврик для йоги",
        "a",
        "yoga mats"
      ],
      [
        "water slide",
        "водная горка",
        "a",
        "water slides"
      ],
      [
        "swimming lesson",
        "урок плавания",
        "a",
        "swimming lessons"
      ],
      [
        "swimming cap",
        "шапочка для плавания",
        "a",
        "swimming caps"
      ],
      [
        "swimming goggles",
        "очки для плавания",
        "-",
        ""
      ],
      [
        "bike helmet",
        "велосипедный шлем",
        "a",
        "bike helmets"
      ],
      [
        "bike ride",
        "велопрогулка",
        "a",
        "bike rides"
      ],
      [
        "exercise bike",
        "велотренажёр",
        "an",
        "exercise bikes"
      ],
      [
        "roller skates",
        "роликовые коньки",
        "-",
        ""
      ],
      [
        "ice skates",
        "коньки для льда",
        "-",
        ""
      ],
      [
        "ski boots",
        "лыжные ботинки",
        "-",
        ""
      ],
      [
        "board game",
        "настольная игра",
        "a",
        "board games"
      ],
      [
        "card game",
        "карточная игра",
        "a",
        "card games"
      ],
      [
        "jigsaw puzzle",
        "пазл",
        "a",
        "jigsaw puzzles"
      ],
      [
        "video game",
        "видеоигра",
        "a",
        "video games"
      ],
      [
        "game console",
        "игровая приставка",
        "a",
        "game consoles"
      ],
      [
        "toy car",
        "игрушечная машинка",
        "a",
        "toy cars"
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Покупки и оплата",
    "items": [
      [
        "shopping list",
        "список покупок",
        "a",
        "shopping lists"
      ],
      [
        "shopping cart",
        "тележка для покупок",
        "a",
        "shopping carts"
      ],
      [
        "shopping basket",
        "корзина для покупок",
        "a",
        "shopping baskets"
      ],
      [
        "shopping centre",
        "торговый центр",
        "a",
        "shopping centres"
      ],
      [
        "checkout counter",
        "касса",
        "a",
        "checkout counters"
      ],
      [
        "self-service checkout",
        "касса самообслуживания",
        "a",
        "self-service checkouts"
      ],
      [
        "price tag",
        "ценник",
        "a",
        "price tags"
      ],
      [
        "price check",
        "проверка цены",
        "a",
        "price checks"
      ],
      [
        "discount code",
        "промокод на скидку",
        "a",
        "discount codes"
      ],
      [
        "loyalty card",
        "карта лояльности",
        "a",
        "loyalty cards"
      ],
      [
        "bank card",
        "банковская карта",
        "a",
        "bank cards"
      ],
      [
        "cash machine",
        "банкомат",
        "a",
        "cash machines"
      ],
      [
        "PIN code",
        "ПИН-код",
        "a",
        "PIN codes"
      ],
      [
        "contactless payment",
        "бесконтактная оплата",
        "a",
        "contactless payments"
      ],
      [
        "cash payment",
        "оплата наличными",
        "a",
        "cash payments"
      ],
      [
        "gift card",
        "подарочная карта",
        "a",
        "gift cards"
      ],
      [
        "shop assistant",
        "продавец-консультант",
        "a",
        "shop assistants"
      ],
      [
        "fitting room",
        "примерочная",
        "a",
        "fitting rooms"
      ],
      [
        "shoe size",
        "размер обуви",
        "a",
        "shoe sizes"
      ],
      [
        "size chart",
        "таблица размеров",
        "a",
        "size charts"
      ],
      [
        "store credit",
        "возврат деньгами на баланс магазина",
        "-",
        ""
      ],
      [
        "in stock",
        "в наличии",
        "-",
        ""
      ],
      [
        "out of stock",
        "нет в наличии",
        "-",
        ""
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Кафе и заказ еды",
    "items": [
      [
        "table for two",
        "столик на двоих",
        "a",
        "tables for two"
      ],
      [
        "dinner menu",
        "вечернее меню",
        "a",
        "dinner menus"
      ],
      [
        "lunch menu",
        "обеденное меню",
        "a",
        "lunch menus"
      ],
      [
        "set menu",
        "комплексное меню",
        "a",
        "set menus"
      ],
      [
        "kids' menu",
        "детское меню",
        "a",
        "kids' menus"
      ],
      [
        "main course",
        "основное блюдо",
        "a",
        "main courses"
      ],
      [
        "side dish",
        "гарнир",
        "a",
        "side dishes"
      ],
      [
        "soup of the day",
        "суп дня",
        "-",
        ""
      ],
      [
        "house special",
        "фирменное блюдо",
        "a",
        "house specials"
      ],
      [
        "chicken breast",
        "куриная грудка",
        "a",
        "chicken breasts"
      ],
      [
        "grilled chicken",
        "курица на гриле",
        "-",
        ""
      ],
      [
        "baked potato",
        "печёный картофель",
        "a",
        "baked potatoes"
      ],
      [
        "mashed potatoes",
        "картофельное пюре",
        "-",
        ""
      ],
      [
        "steamed vegetables",
        "овощи на пару",
        "-",
        ""
      ],
      [
        "mixed salad",
        "салат из нескольких ингредиентов",
        "a",
        "mixed salads"
      ],
      [
        "salad dressing",
        "салатная заправка",
        "a",
        "salad dressings"
      ],
      [
        "fish and chips",
        "рыба с картофелем фри",
        "-",
        ""
      ],
      [
        "takeaway coffee",
        "кофе навынос",
        "-",
        ""
      ],
      [
        "food allergy",
        "пищевая аллергия",
        "a",
        "food allergies"
      ],
      [
        "vegetarian option",
        "вегетарианский вариант блюда",
        "a",
        "vegetarian options"
      ],
      [
        "gluten-free bread",
        "безглютеновый хлеб",
        "-",
        ""
      ],
      [
        "dairy-free milk",
        "растительное молоко",
        "-",
        ""
      ],
      [
        "extra cheese",
        "дополнительный сыр",
        "-",
        ""
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Транспорт и билеты",
    "items": [
      [
        "round-trip ticket",
        "билет туда и обратно",
        "a",
        "round-trip tickets"
      ],
      [
        "single ticket",
        "билет в одну сторону",
        "a",
        "single tickets"
      ],
      [
        "return ticket",
        "билет туда и обратно, британский вариант",
        "a",
        "return tickets"
      ],
      [
        "day pass",
        "проездной на день",
        "a",
        "day passes"
      ],
      [
        "monthly pass",
        "проездной на месяц",
        "a",
        "monthly passes"
      ],
      [
        "ticket office",
        "билетная касса",
        "a",
        "ticket offices"
      ],
      [
        "ticket machine",
        "билетный автомат",
        "a",
        "ticket machines"
      ],
      [
        "departure board",
        "табло отправлений",
        "a",
        "departure boards"
      ],
      [
        "arrival time",
        "время прибытия",
        "an",
        "arrival times"
      ],
      [
        "departure time",
        "время отправления",
        "a",
        "departure times"
      ],
      [
        "train timetable",
        "расписание поездов",
        "a",
        "train timetables"
      ],
      [
        "platform number",
        "номер платформы",
        "a",
        "platform numbers"
      ],
      [
        "seat number",
        "номер места",
        "a",
        "seat numbers"
      ],
      [
        "window seat",
        "место у окна",
        "a",
        "window seats"
      ],
      [
        "aisle seat",
        "место у прохода",
        "an",
        "aisle seats"
      ],
      [
        "seat belt",
        "ремень безопасности",
        "a",
        "seat belts"
      ],
      [
        "train carriage",
        "вагон поезда",
        "a",
        "train carriages"
      ],
      [
        "direct train",
        "поезд без пересадок",
        "a",
        "direct trains"
      ],
      [
        "last train",
        "последний поезд",
        "a",
        "last trains"
      ],
      [
        "rush hour",
        "час пик",
        "a",
        "rush hours"
      ],
      [
        "bus fare",
        "стоимость проезда на автобусе",
        "a",
        "bus fares"
      ],
      [
        "taxi fare",
        "стоимость поездки на такси",
        "a",
        "taxi fares"
      ],
      [
        "ride home",
        "поездка домой",
        "a",
        "rides home"
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Аэропорт и гостиница",
    "items": [
      [
        "boarding pass",
        "посадочный талон",
        "a",
        "boarding passes"
      ],
      [
        "check-in desk",
        "стойка регистрации",
        "a",
        "check-in desks"
      ],
      [
        "departure gate",
        "выход на посадку",
        "a",
        "departure gates"
      ],
      [
        "security check",
        "проверка безопасности",
        "a",
        "security checks"
      ],
      [
        "passport control",
        "паспортный контроль",
        "-",
        ""
      ],
      [
        "hand luggage",
        "ручная кладь",
        "-",
        ""
      ],
      [
        "checked luggage",
        "сдаваемый багаж",
        "-",
        ""
      ],
      [
        "luggage tag",
        "багажная бирка",
        "a",
        "luggage tags"
      ],
      [
        "baggage claim",
        "зона выдачи багажа",
        "-",
        ""
      ],
      [
        "domestic flight",
        "внутренний рейс",
        "a",
        "domestic flights"
      ],
      [
        "international flight",
        "международный рейс",
        "an",
        "international flights"
      ],
      [
        "direct flight",
        "прямой рейс",
        "a",
        "direct flights"
      ],
      [
        "connecting flight",
        "стыковочный рейс",
        "a",
        "connecting flights"
      ],
      [
        "flight delay",
        "задержка рейса",
        "a",
        "flight delays"
      ],
      [
        "return flight",
        "обратный рейс",
        "a",
        "return flights"
      ],
      [
        "arrival hall",
        "зал прилёта",
        "an",
        "arrival halls"
      ],
      [
        "departure hall",
        "зал вылета",
        "a",
        "departure halls"
      ],
      [
        "travel insurance",
        "туристическая страховка",
        "-",
        ""
      ],
      [
        "airport shuttle",
        "автобус-трансфер в аэропорт",
        "an",
        "airport shuttles"
      ],
      [
        "baggage allowance",
        "норма провоза багажа",
        "a",
        "baggage allowances"
      ],
      [
        "hotel room",
        "номер в гостинице",
        "a",
        "hotel rooms"
      ],
      [
        "single room",
        "одноместный номер",
        "a",
        "single rooms"
      ],
      [
        "double room",
        "двухместный номер",
        "a",
        "double rooms"
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Здоровье и самочувствие",
    "items": [
      [
        "sore throat",
        "боль в горле",
        "a",
        "sore throats"
      ],
      [
        "runny nose",
        "насморк",
        "a",
        "runny noses"
      ],
      [
        "stuffy nose",
        "заложенный нос",
        "a",
        "stuffy noses"
      ],
      [
        "upset stomach",
        "расстройство желудка",
        "an",
        "upset stomachs"
      ],
      [
        "back pain",
        "боль в спине",
        "-",
        ""
      ],
      [
        "earache",
        "боль в ухе",
        "an",
        "earaches"
      ],
      [
        "toothache",
        "зубная боль",
        "a",
        "toothaches"
      ],
      [
        "stomachache",
        "боль в животе",
        "a",
        "stomachaches"
      ],
      [
        "headache tablet",
        "таблетка от головной боли",
        "a",
        "headache tablets"
      ],
      [
        "high temperature",
        "повышенная температура",
        "-",
        ""
      ],
      [
        "common cold",
        "обычная простуда",
        "a",
        "common colds"
      ],
      [
        "dry cough",
        "сухой кашель",
        "a",
        "dry coughs"
      ],
      [
        "sore knee",
        "больное колено",
        "a",
        "sore knees"
      ],
      [
        "swollen ankle",
        "опухшая лодыжка",
        "a",
        "swollen ankles"
      ],
      [
        "sprained ankle",
        "растяжение связок голеностопа",
        "a",
        "sprained ankles"
      ],
      [
        "minor cut",
        "неглубокий порез",
        "a",
        "minor cuts"
      ],
      [
        "first-aid kit",
        "аптечка",
        "a",
        "first-aid kits"
      ],
      [
        "waiting room",
        "зал ожидания",
        "a",
        "waiting rooms"
      ],
      [
        "doctor's appointment",
        "приём у врача",
        "a",
        "doctor's appointments"
      ],
      [
        "dental check-up",
        "профилактический осмотр у стоматолога",
        "a",
        "dental check-ups"
      ],
      [
        "eye test",
        "проверка зрения",
        "an",
        "eye tests"
      ],
      [
        "blood pressure",
        "артериальное давление",
        "-",
        ""
      ],
      [
        "take a temperature",
        "измерить температуру",
        "-",
        ""
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Работа и переписка",
    "items": [
      [
        "job interview",
        "собеседование",
        "a",
        "job interviews"
      ],
      [
        "job offer",
        "предложение работы",
        "a",
        "job offers"
      ],
      [
        "job title",
        "название должности",
        "a",
        "job titles"
      ],
      [
        "office worker",
        "офисный сотрудник",
        "an",
        "office workers"
      ],
      [
        "office hours",
        "часы работы офиса",
        "-",
        ""
      ],
      [
        "work shift",
        "рабочая смена",
        "a",
        "work shifts"
      ],
      [
        "night shift",
        "ночная смена",
        "a",
        "night shifts"
      ],
      [
        "part-time job",
        "работа с неполной занятостью",
        "a",
        "part-time jobs"
      ],
      [
        "full-time job",
        "работа с полной занятостью",
        "a",
        "full-time jobs"
      ],
      [
        "work schedule",
        "рабочий график",
        "a",
        "work schedules"
      ],
      [
        "team meeting",
        "встреча команды",
        "a",
        "team meetings"
      ],
      [
        "meeting room",
        "переговорная",
        "a",
        "meeting rooms"
      ],
      [
        "video call",
        "видеозвонок",
        "a",
        "video calls"
      ],
      [
        "phone call",
        "телефонный звонок",
        "a",
        "phone calls"
      ],
      [
        "voice message",
        "голосовое сообщение",
        "a",
        "voice messages"
      ],
      [
        "text message",
        "текстовое сообщение",
        "a",
        "text messages"
      ],
      [
        "email attachment",
        "вложение в письме",
        "an",
        "email attachments"
      ],
      [
        "email inbox",
        "папка «Входящие»",
        "an",
        "email inboxes"
      ],
      [
        "subject line",
        "тема письма",
        "a",
        "subject lines"
      ],
      [
        "contact details",
        "контактные данные",
        "-",
        ""
      ],
      [
        "project deadline",
        "срок сдачи проекта",
        "a",
        "project deadlines"
      ],
      [
        "daily task",
        "ежедневная задача",
        "a",
        "daily tasks"
      ],
      [
        "coffee break",
        "перерыв на кофе",
        "a",
        "coffee breaks"
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Телефон и интернет",
    "items": [
      [
        "mobile phone",
        "мобильный телефон",
        "a",
        "mobile phones"
      ],
      [
        "phone case",
        "чехол для телефона",
        "a",
        "phone cases"
      ],
      [
        "phone charger",
        "зарядка для телефона",
        "a",
        "phone chargers"
      ],
      [
        "charging cable",
        "кабель для зарядки",
        "a",
        "charging cables"
      ],
      [
        "power bank",
        "внешний аккумулятор",
        "a",
        "power banks"
      ],
      [
        "USB cable",
        "USB-кабель",
        "a",
        "USB cables"
      ],
      [
        "power button",
        "кнопка питания",
        "a",
        "power buttons"
      ],
      [
        "home screen",
        "главный экран",
        "a",
        "home screens"
      ],
      [
        "lock screen",
        "экран блокировки",
        "a",
        "lock screens"
      ],
      [
        "touch screen",
        "сенсорный экран",
        "a",
        "touch screens"
      ],
      [
        "search bar",
        "строка поиска",
        "a",
        "search bars"
      ],
      [
        "web browser",
        "браузер",
        "a",
        "web browsers"
      ],
      [
        "web page",
        "веб-страница",
        "a",
        "web pages"
      ],
      [
        "Wi-Fi network",
        "сеть Wi-Fi",
        "a",
        "Wi-Fi networks"
      ],
      [
        "Wi-Fi password",
        "пароль от Wi-Fi",
        "a",
        "Wi-Fi passwords"
      ],
      [
        "internet connection",
        "подключение к интернету",
        "an",
        "internet connections"
      ],
      [
        "user account",
        "учётная запись",
        "a",
        "user accounts"
      ],
      [
        "profile picture",
        "фотография профиля",
        "a",
        "profile pictures"
      ],
      [
        "screen brightness",
        "яркость экрана",
        "-",
        ""
      ],
      [
        "battery level",
        "уровень заряда",
        "a",
        "battery levels"
      ],
      [
        "software update",
        "обновление программы",
        "a",
        "software updates"
      ],
      [
        "app store",
        "магазин приложений",
        "an",
        "app stores"
      ],
      [
        "online form",
        "онлайн-форма",
        "an",
        "online forms"
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Занятия и спортзал",
    "items": [
      [
        "gym membership",
        "абонемент в спортзал",
        "a",
        "gym memberships"
      ],
      [
        "gym bag",
        "спортивная сумка",
        "a",
        "gym bags"
      ],
      [
        "gym locker",
        "шкафчик в спортзале",
        "a",
        "gym lockers"
      ],
      [
        "locker room",
        "раздевалка",
        "a",
        "locker rooms"
      ],
      [
        "fitness class",
        "групповая тренировка",
        "a",
        "fitness classes"
      ],
      [
        "group session",
        "групповое занятие",
        "a",
        "group sessions"
      ],
      [
        "personal trainer",
        "персональный тренер",
        "a",
        "personal trainers"
      ],
      [
        "training session",
        "тренировка",
        "a",
        "training sessions"
      ],
      [
        "strength training",
        "силовые тренировки",
        "-",
        ""
      ],
      [
        "weight training",
        "тренировки с отягощениями",
        "-",
        ""
      ],
      [
        "warm-up",
        "разминка",
        "a",
        "warm-ups"
      ],
      [
        "warm-up exercise",
        "упражнение для разминки",
        "a",
        "warm-up exercises"
      ],
      [
        "cool-down",
        "заминка",
        "a",
        "cool-downs"
      ],
      [
        "rest day",
        "день отдыха",
        "a",
        "rest days"
      ],
      [
        "running track",
        "беговая дорожка на стадионе",
        "a",
        "running tracks"
      ],
      [
        "running machine",
        "беговая дорожка в зале",
        "a",
        "running machines"
      ],
      [
        "pull-up bar",
        "турник",
        "a",
        "pull-up bars"
      ],
      [
        "workout bench",
        "тренировочная скамья",
        "a",
        "workout benches"
      ],
      [
        "resistance band",
        "фитнес-резинка",
        "a",
        "resistance bands"
      ],
      [
        "kettlebell",
        "гиря",
        "a",
        "kettlebells"
      ],
      [
        "dumbbell",
        "гантель",
        "a",
        "dumbbells"
      ],
      [
        "exercise mat",
        "коврик для упражнений",
        "an",
        "exercise mats"
      ],
      [
        "sports bottle",
        "спортивная бутылка",
        "a",
        "sports bottles"
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Быт и уход за домом",
    "items": [
      [
        "vacuum cleaner",
        "пылесос",
        "a",
        "vacuum cleaners"
      ],
      [
        "washing powder",
        "стиральный порошок",
        "-",
        ""
      ],
      [
        "washing-up liquid",
        "средство для мытья посуды",
        "-",
        ""
      ],
      [
        "laundry detergent",
        "средство для стирки",
        "-",
        ""
      ],
      [
        "dishcloth",
        "кухонная тряпка",
        "a",
        "dishcloths"
      ],
      [
        "dustpan",
        "совок для мусора",
        "a",
        "dustpans"
      ],
      [
        "rubbish bag",
        "мусорный пакет",
        "a",
        "rubbish bags"
      ],
      [
        "recycling bin",
        "контейнер для перерабатываемых отходов",
        "a",
        "recycling bins"
      ],
      [
        "clothes rack",
        "стойка для одежды",
        "a",
        "clothes racks"
      ],
      [
        "drying rack",
        "сушилка для белья",
        "a",
        "drying racks"
      ],
      [
        "ironing board",
        "гладильная доска",
        "an",
        "ironing boards"
      ],
      [
        "clothes peg",
        "прищепка",
        "a",
        "clothes pegs"
      ],
      [
        "paper towel",
        "бумажное полотенце",
        "a",
        "paper towels"
      ],
      [
        "toilet paper",
        "туалетная бумага",
        "-",
        ""
      ],
      [
        "body wash",
        "гель для душа",
        "-",
        ""
      ],
      [
        "hand soap",
        "мыло для рук",
        "-",
        ""
      ],
      [
        "toothpaste tube",
        "тюбик зубной пасты",
        "a",
        "toothpaste tubes"
      ],
      [
        "hair dryer",
        "фен",
        "a",
        "hair dryers"
      ],
      [
        "shower cap",
        "шапочка для душа",
        "a",
        "shower caps"
      ],
      [
        "cleaning spray",
        "чистящий спрей",
        "a",
        "cleaning sprays"
      ],
      [
        "clean the floor",
        "мыть пол",
        "-",
        ""
      ],
      [
        "sweep the floor",
        "подметать пол",
        "-",
        ""
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Договорённости и встречи",
    "items": [
      [
        "how about tomorrow",
        "как насчёт завтра?",
        "-",
        ""
      ],
      [
        "are you free tonight",
        "ты свободен или свободна сегодня вечером?",
        "-",
        ""
      ],
      [
        "what time works for you",
        "какое время тебе подходит?",
        "-",
        ""
      ],
      [
        "does Monday work for you",
        "тебе подходит понедельник?",
        "-",
        ""
      ],
      [
        "that works for me",
        "мне подходит",
        "-",
        ""
      ],
      [
        "sounds good",
        "звучит хорошо",
        "-",
        ""
      ],
      [
        "let me know",
        "дай мне знать",
        "-",
        ""
      ],
      [
        "give me a call",
        "позвони мне",
        "-",
        ""
      ],
      [
        "send me a text",
        "напиши мне",
        "-",
        ""
      ],
      [
        "can we meet later",
        "можем встретиться позже?",
        "-",
        ""
      ],
      [
        "see you there",
        "увидимся там",
        "-",
        ""
      ],
      [
        "I'll be there",
        "я буду там",
        "-",
        ""
      ],
      [
        "I'm on my way",
        "я уже в пути",
        "-",
        ""
      ],
      [
        "I'll be late",
        "я опоздаю",
        "-",
        ""
      ],
      [
        "I'm running late",
        "я опаздываю",
        "-",
        ""
      ],
      [
        "a little late",
        "немного поздно",
        "-",
        ""
      ],
      [
        "right on time",
        "как раз вовремя",
        "-",
        ""
      ],
      [
        "in advance",
        "заранее",
        "-",
        ""
      ],
      [
        "at short notice",
        "в последний момент",
        "-",
        ""
      ],
      [
        "make plans",
        "строить планы",
        "-",
        ""
      ],
      [
        "change plans",
        "менять планы",
        "-",
        ""
      ],
      [
        "meet up",
        "встретиться",
        "-",
        ""
      ]
    ]
  },
  {
    "level": "A2",
    "group": "Описания и чувства",
    "items": [
      [
        "in a good mood",
        "в хорошем настроении",
        "-",
        ""
      ],
      [
        "in a bad mood",
        "в плохом настроении",
        "-",
        ""
      ],
      [
        "feel tired",
        "чувствовать усталость",
        "-",
        ""
      ],
      [
        "feel sleepy",
        "хотеть спать",
        "-",
        ""
      ],
      [
        "feel lonely",
        "чувствовать себя одиноко",
        "-",
        ""
      ],
      [
        "feel nervous",
        "нервничать",
        "-",
        ""
      ],
      [
        "feel worried",
        "волноваться",
        "-",
        ""
      ],
      [
        "feel relaxed",
        "чувствовать себя расслабленно",
        "-",
        ""
      ],
      [
        "feel bored",
        "скучать, не знать чем заняться",
        "-",
        ""
      ],
      [
        "feel hungry",
        "чувствовать голод",
        "-",
        ""
      ],
      [
        "feel thirsty",
        "хотеть пить",
        "-",
        ""
      ],
      [
        "get angry",
        "рассердиться",
        "-",
        ""
      ],
      [
        "get upset",
        "расстроиться",
        "-",
        ""
      ],
      [
        "calm down",
        "успокоиться",
        "-",
        ""
      ],
      [
        "cheer up",
        "взбодриться, повеселеть",
        "-",
        ""
      ],
      [
        "look tired",
        "выглядеть уставшим",
        "-",
        ""
      ],
      [
        "look happy",
        "выглядеть счастливым",
        "-",
        ""
      ],
      [
        "be proud of",
        "гордиться кем-либо или чем-либо",
        "-",
        ""
      ],
      [
        "be afraid of",
        "бояться кого-либо или чего-либо",
        "-",
        ""
      ],
      [
        "be good at",
        "хорошо уметь что-либо",
        "-",
        ""
      ],
      [
        "be interested in",
        "интересоваться чем-либо",
        "-",
        ""
      ],
      [
        "be excited about",
        "ждать чего-то с нетерпением",
        "-",
        ""
      ]
    ]
  }
];
  globalThis.engVocabulary500 = groups.flatMap(({level,group,items})=>items.map(([en,ru,article,plural])=>({level,group,en,ru,article,plural})));
})();
