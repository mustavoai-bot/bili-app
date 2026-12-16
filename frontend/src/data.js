export const BRAND="bili";
export const CITY="Parkent";
export const BOT_USERNAME="BiliUzBot";
const NEWS_FEED=[
  {d:"2026-12-06T20:00",t:"🎄 bili'da Yangi yil bezagi va bayram musiqasi yoqildi!"},
  {d:"2026-12-06T19:36",t:"Toshkentda ikki podstansiyada nosozlik: Chilonzor, Olmazor va Shayxontohurda elektr uzildi",s:"tafs.uz",l:"https://tafs.uz/uz/2026/12/06/toshkentda-6-dekabr-podstantsiyalarda-himoya-tizimi-ishga-tushgani-sababli-elektr-taminoti-ikki-marta-uzildi"},
  {d:"2026-12-06T13:13",t:"Shavkat Mirziyoyev Sadir Japarov bilan telefonda gaplashib, uni tavallud kuni bilan tabrikladi",s:"zamin.uz",l:"https://zamin.uz/uz/ozbekiston/229060-shavkat-mirziyoev-sadir-japarovni-tavallud-kuni-bilan-tabrikladi.html"},
  {d:"2026-12-04T10:00",t:"Hafta oxirida qor yog'ishi davom etadi: kechalari -2, shimolda -13 darajagacha sovuq",s:"kun.uz",l:"https://kun.uz/news/2026/12/04/hafta-oxirida-qor-yogishi-davom-etadi-63478"},
  {d:"2026-12-02T10:00",t:"Dekabrdagi dam olish kunlari: 8-dekabr Konstitutsiya kuni, 31-dekabr ham ishlanmaydi",s:"oblakouz.uz",l:"https://oblakouz.uz/uz/news/2026/12/02/2026-yil-dekabr-oyida-zbekistonda-dam-oli-kunlari"},
  {d:"2026-10-07T10:00",t:"2026-yilda O'zbekiston kinoteatrlarida eng ko'p daromad keltirgan film — \"O'rgimchak odam: Yangi kun\"",s:"afisha.uz",l:"https://www.afisha.uz/uz/cinema/2026/10/07/prokat-uz"}
];
/* OQ REKLAMA BLOKI (har sahifa oxirida, har 6 soniyada almashadi).
   t: sarlavha, x: matn, b: tugma, go: bo'lim id yoki url: tashqi havola */
const ADS=[
  {t:"Reklamangiz shu yerda",x:"Minglab bili foydalanuvchilari ko'radi. Narx kelishiladi.",b:"Joylashtirish",go:"ads"},
  {t:"bili Store",x:"Smartfon, quloqchin va soatlar: Parkent bo'ylab bepul yetkazish.",b:"Ko'rish",go:"store"},
  {t:"Food: issiq taom uyingizgacha",x:"Osh, lag'mon, burger va pitsa. 20–40 daqiqada.",b:"Buyurtma",go:"food"}
];

const L={
uz:{hi:"Salom",friend:"do'stim",sub:"Bugun nimadan boshlaymiz?",home:"Asosiy",sections:"Bo'limlar",cart:"Savat",profile:"Profil",search:"Bo'lim qidirish…",all:"Barcha bo'limlar",promo:"Takliflar",news:"Eng so'nggi",noNews:"Hozircha yangilik yo'q",top:"Top reyting",open:"Ochish",join:"Kirish",nothing:"Hech narsa topilmadi",lv:["Yangi","Bronza","Kumush","Oltin","Afsona"],pts:"ball",streak:"kun ketma-ket",next:n=>`Keyingi darajagacha ${n} ball`,max:"Eng yuqori daraja!",gift:"🎁 Kunlik sovg'a",giftDone:"✓ Ertaga yana",invite:"👥 Taklif qilish",got:n=>`+${n} ball! Ertaga kiring, sovg'a kattalashadi`,today:"Bugungi tavsiya",animOn:"Animatsiya yoqildi",animOff:"Tejamkor rejim",copied:"Nusxalandi",saved:"Saqlandi",added:"Qo'shildi",soon:"Tez orada",rank:"o'rin"},
ru:{hi:"Привет",friend:"друг",sub:"С чего начнём сегодня?",home:"Главная",sections:"Разделы",cart:"Корзина",profile:"Профиль",search:"Поиск раздела…",all:"Все разделы",promo:"Предложения",news:"Самое свежее",noNews:"Пока новостей нет",top:"Рейтинг",open:"Открыть",join:"Войти",nothing:"Ничего не найдено",lv:["Новичок","Бронза","Серебро","Золото","Легенда"],pts:"баллов",streak:"дней подряд",next:n=>`До следующего уровня ${n}`,max:"Максимальный уровень!",gift:"🎁 Подарок дня",giftDone:"✓ Завтра снова",invite:"👥 Пригласить",got:n=>`+${n} баллов! Завтра подарок будет больше`,today:"Совет дня",animOn:"Анимация включена",animOff:"Экономный режим",copied:"Скопировано",saved:"Сохранено",added:"Добавлено",soon:"Скоро",rank:"место"},
en:{hi:"Hi",friend:"friend",sub:"Where shall we start today?",home:"Home",sections:"Sections",cart:"Cart",profile:"Profile",search:"Search sections…",all:"All sections",promo:"Offers",news:"Latest",noNews:"No news yet",top:"Leaderboard",open:"Open",join:"Join",nothing:"Nothing found",lv:["Rookie","Bronze","Silver","Gold","Legend"],pts:"points",streak:"day streak",next:n=>`${n} to next level`,max:"Top level reached!",gift:"🎁 Daily gift",giftDone:"✓ Back tomorrow",invite:"👥 Invite",got:n=>`+${n} points! Come back tomorrow for more`,today:"Today's pick",animOn:"Animation on",animOff:"Battery saver",copied:"Copied",saved:"Saved",added:"Added",soon:"Coming soon",rank:"rank"}};
const LEVELS=[0,300,1000,3000,10000];

