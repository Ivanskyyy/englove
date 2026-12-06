globalThis.engStudyWords = (() => {
  // Format: English | gloss | article override | common plural override.
  const groups = [
["Дом и вещи","A1",`room|комната
kitchen|кухня
bedroom|спальня
bathroom|ванная
window|окно
door|дверь
chair|стул
table|стол
bed|кровать
sofa|диван
lamp|лампа
shelf|полка|a|shelves
mirror|зеркало
clock|часы
fridge|холодильник
kettle|чайник
sink|раковина
cup|чашка
mug|кружка
plate|тарелка
bottle|бутылка
box|коробка
basket|корзина
bag|сумка
key|ключ
phone|телефон
book|книга
pen|ручка
notebook|блокнот
umbrella|зонт
towel|полотенце
pillow|подушка
blanket|одеяло
carpet|ковёр
spoon|ложка
knife|нож|a|knives
fork|вилка
wall|стена
floor|пол
ceiling|потолок
roof|крыша
wardrobe|шкаф для одежды
cabinet|шкафчик
couch|диван
armchair|кресло
desk|письменный стол
stool|табурет
rug|коврик
picture|картина
light switch|выключатель
socket|розетка
charger|зарядка
toothbrush|зубная щётка
soap|мыло|-
washing machine|стиральная машина`],
["Семья и люди","A1",`family|семья
mother|мама
father|папа
sister|сестра
brother|брат
child|ребёнок|a|children
friend|друг
neighbor|сосед
husband|муж
wife|жена|a|wives
son|сын
daughter|дочь
person|человек|a|people
man|мужчина|a|men
woman|женщина|a|women
boy|мальчик
girl|девочка
student|студент
teacher|учитель
doctor|врач
trainer|тренер
engineer|инженер
artist|художник
actor|актёр
parent|родитель
grandmother|бабушка
grandfather|дедушка
grandparent|бабушка или дедушка
grandson|внук
granddaughter|внучка
aunt|тётя
uncle|дядя
cousin|двоюродный брат или сестра
niece|племянница
nephew|племянник
baby|малыш
teenager|подросток
classmate|одноклассник
nurse|медсестра или медбрат
driver|водитель`],
["Еда и кафе","A1",`apple|яблоко
orange|апельсин
banana|банан
pear|груша
egg|яйцо
sandwich|бутерброд
tomato|помидор|a|tomatoes
potato|картофелина|a|potatoes
carrot|морковь
onion|луковица
salad|салат
burger|бургер
cookie|печенье
menu|меню
glass|стакан
water|вода|-
milk|молоко|-
juice|сок|-
tea|чай|-
coffee|кофе|-
bread|хлеб|-
rice|рис|-
cheese|сыр|-
sugar|сахар|-
breakfast|завтрак|-
lunch|обед|-
dinner|ужин|-
lemon|лимон
peach|персик
grape|виноградина
strawberry|клубника
cucumber|огурец
pepper|перец
cabbage|капуста
mushroom|гриб
bean|фасолина
cake|торт
pancake|блин
pizza|пицца
meal|приём пищи
snack|перекус
dessert|десерт
fish|рыба|a|fish
butter|сливочное масло|-
salt|соль|-
flour|мука|-
pasta|макароны|-
yogurt|йогурт|-
ice cream|мороженое|-
mineral water|минеральная вода|-`],
["День и действия","A1",`wake up|просыпаться|-
work|работать|-
study|учиться|-
train|тренироваться|-
rest|отдыхать|-
have|иметь|-
want|хотеть|-
need|нуждаться|-
buy|покупать|-
open|открывать|-
close|закрывать|-
listen|слушать|-
wait|ждать|-
forget|забывать|-
read|читать|-
write|писать|-
eat|есть|-
drink|пить|-
walk|ходить пешком|-
wash|мыть|-
sleep|спать|-
live|жить|-
today|сегодня|-
tomorrow|завтра|-
yesterday|вчера|-
in the morning|утром|-
after work|после работы|-
at home|дома|-
usually|обычно|-
sometimes|иногда|-
always|всегда|-
never|никогда|-
but|но|-
because|потому что|-
get up|вставать|-
get dressed|одеваться|-
have a shower|принимать душ|-
brush your teeth|чистить зубы|-
make breakfast|готовить завтрак|-
go to work|идти на работу|-
come home|приходить домой|-
go to bed|ложиться спать|-
cook|готовить еду|-
clean|убирать или чистить|-
help|помогать|-
call|звонить|-
watch|смотреть|-
play|играть|-
meet|встречать|-
start|начинать|-
finish|заканчивать|-
often|часто|-
every day|каждый день|-
in the evening|вечером|-
at night|ночью|-`],
["Магазин и город","A1",`shop|магазин
market|рынок
ticket|билет
card|карта
bus|автобус
car|машина
bike|велосипед
bus stop|остановка
station|станция
street|улица
hotel|отель
park|парк
bank|банк
school|школа
pharmacy|аптека
hospital|больница
coat|пальто
shirt|рубашка
dress|платье
shoe|туфля
hat|шапка
cheap|дешёвый|-
expensive|дорогой|-
near|рядом|-
next to|рядом с|-
across from|напротив|-
behind|за|-
between|между|-
supermarket|супермаркет
bakery|пекарня
restaurant|ресторан
cafe|кафе
cinema|кинотеатр
library|библиотека
museum|музей
post office|почта
gym|спортзал
swimming pool|бассейн
bridge|мост
square|площадь
traffic light|светофор
crossing|переход
corner|угол
railway station|железнодорожный вокзал
tram|трамвай
taxi|такси
t-shirt|футболка
jacket|куртка
turn left|повернуть налево|-
go straight|идти прямо|-`],
["Покупки и поездки","A2",`receipt|чек
wallet|кошелёк
passport|паспорт
suitcase|чемодан
backpack|рюкзак
airport|аэропорт
platform|платформа
journey|поездка
map|карта местности
reservation|бронирование
entrance|вход
exit|выход
address|адрес
elevator|лифт
apartment|квартира
bill|счёт
discount|скидка
price|цена
size|размер
cash|наличные|-
a one-way ticket|билет в одну сторону|-
available|доступный|-
crowded|переполненный|-
book a room|забронировать номер|-
pay by card|платить картой|-`],
["Дома и на работе","A2",`appointment|запись на приём
meeting|встреча
colleague|коллега
office|офис
screen|экран
keyboard|клавиатура
message|сообщение
envelope|конверт
package|посылка
drawer|выдвижной ящик
curtain|штора
plant|растение
calendar|календарь
tool|инструмент
schedule|расписание
idea|идея
question|вопрос
answer|ответ
hour|час|an
university|университет|a
equipment|оборудование|-
traffic|дорожное движение|-
information|информация|-
borrow|брать взаймы|-
lend|одалживать|-
repair|чинить|-
return|возвращать|-
prepare|готовить|-
tidy up|прибираться|-`]];
  return [...groups.flatMap(([group,level,rows])=>rows.split("\n").map(row=>{
    const [en,ru,article,plural]=row.split("|");
    return {en,ru,group,level,article:article ?? (/^[aeiou]/.test(en)?"an":"a"),plural:plural ?? (/(s|sh|ch|x)$/.test(en)?en+"es":/[^aeiou]y$/.test(en)?en.slice(0,-1)+"ies":en+"s")};
  })),...(globalThis.engVocabulary500??[])];
})();
