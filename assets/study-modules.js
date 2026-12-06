globalThis.engStudyModules = [{
  version:1,id:"plural-a1",title:"Один предмет или несколько",level:"A1",practice:"plural",
  vocabulary:["book","box","bus","boy","child","woman","man","person","shelf","knife","wife","tomato","potato","glass","sandwich"],
  goal:"Выбрать правильную форму множественного числа и использовать её после чисел.",
  lessons:[
    {id:"endings",title:"Окончания -s, -es и -ies",
     theory:"В основном добавляется -s: a book → two books. После -s, -ss, -sh, -ch, -x и многих слов на -z добавляется -es: buses, dishes, watches, boxes, quizzes. После согласной + y меняем y на -ies: city → cities, story → stories. После гласной + y остаётся -ys: boy → boys, day → days.",
     examples:[{en:"I have two books.",ru:"У меня две книги."},{en:"I see three boxes.",ru:"Я вижу три коробки."},{en:"There are two cities on the map.",ru:"На карте два города."}],
     pitfalls:["Некоторые слова на -o получают -es: potatoes, tomatoes. Другие получают -s: photos, pianos. Лучше учить парами.","-ch со звуком /k/ может получать -s: stomachs.","Число не отменяет форму множественного: two books, не two book."]},
    {id:"irregulars",title:"Неправильные формы и особые случаи",
     theory:"В частых неправильных формах меняется основа: child → children, person → people, man → men, woman → women, foot → feet, tooth → teeth, mouse → mice. У части слов на -f/-fe получается -ves: shelf → shelves, knife → knives, wife → wives. Но roof → roofs и chief → chiefs. У sheep и deer форма обычно не меняется: one sheep, two sheep.",
     examples:[{en:"I see two children.",ru:"Я вижу двух детей."},{en:"We have three shelves.",ru:"У нас три полки."},{en:"There are two sheep in the field.",ru:"На поле две овцы."}],
     pitfalls:["Fishes встречается, например, когда говорят о разных видах рыб. Для отдельных рыб обычно fish: two fish.","People — обычное множественное от person; persons встречается в официальной речи.","Неисчисляемые слова вроде information обычно не получают -s. Scissors обычно употребляется во множественном числе; один предмет — a pair of scissors."]}
  ],
  test:[
    {id:"test-box",rule:"endings",type:"choice",prompt:"Одна коробка — a box. Три коробки — three …",options:["boxs","boxes","boxies"],answer:"boxes",why:"После -x обычно ставим -es."},
    {id:"test-day",rule:"endings",type:"choice",prompt:"Два дня — two …",options:["daies","days","day"],answer:"days",why:"Перед y стоит гласная, поэтому добавляем только -s."},
    {id:"test-city",rule:"endings",type:"choice",prompt:"Три города — three …",options:["cities","citys","cityes"],answer:"cities",why:"Согласная перед y: меняем y на -ies."},
    {id:"test-child",rule:"irregulars",type:"write",prompt:"Напиши: «Я вижу двух детей». Используй child во множественном числе.",sample:"I see two children.",accept:["I see two children.","I can see two children.","I see 2 children."],why:"Неправильная форма: child → children.",word:"child",pattern:"plural"},
    {id:"test-roof",rule:"irregulars",type:"choice",prompt:"В двух соседних домах видно две крыши. Какая форма нужна?",options:["roofes","rooves","roofs"],answer:"roofs",why:"У roof обычное окончание -s; не все слова на -f дают -ves."},
    {id:"test-shelf",rule:"irregulars",type:"write",prompt:"Напиши: «У нас три полки». Используй shelf во множественном числе.",sample:"We have three shelves.",accept:["We have three shelves.","We've got three shelves.","We have got three shelves."],why:"Shelf → shelves.",word:"shelf",pattern:"plural"}
  ],
  review:[
    {id:"review-dish",rule:"endings",type:"choice",prompt:"В меню два блюда: two … (dish).",options:["dishs","dishies","dishes"],answer:"dishes",why:"После -sh добавляем -es."},
    {id:"review-boy",rule:"endings",type:"choice",prompt:"Как написать «два мальчика»?",options:["two boys","two boies","two boyes"],answer:"two boys",why:"После гласной + y добавляем -s."},
    {id:"review-story",rule:"endings",type:"choice",prompt:"Выбери: «три истории».",options:["three storys","three stories","three storyes"],answer:"three stories",why:"После согласной + y меняем y на -ies."},
    {id:"review-bus",rule:"endings",type:"choice",prompt:"На остановке два автобуса. Что после two?",options:["bus","buss","buses"],answer:"buses",why:"В слове bus после конечной -s добавляем -es."},
    {id:"review-sheep",rule:"irregulars",type:"choice",prompt:"На ферме три овцы. Как это написать?",options:["three sheep","three sheeps","three sheepes"],answer:"three sheep",why:"Форма sheep не меняется."},
    {id:"review-woman",rule:"irregulars",type:"write",prompt:"Напиши: «Я вижу двух женщин». Используй woman во множественном числе.",sample:"I see two women.",accept:["I see two women.","I can see two women.","I see 2 women."],why:"Woman → women.",word:"woman",pattern:"plural"},
    {id:"review-knife",rule:"irregulars",type:"choice",prompt:"В ящике два ножа. Как будет «два ножа»?",options:["two knifes","two knife","two knives"],answer:"two knives",why:"Knife → knives."},
    {id:"review-child",rule:"irregulars",type:"choice",prompt:"В комнате трое детей. Что поставить после three?",options:["childs","child","children"],answer:"children",why:"Child → children."}
  ]
}];