/* ================= IKONKALAR ================= */
const I={
luck:"<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4.5\"/><circle cx=\"8.6\" cy=\"8.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15.4\" cy=\"15.4\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15.4\" cy=\"8.6\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"8.6\" cy=\"15.4\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.1\" fill=\"currentColor\" stroke=\"none\"/>",
kquiz:"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.5\"/><path d=\"M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4\"/>",
weather:"<path d=\"M8 3.8v1.2M3.3 8.6h1.2M4.6 5l.8.8M11.4 5l-.8.8\"/><path d=\"M5.3 11.3A3.4 3.4 0 1 1 11.4 7.9\"/><path d=\"M8.6 19.6h9a3.4 3.4 0 0 0 .3-6.8 5 5 0 0 0-9.6 1.2 2.8 2.8 0 0 0 .3 5.6z\"/>",
currency:"<ellipse cx=\"10\" cy=\"6.8\" rx=\"6\" ry=\"2.5\"/><path d=\"M4 6.8v4c0 1.4 2.7 2.5 6 2.5M16 6.8V9\"/><path d=\"M4 10.8v4c0 1.4 2.7 2.5 6 2.5\"/><ellipse cx=\"15.5\" cy=\"13.4\" rx=\"5\" ry=\"2.2\"/><path d=\"M10.5 13.4v4c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2v-4\"/>",
prayer:"<path d=\"M6.5 12.5c0-3 2.6-4.3 5.5-6.5 2.9 2.2 5.5 3.5 5.5 6.5\"/><path d=\"M5 20.5v-8h14v8M3 20.5h18M10 20.5v-3a2 2 0 0 1 4 0v3M12 6V3.3\"/>",
news:"<rect x=\"3.5\" y=\"4.5\" width=\"14\" height=\"15\" rx=\"2\"/><path d=\"M17.5 8.5h2a1 1 0 0 1 1 1v8a2 2 0 0 1-4 0M7 8.5h7M7 12h7M7 15.5h4\"/>",
help:"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/><path d=\"M6 6l3.5 3.5M14.5 14.5 18 18M18 6l-3.5 3.5M9.5 14.5 6 18\"/>",
account:"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M6.6 18.2c1.1-2.2 3-3.3 5.4-3.3s4.3 1.1 5.4 3.3\"/>",
freefilms:"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3.2\"/><path d=\"M10 9.2v5.6l4.8-2.8z\"/>",
movies:"<rect x=\"3\" y=\"8.6\" width=\"18\" height=\"11.4\" rx=\"2.2\"/><path d=\"M3.4 8.6 19.5 4.7l.6 2.4M8.3 7.4l2-3.4M13.7 6.1l2-3.4M3 12.5h18\"/>",
music:"<path d=\"M9 18.2V5.7l11-2.1v12.2M9 9.4l11-2.1\"/><circle cx=\"6.5\" cy=\"18.2\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"15.8\" r=\"2.5\"/>",
books:"<path d=\"M3.5 5.5c0-.8.7-1.5 1.5-1.5h4.5c1.4 0 2.5 1.1 2.5 2.5v14c0-1-.8-1.8-1.8-1.8H3.5z\"/><path d=\"M20.5 5.5c0-.8-.7-1.5-1.5-1.5h-4.5A2.5 2.5 0 0 0 12 6.5v14c0-1 .8-1.8 1.8-1.8h6.7z\"/>",
games:"<path d=\"M7.6 7.8h8.8a4.6 4.6 0 0 1 4.4 5.9l-1 3.3a2.3 2.3 0 0 1-3.9.9l-1.4-1.9H9.5L8.1 17.9a2.3 2.3 0 0 1-3.9-.9l-1-3.3a4.6 4.6 0 0 1 4.4-5.9z\"/><path d=\"M8 10.8v3.2M6.4 12.4h3.2\"/><circle cx=\"15.6\" cy=\"11.4\" r=\".8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17.4\" cy=\"13.3\" r=\".8\" fill=\"currentColor\" stroke=\"none\"/>",
mafia:"<path d=\"M3.5 5.5c2.8-1.4 5.7-1.4 8.5 0v5.4c0 3.1-1.9 5.4-4.2 5.4s-4.3-2.3-4.3-5.4z\"/><path d=\"M12 9.4c2.8-1.4 5.7-1.4 8.5 0v5.4c0 3.1-1.9 5.4-4.2 5.4-1.5 0-2.8-1-3.5-2.4\"/><path d=\"M6 9h.8M9 9h.8M14.5 13h.8M17.5 13h.8M6.4 12.4c.9.6 2 .6 2.9 0M14.6 17.5c.9-.6 2-.6 2.9 0\"/>",
bunker:"<path d=\"M12 3.3 19.8 6.6v5.2c0 4.6-3.3 7.8-7.8 8.9-4.5-1.1-7.8-4.3-7.8-8.9V6.6z\"/><path d=\"M9 12.5l2 2 4-4.5\"/>",
stories:"<path d=\"M4.6 5.3h14.8c.9 0 1.6.7 1.6 1.6v8.6c0 .9-.7 1.6-1.6 1.6H10l-4.6 3.6V17.1h-.8c-.9 0-1.6-.7-1.6-1.6V6.9c0-.9.7-1.6 1.6-1.6z\"/><path d=\"M7.5 9.8h9M7.5 13h6\"/>",
quiz:"<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M9.6 9.4a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1.1.9-1.1 1.6v.6\"/><circle cx=\"12\" cy=\"16.9\" r=\".8\" fill=\"currentColor\" stroke=\"none\"/>",
documents:"<path d=\"M6.5 3.5h7l4 4v12a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1z\"/><path d=\"M13.5 3.5v4h4M8.5 12h7M8.5 15.5h7\"/>",
driving:"<path d=\"M5 15.5V12l1.7-4.4a2 2 0 0 1 1.9-1.3h6.8a2 2 0 0 1 1.9 1.3L19 12v3.5\"/><rect x=\"3.5\" y=\"12\" width=\"17\" height=\"5\" rx=\"1.6\"/><path d=\"M6 17v2M18 17v2\"/><circle cx=\"7.3\" cy=\"14.5\" r=\".8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"16.7\" cy=\"14.5\" r=\".8\" fill=\"currentColor\" stroke=\"none\"/>",
expenses:"<rect x=\"3.5\" y=\"6.5\" width=\"17\" height=\"13\" rx=\"2.6\"/><path d=\"M16.5 6.5V5a1.5 1.5 0 0 0-1.9-1.4L5 6.5M20.5 11h-4a1.75 1.75 0 0 0 0 3.5h4\"/>",
calories:"<path d=\"M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3 2-5.1 3.5-6.7.3 1.6 1.1 2.6 2 3.1-.3-3.2 1.2-6.2 3.8-8.2.3 2.9 1.8 4.8 3 6.3 1 1.3 1.7 2.9 1.7 5C19.5 18.4 16 21 12 21z\"/><path d=\"M12 21c-1.6 0-2.7-1.1-2.7-2.6 0-1.7 1.5-2.6 2.2-3.9.9 1 3.2 2.2 3.2 4 0 1.4-1.2 2.5-2.7 2.5z\"/>",
recipes:"<path d=\"M7 3.5v6.2a2 2 0 0 0 2 2M11 3.5v6.2a2 2 0 0 1-2 2v8.8M9 3.5v5\"/><path d=\"M17 20.5v-17c-2 1.2-3 3.6-3 6.5v4.5h3\"/>",
tv:"<rect x=\"2.5\" y=\"5.5\" width=\"19\" height=\"12.5\" rx=\"2.6\"/><path d=\"M8 21h8M9.5 2.8 12 5.5l2.5-2.7\"/>",
ads:"<path d=\"M4 10v4a1 1 0 0 0 1 1h2l7 4.5v-15L7 9H5a1 1 0 0 0-1 1z\"/><path d=\"M7 15l1.2 4.5h2.3M17.5 9.5a3.5 3.5 0 0 1 0 5M19.6 7a7 7 0 0 1 0 10\"/>",
perfume:"<rect x=\"5.5\" y=\"9\" width=\"13\" height=\"12\" rx=\"3\"/><path d=\"M9.5 9V6.5h5V9M10.5 6.5V4h3v2.5M9 14h6\"/>",
store:"<path d=\"M5.5 8h13l-.9 11.2a1.5 1.5 0 0 1-1.5 1.3H7.9a1.5 1.5 0 0 1-1.5-1.3z\"/><path d=\"M9 10.5V7a3 3 0 0 1 6 0v3.5\"/>",
food:"<path d=\"M3.5 12h17a8.5 8.5 0 0 1-17 0z\"/><path d=\"M8 20.4h8M9 4.4c-.8 1 .8 2 0 3M12 3.4c-.8 1 .8 2 0 3M15 4.4c-.8 1 .8 2 0 3\"/>",
donate:"<path d=\"M12 8.6c-1.3-2.6-5.6-2.4-5.6.9 0 2.5 2.9 4.4 5.6 6.5 2.7-2.1 5.6-4 5.6-6.5 0-3.3-4.3-3.5-5.6-.9z\"/><path d=\"M3 20h3.5l3.5-1.3h6\"/>",
home:"<path d=\"M3.5 10.6 12 3.8l8.5 6.8\"/><path d=\"M5.8 9.2v10.1c0 .5.4.9.9.9H10v-5.3h4v5.3h3.3c.5 0 .9-.4.9-.9V9.2\"/>",
grid:"<rect x=\"4\" y=\"4\" width=\"6.5\" height=\"6.5\" rx=\"1.9\"/><rect x=\"13.5\" y=\"4\" width=\"6.5\" height=\"6.5\" rx=\"1.9\"/><rect x=\"4\" y=\"13.5\" width=\"6.5\" height=\"6.5\" rx=\"1.9\"/><rect x=\"13.5\" y=\"13.5\" width=\"6.5\" height=\"6.5\" rx=\"1.9\"/>",
cart:"<path d=\"M2.5 4h2.2l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6\"/><circle cx=\"9\" cy=\"20\" r=\"1.3\"/><circle cx=\"17\" cy=\"20\" r=\"1.3\"/>",
user:"<circle cx=\"12\" cy=\"8.5\" r=\"3.8\"/><path d=\"M4.5 20.5c.8-3.7 3.8-5.8 7.5-5.8s6.7 2.1 7.5 5.8\"/>",
admin:"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4.9a7.5 7.5 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.4A7.5 7.5 0 0 0 7 6.4l-2.4-.9-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-.9a7.5 7.5 0 0 0 2.6 1.5l.4 2.4h4l.4-2.4a7.5 7.5 0 0 0 2.6-1.5l2.4.9 2-3.4z\"/>",
star:"<path d=\"M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z\"/>",
heart:"<path d=\"M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z\"/>",
moon:"<path d=\"M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z\"/>",
sun:"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4\"/>",
bolt:"<path d=\"M13 2.5 5 13.5h6l-1 8 8-11h-6z\"/>",
leaf:"<path d=\"M5 19c0-8 5-13.5 14-14 .5 9-5 14-13 14z\"/><path d=\"M5 19c3-4 6-7 9.5-9\"/>",
key:"<circle cx=\"8\" cy=\"15\" r=\"4.5\"/><path d=\"M11.2 11.8 19.5 3.5M16 7l2.5 2.5M14 9l2 2\"/>",
crown:"<path d=\"M4 17.5 3 7.5l5 4 4-6 4 6 5-4-1 10z\"/><path d=\"M5 20.5h14\"/>"
};


const SECTIONS=[
{id:"movies",g:["#ffb21c","#ff6a00"],wide:1,ink:"#1d1100",n:"Kinolar",d:"Kod bo'yicha, posterlar bilan"},
{id:"music",g:["#c516d6","#ff5a2a"],n:"Musiqa",d:"Kayfiyatga mos tanlov"},
{id:"books",g:["#2f8cff","#7fd0ff"],n:"Kitoblar",d:"O'zbek adabiyoti durdonalari"},
{id:"games",g:["#ff5a1f","#ffb347"],n:"O'yinlar",d:"Xotira o'yini va ballar"},
{id:"mafia",g:["#3a0a1a","#c3123f"],isNew:1,n:"Mafia",d:"Davrada, 5–20 kishi"},
{id:"bunker",g:["#2d3a12","#8bb31f"],isNew:1,n:"Bunker",d:"Omon qol, 4–10 kishi"},
{id:"stories",g:["#8e3cff","#d784ff"],n:"Hikoyalar",d:"O'qing yoki tinglang"},
{id:"quiz",g:["#ff3d8b","#ff9ac1"],n:"Viktorina",d:"Bilimingni sina, ball yut"},
{id:"driving",g:["#c96a3c","#f3b48c"],n:"Haydovchilik testi",d:"Mashq savollari"},
{id:"expenses",g:["#00b86b","#3ef0a0"],ink:"#04210f",n:"Xarajatlar",d:"Pul daftari"},
{id:"calories",g:["#15c9a4","#a9f5df"],ink:"#032a21",isNew:1,n:"Kaloriya",d:"Kunlik hisob"},
{id:"recipes",g:["#7fd400","#d8ff6a"],ink:"#172400",n:"Retseptlar",d:"Bugun nima pishiramiz?"},
{id:"documents",g:["#5a6b8c","#a9b8d6"],n:"Hujjatlar",d:"Ariza va xatlar namunasi"},
{id:"tv",g:["#0a7cff","#5cc8ff"],wide:1,n:"TV",d:"Jonli efir, 16 kanal"},
{id:"freefilms",g:["#3a2a10","#c9973a"],n:"Bepul kinolar",d:"To'liq klassik filmlar"},
{id:"weather",g:["#1a6fd6","#5cc8ff"],isNew:1,n:"Ob-havo",d:"14 shahar, 7 kunlik"},
{id:"currency",g:["#5a3a00","#e0a12e"],isNew:1,n:"Valyuta",d:"Kurs va konvertor"},
{id:"prayer",g:["#0a5f4a","#25b384"],isNew:1,n:"Namoz vaqtlari",d:"Keyingi namozgacha"},
{id:"news",g:["#a0103a","#ff5a6e"],isNew:1,n:"Yangiliklar",d:"Kun.uz sarlavhalari"},
{id:"account",g:["#6a2bd6","#c46bff"],isNew:1,n:"Bonus va reyting",d:"Ball, do'stlar, dayjest"},
{id:"help",g:["#33415c","#7d8fb3"],n:"Yordam",d:"Savollar, adminga yozish"},
{id:"luck",g:["#c3123f","#ff9a1f"],isNew:1,n:"Omad o'yinlari",d:"Dart, zar, slot va boshqalar"},
{id:"kquiz",g:["#7a0a1a","#ffb21c"],isNew:1,n:"Kino viktorina",d:"Tavsifdan kinoni toping"},
{id:"ads",g:["#1a1f5c","#5a6cff"],wide:1,n:"Reklama",d:"Saytda reklama joylash"}];
const PROMOS=[
{id:"store",g:["#0b1640","#2a3cff"],n:"Store",d:"Smartfon, quloqchin, soat, powerbank va boshqalar",tag:"Birinchi 100 ta tovar o'z narxida"},
{id:"perfume",g:["#3a1a0c","#b8692e"],n:"Atirlar",d:"Asl parfyumlar: erkaklar, ayollar va uniseks",tag:"100% original"},
{id:"donate",g:["#0d0b2a","#3b1d6e"],gold:1,n:"Donat",d:"Loyihani qo'llab-quvvatlang"}];
const FOOD_TILE={id:"food",g:["#9be000","#e3ff6b"],ink:"#132000",n:"Taom yetkazish",d:"Parkent restoranlaridan uyingizgacha"};
const ALL_SECTIONS=()=>[FOOD_TILE,...PROMOS,...SECTIONS];

/* ================= KINOLAR (namuna katalog) ================= */
const GENRES={drama:"Drama",comedy:"Komediya",action:"Jangari",scifi:"Fantastika",anim:"Multfilm",thriller:"Triller",family:"Oilaviy"};
const MOODS=["Kulgim keladi","Hayajon kerak","O'ylantirsin","Oila bilan"];
const FILMS=[
{code:1001,t:"Interstellar",y:2014,m:169,r:8.7,g:["scifi","drama"],c:["#1b2a4a","#5b7bb5"],mood:2,d:"Olimlar insoniyat uchun yangi uy izlab, qurt teshigi orqali uzoq galaktikaga yo'l oladi."},
{code:1002,t:"Inception",y:2010,m:148,r:8.8,g:["scifi","action","thriller"],c:["#2b2b2b","#b08b4f"],mood:1,d:"Tushlar ichiga kirib g'oya o'g'irlovchi jamoa eng qiyin vazifani oladi."},
{code:1003,t:"Coco",y:2017,m:105,r:8.4,g:["anim","family"],c:["#7a1f5c","#f29f3a"],mood:3,d:"Musiqani sevgan bola ajdodlar dunyosiga tushib qoladi."},
{code:1004,t:"1+1 (Intouchables)",y:2011,m:112,r:8.5,g:["comedy","drama"],c:["#3d3d6b","#e2b45a"],mood:0,d:"Boy aristokrat va uning kutilmagan yordamchisi o'rtasidagi samimiy do'stlik."},
{code:1005,t:"Mad Max: Fury Road",y:2015,m:120,r:8.1,g:["action"],c:["#8a3b12","#f0a33a"],mood:1,d:"Cho'l bo'ylab tinimsiz quvg'in: ozodlik uchun so'nggi yo'l."},
{code:1006,t:"Parasite",y:2019,m:132,r:8.5,g:["thriller","drama"],c:["#1f3b2f","#8fb39a"],mood:2,d:"Kambag'al oila boy xonadonga birin-ketin ishga kiradi."},
{code:1007,t:"Paddington 2",y:2017,m:103,r:7.8,g:["comedy","family"],c:["#264d8c","#d9443a"],mood:3,d:"Odobli ayiqcha o'g'irlangan kitobni topib, nomini oqlamoqchi."},
{code:1008,t:"Dune: Part Two",y:2024,m:166,r:8.5,g:["scifi","action"],c:["#6b4a22","#e3b97a"],mood:1,d:"Pol Atreydes cho'l xalqi bilan birlashib, taqdir yo'liga chiqadi."},
{code:1009,t:"Spirited Away",y:2001,m:125,r:8.6,g:["anim","family"],c:["#2d5d6b","#e88a6a"],mood:3,d:"Qizcha ruhlar hammomida ishlab, ota-onasini qutqarishga urinadi."},
{code:1010,t:"Knives Out",y:2019,m:130,r:7.9,g:["comedy","thriller"],c:["#4a2a1e","#c98a5a"],mood:0,d:"Yozuvchining sirli o'limi va har biri gumondor bo'lgan oila."},
{code:1011,t:"Forrest Gump",y:1994,m:142,r:8.8,g:["drama","comedy"],c:["#3c6e8f","#d8c9a3"],mood:2,d:"Sodda yigit tarixning katta voqealari ichidan o'tadi."},
{code:1012,t:"Top Gun: Maverick",y:2022,m:131,r:8.2,g:["action","drama"],c:["#1e3550","#e07b39"],mood:1,d:"Tajribali uchuvchi yosh jamoani xavfli missiyaga tayyorlaydi."},
{code:1013,t:"The Lion King",y:1994,m:88,r:8.5,g:["anim","family","drama"],c:["#8a4a10","#f2c14e"],mood:3,d:"Yosh sher bolasi taxtga qaytish uchun o'z qo'rquvini yengadi."},
{code:1014,t:"Home Alone",y:1990,m:103,r:7.7,g:["comedy","family"],c:["#7a1010","#2f7a3a"],mood:0,d:"Uyda yolg'iz qolgan bola o'g'rilarga qarshi kulgili tuzoqlar quradi."},
{code:1015,t:"The Shawshank Redemption",y:1994,m:142,r:9.3,g:["drama"],c:["#2a3340","#8a9bb0"],mood:2,d:"Nohaq qamalgan bankir umidni yo'qotmay, yillar davomida o'z yo'lini topadi."},
{code:1016,t:"Spider-Man: Into the Spider-Verse",y:2018,m:117,r:8.4,g:["anim","action"],c:["#1a0a3a","#e6223e"],mood:1,d:"O'smir bola turli olamlardan kelgan qahramonlar bilan uchrashadi."},
{code:1017,t:"O'rgimchak odam: Yangi kun",y:2026,m:null,r:null,g:["action","scifi"],c:["#7a0a1a","#2a3cff"],mood:1,now:1,d:"Tom Holland bosh rolda. 2026-yilning eng kassabop filmi: jahon prokatida 2,3 milliard dollardan oshdi."},
{code:1018,t:"Odisseya",y:2026,m:null,r:null,g:["action","drama"],c:["#0d2a5c","#c98a3c"],mood:2,now:1,d:"Kristofer Nolanning filmi: Gomerning qadimiy dostoni asosida, Odissey Troya urushidan keyin uyiga qaytish yo'lida."},
{code:1019,t:"O'yinchoqlar tarixi 5",y:2026,m:null,r:null,g:["anim","family","comedy"],c:["#2f8cff","#ffc542"],mood:3,now:1,d:"Pixar studiyasining sevimli o'yinchoqlari yangi sarguzashtda."},
{code:1020,t:"Maykl",y:2026,m:null,r:null,g:["drama"],c:["#1a1a1a","#c3123f"],mood:2,now:1,d:"Maykl Jeksonning hayoti va ijodi haqidagi biografik film."},
{code:1021,t:"Zootopiya 2",y:2025,m:null,r:null,g:["anim","family","comedy"],c:["#0a7c5c","#ff9a1f"],mood:0,now:1,d:"Disney animatsiyasi: Judi Hopps va Nik Uayld yana birga yangi ishni ochishadi."},
{code:1022,t:"Avatar: Olov va kul",y:2025,m:null,r:null,g:["scifi","action"],c:["#3a0a0a","#ff5a1f"],mood:1,now:1,d:"Jeyms Kemeronning \"Avatar\" sagasining uchinchi qismi: Pandora sayyorasida yangi xalq va yangi to'qnashuv."},
{code:1023,src:{id:"TheGeneral1926",file:"The_General_1926_720p_512kb.mp4",size:"419 MB"},t:"General (The General)",en:"The General",y:1926,m:78,r:8.1,g:["comedy","action"],c:["#2a2a2a","#8a8a8a"],mood:0,pd:1,d:"Baster Kitonning ovozsiz komediyasi: mashinist o'g'irlangan parovozini va sevgilisini qutqarib qoladi. Ommaviy mulk, bepul."},
{code:1024,src:{id:"sherlock-jr_202504",file:"sherlock-jr.mp4",size:"149 MB"},t:"Sherlok kichik (Sherlock Jr.)",en:"Sherlock Jr.",y:1924,m:45,r:8.2,g:["comedy"],c:["#3a3020","#a89060"],mood:0,pd:1,d:"Kinomexanik tushida ekrandagi filmga kirib, buyuk detektivga aylanadi. Baster Kiton. Ommaviy mulk, bepul."},
{code:1025,src:{id:"safety-last-1923_202610",file:"Safety Last! (1923).mp4",size:"447 MB"},t:"Avval xavfsizlik! (Safety Last!)",en:"Safety Last!",y:1923,m:73,r:8.1,g:["comedy","thriller"],c:["#202830","#8a9aa8"],mood:0,pd:1,d:"Harold Lloyd osmono'par bino devoriga tirmashib chiqadi: kino tarixidagi mashhur soat sahnasi. Ommaviy mulk, bepul."},
{code:1026,src:{id:"nosferatu-1922_202504",file:"Nosferatu (1922).mp4",size:"493 MB"},t:"Nosferatu",en:"Nosferatu",y:1922,m:94,r:7.8,g:["thriller"],c:["#0a0a0a","#4a3a5a"],mood:2,pd:1,d:"F. V. Murnauning qo'rqinchli ovozsiz klassikasi, ekspressionizm durdonasi. Ommaviy mulk, bepul."},
{code:1033,src:{id:"ThePhantomoftheOpera",file:"Phantom_of_the_Opera_512kb.mp4",size:"442 MB"},t:"Opera arvohi (The Phantom of the Opera)",en:"The Phantom of the Opera",y:1925,m:106,r:7.6,g:["thriller","drama"],c:["#140a0a","#7a2a2a"],mood:2,pd:1,d:"Parij operasi yerto'lasida yashovchi niqobli arvoh yosh qo'shiqchiga oshiq bo'ladi. Lon Cheyni. Ommaviy mulk, bepul."},
{code:1034,src:{id:"BattleshipPotemkin",file:"Battleship_Potemkin_512kb.mp4",size:"303 MB"},t:"Bronenosets Potyomkin",en:"Battleship Potemkin",y:1925,m:73,r:7.9,g:["drama"],c:["#1a1a1a","#6a6a6a"],mood:2,pd:1,d:"1905-yil: harbiy kema matroslari qo'zg'olon ko'taradi. Sergey Eyzenshteyn, kino tarixidagi eng mashhur filmlardan biri. Ommaviy mulk, bepul."},
{code:1035,src:{id:"lost_world",file:"lost_world_512kb.mp4",size:"283 MB"},t:"Yo'qolgan dunyo (The Lost World)",en:"The Lost World",y:1925,m:68,r:6.6,g:["action","scifi"],c:["#0f2a14","#5a8a3a"],mood:1,pd:1,d:"Professor Chellenjer Amazonda hali ham dinozavrlar yashaydigan platoni topadi. Konan Doyl asari asosida. Ommaviy mulk, bepul."},
{code:1036,src:{id:"steamboat_bill_ipod",file:"steamboat_bill_512kb.mp4",size:"279 MB"},t:"Paroxod Bill kichik (Steamboat Bill, Jr.)",en:"Steamboat Bill, Jr.",y:1928,m:69,r:7.9,g:["comedy","action"],c:["#2a2620","#9a8a6a"],mood:0,pd:1,d:"Baster Kiton otasining eski paroxodida ishlaydi; finaldagi bo'ron sahnasi hanuzgacha hayratlanarli. Ommaviy mulk, bepul."},
{code:1037,src:{id:"The_Hunchback_of_Notre_Dame",file:"The_Hunchback_of_Notre_Dame_512kb.mp4",size:"419 MB"},t:"Notr-Dam bukrisi",en:"The Hunchback of Notre Dame",y:1923,m:101,r:7.0,g:["drama"],c:["#201810","#8a6a40"],mood:2,pd:1,d:"Viktor Gyugo romani: qo'ng'iroqchi Kvazimodo go'zal Esmeraldani himoya qiladi. Lon Cheyni. Ommaviy mulk, bepul."},
{code:1038,src:{id:"dr.-jekyll-and-mr.-hyde-1920_202504",file:"Dr. Jekyll and Mr. Hyde (1920).mp4",size:"487 MB"},t:"Doktor Jekil va mister Xayd",en:"Dr. Jekyll and Mr. Hyde",y:1920,m:82,r:6.9,g:["thriller","drama"],c:["#100c18","#5a3a7a"],mood:2,pd:1,d:"Olim tajriba natijasida qo'rqinchli Xaydga aylana boshlaydi. Jon Barrimor. Ommaviy mulk, bepul."},
{code:1039,src:{id:"TheGolem_893",file:"TheGolem_512kb.mp4",size:"421 MB"},t:"Golem",en:"The Golem",y:1920,m:101,r:7.2,g:["thriller","scifi"],c:["#1a140a","#7a6a3a"],mood:2,pd:1,d:"XVI asr Pragasida ravvin loydan tirik devni yaratadi. Nemis ekspressionizmi klassikasi. Ommaviy mulk, bepul."},
{code:1040,src:{id:"the-great-train-robbery-1903-directed-by-edwin-s.-porter",file:"The Great Train Robbery (1903) Directed by Edwin S. Porter.mp4",size:"77 MB"},t:"Poyezdni katta talash",en:"The Great Train Robbery",y:1903,m:13,r:7.3,g:["action"],c:["#201a14","#8a7a5a"],mood:1,pd:1,d:"Birinchi vestern: qaroqchilar poyezdni talaydi, ularni ta'qib boshlanadi. 13 daqiqalik tarixiy film. Ommaviy mulk, bepul."},
{code:1027,t:"Cho'qintirgan ota",y:1972,m:175,r:9.2,g:["drama","thriller"],c:["#1a0a0a","#8a6a3a"],mood:2,d:"Korleone oilasi boshlig'i saltanatini kenja o'g'li Maykl qo'liga topshiradi. Frensis Ford Koppola."},
{code:1028,t:"Qora ritsar",y:2008,m:152,r:9.0,g:["action","thriller"],c:["#0a0a14","#3a4a6a"],mood:1,d:"Betmen Gotem shahrini xaosga botirmoqchi bo'lgan Joker bilan to'qnashadi. Kristofer Nolan."},
{code:1029,t:"Shindler ro'yxati",y:1993,m:195,r:9.0,g:["drama"],c:["#1a1a1a","#7a7a7a"],mood:2,d:"Ikkinchi jahon urushida minglab odamni o'limdan qutqargan sanoatchining haqiqiy hikoyasi. Stiven Spilberg."},
{code:1030,t:"Uzuklar hukmdori: Qirolning qaytishi",y:2003,m:201,r:9.0,g:["action","drama"],c:["#3a2a0a","#c98a3c"],mood:1,d:"Frodo Qudrat uzugini yo'q qilish uchun Hukm tog'iga yetib boradi. Piter Jekson trilogiyasining yakuni."},
{code:1031,t:"Yashil mil",y:1999,m:189,r:8.6,g:["drama"],c:["#0a2a1a","#3a8a5a"],mood:2,d:"Qamoqxona nazoratchisi g'ayrioddiy qobiliyatli mahbus bilan tanishadi. Stiven King romani asosida."},
{code:1032,t:"Gladiator",y:2000,m:155,r:8.5,g:["action","drama"],c:["#3a1a0a","#c96a3c"],mood:1,d:"Xiyonat qurboni bo'lgan Rim sarkardasi gladiatorga aylanib, qasos olishga ahd qiladi. Ridli Skott."}];

/* ================= DO'KON (namuna mahsulotlar) ================= */
/* Narxlar: Texnomart va Uzum Market, Toshkent, 2026-yil dekabr. est:1 — taxminiy narx (do'konda tekshiring). */
const PRODUCTS=[
{id:"p1",cat:"phone",n:"Apple iPhone 17, 8/256 GB",s:"6.3\" 120 Hz, A19, ikkita 48 MP kamera",p:14599000,c:"#2f8cff",ic:"store"},
{id:"p2",cat:"phone",n:"Apple iPhone 17 Pro, 12/256 GB",s:"A19 Pro, uchta 48 MP kamera",p:17999000,c:"#ff7a1f",ic:"store"},
{id:"p3",cat:"phone",n:"Apple iPhone Air, 12/256 GB",s:"Eng yupqa iPhone, A19 Pro",p:14799000,c:"#5ad1ff",ic:"store"},
{id:"p4",cat:"phone",n:"Samsung Galaxy A57",s:"6.7\" AMOLED 120 Hz, Exynos 1680",p:5480000,c:"#5a6cff",ic:"store"},
{id:"p5",cat:"phone",n:"Xiaomi Redmi Note 15, 8/256 GB",s:"6.77\" AMOLED, 108 MP, 6000 mAh",p:3075000,c:"#ff2d75",ic:"store"},
{id:"p6",cat:"audio",n:"Quloqchin Apple AirPods Pro 3",s:"Shovqin pasaytirish, yurak urishi sensori",p:3300000,est:1,c:"#8e3cff",ic:"music"},
{id:"p7",cat:"audio",n:"Quloqchin Xiaomi Redmi Buds 8 Pro",s:"Shovqin pasaytirish, 8.5 soat",p:1100000,est:1,c:"#c516d6",ic:"music"},
{id:"p8",cat:"watch",n:"Smart soat Xiaomi Redmi Watch 3 Active",s:"Qo'ng'iroq qilish, 12 kun batareya",p:990000,c:"#00b86b",ic:"bolt"},
{id:"p9",cat:"power",n:"Powerbank Xiaomi 10000 mAh 33W",s:"O'rnatilgan USB-C kabel",p:350000,est:1,c:"#ff7a1f",ic:"bolt"},
{id:"p10",cat:"acc",n:"Redmi Note 15 uchun g'ilof",s:"5 xil rang",p:49000,c:"#5a6b8c",ic:"store"},
{id:"a1",cat:"perfume",n:"Dior Sauvage EDT, 100 ml",s:"Erkaklar uchun, yangi va ziravorli",p:1890000,est:1,c:"#2a3cff",ic:"perfume"},
{id:"a2",cat:"perfume",n:"Bleu de Chanel EDP, 100 ml",s:"Erkaklar uchun, yog'och va sitrus",p:1750000,est:1,c:"#0b1640",ic:"perfume"},
{id:"a3",cat:"perfume",n:"Chanel Coco Mademoiselle, 100 ml",s:"Ayollar uchun, gulli-sharqona",p:1880000,est:1,c:"#ff3d8b",ic:"perfume"},
{id:"a4",cat:"perfume",n:"Armani Stronger With You, 100 ml",s:"Erkaklar uchun, iliq va shirin",p:1500000,est:1,c:"#8a3b12",ic:"perfume"}];
const PCATS={all:"Hammasi",phone:"Smartfonlar",audio:"Audio",watch:"Soatlar",power:"Powerbank",acc:"Aksessuarlar",perfume:"Atirlar"};

/* ================= TAOM (namuna restoranlar) ================= */
/* Taom rasmlari: Wikimedia Commons (CC BY / CC BY-SA), mualliflar "Rasm mualliflari" oynasida.
   O'z rasmingizni qo'yish uchun menyu qatorining oxiriga havola yozing. Narxlar: Toshkent, 2026-yil dekabr, o'rtacha. */
const WM=f=>"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f)+"?width=480";
const PHOTOS={
  osh:["Plov Tashkent.jpg","Ekrem Canli"],somsa:["Uzbek samsa.jpg","Ekaterina Kvelidze"],manti:["Uzbek Manti (bright).jpg","Ramón (Llanera), Off-shell"],
  lagmon:["Лагман.jpg","Армен Авакян"],shashlik:["Uzbek kebab.jpg","Wiki Loves Folklore 2020"],non:["Uzbek bread (Nonvoy non).jpg","Shvann"],
  shorva:["Uzbek and Tajik Chickpea and Laghman soup.jpg","Wikimedia Commons muallifi"],
  burger:["Cheeseburger With Lettuce, Tomato and Onion free creative commons (4006382370).jpg","D Sharon Pruitt"],
  hotdog:["Hot Dog with Fries (5076896494) (2).jpg","TheCulinaryGeek"],pizza:["Pizza Margherita (14703152728).jpg","jeffreyw"],
  fri:["Papas fritas (plato).jpg","Didym"],lavash:["Шаурма в руке 1.jpg","Varvara Kless-Kaminskaia"]};
const P_=k=>WM(PHOTOS[k][0]);
const RESTS=[
{id:"r1",t:"milliy",n:"Parkent Osh Markazi",s:"Osh, somsa, non · 30–40 daq",c:["#ff7a1f","#ffb21c"],menu:[["Palov (osh)",35000,"🍚",5,48,"1 porsiya · 350 g",P_("osh")],["To'y oshi",40000,"🍚",4.9,21,"1 porsiya, bedana tuxum bilan",P_("osh")],["Tandir somsa",12000,"🥟",4.9,63,"1 dona, go'shtli",P_("somsa")],["Tandir non",6000,"🫓",5,30,"1 dona",P_("non")],["Achchiq-chuchuk",12000,"🥗",0,0,"Salat"],["Ko'k choy",6000,"🍵",0,0,"1 choynak"]]},
{id:"r2",t:"milliy",n:"Lag'mon Uyi",s:"Lag'mon, manti, sho'rva · 25–35 daq",c:["#c3123f","#ff5a2a"],menu:[["Qo'lda tortilgan lag'mon",38000,"🍜",5,27,"1 kosa · 450 g",P_("lagmon")],["Manti",32000,"🥟",4.9,34,"4 dona, qo'y go'shti",P_("manti")],["Nuxat sho'rva",35000,"🍲",4.8,12,"1 kosa",P_("shorva")],["Chuchvara",32000,"🥟",4.7,9,"1 kosa"],["Kompot",8000,"🧃",0,0,"0.5 l"]]},
{id:"r3",t:"milliy",n:"Kabob Bog'i",s:"Shashlik, kabob · 35–45 daq",c:["#8a3b12","#e07b39"],menu:[["Qo'y go'shti shashlik",22000,"🍢",5,41,"1 six",P_("shashlik")],["Jigar kabob",18000,"🍢",4.7,15,"1 six",P_("shashlik")],["Lula kabob",20000,"🍢",4.9,19,"1 six",P_("shashlik")],["Tandir non",6000,"🫓",0,0,"1 dona",P_("non")],["Salat",14000,"🥗",0,0,"Pomidor, bodring"]]},
{id:"r4",t:"fast",n:"Burger va Pitsa",s:"Fast food · 20–30 daq",c:["#2f8cff","#5ad1ff"],menu:[["Gamburger",28000,"🍔",4.8,22,"250 g",P_("burger")],["Chizburger",32000,"🍔",5,31,"300 g",P_("burger")],["Dablchizburger",45000,"🍔",4.9,17,"400 g",P_("burger")],["Mini chiken burger",17000,"🍔",4.6,9,"160 g",P_("burger")],["Pitsa Margarita",75000,"🍕",4.8,14,"30 sm",P_("pizza")],["Pitsa Go'shtli",95000,"🍕",5,11,"30 sm",P_("pizza")],["Kartoshka fri",15000,"🍟",4.7,25,"150 g",P_("fri")],["Limonad",12000,"🥤",0,0,"0.5 l"]]},
{id:"r5",t:"fast",n:"Lavash va Hot-dog",s:"Fast food · 15–25 daq",c:["#ff2d75","#ff9a1f"],menu:[["Lavash katta (mol go'shti)",41000,"🌯",4.9,38,"370 g",P_("lavash")],["Lavash katta (tovuq)",37000,"🌯",4.8,26,"365 g",P_("lavash")],["Lavash mini",26000,"🌯",4.7,19,"195 g",P_("lavash")],["Donar roll",15000,"🌯",4.5,8,"Tortilyada",P_("lavash")],["Hot-dog",18000,"🌭",4.6,14,"Kartoshka fri bilan",P_("hotdog")],["Kola",9000,"🥤",0,0,"0.5 l"]]}];

/* ================= VIKTORINA ================= */
const QUIZ=[
["O'zbekiston poytaxti qaysi shahar?",["Samarqand","Toshkent","Buxoro","Andijon"],1],
["O'zbekiston mustaqilligi qaysi yili e'lon qilingan?",["1989","1990","1991","1993"],2],
["Amir Temur qaysi shaharni o'z davlatining poytaxti qilgan?",["Samarqand","Xiva","Qo'qon","Termiz"],0],
["Yer Quyosh atrofini necha kunda aylanib chiqadi (taxminan)?",["30","180","365","500"],2],
["Suv necha gradusda qaynaydi (dengiz sathida)?",["50 °C","90 °C","100 °C","120 °C"],2],
["\"O'tkan kunlar\" romanining muallifi kim?",["Cho'lpon","Abdulla Qodiriy","Oybek","G'afur G'ulom"],1],
["Eng katta okean qaysi?",["Atlantika","Hind","Shimoliy Muz","Tinch"],3],
["Inson tanasidagi eng katta a'zo qaysi?",["Jigar","Teri","O'pka","Yurak"],1],
["Mirzo Ulug'bek qaysi fan bilan mashhur?",["Astronomiya","Tibbiyot","Musiqa","Me'morchilik"],0],
["Bir yilda nechta oy bor?",["10","11","12","13"],2],
["Kompyuterning \"miyasi\" deb qaysi qism ataladi?",["Monitor","Klaviatura","Protsessor","Sichqoncha"],2],
["Alisher Navoiy qaysi asrda yashagan?",["XII","XV","XVIII","XX"],1],
["Qaysi sayyora \"qizil sayyora\" deb ataladi?",["Venera","Yupiter","Mars","Saturn"],2],
["Ibn Sino qaysi soha bilan dunyoga mashhur?",["Tibbiyot","Dengizchilik","Rassomlik","Sport"],0],
["Kamalakda nechta rang bor?",["5","6","7","8"],2]];

/* ================= HAYDOVCHILIK (mashq savollari) ================= */
const DRIVE=[
["Svetoforning qizil chirog'i nimani bildiradi?",["Harakatlanish mumkin","To'xtash shart","Tezlikni oshirish","Faqat o'ngga burilish"],1],
["Piyodalar o'tish joyiga yaqinlashganda haydovchi nima qilishi kerak?",["Signal chalib o'tib ketish","Piyodalarga yo'l berish","Tezlikni oshirish","Chap qatorga o'tish"],1],
["Xavfsizlik kamarini kim taqishi kerak?",["Faqat haydovchi","Faqat old o'rindiqdagi yo'lovchi","Haydovchi va barcha yo'lovchilar","Hech kim, shahar ichida"],2],
["Sariq chiroq miltillab tursa, bu nimani anglatadi?",["Chorrahada svetofor boshqaruvi yo'q, ehtiyot bo'ling","Darhol to'xtang","Yo'l yopiq","Faqat jamoat transporti o'tadi"],0],
["Haydash paytida telefonda gaplashish uchun nima qilish kerak?",["Telefonni qo'lda ushlash","Faqat qo'l tegmaydigan moslamadan foydalanish","Tezlikni oshirish","Ikkala qo'l bilan rulni qo'yib yuborish"],1],
["Spirtli ichimlik ichgan holda mashina haydash mumkinmi?",["Ha, oz miqdorda","Faqat kechasi","Yo'q, taqiqlanadi","Faqat qishloqda"],2],
["Tez yordam mashinasi chiroq va sirena bilan kelsa, nima qilasiz?",["Unga yo'l beraman","Tezlikni oshiraman","Oldini to'saman","E'tibor bermayman"],0],
["Burilishdan oldin nima qilish shart?",["Signal chalish","Burilish chirog'ini yoqish","Fara chiroqlarini o'chirish","Tezlikni keskin oshirish"],1],
["Yomg'irda tormoz yo'li qanday o'zgaradi?",["Qisqaradi","O'zgarmaydi","Uzayadi","Yo'qoladi"],2],
["\"To'xtash taqiqlangan\" belgisi bo'lgan joyda nima qilish mumkin emas?",["Harakatlanish","Mashinani to'xtatib qo'yish","Burilish","Chiroq yoqish"],1]];

/* ================= RETSEPTLAR ================= */
const RECIPES=[
{n:"Palov (osh)",t:"2 soat · 6 kishilik",c:["#ff7a1f","#ffb21c"],ing:["Guruch: 1 kg","Qo'y go'shti: 800 g","Sabzi: 1 kg","Piyoz: 2 dona","O'simlik yog'i: 200 ml","Sarimsoq: 2 bosh","Zira, tuz: ta'bga ko'ra"],st:["Guruchni yuvib, iliq suvda 1 soat ivitib qo'ying.","Qozonda yog'ni qizdirib, go'shtni qizartirib qovuring.","Piyozni qo'shing, keyin somoncha to'g'ralgan sabzini soling.","Tuz, zira qo'shib, suv quying va 30–40 daqiqa qaynating (zirvak).","Guruchni tekis soling, suvni guruchdan 1–2 sm yuqori qiling.","Suv singgach, sarimsoqni botirib, qopqog'ini yopib, past olovda 25–30 daqiqa dimlang."]},
{n:"Lag'mon",t:"1.5 soat · 4 kishilik",c:["#c3123f","#ff5a2a"],ing:["Un: 500 g","Mol go'shti: 500 g","Bulg'or qalampiri: 2 dona","Pomidor: 3 dona","Piyoz, sarimsoq","Turp yoki karam: 200 g","Tuz, ziravorlar"],st:["Undan qattiq xamir qorib, 30 daqiqa dam bering.","Go'shtni mayda to'g'rab, qovuring; sabzavotlarni ketma-ket qo'shing.","Pomidor va ziravorlarni solib, ozroq suv bilan 20 daqiqa dimlang (vaja).","Xamirni ingichka cho'zib, sho'r suvda qaynatib oling.","Ugrani likopchaga solib, ustidan vajani quying."]},
{n:"Manti",t:"1.5 soat · 5 kishilik",c:["#8a3b12","#e07b39"],ing:["Un: 600 g","Qo'y go'shti: 700 g","Piyoz: 700 g","Dumba yog'i: 150 g","Tuz, murch, zira"],st:["Xamir qorib, 20 daqiqa dam bering.","Go'sht, piyoz va dumbani mayda to'g'rab, ziravor bilan aralashtiring.","Xamirni yupqa yoyib, kvadratlarga kesing va qiymani soling.","Chetlarini yopishtirib, mantiqasqonga yog'langan holda tering.","Qaynoq suv ustida 40–45 daqiqa bug'da pishiring."]},
{n:"Mastava",t:"1 soat · 4 kishilik",c:["#7fd400","#2f8a3a"],ing:["Mol go'shti: 300 g","Guruch: 150 g","Kartoshka: 2 dona","Sabzi, piyoz, pomidor","Qatiq va ko'katlar"],st:["Go'shtni kichik bo'laklab qovuring.","Piyoz, sabzi va pomidorni qo'shib, 5 daqiqa qovuring.","Suv quyib qaynating, kartoshka va yuvilgan guruchni soling.","Guruch pishguncha 25–30 daqiqa qaynating.","Qatiq va ko'katlar bilan torting."]},
{n:"Tandir somsa (uy pechida)",t:"2 soat · 15 dona",c:["#ffb21c","#c96a3c"],ing:["Qatlamli xamir: 1 kg","Qo'y go'shti: 600 g","Piyoz: 500 g","Tuz, zira, murch","Tuxum sarig'i, kunjut"],st:["Go'sht va piyozni mayda to'g'rab, ziravor bilan aralashtiring.","Xamirni kvadratlarga bo'ling, qiymani solib, uchburchak qilib yopishtiring.","Ustiga tuxum sarig'i surtib, kunjut seping.","220 °C pechda 30–35 daqiqa, qizarguncha pishiring."]},
{n:"Chuchvara",t:"1.5 soat · 4 kishilik",c:["#5a6cff","#8e3cff"],ing:["Un: 400 g","Qiyma: 400 g","Piyoz: 2 dona","Tuz, murch","Qatiq yoki sho'rva"],st:["Xamir qorib, dam bering.","Qiymaga mayda piyoz va ziravor qo'shing.","Xamirni yupqa yoyib, kichik kvadratlar kesing va qiymani o'rang.","Qaynoq sho'r suvda 7–8 daqiqa pishiring.","Qatiq yoki sho'rva bilan torting."]}];

/* ================= HIKOYALAR (Zakirovs uchun yozilgan) ================= */
const STORIES=[
{n:"Tog' etagidagi chiroq",t:"3 daqiqa · mehr haqida",c:["#2d5d6b","#5ad1ff"],x:"Parkent tog'larining etagida bir qariya yashardi. Har kecha u derazasiga kichik chiroq qo'yib qo'yardi.\n\nQo'shni bolalar so'rardi: \"Bobo, nega chiroq yoqasiz? Bu yerdan hech kim o'tmaydi-ku.\"\n\nQariya kulimsirab javob berardi: \"Bir kun kimdir adashib qolsa, shu chiroqni ko'rib yo'lini topadi.\"\n\nYillar o'tdi. Bir qishki bo'ronli kechada tog'dan tushayotgan yosh cho'pon yo'lini yo'qotdi. Qor ko'zini ochirmasdi. Birdan uzoqda miltillagan kichik nurni ko'rdi va shu tomon yurdi.\n\nEshikni qariya ochdi. Cho'pon qaltirab ichkari kirdi va bildi: bu o'sha bolalikda kulib yurgan savoli edi.\n\nErtasiga u ham o'z uyining derazasiga chiroq qo'ydi."},
{n:"Eski soat sirlari",t:"4 daqiqa · sirli",c:["#3a1a0c","#b8692e"],x:"Buvisidan qolgan eski devor soati yarim tunda to'xtab qoldi. Jasur uni tuzatmoqchi bo'lib, orqa qopqog'ini ochdi.\n\nIchida mayda harflar bilan yozilgan qog'oz bor edi: \"Soat to'xtasa, bog'dagi o'rik tagiga qara.\"\n\nErtalab Jasur bog'ga chiqib, o'rik tagini kovladi. Kichik temir quti chiqdi. Ichida bir dasta eski xatlar va bitta rasm bor edi: yosh buvisi va bobosi, ikkalasi ham kulib turibdi.\n\nXatlarning oxirgisida shunday yozilgandi: \"Bu qutini topgan nevaramga: eng katta boylik vaqt emas, uni kim bilan o'tkazishing.\"\n\nJasur o'sha kuni telefonini chetga qo'yib, buvisinikiga choy ichgani bordi."},
{n:"Robot va qaldirg'och",t:"3 daqiqa · bolalar uchun",c:["#8e3cff","#d784ff"],x:"Shahar chetidagi zavodda kichik robot ishlardi. Uning vazifasi qutilarni bir joydan boshqa joyga tashish edi.\n\nBir kuni derazadan qanoti shikastlangan qaldirg'och uchib kirdi. Robot nima qilishni bilmadi: uning dasturida qushlar yo'q edi.\n\nU qushni ehtiyotkorlik bilan bo'sh qutiga soldi va har kuni unga suv olib keldi. Qaldirg'och esa robotga sayrab berardi.\n\nBir oydan so'ng qush tuzaldi va osmonga uchdi. Robot uzoq vaqt derazaga qarab turdi.\n\nBahorda qaldirg'och qaytib keldi, ortidan yana o'nlab qushlar. Ular zavod tomida uya qurishdi. Robot esa endi har kuni ertalab ularning qo'shig'i bilan ishni boshlardi."},
{n:"Bunker 7",t:"5 daqiqa · qo'rqinchli",c:["#2d3a12","#8bb31f"],x:"Radio uch kundan beri faqat shovqin chiqarardi. Bunker 7 da olti kishi qolgan edi.\n\nTo'rtinchi kuni kechasi eshikni kimdir taqillatdi. Uch marta, keyin ikki marta. Bu ularning maxfiy belgisi edi, lekin hammalari ichkarida edi.\n\n\"Ochmaymiz,\" dedi muhandis. Taqillatish to'xtadi.\n\nErtalab periskopdan qarashganda, eshik oldida qor ustida bitta iz ham yo'q edi. Faqat kichik qog'oz qolgan: \"Radio to'lqini 104.7. Siz yolg'iz emassiz.\"\n\nUlar radioni sozlashdi. Shovqin orasidan bolaning ovozi eshitildi: \"Agar eshitayotgan bo'lsangiz, tog' tomonga yuring. Bu yerda quyosh chiqdi.\"\n\nOlti kishi bir-biriga qarashdi. Birinchi bo'lib eng yoshi rukzakni oldi."}];

/* ================= KITOBLAR ================= */
const BOOKS=[
{n:"O'tkan kunlar",a:"Abdulla Qodiriy",y:1926,read:"https://wikisource.org/wiki/O%27tkan_kunlar",c:["#3a1a0c","#b8692e"],d:"O'zbek adabiyotidagi birinchi roman. Otabek va Kumushning muhabbati XIX asr Turkiston voqealari fonida."},
{n:"Mehrobdan chayon",a:"Abdulla Qodiriy",y:1929,c:["#5a1a2a","#c3123f"],d:"Qo'qon xonligi davri, saroy fitnalari va Anvar bilan Raʼnoning taqdiri."},
{n:"Kecha va kunduz",a:"Cho'lpon",y:1936,c:["#1b2a4a","#5b7bb5"],d:"Zebining fojiali hayoti orqali jamiyatdagi adolatsizlik haqida."},
{n:"Shum bola",a:"G'afur G'ulom",y:1936,c:["#ff7a1f","#ffb21c"],d:"Sho'x bolaning sarguzashtlari: kulgili va ibratli qissa."},
{n:"Bolalik",a:"Oybek",y:1963,c:["#2f8a3a","#7fd400"],d:"Muallifning bolalik xotiralari asosidagi samimiy qissa."},
{n:"Sariq devni minib",a:"Xudoyberdi To'xtaboyev",y:1968,c:["#c516d6","#ff5a2a"],d:"Hoshimjonning sehrli qalpoqcha bilan boshidan kechirgan kulgili sarguzashtlari."},
{n:"Dunyoning ishlari",a:"O'tkir Hoshimov",y:1982,c:["#2d5d6b","#5ad1ff"],d:"Ona haqidagi ta'sirli hikoyalar to'plami."},
{n:"Ufq",a:"Said Ahmad",y:1964,c:["#5a6cff","#8e3cff"],d:"Qishloq hayoti, mehnat va urush yillari haqida trilogiya."},
{n:"Boburnoma",a:"Zahiriddin Muhammad Bobur",y:1530,c:["#2d3a12","#8bb31f"],d:"Boburning o'z hayoti, Movarounnahr, Afg'oniston va Hindiston haqidagi xotiralari. Jahon memuar adabiyotining durdonasi."},
{n:"Xamsa",a:"Alisher Navoiy",y:1485,c:["#0b1640","#2a3cff"],d:"Besh dostondan iborat buyuk asar: Hayrat ul-abror, Farhod va Shirin, Layli va Majnun, Sab'ai sayyor, Saddi Iskandariy."},
{n:"Ikki eshik orasi",a:"O'tkir Hoshimov",y:1986,c:["#5a1a2a","#ff7a1f"],d:"Urush va undan keyingi yillar, bir necha avlod taqdiri haqidagi roman."},
{n:"Alkimyogar",w:1,a:"Paulo Koelo",y:1988,c:["#c98a12","#ffe08a"],d:"Cho'pon bola Santyago o'z orzusi ortidan Misr ehromlari tomon yo'lga chiqadi."},
{n:"Atom odatlar",w:1,a:"Jeyms Klir",y:2018,c:["#00b86b","#3ef0a0"],d:"Kichik odatlar orqali katta natijaga erishish haqida mashhur kitob."},
{n:"Jinoyat va jazo",w:1,a:"Fyodor Dostoyevskiy",y:1866,c:["#2a1a1a","#8a3a3a"],d:"Kambag'al talaba Raskolnikov jinoyat qiladi va vijdon azobida qoladi."},
{n:"Urush va tinchlik",w:1,a:"Lev Tolstoy",y:1869,c:["#1a2a3a","#5a7a9a"],d:"Napoleon urushlari davridagi rus jamiyati, bir necha oila taqdiri."},
{n:"1984",w:1,a:"Jorj Oruell",y:1949,c:["#1a1a1a","#c3123f"],d:"\"Katta og'a\" hamma narsani kuzatib turadigan totalitar davlat haqidagi distopiya."},
{n:"Kichkina shahzoda",w:1,a:"Antuan de Sent-Ekzyuperi",y:1943,c:["#0d2a5c","#ffc542"],d:"Kichik sayyoradan kelgan shahzodaning do'stlik va mehr haqidagi ertagi."},
{n:"Yuz yillik yolg'izlik",w:1,a:"Gabriel Garsia Markes",y:1967,c:["#2a3a0a","#c9a03c"],d:"Buendia oilasining yetti avlodi va Makondo shahrining sehrli tarixi."},
{n:"Don Kixot",w:1,a:"Migel de Servantes",y:1605,c:["#5a3a0a","#d9b46a"],d:"Ritsarlik kitoblariga berilib ketgan hidalgo va uning sodiq yo'ldoshi Sancho Pansa sarguzashtlari."},
{n:"Usta va Margarita",w:1,a:"Mixail Bulgakov",y:1967,c:["#1a0a2a","#8e3cff"],d:"Moskvaga kelgan sirli Voland va sevgisi uchun hamma narsaga tayyor Margarita."},
{n:"Martin Iden",w:1,a:"Jek London",y:1909,c:["#0a2a3a","#3a8aaa"],d:"Oddiy dengizchi yigitning mashhur yozuvchi bo'lish yo'lidagi kurashi."},
{n:"Uloqda",a:"Abdulla Qodiriy",y:1915,c:["#4a2a0a","#d98a2e"],d:"Bola ko'zi bilan ko'rilgan uloq tomoshasi: o'zbek adabiyotidagi ilk hikoyalardan biri."},
{n:"Jinlar bazmi",a:"Abdulla Qodiriy",y:1921,c:["#1a1030","#7a4ad9"],d:"Xurofot va jinlarga ishonch ustidan kulgan hajviy hikoya."},
{n:"Padarkush",a:"Mahmudxo'ja Behbudiy",y:1913,c:["#2a0a0a","#a8323a"],d:"Birinchi o'zbek dramasi: ilmsizlik va tarbiyasizlik oqibatlari haqida."},
{n:"Kapitan qizi",w:1,a:"Aleksandr Pushkin",y:1836,c:["#14182e", "#5a6aa8"],d:"Yosh ofitser Pyotr Grinyov Pugachyov qo'zg'oloni girdobida sevgi va sharafini saqlashga urinadi."},
{n:"Zamonamiz qahramoni",w:1,a:"Mixail Lermontov",y:1840,c:["#0f1f2a", "#3a7a9a"],d:"Kavkazdagi ofitser Pechorinning taqdiri: zerikish, sarguzasht va o'z-o'zini anglash haqida."},
{n:"O'lik jonlar",w:1,a:"Nikolay Gogol",y:1842,c:["#1a1a10", "#7a7a3a"],d:"Chichikov o'lgan dehqonlarni 'sotib olib' boyimoqchi bo'ladi: pomeshchiklar ustidan o'tkir kulgi."},
{n:"Otalar va bolalar",w:1,a:"Ivan Turgenev",y:1862,c:["#0f2618", "#4a8a5a"],d:"Nigilist Bazarov va eski avlod o'rtasidagi tortishuv: avlodlar to'qnashuvi haqidagi klassik roman."},
{n:"Revizor",w:1,a:"Nikolay Gogol",y:1836,c:["#2a0f1a", "#b03a5a"],d:"Kichik shahar amaldorlari oddiy bir yigitni taftishchi deb o'ylab, unga yaltoqlanadi. Mashhur komediya."},
{n:"Telba",w:1,a:"Fyodor Dostoyevskiy",y:1869,c:["#1a1214", "#8a4a4a"],d:"Sodda va pokiza knyaz Mishkin Peterburg jamiyatiga tushadi: 'mutlaqo yaxshi inson' haqida roman."},
{n:"Tom Soyerning sarguzashtlari",w:1,a:"Mark Tven",y:1876,c:["#2a1a05", "#c8861e"],d:"Missisipi bo'yidagi sho'x bola Tom Soyer va do'sti Hekning qiziqarli sarguzashtlari."}];

/* ================= MUSIQA ================= */
const MUSIC=[
{n:"Quvnoq kayfiyat",q:"o'zbek quvnoq qo'shiqlar",c:["#ff7a1f","#ffb21c"]},
{n:"Romantik",q:"o'zbek romantik qo'shiqlar",c:["#ff3d8b","#c516d6"]},
{n:"Xalq qo'shiqlari",q:"o'zbek xalq qo'shiqlari",c:["#2f8a3a","#7fd400"]},
{n:"Maqom va mumtoz",q:"shashmaqom",c:["#3a1a0c","#b8692e"]},
{n:"Sport uchun",q:"workout music",c:["#c3123f","#ff5a2a"]},
{n:"Tinchlantiruvchi",q:"relaxing music",c:["#1b2a4a","#5b7bb5"]},
{n:"Sherali Jo'rayev",q:"Sherali Jo'rayev qo'shiqlari",c:["#3a1a0c","#c98a3c"]},
{n:"Yulduz Usmonova",q:"Yulduz Usmonova qo'shiqlari",c:["#8e3cff","#ff3d8b"]},
{n:"Shahzoda",q:"Shahzoda qo'shiqlari",c:["#c516d6","#ff9ac1"]},
{n:"Ozodbek Nazarbekov",q:"Ozodbek Nazarbekov qo'shiqlari",c:["#0a5c3a","#15c9a4"]},
{n:"Jaloliddin Ahmadov",q:"Jaloliddin Ahmadov qo'shiqlari",c:["#0b1640","#5a6cff"]},
{n:"Lola Yo'ldosheva",q:"Lola Yo'ldosheva qo'shiqlari",c:["#ff7a1f","#ffc542"]}];

/* ================= HUJJATLAR ================= */
const DOCS=[
{id:"leave",n:"Ta'til so'rab ariza",f:[["org","Tashkilot nomi"],["boss","Rahbar F.I.Sh."],["name","Sizning F.I.Sh."],["pos","Lavozimingiz"],["from","Ta'til boshlanishi"],["days","Necha kun"]],
 tpl:v=>`${v.org} rahbari\n${v.boss}ga\n${v.pos} ${v.name}dan\n\n\t\t\tA R I Z A\n\nMenga ${v.from} sanadan boshlab ${v.days} kunlik navbatdagi mehnat ta'tilini berishingizni so'rayman.\n\n\nSana: ${TODAY()}\t\t\tImzo: ____________`},
{id:"job",n:"Ishga qabul qilish haqida ariza",f:[["org","Tashkilot nomi"],["boss","Rahbar F.I.Sh."],["name","Sizning F.I.Sh."],["pos","So'ralayotgan lavozim"],["from","Ish boshlash sanasi"]],
 tpl:v=>`${v.org} rahbari\n${v.boss}ga\nfuqaro ${v.name}dan\n\n\t\t\tA R I Z A\n\nMeni ${v.from} sanadan boshlab ${v.pos} lavozimiga ishga qabul qilishingizni so'rayman.\n\nIlova: pasport nusxasi, diplom nusxasi, mehnat daftarchasi.\n\n\nSana: ${TODAY()}\t\t\tImzo: ____________`},
{id:"explain",n:"Tushuntirish xati",f:[["org","Tashkilot nomi"],["boss","Rahbar F.I.Sh."],["name","Sizning F.I.Sh."],["pos","Lavozimingiz"],["what","Nima bo'ldi (qisqacha)"],["why","Sababi"]],
 tpl:v=>`${v.org} rahbari\n${v.boss}ga\n${v.pos} ${v.name}dan\n\n\t\tTUSHUNTIRISH XATI\n\nShuni ma'lum qilamanki, ${v.what}. Bunga ${v.why} sabab bo'ldi. Kelgusida bunday holat takrorlanmasligiga harakat qilaman.\n\n\nSana: ${TODAY()}\t\t\tImzo: ____________`}];
function TODAY(){const d=new Date();return `${String(d.getDate()).padStart(2,"0")}.${String(d.getMonth()+1).padStart(2,"0")}.${d.getFullYear()}`}

/* ================= KALORIYA ================= */
const FOODS=[["Osh (1 likopcha)",650],["Lag'mon (1 kosa)",550],["Manti (5 dona)",500],["Somsa (1 dona)",300],["Non (1/4 bo'lak)",180],["Shashlik (1 six)",230],["Mastava (1 kosa)",350],["Choy (shakarsiz)",2],["Olma",80],["Banan",100],["Qatiq (1 stakan)",120],["Tuxum (1 dona)",75],["Sut (1 stakan)",120],["Tovuq go'shti (100 g)",190],["Grechka (1 likopcha)",300],["Salat (sabzavotli)",90]];

/* ================= MAFIA va BUNKER ================= */
const MAFIA_ROLES={mafia:{n:"Mafia",c:["#3a0a1a","#c3123f"],d:"Kechasi sheriklaringiz bilan bitta odamni tanlaysiz. Kunduzi o'zingizni oshkor qilmang."},doctor:{n:"Doktor",c:["#0a5c3a","#15c9a4"],d:"Har kecha bitta odamni (o'zingizni ham) qutqara olasiz."},sheriff:{n:"Komissar",c:["#0b1640","#2a3cff"],d:"Har kecha bitta odamni tekshirib, mafia ekanini bilib olasiz."},citizen:{n:"Tinch aholi",c:["#5a6b8c","#a9b8d6"],d:"Kunduzi muhokamada mafiyani topishga harakat qiling."}};
const BUNKER={jobs:["Shifokor","Muhandis","Oshpaz","O'qituvchi","Dasturchi","Fermer","Elektrik","Psixolog","Harbiy","Rassom","Haydovchi","Biolog","Qurilishchi","Hamshira","Musiqachi"],health:["Sog'lom","Allergiya","Kuchli ko'rish","Astma","Juda chidamli","Ko'zoynak taqadi","Yengil jarohat","Sport bilan shug'ullanadi"],hobby:["Baliq ovi","Shaxmat","Bog'dorchilik","Kitob o'qish","Tikuvchilik","Radio","Yugurish","Duradgorlik","Pazandachilik","Tog'ga chiqish"],trait:["Yetakchi","Sabrsiz","Xushchaqchaq","Ehtiyotkor","Ishonuvchan","Sirli","Mehribon","Qaysar"],bag:["Dorilar qutisi","Urug'lar to'plami","Radio","Fonar","Asboblar","Suv filtri","Kitoblar","Gitara","Arqon","Konserva (10 dona)"],cat:["Yadro qishi: tashqarida 2 yil sovuq bo'ladi.","Noma'lum virus: tashqari 1 yil xavfli.","Katta suv toshqini: 6 oydan keyin suv qaytadi.","Asteroid: 3 yil quyosh kam bo'ladi."]};

/* ================= O'YIN (xotira) ================= */
const MEM_ICONS=["star","heart","moon","sun","bolt","leaf","key","crown"];

const TV_CH=[
 {id:"uz24",ab:"24",n:"O'zbekiston 24",d:"Yangiliklar, 24 soat",l:"UZ",cat:"uz",c:["#c3123f","#ff5a6e"],yt:"UCP24WtykJ7IKr7z5JySv8Eg"},
 {id:"futbol",ab:"FTV",n:"Futbol TV",d:"O'yinlar jonli efirda (faqat o'yin paytida)",l:"UZ",cat:"uz",c:["#0a7a3a","#3ed47a"],yt:"UCzLzmAbuCeTfZ4NjKy6Qa7A",ev:1},
 {id:"euru",ab:"EN",n:"Euronews",d:"Yangiliklar · rus tilida",l:"RU",cat:"ru",c:["#0b3d91","#3f7be6"],yt:"UCFzJjgVicCtFxJ5B0P_ei8A"},
 {id:"dwru",ab:"DW",n:"DW",d:"Yangiliklar · rus tilida",l:"RU",cat:"ru",c:["#05141f","#2a6fdb"],yt:"UCXoAjrdHFa2hEL3Ug8REC1w"},
 {id:"aje",ab:"AJ",n:"Al Jazeera",d:"World news · English",l:"EN",cat:"world",c:["#7a4a00","#f0a020"],yt:"UCNye-wNBqNL5ZzHSJj3l8Bg"},
 {id:"dw",ab:"DW",n:"DW News",d:"World news · English",l:"EN",cat:"world",c:["#05141f","#1f8fe0"],yt:"UCknLrEdhRCp1aegoMqRaCZg"},
 {id:"eu",ab:"EN",n:"Euronews",d:"World news · English",l:"EN",cat:"world",c:["#0b3d91","#5f9bff"],yt:"UCSrZ3UV4jOidv8ppoVuvW9Q"},
 {id:"f24",ab:"F24",n:"France 24",d:"World news · English",l:"EN",cat:"world",c:["#00245a","#00a3e0"],yt:"UCQfwfsi5VrQ8yKZ-UWmAEFg"},
 {id:"sky",ab:"SKY",n:"Sky News",d:"Breaking news · English",l:"EN",cat:"world",c:["#5a0010","#e0243a"],yt:"UCoMdktPbSTixAyNGwb-UYkQ"},
 {id:"trtw",ab:"TRT",n:"TRT World",d:"World news · English",l:"EN",cat:"world",c:["#0a0a0a","#e3001b"],yt:"UC7fWeaHhqgM4Ry-RMpM2YYw"},
 {id:"abc",ab:"ABC",n:"ABC News Live",d:"US news · English",l:"EN",cat:"world",c:["#0a0a1a","#4a4aff"],yt:"UCBi2mrWuNuyYy4gbM6fU18Q"},
 {id:"cbs",ab:"CBS",n:"CBS News 24/7",d:"US news · English",l:"EN",cat:"world",c:["#101820","#3a6ea5"],yt:"UC8p1vwvWtl6T73JiExfWs1g"},
 {id:"trth",ab:"TRT",n:"TRT Haber",d:"Haberler · turk tilida",l:"TR",cat:"other",c:["#3a0008","#d4001b"],yt:"UCBgTP2LOFVPmq15W-RH-WXA"},
 {id:"aja",ab:"AJ",n:"Al Jazeera",d:"Arab tilida",l:"AR",cat:"other",c:["#5a3a00","#d9a020"],yt:"UCfiwzLy-8yKzIbsmZTzxDgw"},
 {id:"f24fr",ab:"F24",n:"France 24",d:"Fransuz tilida",l:"FR",cat:"other",c:["#00245a","#2f6fd0"],yt:"UCCCPCZNChQdGa9EkATeye4g"},
 {id:"nasa",ab:"NASA",n:"NASA",d:"Kosmos stansiyasidan jonli efir",l:"EN",cat:"other",c:["#061a40","#3a7bd5"],yt:"UCLA_DiR1FfKNvjuUpBHmylQ"}];
const TV_CATS=[["all","Hammasi"],["fav","★ Sevimlilar"],["uz","O'zbek"],["ru","Ruscha"],["world","Dunyo"],["other","Boshqa"]];

const PRN=[["Fajr","🌅","Bomdod"],["Sunrise","🌄","Quyosh"],["Dhuhr","☀️","Peshin"],["Asr","🌤","Asr"],["Maghrib","🌇","Shom"],["Isha","🌙","Xufton"]];

const LUCK=[["🎯","Dart","Markazga tegsa +15"],["🏀","Basketbol","To'p kirsa +8"],["⚽","Futbol","Gol bo'lsa +8"],["🎲","Zar","6 tushsa +10"],["🎳","Bouling","Strayk +15"],["🎰","Slot","777 — +100!"]];

const FAQ=[["bili nima?","Kino, musiqa, TV, kitoblar, ob-havo, valyuta, namoz vaqtlari, o'yinlar, do'kon va taom buyurtmasi — hammasi bitta ilovada. Telefoningizga o'rnatib olishingiz mumkin."],["Ilovani telefonga qanday o'rnataman?","Profil → «Ilovani o'rnatish» tugmasini bosing. iPhone'da: Safari'da «Ulashish» → «Bosh ekranga qo'shish»."],["Kinoni qanday topaman?","Media → Kinolar bo'limida nom yoki kod bo'yicha qidiring."],["Bepul kinolar qayerda?","Media → Bepul kinolar. Ular ilovaning o'zida ko'riladi va yuklab olinadi."],["Kitob qanday o'qiladi?","Media → Kitoblar → «O'qish». Qayerda to'xtaganingiz eslab qolinadi."],["Ball qanday yig'iladi?","Kunlik sovg'a, viktorina, o'yinlar, buyurtma va do'st taklif qilish orqali. Google bilan kirsangiz, ballar istalgan qurilmada saqlanadi."],["Ma'lumotlarim qayerda saqlanadi?","Google bilan kirsangiz — bili serverida, akkauntingizga bog'langan holda. Kirmasangiz — faqat shu qurilmada."]];

const ROMN=Array.from({length:40},(_,i)=>{let n=i+1,r="";for(const [v,c] of [[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]])while(n>=v){r+=c;n-=v}return r}),pad2=n=>String(n).padStart(2,"0"),rng=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const RD={
 "O'tkan kunlar":{l:"uz",p:"O'tkan kunlar",ch:[["Yozg'uchidan","Muallifdan"],...rng(57,i=>[pad2(i+1),(i+1)+"-bob"])]},
 "Kecha va kunduz":{l:"uz",p:"Kecha va kunduz",ch:rng(20,i=>[pad2(i+1),(i+1)+"-bob"])},
 "Jinoyat va jazo":{l:"ru",lang:"rus tilida, asl nusxa",p:"Преступление и наказание (Достоевский)",ch:[...[7,7,6,6,5,8].flatMap((n,q)=>rng(n,i=>[`Часть ${ROMN[q]}/Глава ${ROMN[i]}`,`${q+1}-qism, ${i+1}-bob`])),["Эпилог/I","Epilog, 1"],["Эпилог/II","Epilog, 2"]]},
 "Urush va tinchlik":{l:"ru",lang:"rus tilida, asl nusxa",p:"Война и мир (Толстой)",ch:[["Том 1","1-tom"],["Том 2","2-tom"],["Том 3","3-tom"],["Том 4","4-tom"],["Эпилог","Epilog"]]},
 "Martin Iden":{l:"en",lang:"ingliz tilida, asl nusxa",p:"Martin Eden",ch:rng(46,i=>["Chapter "+(i+1),(i+1)+"-bob"])},
 "Uloqda":{l:"uz",p:"Uloqda",ch:[["","Hikoya"]]},
 "Jinlar bazmi":{l:"uz",p:"Jinlar bazmi",ch:[["","Hikoya"]]},
 "Padarkush":{l:"uz",p:"Padarkush",ch:[["","Drama"]]},
 "Kapitan qizi":{l:"ru",lang:"rus tilida, asl nusxa",p:"Капитанская дочка (Пушкин)",ch:rng(14,i=>["Глава "+ROMN[i],(i+1)+"-bob"])},
 "Zamonamiz qahramoni":{l:"ru",lang:"rus tilida, asl nusxa",p:"Герой нашего времени (Лермонтов)",ch:[["Предисловие","Muqaddima"],["Бэла","I. Bela"],["Максим Максимыч","II. Maksim Maksimich"],["Журнал Печорина","Pechorin kundaligi"],["Тамань","III. Taman"],["Княжна Мери","IV. Knyajna Meri"],["Фаталист","V. Fatalist"]]},
 "O'lik jonlar":{l:"ru",lang:"rus tilida, asl nusxa",p:"Мёртвые души (Гоголь)",ch:[...rng(11,i=>["Том I/Глава "+ROMN[i],"1-tom, "+(i+1)+"-bob"]),...rng(4,i=>["Том II/Глава "+ROMN[i],"2-tom, "+(i+1)+"-bob"]),["Том II/Одна из последних глав","2-tom, so'nggi boblardan"]]},
 "Otalar va bolalar":{l:"ru",lang:"rus tilida, asl nusxa",p:"Отцы и дети (Тургенев)",ch:rng(28,i=>["Глава "+(i+1),(i+1)+"-bob"])},
 "Revizor":{l:"ru",lang:"rus tilida, asl nusxa",p:"Ревизор (Гоголь)",ch:[["Действующие лица","Ishtirokchilar"],...rng(5,i=>["Действие "+ROMN[i],(i+1)+"-parda"])]},
 "Telba":{l:"ru",lang:"rus tilida, asl nusxa",p:"Идиот (Достоевский)",ch:[16,12,10,12].flatMap((n,q)=>rng(n,i=>[`Часть ${ROMN[q]}/Глава ${ROMN[i]}`,`${q+1}-qism, ${i+1}-bob`]))},
 "Tom Soyerning sarguzashtlari":{l:"en",lang:"ingliz tilida, asl nusxa",p:"The Adventures of Tom Sawyer",ch:[...rng(35,i=>["Chapter "+ROMN[i],(i+1)+"-bob"]),["Conclusion","Xotima"]]}};

const HUBS=[
 {id:"media",n:"Media",d:"Kino · Musiqa · TV",g:["#7a2bff","#ff2d75"],ic:"movies"},
 {id:"daily",n:"Kundalik",d:"Ob-havo · Valyuta",g:["#0a8f6a","#36d1a0"],ic:"weather"},
 {id:"play",n:"O'yinlar",d:"Omad · Viktorina",g:["#ff5a1f","#ffb347"],ic:"games"},
 {id:"shop",n:"Store",d:"Texnika · Atirlar",g:["#0b5cff","#22c1ff"],ic:"store"},
 {id:"eat",n:"Food",d:"Taom · Retsept",g:["#ff7a1f","#ffc542"],ic:"food",ink:"#1d1100"},
 {id:"account",n:"Hisob",d:"Bonus · Reyting",g:["#6a2bd6","#c46bff"],ic:"account"}];

const MEDIA_IDS=["movies","freefilms","music","tv","books","stories"];
const GROUPS=[["Kundalik",["weather","currency","prayer","news"]],["Media",MEDIA_IDS],["Hisob",["account","help"]],["Store",["store","perfume","donate"]],["Food",["food","recipes","calories"]],["O'yinlar",["luck","kquiz","quiz","games","mafia","bunker"]],["Foydali",["driving","expenses","documents","ads"]]];

export {ADS,ALL_SECTIONS,BOOKS,BUNKER,DOCS,DRIVE,FAQ,FILMS,FOODS,FOOD_TILE,GENRES,GROUPS,HUBS,I,L,LEVELS,LUCK,MAFIA_ROLES,MEDIA_IDS,MEM_ICONS,MOODS,MUSIC,NEWS_FEED,PCATS,PHOTOS,PRN,PRODUCTS,PROMOS,P_,QUIZ,RD,RECIPES,RESTS,ROMN,SECTIONS,STORIES,TODAY,TV_CATS,TV_CH,WM};
