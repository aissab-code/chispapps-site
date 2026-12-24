// Szöveges tartalom: szavak, kérdések, tények. Minden sor egy tétel, a mezőket | választja el.
const rows = s => s.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('|').map(x => x.trim()));
const list = s => s.trim().split(/\s*,\s*/);

/* ------------------------------------------------------------------ magyar nyelv */
export const J_WORDS = list('tojás, sajt, papagáj, majom, ajtó, hajó, tej, vaj, száj, fej, fejsze, haj, tolvaj, játék, tejföl, borjú, rajz, hajnal, fáj, sajnál, jégcsap, ajándék, kajak, olaj, pajta, karaj, jég, jegy, nyáj, baj, héj, éjjel, zaj, raj, díj, íj, újság, gyűjt, hajt, varjú, sajog, bajusz, bojt, fajta, hajlít, majd, lajhár, pajzs, rejt, sejt, szíj, ujj, vajon, muszáj, tutaj, robaj, moraj, ösztöndíj, pejkó, sóhaj, taraj, uborkahéj, bajnok, cserje, fajd, gereblyéz, jávorszarvas, jókedv, jutalom, tájkép, tájfutás').filter(w => w !== 'gereblyéz');
export const LY_WORDS = list('gólya, király, bagoly, pulyka, golyó, folyó, gulyás, lyuk, fáklya, pálya, kályha, osztály, hely, mosoly, sólyom, pocsolya, folyosó, gömbölyű, dagály, hópehely, keselyű, súly, hangyaboly, bivaly, csekély, kristály, moly, persely, pólya, selyem, szabály, személy, szeszély, veszély, tavaly, uszály, zsindely, akadály, apály, bolyhos, boglya, erély, estély, csermely, ibolya, kehely, kétely, mély, milyen, olyan, ilyen, ragály, rostély, sekély, tégely, tekintély, vályú, viszály, karvaly, sirály, furulya, harkály, kastély, nyavalya, gereblye, gomolyog, engedély, esély, lépcsőfolyosó, válykályha').filter(w => !['lépcsőfolyosó', 'válykályha'].includes(w));

// helyes | hibás ; [szint 1–3]
export const SPELL = rows(`
kevesebb|kevessebb|2
egészség|egésség|1
mindig|mindég|1
szabad|szabbad|1
kellemes|kelemes|1
utca|ucca|1
lesz|lessz|2
bicikli|bicigli|1
hagyja|haggya|2
mondja|mongya|1
tetszik|teccik|1
egyszer|eccer|1
barátság|baráccság|1
adjon|aggyon|1
látja|láttya|1
tudja|tuggya|1
kertje|kertye|1
együtt|eggyütt|1
kisebb|kissebb|1
nagyobb|naggyobb|1
hosszú|hoszú|1
rövid|rövíd|1
húsz|husz|1
tíz|tiz|1
harminc|harmincz|1
dicsér|dícsér|2
csillag|csilag|1
körút|körut|2
posta|pósta|1
fölösleges|fölössleges|2
zsúfolt|zsufolt|2
lélegzet|lélekzet|2
bölcsőde|bölcsöde|2
óvoda|ovoda|1
kórház|korház|1
szőnyeg|szönyeg|1
esernyő|esernyö|1
gyümölcs|gyűmölcs|1
tűz|tüz|1
fésű|fésü|1
gyűrű|gyürü|1
cipő|cípő|1
fiú|fiu|1
csütörtök|csűtörtök|1
július|julius|1
június|junius|1
február|febuár|1
konnektor|konektor|2
terasz|terrasz|2
passzol|paszol|2
kollégium|kolégium|2
program|programm|2
millió|milió|2
agresszív|agreszív|3
expressz|expresz|3
kommunikáció|komunikáció|3
professzor|profeszor|3
immunrendszer|imunrendszer|3
intelligens|inteligens|3
asszony|aszony|1
allergia|alergia|3
beleegyezik|belegyezik|2
dzsungel|dsungel|2
körülbelül|körűlbelűl|2
legalább|legaláb|1
nehezebb|nehezzebb|1
önkéntes|önkénytes|2
rögtön|röktön|1
szalonna|szalona|1
tekintettel|tekintetel|2
bizonyítvány|bízonyítvány|2
fütyül|fűtyül|1
hűvös|hüvös|1
mindnyájan|minnyájan|2
olyan|ojan|1
milyen|mijen|1
valószínű|valószinű|2
színes|szines|1
szív|sziv|1
víz|viz|1
író|iró|1
híres|hires|1
bírság|birság|2
süllyed|sülyed|2
muszáj|muszály|1
hiányzik|hijányzik|1
fényképezőgép|fénképezőgép|1
különböző|külömböző|2
azonnal|azonal|1
szappan|szapan|1
kezdjük|kezgyük|1
küldje|külgye|1
vállalat|válalat|2
illetékes|iletékes|3
kapcsolat|kabcsolat|2
népszerű|népszerü|2
kulcslyuk|kulcsjuk|1
rezsi|rezzsi|2
csoport|csopport|1
abszolút|abszolut|3
ambíció|ambició|3
diplomácia|diplomáczia|3
frissítő|frisítő|2
kompromisszum|kompromiszum|3
lehetséges|lehettséges|2
objektív|objektiv|3
paradicsom|paradicsomm|1
rendszeres|rencceres|1
szürke|szürkke|1
tradíció|tradició|3
vetélkedő|vettélkedő|1
kívánság|kivánság|2
`);

// egybe- vagy különírás: helyes | hibás
export const TOGETHER = rows(`
almafa|alma fa
kertkapu|kert kapu
jégkrém|jég krém
íróasztal|író asztal
nagymama|nagy mama
vasút|vas út
fakanál|fa kanál
aranygyűrű|arany gyűrű
bőrkabát|bőr kabát
hófehér|hó fehér
sötétkék|sötét kék
világoszöld|világos zöld
háromszögű|három szögű
kétszobás|két szobás
húszemeletes|húsz emeletes
hazamegy|haza megy
elolvas|el olvas
megírta|meg írta
vendégszoba|vendég szoba
mosógép|mosó gép
futócipő|futó cipő
váróterem|váró terem
zenehallgatás|zene hallgatás
favágó|fa vágó
munkanélküli|munka nélküli
fogorvos|fog orvos
esőkabát|eső kabát
hűtőszekrény|hűtő szekrény
piros alma|pirosalma
szép idő|szépidő
meg fogom írni|megfogom írni
el kell menni|elkell menni
nem tudom|nemtudom
jó napot|jónapot
két ember|kétember
kék ég|kékég
az autó mellett|az autómellett
a ház előtt|a házelőtt
futó ember|futóember
síró gyerek|sírógyerek
sárga ház|sárgaház
be is jött|beis jött
el se olvasta|else olvasta
száz forint|százforint
vissza szeretnék menni|visszaszeretnék menni
haza akar menni|hazaakar menni
le akart ülni|leakart ülni
az asztal alatt|az asztalalatt
nagyon szép|nagyonszép
`);

// mondat ___ hellyel | helyes | hibás (könnyen kevert szavak)
export const CONFUSED = rows(`
A lakás legnagyobb ___ a nappali.|helyisége|helysége
A térképen a környék összes ___ megtalálod, a legkisebb falut is.|helységét|helyiségét
___ nem tudok többet, majd szólok.|Egyelőre|Egyenlőre
Vette a ___, és mindenkinek segített.|fáradságot|fáradtságot
A ___ miatt elaludt a buszon.|fáradtság|fáradság
___ gyermekkora volt, semmiben sem szenvedett hiányt.|Gondtalan|Gondatlan
A tüzet egy ___ kiránduló okozta, aki nem oltotta el a parazsat.|gondatlan|gondtalan
A bizottság ___ döntött: mindenki igennel szavazott.|egyhangúlag|egyhangúan
Holnap szép idő ___.|lesz|lessz
Eggyel ___ jegyet vettünk, mint kellett volna.|több|többb
A nyuszi a ___ ugrált.|réten|rétem
A táskámat az ___ hagytam.|osztályban|osztájban
Nagyapám a ___ született.|falunkban|falunkba
Tegnap ___ mentünk, mert elfogyott a kenyér.|boltba|boltban
Egész délután a ___ játszottunk.|parkban|parkba
Este korán ___ bújtam.|ágyba|ágyban
A könyvet a ___ tettem vissza.|polcra|polcon
A cica a ___ alszik.|széken|székre
A levelet a ___ dobtam be.|postaládába|postaládában
A virágok a ___ nyílnak.|kertben|kertbe
Reggel ___ indulunk az iskolába.|hétkor|hétkort
A kulcs a ___ van.|zsebemben|zsebembe
Szeretnék egy jó könyvet ___.|olvasni|olvassni
Kérlek, ___ be az ajtót!|csukd|csukt
Bárcsak ___ jönnél velünk!|te is|teis
`);

export const OPPOSITES = rows(`
nagy|kicsi|1
hideg|meleg|1
fent|lent|1
gyors|lassú|1
magas|alacsony|1
hosszú|rövid|1
új|régi|1
fiatal|öreg|1
jó|rossz|1
nehéz|könnyű|1
világos|sötét|1
széles|keskeny|1
vékony|vastag|1
szomorú|vidám|1
kint|bent|1
sok|kevés|1
nappal|éjszaka|1
tiszta|piszkos|1
nedves|száraz|1
erős|gyenge|1
puha|kemény|1
üres|teli|1
bátor|gyáva|1
hangos|halk|1
szép|csúnya|1
első|utolsó|1
közel|távol|1
előtt|mögött|1
nyit|csuk|1
bejárat|kijárat|1
szegény|gazdag|2
okos|buta|2
szorgalmas|lusta|2
barát|ellenség|2
béke|háború|2
kezdet|vég|2
kérdez|válaszol|2
épít|rombol|2
nyer|veszít|2
siet|ráér|2
egyenes|görbe|2
sima|érdes|2
kemény kötésű|puha kötésű|2
élénk|tompa|2
bő|szűk|2
édes|keserű|2
igaz|hamis|2
azonos|különböző|2
emel|süllyeszt|2
dicsér|szid|2
derűs|borús|2
gyakori|ritka|2
mély|sekély|2
éles|életlen|2
engedélyez|tilt|3
bőkezű|fösvény|3
szerény|kérkedő|3
haladó|maradi|3
bonyolult|egyszerű|3
türelmes|türelmetlen|3
optimista|pesszimista|3
kereslet|kínálat|3
növekszik|csökken|3
elvont|konkrét|3
mesterséges|természetes|3
előny|hátrány|3
siker|kudarc|3
ébredés|elalvás|3
maximum|minimum|3
aktív|passzív|3
objektív|szubjektív|3
belép|kilép|3
export|import|3
tézis|antitézis|3
statikus|dinamikus|3
analízis|szintézis|3
összeköt|szétválaszt|3
bizalom|gyanakvás|3
`).filter(x => x[0] !== 'kemény kötésű');

export const SYNONYMS = rows(`
szép|csinos|1
kutya|eb|1
fut|szalad|1
beszél|mesél|1
okos|értelmes|1
vidám|jókedvű|1
bátor|merész|1
kicsi|apró|1
óriási|hatalmas|1
ház|épület|1
gyorsan|sebesen|1
butaság|csacsiság|1
fél|retteg|1
kiabál|ordít|1
étel|eledel|1
szomorú|bánatos|1
néz|bámul|1
sír|zokog|1
öreg|idős|1
gyermek|kölyök|1
ajándék|meglepetés|1
sétál|ballag|2
nevet|kacag|2
kezd|nekilát|2
csodálkozik|álmélkodik|2
mérges|dühös|2
fáradt|kimerült|2
harc|küzdelem|2
út|ösvény|2
segít|támogat|2
rejtély|titok|2
híres|neves|2
gondolkodik|töpreng|2
siet|igyekszik|2
elrejt|eldug|2
lusta|rest|2
szegény|nincstelen|2
gazdag|vagyonos|2
furcsa|különös|2
fontos|lényeges|2
hiba|tévedés|2
elegendő|elég|2
befejez|bevégez|2
gyakran|sűrűn|2
kemény|szilárd|2
megenged|hozzájárul|3
bonyolult|összetett|3
hazug|álnok|3
fukar|zsugori|3
makacs|konok|3
sejt|gyanít|3
tapintatos|figyelmes|3
hanyag|gondatlan|3
célszerű|hasznos|3
eltökélt|elszánt|3
kétes|bizonytalan|3
érvel|indokol|3
felbecsül|értékel|3
példátlan|egyedülálló|3
elhamarkodott|meggondolatlan|3
kiemelkedő|kiváló|3
alázatos|szerény|3
hiteles|valódi|3
befolyásol|hatással van rá|3
`);

export const PROVERBS = rows(`
Aki korán kel,|aranyat lel.
Aki másnak vermet ás,|maga esik bele.
Addig nyújtózkodj,|amíg a takaród ér.
Ajándék lónak|ne nézd a fogát!
Amit ma megtehetsz,|ne halaszd holnapra!
Lassan járj,|tovább érsz.
Sok lúd|disznót győz.
Sok beszédnek|sok az alja.
Nem mind arany,|ami fénylik.
Nem esik messze|az alma a fájától.
Aki keres,|az talál.
Aki mer,|az nyer.
Madarat tolláról,|embert barátjáról.
Jobb ma egy veréb,|mint holnap egy túzok.
A jó pap is|holtig tanul.
Éhes disznó|makkal álmodik.
Aki à-t mond,|mondjon b-t is!
Közös lónak|túrós a háta.
Két dudás|nem fér meg egy csárdában.
Mindenütt jó,|de legjobb otthon.
Nincsen rózsa|tövis nélkül.
Ki mint vet,|úgy arat.
Hazug embert hamarabb utolérik,|mint a sánta kutyát.
Bagoly mondja verébnek,|hogy nagyfejű.
Kutyából|nem lesz szalonna.
Nem zörög a haraszt,|ha a szél nem fújja.
Sok kicsi|sokra megy.
Többet ésszel,|mint erővel.
Rossz fát tettek|a tűzre.
Vak tyúk is|talál szemet.
Kicsi a bors,|de erős.
Minden kezdet|nehéz.
Lakva ismerni meg|az embert.
A hazugságnak|rövid a lába.
Gyakorlat teszi|a mestert.
Egyszer volt|Budán kutyavásár.
Ép testben|ép lélek.
Ahány ház,|annyi szokás.
Sietve készült munka|ritkán jó.
Szegény embert|az ág is húzza.
Jó bornak|nem kell cégér.
Aki a kicsit nem becsüli,|a nagyot nem érdemli.
Addig üsd a vasat,|amíg meleg!
Amilyen az adjonisten,|olyan a fogadjisten.
Hallgatni|arany.
Fogadj szót,|és ne perelj!
`).filter(p => !['Aki à-t mond,', 'Rossz fát tettek', 'Sietve készült munka', 'Fogadj szót,', 'Hallgatni'].includes(p[0]));

// szólás | jelentése
export const IDIOMS = rows(`
Kibújt a szög a zsákból.|Kiderült az igazság.
Egy követ fújnak.|Összejátszanak, egyetértenek.
Lóg az orra.|Szomorú, csalódott.
Töri a fejét.|Erősen gondolkodik.
Nagy fába vágta a fejszéjét.|Nehéz feladatba kezdett.
Kihúzza a gyufát.|Magára haragít valakit.
Fején találta a szöget.|Pontosan eltalálta a lényeget.
Itatja az egereket.|Sír.
Borsot tör az orra alá.|Bosszantja, megtréfálja.
Fűbe harap.|Meghal.
Bakot lő.|Nagy hibát követ el.
Lóvá teszi.|Becsapja.
Kerülgeti, mint macska a forró kását.|Nem mer a lényegről beszélni.
Leesett az álla.|Nagyon elcsodálkozott.
Egy húron pendülnek.|Ugyanúgy gondolkodnak, egyetértenek.
Se füle, se farka.|Nincs értelme.
A körmére néz.|Szigorúan ellenőrzi.
Kosarat kap.|Visszautasítják.
Tyúklépésben halad.|Nagyon lassan megy.
Az ujját sem mozdítja.|Semmit sem tesz, nem segít.
Rossz fát tesz a tűzre.|Csínyt, rosszaságot követ el.
Felköti a gatyáját.|Nagyon összeszedi magát.
Dugába dől.|Nem sikerül, meghiúsul.
Átlát a szitán.|Rájön a csalásra.
Megeszi a kefét.|Pórul jár.
Homokba dugja a fejét.|Nem akar tudomást venni a bajról.
Olajat önt a tűzre.|Tovább szítja a veszekedést.
Kenyértörésre viszi a dolgot.|Végleges szakításig viszi a vitát.
Szemet huny felette.|Úgy tesz, mintha nem látná.
Falra hányt borsó.|Hiába mondják, nem hat rá.
Tűkön ül.|Nagyon türelmetlenül vár.
Kiteszi a szűrét.|Elküldi, kidobja.
Félvállról beszél vele.|Lenézően, foghegyről beszél vele.
Zsákbamacskát árul.|Nem mondja meg, mit kínál valójában.
Elveti a sulykot.|Túloz, túl messzire megy.
Nem köti az orrára.|Nem árulja el neki.
Se pénz, se posztó.|Mindent elveszített, semmije sem maradt.
Kiveri a hisztit.|Dühösen jelenetet rendez.
Lerágott csont.|Unalomig ismételt téma.
Hoppon marad.|Nem kap semmit, pórul jár.
`).filter(p => p[0] !== 'Kiveri a hisztit.');

// idegen szó | jelentése ; szint
export const FOREIGN = rows(`
optimista|derűlátó|1
pesszimista|borúlátó|1
aktuális|időszerű|1
akut|heveny, sürgős|2
analóg|hasonló|2
anonim|névtelen|1
argumentum|érv|2
autentikus|hiteles, valódi|2
autonóm|önálló, független|2
bizarr|különös, furcsa|1
deficit|hiány|2
demonstrál|bemutat, szemléltet|1
dilemma|nehéz választás két lehetőség között|1
diszkréció|titoktartás, tapintat|2
domináns|uralkodó, meghatározó|2
effektív|hatékony|2
empátia|beleérző képesség|1
esszenciális|lényeges, alapvető|3
evidens|magától értetődő|2
exkluzív|kizárólagos, különleges|1
extrém|szélsőséges|1
fiktív|kitalált|1
globális|az egész világra kiterjedő|1
hierarchia|alá-fölé rendeltség|2
hipotézis|feltevés|2
humánus|emberséges|1
illegális|törvénytelen|1
imitál|utánoz|1
impulzív|hirtelen, ösztönösen cselekvő|2
individuális|egyéni|2
inspirál|ösztönöz, ihlet|1
integráció|beilleszkedés, egyesülés|2
intenzív|erőteljes, belterjes|2
intolerancia|türelmetlenség mások iránt|2
irónia|burkolt gúny|1
irreális|valószerűtlen|1
kompatibilis|összeillő, összeegyeztethető|2
kompetens|hozzáértő, illetékes|2
konfliktus|összeütközés|1
konklúzió|következtetés|2
konstans|állandó|1
konstruktív|építő jellegű|2
konszenzus|közmegegyezés|2
kontraszt|ellentét|1
kreatív|alkotó, ötletgazdag|1
kronologikus|időrendi|2
legitim|törvényes, jogszerű|2
lokális|helyi|1
manipulál|befolyásol, irányít a háttérből|2
marginális|mellékes, peremre szorult|3
melankolikus|búskomor|2
mentalitás|gondolkodásmód|2
minimális|legkisebb|1
mobilis|mozgékony|2
morális|erkölcsi|2
motiváció|indíték, belső késztetés|1
naiv|jóhiszemű, hiszékeny|1
negatív|tagadó, nemleges|1
neutrális|semleges|1
obskúrus|homályos, gyanús|3
opponál|ellenez, bírál|3
paradox|ellentmondásos|2
permanens|állandó, folyamatos|2
plágium|szellemi lopás|2
pragmatikus|gyakorlatias|3
precíz|pontos|1
preferál|előnyben részesít|2
prevenció|megelőzés|2
primer|elsődleges|3
publikál|közzétesz|1
racionális|ésszerű|2
radikális|gyökeres, szélsőséges|2
redukál|csökkent|2
releváns|lényeges, a tárgyhoz tartozó|3
rutin|begyakorlottság|1
szelektív|válogató|1
szolidaritás|összetartás, együttérzés|2
spontán|önkéntelen, hirtelen jövő|1
stabil|szilárd, állandó|1
sztereotípia|leegyszerűsített, sablonos kép|2
szubjektív|egyéni, elfogult|2
szuverén|független, önálló|3
tolerancia|türelem, elfogadás|1
univerzális|egyetemes|2
utópia|megvalósíthatatlan eszményi elképzelés|2
verifikál|igazol|3
virtuális|látszólagos, gép által létrehozott|1
vízió|látomás, jövőkép|1
ambivalens|kettős, ellentétes érzésekkel teli|3
apatikus|közönyös|2
asszociáció|gondolattársítás|3
degradál|lefokoz|3
diszkrimináció|hátrányos megkülönböztetés|2
eufemizmus|szépítő kifejezés|3
heterogén|különnemű, vegyes összetételű|3
homogén|egynemű, egyenletes|3
inkonzisztens|következetlen, ellentmondásos|3
kauzális|oksági|3
kohézió|összetartás, összetartó erő|3
periferikus|a szélen lévő, mellékes|3
retorika|szónoklattan|3
`);

// költői képek, alakzatok: példa | név
export const FIGURES = rows(`
Olyan fehér, mint a hó.|hasonlat
Gyors, mint a villám.|hasonlat
Ragyog a szeme, akár a csillag.|hasonlat
Úgy szalad, mint a nyúl.|hasonlat
Süt a nap, mintha aranyat öntene.|hasonlat
Sír a szél az ablak alatt.|megszemélyesítés
Ásítozik a kályha a sarokban.|megszemélyesítés
Kacag a patak.|megszemélyesítés
Táncolnak a hópelyhek.|megszemélyesítés
Suttognak a fák.|megszemélyesítés
Ballag már az esztendő.|megszemélyesítés
Életünk tele: az öregkor.|metafora
A Balaton a magyar tenger.|metafora
Két szeme: két égő parázs.|metafora
Hófelhő-paplan borítja a hegyet.|metafora
Édesanyám, te drága rózsaszál!|metafora
Piros pipacs pompázik a parton.|alliteráció
Csendes csónak csobban csillagok alatt.|alliteráció
Fut, fárad, fuldoklik, felkel.|alliteráció
Puha, kék dallam hallatszott a teremből.|szinesztézia
Meleg színek zenéje szólt.|szinesztézia
Édes illatú csend.|szinesztézia
Ezer éve nem láttalak!|túlzás
Éhen halok, ha nem eszem azonnal!|túlzás
Olyan hangos volt, hogy leszakadt az ég.|túlzás
Ó, mily szép, mily szép, mily szép!|ismétlés
Megy, megy, csak megy a vándor.|ismétlés
A Fehér Ház cáfolta a hírt.|metonímia
Elolvasta egész Jókait.|metonímia
Felállt az egész terem.|metonímia
`);

// szófajok
export const POS = {
  'főnév': list('asztal, kutya, iskola, barátság, felhő, virág, tanár, szabadság, könyv, ablak, madár, erdő, zene, öröm, álom, gondolat, Budapest, Duna, testvér, kenyér, idő, hegy, bátorság, folyó, játék'),
  'ige': list('szalad, olvas, énekel, gondolkodik, eszik, alszik, rajzol, nevet, épít, úszik, táncol, süt, havazik, lát, figyel, ugrik, kiabál, játszik, segít, vásárol, dolgozik, mászik, repül, tanul, vigyáz'),
  'melléknév': list('piros, okos, gyors, magas, szorgalmas, kedves, hideg, éles, puha, vidám, budapesti, csendes, széles, bátor, hosszú, friss, keserű, ügyes, sáros, fényes, kerek, lassú, tiszta, szomorú, régi'),
  'számnév': list('három, tizedik, sok, kevés, száz, második, ötven, ezer, harmadik, nyolc, néhány, negyed, tizenkettő, hatodik, kétharmad'),
  'névmás': list('én, te, ő, mi, ők, ez, az, valaki, senki, bárki, amely, magam, enyém, tied, melyik, mindenki, egymás'),
  'névutó': list('alatt, fölött, mellett, mögött, előtt, között, után, miatt, nélkül, szerint, felé, helyett, óta, ellen'),
  'kötőszó': list('és, vagy, de, mert, hogy, ha, pedig, tehát, ezért, viszont, azonban, sőt, hanem, illetve'),
  'igekötő': list('el, be, föl, le, vissza, össze, szét'),
  'határozószó': list('itt, ott, tegnap, most, mindig, gyalog, alig, nagyon, hamar, soha, holnap, néha'),
};
// mondatrész: mondat (a kérdezett rész * között) | név
export const PARTS = rows(`
*A kutya* ugat.|alany
*Péter* könyvet olvas.|alany
Tegnap esett *az eső*.|alany
A gyerekek *játszanak*.|állítmány
Az ég *kék*.|állítmány
A nővérem holnap *utazik*.|állítmány
Anya *levest* főz.|tárgy
A postás *levelet* hozott.|tárgy
Megírtam *a leckét*.|tárgy
A macska *egeret* fogott.|tárgy
A *piros* labda elgurult.|jelző
Vettem *két* kiflit.|jelző
A *szomszéd* kutyája harap.|jelző
Láttam egy *óriási* bálnát.|jelző
*Tegnap* moziban voltunk.|időhatározó
*Nyáron* a Balatonnál nyaralunk.|időhatározó
*Este* hétkor vacsorázunk.|időhatározó
A könyv *a polcon* van.|helyhatározó
*Szegeden* lakik a nagyapám.|helyhatározó
A madár *a fára* szállt.|helyhatározó
*Vonattal* megyünk Győrbe.|eszközhatározó
*Kalapáccsal* veri be a szöget.|eszközhatározó
*Lassan* ment hazafelé.|módhatározó
A kórus *gyönyörűen* énekelt.|módhatározó
A barátom *orvos* lett.|állítmány
*A hideg miatt* otthon maradtunk.|okhatározó
*Betegség miatt* hiányzott.|okhatározó
`).filter(p => p[0] !== 'A barátom *orvos* lett.');

export const RHYMES = rows(`
kéz 🖐️|méz 🍯|kutya 🐶|alma 🍎
hal 🐟|dal 🎵|ház 🏠|ló 🐴
ló 🐴|tó 🏞️|nap ☀️|béka 🐸
sas 🦅|vas 🔩|tej 🥛|szék 🪑
sál 🧣|tál 🥣|kabát 🧥|fa 🌳
út 🛣️|kút ⛲|hold 🌙|pók 🕷️
cica 🐱|csiga 🐌|kocka 🎲|busz 🚌
répa 🥕|cékla 🫜|labda ⚽|kosár 🧺
macska 🐱|táska 🎒|egér 🐭|citrom 🍋
hold 🌙|bold 🛒|szív ❤️|eper 🍓
kosár 🧺|bogár 🪲|róka 🦊|torta 🎂
virág 🌸|világ 🌍|busz 🚌|kulcs 🔑
róka 🦊|bóka 💬|hajó 🚢|zebra 🦓
labda ⚽|szoba 🛏️|virág 🌸|nyúl 🐰
kanál 🥄|madár 🐦|szőlő 🍇|csillag ⭐
körte 🍐|kürtő 🏭|pizza 🍕|dob 🥁
fagyi 🍦|nagyi 👵|könyv 📕|szem 👁️
baba 👶|haba 🫧|méh 🐝|ajtó 🚪
levél 🍃|kenyér 🍞|sapka 🧢|kakas 🐓
tető 🏠|eső 🌧️|zongora 🎹|medve 🐻
`).filter(x => ['kéz 🖐️', 'hal 🐟', 'ló 🐴', 'sál 🧣', 'út 🛣️', 'macska 🐱', 'kosár 🧺', 'virág 🌸', 'fagyi 🍦', 'tető 🏠'].includes(x[0]));

export const YOUNG = rows(`
kutya 🐶|kölyökkutya
macska 🐱|kiscica
tehén 🐄|borjú
ló 🐴|csikó
birka 🐑|bárány
kecske 🐐|gida
disznó 🐷|kismalac
tyúk 🐔|kiscsibe
kacsa 🦆|kiskacsa
béka 🐸|ebihal
lepke 🦋|hernyó
szarvas 🦌|őzborjú
medve 🐻|bocs
liba 🪿|kisliba
`).filter(x => !['szarvas 🦌', 'liba 🪿'].includes(x[0]));
export const SOUNDS = rows(`
🐶|vau-vau
🐱|miau
🐄|múú
🐷|röf-röf
🐑|bee
🐐|mek-mek
🐓|kukurikú
🦆|háp-háp
🐸|brekeke
🐴|nyihaha
🐝|zzz-zümm
🦉|huhú
🐭|cin-cin
🐔|kot-kot
🐦|csip-csirip
🦁|óriási áááórdítás
`).filter(x => x[0] !== '🦁');

/* ------------------------------------------------------------------ kategóriák (kakukktojás, csoportosítás) */
// név | többi: … | legkisebb csoport (1–7) | tagok
export const CATS = rows(`
gyümölcs|1|alma, körte, szilva, barack, cseresznye, meggy, szőlő, narancs, banán, eper, málna, citrom
zöldség|2|répa, krumpli, hagyma, káposzta, retek, karfiol, spenót, cékla, sóska, brokkoli
kutyafajta|3|uszkár, puli, tacskó, vizsla, komondor, dalmata, boxer, bernáthegyi, kuvasz, pumi
fa|2|tölgy, bükk, fenyő, akác, nyárfa, juhar, hársfa, nyírfa, fűzfa, platán
virág|2|rózsa, tulipán, nárcisz, ibolya, szegfű, liliom, muskátli, jácint, hóvirág, pipacs
madár|2|gólya, fecske, veréb, cinege, rigó, holló, varjú, sólyom, galamb, harkály, bagoly, gém
hal|3|ponty, harcsa, csuka, keszeg, süllő, pisztráng, tonhal, lazac, hering, angolna
rovar|2|hangya, méh, darázs, katica, szúnyog, légy, tücsök, szöcske, cserebogár, bolha
hüllő|4|gyík, kígyó, krokodil, teknős, kaméleon, alligátor, leguán, vipera
emlős|3|kutya, macska, ló, tehén, bálna, delfin, denevér, medve, róka, oroszlán, mókus
hangszer|2|hegedű, zongora, gitár, furulya, trombita, dob, cselló, hárfa, klarinét, fuvola
szerszám|2|kalapács, fűrész, csavarhúzó, fogó, reszelő, véső, fúró, gyalu
bútor|2|asztal, szék, ágy, szekrény, polc, fotel, kanapé, komód
ruhadarab|2|kabát, nadrág, szoknya, ing, pulóver, zokni, sapka, sál, kesztyű, harisnya
foglalkozás|2|orvos, tanár, szakács, pék, rendőr, tűzoltó, postás, ügyvéd, mérnök, kőműves, asztalos, fodrász
sportág|3|labdarúgás, kézilabda, vízilabda, úszás, vívás, atlétika, kajakozás, birkózás, tenisz, ökölvívás
szín|2|piros, kék, zöld, sárga, lila, fekete, fehér, barna, szürke, rózsaszín
hónap|2|január, február, március, április, május, június, július, augusztus, szeptember, október, november, december
a hét napja|2|hétfő, kedd, szerda, csütörtök, péntek, szombat, vasárnap
napszak|3|reggel, délelőtt, délután, este, éjszaka, hajnal
testrész|2|fej, kar, láb, váll, térd, könyök, csukló, boka, nyak
belső szerv|3|szív, tüdő, máj, vese, gyomor, lép, hasnyálmirigy
jármű|2|autó, busz, vonat, villamos, repülő, hajó, bicikli, motor, teherautó, helikopter
iskolai tantárgy|3|matematika, történelem, ének-zene, testnevelés, kémia, fizika, biológia, digitális kultúra
bolygó|3|Merkúr, Vénusz, Föld, Mars, Jupiter, Szaturnusz, Uránusz, Neptunusz
európai ország|4|Franciaország, Spanyolország, Olaszország, Lengyelország, Ausztria, Portugália, Görögország, Svédország, Norvégia, Hollandia
ázsiai ország|4|Kína, Japán, India, Vietnám, Thaiföld, Mongólia, Indonézia, Nepál
afrikai ország|5|Egyiptom, Kenya, Nigéria, Marokkó, Etiópia, Szenegál, Ghána, Tunézia
dél-amerikai ország|5|Brazília, Argentína, Peru, Chile, Kolumbia, Bolívia, Uruguay, Ecuador
európai főváros|4|Párizs, Róma, Madrid, Berlin, Bécs, Varsó, Prága, Lisszabon, Athén, London
magyar város|3|Szeged, Debrecen, Pécs, Győr, Miskolc, Eger, Sopron, Szolnok, Kecskemét, Szombathely
folyó|3|Duna, Tisza, Dráva, Rába, Körös, Maros, Rajna, Nílus, Amazonas, Volga
fém|4|vas, réz, arany, ezüst, alumínium, ólom, cink, ón, nikkel, higany
gáz halmazállapotú elem|5|oxigén, hidrogén, nitrogén, hélium, klór, neon, argon
síkidom|3|négyzet, téglalap, háromszög, kör, trapéz, rombusz, deltoid, paralelogramma
test (térbeli alakzat)|4|kocka, gömb, henger, kúp, gúla, téglatest
hosszúságmérték|3|méter, centiméter, kilométer, milliméter, deciméter
tömegmérték|3|gramm, kilogramm, tonna, dekagramm
magyar költő|5|Petőfi Sándor, Arany János, Ady Endre, József Attila, Radnóti Miklós, Kölcsey Ferenc, Vörösmarty Mihály, Weöres Sándor, Berzsenyi Dániel
magyar prózaíró|6|Jókai Mór, Mikszáth Kálmán, Móricz Zsigmond, Gárdonyi Géza, Krúdy Gyula, Kertész Imre, Fekete István
zeneszerző|5|Bartók Béla, Kodály Zoltán, Liszt Ferenc, Erkel Ferenc, Mozart, Beethoven, Bach, Chopin, Verdi
festő|5|Munkácsy Mihály, Csontváry Kosztka Tivadar, Szinyei Merse Pál, Van Gogh, Picasso, Monet, Rembrandt
magyar király|4|Szent István, Szent László, Könyves Kálmán, IV. Béla, Károly Róbert, Nagy Lajos, Hunyadi Mátyás
görög isten|5|Zeusz, Héra, Poszeidón, Athéné, Apollón, Arész, Hermész, Aphrodité, Hádész
lírai műfaj|6|óda, himnusz, elégia, epigramma, dal, ekloga
epikai műfaj|6|regény, novella, eposz, mese, monda, legenda
költői kép|6|metafora, hasonlat, megszemélyesítés, szinesztézia, metonímia
programozási nyelv|5|Python, Java, JavaScript, C++, PHP, Swift
emberi fogtípus|4|metszőfog, szemfog, kisőrlő, nagyőrlő
csont|4|combcsont, sípcsont, lapocka, kulcscsont, borda, koponya
halmazállapot-változás|5|olvadás, fagyás, párolgás, forrás, lecsapódás, szublimáció
vitamin|6|A-vitamin, C-vitamin, D-vitamin, E-vitamin, K-vitamin
sejtalkotó|6|sejtmag, mitokondrium, riboszóma, sejthártya, zöld színtest, endoplazmatikus hálózat
művelettípus|3|összeadás, kivonás, szorzás, osztás
politikai rendszer|7|demokrácia, diktatúra, monarchia, köztársaság, oligarchia
művészeti stílus|6|gótika, reneszánsz, barokk, romantika, impresszionizmus, szecesszió, klasszicizmus
SI-mértékegység|6|newton, joule, pascal, watt, volt, amper, ohm
`).map(([n, g, m]) => ({ n, g: +g, m: list(m) }));
// együtt nem használhatók, mert egy tag mindkettőbe illene
const strict = [['gyümölcs', 'fa'], ['gyümölcs', 'szín'], ['virág', 'szín'], ['emlős', 'kutyafajta'], ['testrész', 'csont'], ['testrész', 'belső szerv'], ['fém', 'szín'], ['magyar város', 'európai főváros'], ['magyar költő', 'magyar prózaíró'], ['bolygó', 'görög isten'], ['fém', 'bolygó'], ['csont', 'belső szerv'], ['SI-mértékegység', 'programozási nyelv']];
export const clash = (a, b) => strict.some(p => p.includes(a) && p.includes(b));

/* ------------------------------------------------------------------ angol: szó | magyar ; szintenként */
export const EN = {
  2: rows(`dog|kutya\ncat|macska\nhouse|ház\nsun|nap\napple|alma\nred|piros\nblue|kék\ngreen|zöld\nyellow|sárga\nblack|fekete\nwhite|fehér\none|egy\ntwo|kettő\nthree|három\nfour|négy\nfive|öt\nmilk|tej\nbread|kenyér\nwater|víz\nbook|könyv\nball|labda\nfish|hal\nbird|madár\nhorse|ló\ncow|tehén\nmother|anya\nfather|apa\nbrother|fiútestvér\nsister|lánytestvér\ntree|fa\nflower|virág\ncar|autó\nbus|busz\nschool|iskola\nteacher|tanár\nhand|kéz\nhead|fej\neye|szem\nnose|orr\nmouth|száj\nrain|eső\nsnow|hó\nmoon|hold\nstar|csillag\nbig|nagy\nsmall|kicsi\nhat|kalap\nshoes|cipő\negg|tojás\ncheese|sajt\nchair|szék\ntable|asztal\ndoor|ajtó\nwindow|ablak\nbed|ágy\npencil|ceruza\nboy|fiú\ngirl|lány\nbaby|kisbaba\nice cream|fagylalt`),
  3: rows(`breakfast|reggeli\nlunch|ebéd\ndinner|vacsora\nMonday|hétfő\nFriday|péntek\nSunday|vasárnap\nspring|tavasz\nsummer|nyár\nautumn|ősz\nwinter|tél\nkitchen|konyha\nbathroom|fürdőszoba\ngarden|kert\nstreet|utca\nshop|bolt\ntrain|vonat\nplane|repülő\nbicycle|kerékpár\nto run|futni\nto swim|úszni\nto read|olvasni\nto write|írni\nto sing|énekelni\nto dance|táncolni\nto sleep|aludni\nto eat|enni\nto drink|inni\nhappy|boldog\nsad|szomorú\ntired|fáradt\nhungry|éhes\nthirsty|szomjas\nold|öreg\nyoung|fiatal\nlong|hosszú\nshort|rövid\nfast|gyors\nslow|lassú\ncold|hideg\nhot|forró\njacket|dzseki\ntrousers|nadrág\nskirt|szoknya\ndoctor|orvos\nnurse|ápoló\npoliceman|rendőr\nfarmer|gazda\ncook|szakács\nelephant|elefánt\nmonkey|majom\nsheep|juh\nmouse|egér\nduck|kacsa\nrabbit|nyúl\npotato|burgonya\ncarrot|répa\nonion|hagyma\nstrawberry|eper\ngrapes|szőlő\nlemon|citrom\nsugar|cukor\nsalt|só\nbutter|vaj\nfriend|barát\nfamily|család`),
  4: rows(`weather|időjárás\ncloud|felhő\nwind|szél\nstorm|vihar\nmountain|hegy\nriver|folyó\nlake|tó\nforest|erdő\nisland|sziget\nbeach|strand\nbridge|híd\nchurch|templom\nhospital|kórház\nlibrary|könyvtár\nmuseum|múzeum\nairport|repülőtér\nticket|jegy\nto buy|venni\nto sell|eladni\nto learn|tanulni\nto teach|tanítani\nto forget|elfelejteni\nto remember|emlékezni\nto build|építeni\nto win|nyerni\nto lose|veszíteni\nto borrow|kölcsönkérni\nto choose|választani\nexpensive|drága\ncheap|olcsó\ndangerous|veszélyes\nsafe|biztonságos\nboring|unalmas\ninteresting|érdekes\ndifficult|nehéz (feladat)\neasy|könnyű\nbrave|bátor\nclever|okos\nlazy|lusta\nhard-working|szorgalmas\npolite|udvarias\nnoisy|zajos\nquiet|csendes\nempty|üres\nfull|tele\nheavy|nehéz (súlyú)\nstomach|gyomor\nshoulder|váll\nknee|térd\ntooth|fog\nheadache|fejfájás\nmedicine|gyógyszer\nyesterday|tegnap\ntomorrow|holnap\nalways|mindig\nnever|soha\nsometimes|néha\noften|gyakran\nneighbour|szomszéd\ncousin|unokatestvér\nbirthday|születésnap\npresent|ajándék\nhomework|házi feladat\nlanguage|nyelv\nquestion|kérdés\nanswer|válasz`),
  5: rows(`environment|környezet\npollution|környezetszennyezés\nto recycle|újrahasznosítani\nto protect|megvédeni\nto improve|javítani\nto invent|feltalálni\nto discover|felfedezni\nto explain|elmagyarázni\nto agree|egyetérteni\nto argue|vitatkozni\nto apologise|bocsánatot kérni\nto decide|dönteni\nto increase|növekedni\nto avoid|elkerülni\nto suggest|javasolni\nexperience|tapasztalat\nknowledge|tudás\nopportunity|lehetőség\nadvantage|előny\ndisadvantage|hátrány\nsuccess|siker\nfailure|kudarc\ndecision|döntés\nopinion|vélemény\nhealth|egészség\ndisease|betegség\ninjury|sérülés\ntreatment|kezelés\naccident|baleset\nemergency|vészhelyzet\ngovernment|kormány\nlaw|törvény\nright|jog\nsociety|társadalom\nreliable|megbízható\ngenerous|nagylelkű\nselfish|önző\nstubborn|makacs\ncurious|kíváncsi\nambitious|törekvő\njealous|féltékeny\nembarrassed|zavarban lévő\ndisappointed|csalódott\nexcited|izgatott\nproud|büszke\nancient|ősi\nmodern|korszerű\nuseful|hasznos\nuseless|haszontalan\nnecessary|szükséges\npossible|lehetséges\nimpossible|lehetetlen\nalthough|bár\nhowever|azonban\ntherefore|ezért\nbecause|mert\nunless|hacsak nem\nduring|közben\nsalary|fizetés\nemployee|alkalmazott\ncustomer|vásárló\nto apply for|jelentkezni valamire`),
  6: rows(`to achieve|elérni (célt)\nto afford|megengedni magának\nto encourage|bátorítani\nto persuade|meggyőzni\nto prevent|megelőzni\nto require|megkövetelni\nto complain|panaszkodni\nto admit|beismerni\nto deny|tagadni\nto refuse|visszautasítani\nto reduce|csökkenteni\nto provide|biztosítani, nyújtani\nto establish|megalapítani\nto estimate|megbecsülni\nto investigate|kivizsgálni\nto participate|részt venni\nawareness|tudatosság\nbehaviour|viselkedés\nconsequence|következmény\nevidence|bizonyíték\ninfluence|befolyás\nrelationship|kapcsolat\nresponsibility|felelősség\nrequirement|követelmény\nresearch|kutatás\nsolution|megoldás\nthreat|fenyegetés\nequality|egyenlőség\nunemployment|munkanélküliség\neconomy|gazdaság\nheritage|örökség\nclimate change|éghajlatváltozás\nrenewable|megújuló\nsustainable|fenntartható\nendangered|veszélyeztetett\naccurate|pontos\nadequate|megfelelő, elegendő\nconfident|magabiztos\nconvenient|kényelmes, alkalmas\nefficient|hatékony\nsignificant|jelentős\nobvious|nyilvánvaló\nrecent|legutóbbi, friss\nsevere|súlyos\nsimilar|hasonló\nvarious|különféle\ndespite|valami ellenére\nwhereas|míg, ellenben\nmoreover|továbbá\notherwise|máskülönben\neventually|végül\nactually|valójában\nto give up|feladni\nto look after|gondoskodni valakiről\nto put off|elhalasztani\nto turn down|lehalkítani (hangot)\nto find out|megtudni, kideríteni\nto run out of|kifogyni valamiből\nto look forward to|nagyon várni valamit\nto get along with|jól kijönni valakivel`),
  7: rows(`to acknowledge|tudomásul venni\nto anticipate|előre látni\nto assess|felmérni, értékelni\nto contribute|hozzájárulni\nto enhance|fokozni, javítani\nto facilitate|megkönnyíteni\nto implement|bevezetni, életbe léptetni\nto neglect|elhanyagolni\nto overcome|legyőzni, leküzdeni\nto undermine|aláásni\nto withdraw|visszavonni\nto exaggerate|túlozni\nto emphasise|hangsúlyozni\nambiguous|kétértelmű\ncomprehensive|átfogó\ncontroversial|vitatott\ncoherent|összefüggő\ninevitable|elkerülhetetlen\nreluctant|vonakodó\nsophisticated|kifinomult\nsubtle|árnyalt, alig észrevehető\nsubstantial|számottevő, jelentős\nvulnerable|sebezhető\nwidespread|széles körben elterjedt\ninsight|bepillantás, meglátás\nfeasible|megvalósítható\nframework|keret, keretrendszer\nguideline|irányelv\nincentive|ösztönző\nobstacle|akadály\nprejudice|előítélet\nproficiency|jártasság\nscarcity|szűkösség, hiány\nshortcoming|hiányosság\nthreshold|küszöbérték\nwelfare|jólét\nbias|részrehajlás\ndrawback|hátulütő\nassumption|feltételezés\nimplication|következmény, burkolt jelentés\nnevertheless|mindazonáltal\nhence|ennélfogva\nalbeit|noha\nthoroughly|alaposan\npresumably|feltehetően\nto account for|magyarázatot adni valamire\nto bring up|szóba hozni, felnevelni\nto carry out|végrehajtani\nto come up with|kitalálni, előállni valamivel\nto cut down on|csökkenteni a fogyasztását\nto do without|meglenni valami nélkül\nto fall behind|lemaradni\nto get over|túltenni magát valamin\nto rule out|kizárni (lehetőséget)\nto set off|útnak indulni\nto take over|átvenni (irányítást)`),
};
export const EN_OPP = rows(`
big|small|2
hot|cold|2
happy|sad|2
old|new|2
fast|slow|2
day|night|2
up|down|2
open|closed|3
long|short|3
early|late|3
clean|dirty|3
heavy|light|3
rich|poor|3
full|empty|3
strong|weak|3
wet|dry|3
buy|sell|4
win|lose|4
remember|forget|4
arrive|leave|4
expensive|cheap|4
noisy|quiet|4
dangerous|safe|4
increase|decrease|5
success|failure|5
accept|refuse|5
generous|mean|5
ancient|modern|5
admit|deny|6
include|exclude|6
temporary|permanent|6
maximum|minimum|6
deep|shallow|6
guilty|innocent|6
expand|shrink|7
scarce|abundant|7
artificial|natural|7
voluntary|compulsory|7
encourage|discourage|7
`);
// rendhagyó igék: jelentés | I. | II. | III. ; szint
export const IRREG = rows(`
lenni|be|was/were|been|4
menni|go|went|gone|4
enni|eat|ate|eaten|4
inni|drink|drank|drunk|4
látni|see|saw|seen|4
adni|give|gave|given|4
venni (kézbe)|take|took|taken|4
jönni|come|came|come|4
írni|write|wrote|written|4
úszni|swim|swam|swum|4
futni|run|ran|run|4
csinálni|do|did|done|4
venni (vásárolni)|buy|bought|bought|4
találni|find|found|found|4
gondolni|think|thought|thought|4
beszélni|speak|spoke|spoken|4
énekelni|sing|sang|sung|4
aludni|sleep|slept|slept|4
készíteni|make|made|made|4
mondani|say|said|said|4
tudni|know|knew|known|5
vezetni (autót)|drive|drove|driven|5
repülni|fly|flew|flown|5
elkezdeni|begin|began|begun|5
eltörni|break|broke|broken|5
választani|choose|chose|chosen|5
rajzolni|draw|drew|drawn|5
felejteni|forget|forgot|forgotten|5
viselni|wear|wore|worn|5
tanítani|teach|taught|taught|5
elkapni|catch|caught|caught|5
elveszíteni|lose|lost|lost|5
találkozni|meet|met|met|5
küldeni|send|sent|sent|5
építeni|build|built|built|5
érezni|feel|felt|felt|5
tartani|keep|kept|kept|5
elhagyni|leave|left|left|5
állni|stand|stood|stood|5
megérteni|understand|understood|understood|5
nőni|grow|grew|grown|5
dobni|throw|threw|thrown|5
elrejteni|hide|hid|hidden|6
felkelni (nap, ár)|rise|rose|risen|6
rázni|shake|shook|shaken|6
lopni|steal|stole|stolen|6
felébredni|wake|woke|woken|6
harapni|bite|bit|bitten|6
fagyni|freeze|froze|frozen|6
megbocsátani|forgive|forgave|forgiven|6
harcolni|fight|fought|fought|6
bánni valakivel, üzletelni|deal|dealt|dealt|6
kitűnni, ragyogni|shine|shone|shone|6
elterjeszteni|spread|spread|spread|6
keresni, kutatni|seek|sought|sought|7
tűrni, viselni|bear|bore|borne|7
lefektetni|lay|laid|laid|7
feküdni|lie|lay|lain|7
megesküdni|swear|swore|sworn|7
kötni|bind|bound|bound|7
`);
// angol nyelvtan: mondat ___ | helyes | rossz | rossz
export const EN_GRAM = {
  3: rows(`
I ___ ten years old.|am|is|are
She ___ my sister.|is|am|are
They ___ at school.|are|is|am
We ___ got a dog.|have|has|are
He ___ got a red bike.|has|have|is
I ___ like fish.|don't|doesn't|isn't
She ___ like milk.|doesn't|don't|isn't
There ___ two cats in the garden.|are|is|be
There ___ a book on the table.|is|are|am
This is ___ apple.|an|a|two
I have ___ dog.|a|an|two
Can you ___?|swim|swims|swimming
The cat is ___ the chair.|under|and|of
___ is your name?|What|Who|Where
___ is the ball? It is in the box.|Where|What|Who
How ___ are you?|old|many|much
I get up ___ seven o'clock.|at|on|in
My birthday is ___ May.|in|on|at
We play football ___ Monday.|on|at|in
Look! The boy is ___.|running|run|runs
I am ___ a book now.|reading|read|reads
She ___ to school every day.|goes|go|going
He ___ breakfast at eight.|has|have|having
I have two ___.|cats|cat|cates
Three ___ are playing.|children|childs|child
This is Tom. ___ is my friend.|He|She|It
This is Anna. ___ is my friend.|She|He|It
That is my dog. ___ name is Rex.|Its|It|Her
Do you ___ ice cream?|like|likes|liking
How ___ apples have you got?|many|much|old
Whose bag is this? It's ___.|mine|my|me
Do you live in a house? Yes, I ___.|do|am|have
Is she a teacher? No, she ___.|isn't|doesn't|aren't
Please, ___ the door!|open|opens|opening
Let's ___ a game!|play|plays|playing
`),
  4: rows(`
I ___ TV yesterday.|watched|watch|watches
She ___ to London last year.|went|goes|gone
Did you ___ the film?|see|saw|seen
They ___ go to the party last night.|didn't|don't|weren't
We ___ at home on Sunday.|were|was|did
My brother is ___ than me.|taller|tall|tallest
This is the ___ house in the street.|biggest|bigger|big
A car is ___ expensive than a bike.|more|most|much
Look, it ___!|is raining|rains|rained
He usually ___ up at six.|gets|get|is getting
What ___ you doing now?|are|do|is
I'm going ___ visit my grandmother.|to|for|at
There isn't ___ milk in the fridge.|any|some|many
I would like ___ water, please.|some|any|many
How ___ sugar do you need?|much|many|lot
You ___ eat so many sweets.|shouldn't|aren't|don't have
I have ___ been to Spain.|never|ever|yet
She sings very ___.|well|good|nice
He drives ___.|carefully|careful|care
We had lunch and ___ we went home.|then|than|that
I was tired, ___ I went to bed.|so|because|but
The film ___ at eight o'clock every evening.|starts|start|starting
Where ___ she live?|does|do|is
Who ___ this book? Jókai did.|wrote|writes|writing
You must ___ quiet in the library.|be|to be|being
He's good ___ maths.|at|in|on
I'm interested ___ history.|in|on|at
We arrived ___ the airport at noon.|at|to|on
My room is ___ than yours.|better|gooder|best
I ___ help you tomorrow. I promise.|will|am|was
Is there a bank ___ here?|near|next|between
She is the girl ___ lives next door.|who|which|what
Have you got ___ brothers or sisters?|any|a|much
These shoes are ___ small for me.|too|to|enough
`),
  5: rows(`
If it rains, we ___ at home.|will stay|stayed|would stay
I have ___ finished my homework.|already|yet|ago
Have you done it ___?|yet|still|ago
She has lived here ___ 2015.|since|for|from
We have known each other ___ ten years.|for|since|ago
When I arrived, they ___ dinner.|were having|have|are having
This castle ___ in 1500.|was built|built|is building
English ___ all over the world.|is spoken|speaks|is speaking
You ___ smoke here. It's forbidden.|mustn't|don't have to|needn't
You ___ come if you don't want to.|don't have to|mustn't|can't
I enjoy ___ books.|reading|to read|read
She wants ___ a doctor.|to become|becoming|become
He asked me where I ___.|lived|did live|do live
The man ___ car was stolen called the police.|whose|who|which
I ___ to play tennis when I was a child.|used|use|was used
He is ___ tired to walk.|too|enough|so
She isn't old ___ to drive.|enough|too|so
I ___ my keys. I can't find them.|have lost|lost since|was losing
We ___ to the cinema last night.|went|have gone|have been
If I ___ you, I would say sorry.|were|am|will be
Turn ___ the light, it's dark!|on|off|in
I can't find my glasses. I'm looking ___ them.|for|after|at
She is used to ___ early.|getting up|get up|got up
Neither Tom ___ Peter came.|nor|or|and
There were ___ people than last year.|fewer|less|least
It was ___ a good film that I saw it twice.|such|so|very
I'd rather ___ at home tonight.|stay|to stay|staying
You've been to Rome, ___ you?|haven't|didn't|aren't
She can swim, ___ she?|can't|doesn't|isn't
The book was ___ by a young author.|written|wrote|writing
He told me ___ late.|not to be|to not|don't be
Everyone ___ happy with the result.|was|were|are
`),
  6: rows(`
If I had known, I ___ you.|would have told|would tell|will tell
By the time we arrived, the train ___.|had left|has left|leaves
I wish I ___ speak French.|could|can|will
He suggested ___ a taxi.|taking|to take|take
She denied ___ the window.|breaking|to break|break
The house is being ___ at the moment.|painted|painting|paint
I had my hair ___ yesterday.|cut|cutted|cutting
He must ___ forgotten about the meeting.|have|has|had
Despite ___ tired, she went on working.|being|she was|of being
___ he was ill, he went to work.|Although|Despite|However
This time tomorrow I ___ on the beach.|will be lying|will lie|lie
She said she ___ me the next day.|would call|will call|calls
I'd like to know what time ___.|the train leaves|does the train leave|leaves the train
You'd better ___ a doctor.|see|to see|seeing
He was made ___ the room.|to clean|clean|cleaning
We were not allowed ___ in.|to go|going|go
The more you practise, the ___ you get.|better|best|good
I'm not used to ___ on the left.|driving|drive|drove
She has been working here ___ last May.|since|for|from
It's high time we ___ home.|went|go|will go
Hardly ___ I sat down when the phone rang.|had|have|did
He apologised ___ being late.|for|of|about
I can't help ___ about it.|thinking|to think|think
Unless you ___, you will fail.|study|don't study|will study
There's no point ___ waiting.|in|of|to
Either you ___ your brother has to do it.|or|nor|and
She's the best singer I have ___ heard.|ever|never|yet
The police ___ looking for him.|are|is|was
I don't mind ___ the washing-up.|doing|to do|do
He is said ___ very rich.|to be|being|be
`),
  7: rows(`
Not only ___ late, but he also forgot the tickets.|was he|he was|he is
Had I known about it, I ___ earlier.|would have come|would come|came
If only I ___ harder for the exam!|had studied|have studied|study
No sooner ___ the door than the bell rang.|had I closed|I had closed|I closed
She insisted ___ paying for dinner.|on|for|to
He was accused ___ stealing the money.|of|for|with
It is essential that he ___ present.|be|is being|will
Having ___ the letter, she started to cry.|read|been reading|reading
I would sooner you ___ smoke here.|didn't|don't|won't
He behaves as if he ___ the boss.|were|will be|has been
Rarely ___ such a beautiful sunset.|have I seen|I have seen|I saw
The report, ___ was published today, is shocking.|which|that|what
She can't ___ left yet; her coat is still here.|have|has|had
By 2030 they ___ the new bridge.|will have finished|will finish|finish
You needn't ___ so much food; we had plenty.|have bought|buy|to buy
___ to popular belief, bats are not blind.|Contrary|Opposite|Against
The project was put ___ because of the storm.|off|out|up
I'm looking forward to ___ from you.|hearing|hear|heard
He succeeded ___ the exam.|in passing|to pass|passing
What I need ___ a good rest.|is|are|be
Were it not for your help, I ___ lost.|would be|will be|am
She is capable ___ solving the problem.|of|to|for
It's no use ___ over spilt milk.|crying|to cry|cry
So ___ was the film that we fell asleep.|boring|bored|bore
The number of students ___ increasing.|is|are|have
Each of the players ___ a medal.|was given|were given|have given
On no account ___ this button.|should you press|you should press|you press
He regretted ___ rude to her.|having been|to be|be
Supposing you ___ the lottery, what would you do?|won|win|will win
I'd prefer you ___ anyone.|not to tell|not telling|don't tell
`),
};

/* ------------------------------------------------------------------ földrajz */
// ország | főváros | földrész | csoport
export const CAPITALS = rows(`
Magyarország|Budapest|Európa|3
Ausztria|Bécs|Európa|3
Szlovákia|Pozsony|Európa|3
Ukrajna|Kijev|Európa|3
Románia|Bukarest|Európa|3
Szerbia|Belgrád|Európa|3
Horvátország|Zágráb|Európa|3
Szlovénia|Ljubljana|Európa|3
Németország|Berlin|Európa|3
Franciaország|Párizs|Európa|3
Olaszország|Róma|Európa|3
Spanyolország|Madrid|Európa|3
Lengyelország|Varsó|Európa|3
Csehország|Prága|Európa|3
Görögország|Athén|Európa|3
Egyesült Királyság|London|Európa|3
Portugália|Lisszabon|Európa|4
Hollandia|Amszterdam|Európa|4
Belgium|Brüsszel|Európa|4
Svájc|Bern|Európa|4
Svédország|Stockholm|Európa|4
Norvégia|Oslo|Európa|4
Finnország|Helsinki|Európa|4
Dánia|Koppenhága|Európa|4
Írország|Dublin|Európa|4
Bulgária|Szófia|Európa|4
Oroszország|Moszkva|Európa|4
Izland|Reykjavík|Európa|4
Észtország|Tallinn|Európa|5
Lettország|Riga|Európa|5
Litvánia|Vilnius|Európa|5
Albánia|Tirana|Európa|5
Észak-Macedónia|Szkopje|Európa|5
Bosznia-Hercegovina|Szarajevó|Európa|5
Törökország|Ankara|Ázsia|4
Kína|Peking|Ázsia|4
Japán|Tokió|Ázsia|4
India|Újdelhi|Ázsia|4
Thaiföld|Bangkok|Ázsia|5
Vietnám|Hanoi|Ázsia|5
Dél-Korea|Szöul|Ázsia|5
Irán|Teherán|Ázsia|5
Irak|Bagdad|Ázsia|5
Mongólia|Ulánbátor|Ázsia|5
Nepál|Katmandu|Ázsia|6
Egyiptom|Kairó|Afrika|4
Marokkó|Rabat|Afrika|5
Kenya|Nairobi|Afrika|5
Etiópia|Addisz-Abeba|Afrika|6
Nigéria|Abuja|Afrika|6
Szenegál|Dakar|Afrika|6
Tunézia|Tunisz|Afrika|5
Algéria|Algír|Afrika|6
Ghána|Accra|Afrika|6
Amerikai Egyesült Államok|Washington|Észak-Amerika|4
Kanada|Ottawa|Észak-Amerika|4
Mexikó|Mexikóváros|Észak-Amerika|4
Kuba|Havanna|Észak-Amerika|5
Brazília|Brazíliaváros|Dél-Amerika|5
Argentína|Buenos Aires|Dél-Amerika|5
Chile|Santiago|Dél-Amerika|5
Peru|Lima|Dél-Amerika|5
Kolumbia|Bogotá|Dél-Amerika|6
Venezuela|Caracas|Dél-Amerika|6
Uruguay|Montevideo|Dél-Amerika|6
Ausztrália|Canberra|Ausztrália és Óceánia|4
Új-Zéland|Wellington|Ausztrália és Óceánia|5
`);
export const COUNTIES = rows(`
Baranya|Pécs
Bács-Kiskun|Kecskemét
Békés|Békéscsaba
Borsod-Abaúj-Zemplén|Miskolc
Csongrád-Csanád|Szeged
Fejér|Székesfehérvár
Győr-Moson-Sopron|Győr
Hajdú-Bihar|Debrecen
Heves|Eger
Jász-Nagykun-Szolnok|Szolnok
Komárom-Esztergom|Tatabánya
Nógrád|Salgótarján
Somogy|Kaposvár
Szabolcs-Szatmár-Bereg|Nyíregyháza
Tolna|Szekszárd
Vas|Szombathely
Veszprém|Veszprém
Zala|Zalaegerszeg
`).filter(x => x[0] !== 'Veszprém');

/* ------------------------------------------------------------------ kémia: név | jel | rendszám | moláris tömeg (kerekítve) */
export const ELEMENTS = rows(`
hidrogén|H|1|1
hélium|He|2|4
lítium|Li|3|7
bór|B|5|11
szén|C|6|12
nitrogén|N|7|14
oxigén|O|8|16
fluor|F|9|19
neon|Ne|10|20
nátrium|Na|11|23
magnézium|Mg|12|24
alumínium|Al|13|27
szilícium|Si|14|28
foszfor|P|15|31
kén|S|16|32
klór|Cl|17|35,5
argon|Ar|18|40
kálium|K|19|39
kalcium|Ca|20|40
króm|Cr|24|52
mangán|Mn|25|55
vas|Fe|26|56
nikkel|Ni|28|59
réz|Cu|29|63,5
cink|Zn|30|65
bróm|Br|35|80
ezüst|Ag|47|108
ón|Sn|50|119
jód|I|53|127
bárium|Ba|56|137
platina|Pt|78|195
arany|Au|79|197
higany|Hg|80|201
ólom|Pb|82|207
urán|U|92|238
`);
// vegyület | képlet (HTML) | atomok
export const COMPOUND = [
  ['víz', 'H2O', { H: 2, O: 1 }], ['szén-dioxid', 'CO2', { C: 1, O: 2 }], ['szén-monoxid', 'CO', { C: 1, O: 1 }], ['ammónia', 'NH3', { N: 1, H: 3 }], ['metán', 'CH4', { C: 1, H: 4 }],
  ['konyhasó (nátrium-klorid)', 'NaCl', { Na: 1, Cl: 1 }], ['kénsav', 'H2SO4', { H: 2, S: 1, O: 4 }], ['sósav (hidrogén-klorid)', 'HCl', { H: 1, Cl: 1 }], ['salétromsav', 'HNO3', { H: 1, N: 1, O: 3 }],
  ['nátrium-hidroxid', 'NaOH', { Na: 1, O: 1, H: 1 }], ['mészkő (kalcium-karbonát)', 'CaCO3', { Ca: 1, C: 1, O: 3 }], ['égetett mész (kalcium-oxid)', 'CaO', { Ca: 1, O: 1 }], ['oltott mész (kalcium-hidroxid)', 'Ca(OH)2', { Ca: 1, O: 2, H: 2 }],
  ['szőlőcukor', 'C6H12O6', { C: 6, H: 12, O: 6 }], ['etanol', 'C2H5OH', { C: 2, H: 6, O: 1 }], ['ecetsav', 'CH3COOH', { C: 2, H: 4, O: 2 }], ['kén-dioxid', 'SO2', { S: 1, O: 2 }], ['magnézium-oxid', 'MgO', { Mg: 1, O: 1 }],
  ['hidrogén-peroxid', 'H2O2', { H: 2, O: 2 }], ['etán', 'C2H6', { C: 2, H: 6 }], ['propán', 'C3H8', { C: 3, H: 8 }], ['acetilén (etin)', 'C2H2', { C: 2, H: 2 }], ['foszforsav', 'H3PO4', { H: 3, P: 1, O: 4 }], ['kén-hidrogén', 'H2S', { H: 2, S: 1 }],
  ['szódabikarbóna', 'NaHCO3', { Na: 1, H: 1, C: 1, O: 3 }], ['kálium-klorid', 'KCl', { K: 1, Cl: 1 }], ['alumínium-oxid', 'Al2O3', { Al: 2, O: 3 }], ['vas(III)-oxid', 'Fe2O3', { Fe: 2, O: 3 }],
];

/* ------------------------------------------------------------------ történelem: év | esemény | csoport */
export const HISTORY = rows(`
-776|az első feljegyzett olümpiai játékok|5
-753|Róma alapítása a hagyomány szerint|4
-490|a marathóni csata|4
-44|Julius Caesar meggyilkolása|5
476|a Nyugatrómai Birodalom bukása|4
800|Nagy Károly császárrá koronázása|5
895|a honfoglalás kezdete|4
955|az augsburgi vereség|5
1000|Szent István királlyá koronázása|4
1054|a nagy egyházszakadás|6
1066|a hastingsi csata|6
1222|az Aranybulla kiadása|4
1241|a muhi csata|4
1301|az Árpád-ház kihalása|5
1335|a visegrádi királytalálkozó|5
1456|a nándorfehérvári diadal|4
1458|Hunyadi Mátyás királlyá választása|4
1492|Amerika felfedezése|4
1514|a Dózsa György vezette parasztháború|5
1517|a reformáció kezdete|5
1526|a mohácsi csata|4
1541|Buda török kézre kerülése|5
1552|Eger várának sikeres védelme|4
1566|Szigetvár ostroma, Zrínyi Miklós halála|5
1618|a harmincéves háború kitörése|6
1686|Buda visszafoglalása a töröktől|5
1703|a Rákóczi-szabadságharc kezdete|4
1711|a szatmári béke|5
1776|az amerikai Függetlenségi Nyilatkozat|5
1789|a francia forradalom kitörése|5
1815|a waterlooi csata|6
1825|a reformkor kezdete Magyarországon|5
1848|a pesti forradalom|4
1849|a világosi fegyverletétel|5
1867|az osztrák–magyar kiegyezés|5
1873|Pest, Buda és Óbuda egyesítése|5
1896|a millenniumi ünnepségek|5
1914|az első világháború kitörése|4
1917|a bolsevik hatalomátvétel Oroszországban|6
1920|a trianoni békeszerződés|5
1929|a nagy gazdasági világválság kezdete|6
1939|a második világháború kitörése|4
1945|a második világháború vége|4
1956|a magyar forradalom és szabadságharc|4
1961|a berlini fal megépítése|6
1969|az első holdra szállás|4
1989|a berlini fal leomlása|5
1991|a Szovjetunió felbomlása|6
1999|Magyarország belépése a NATO-ba|6
2004|Magyarország belépése az Európai Unióba|4
`).map(([y, e, g]) => ({ y: +y, e, g: +g }));

/* ------------------------------------------------------------------ irodalom: szerző | mű | csoport */
export const WORKS = rows(`
Petőfi Sándor|János vitéz|4
Petőfi Sándor|Nemzeti dal|4
Petőfi Sándor|Az alföld|4
Petőfi Sándor|Szeptember végén|5
Arany János|Toldi|4
Arany János|A walesi bárdok|5
Arany János|Családi kör|4
Arany János|Ágnes asszony|6
Arany János|Szondi két apródja|6
Kölcsey Ferenc|Himnusz|4
Kölcsey Ferenc|Huszt|6
Vörösmarty Mihály|Szózat|4
Vörösmarty Mihály|Csongor és Tünde|6
Vörösmarty Mihály|A vén cigány|7
Vörösmarty Mihály|Előszó|7
Jókai Mór|Az arany ember|5
Jókai Mór|A kőszívű ember fiai|5
Jókai Mór|A nagyenyedi két fűzfa|4
Mikszáth Kálmán|Szent Péter esernyője|5
Mikszáth Kálmán|A jó palócok|6
Mikszáth Kálmán|Beszterce ostroma|6
Gárdonyi Géza|Egri csillagok|4
Gárdonyi Géza|A láthatatlan ember|5
Móricz Zsigmond|Légy jó mindhalálig|5
Móricz Zsigmond|Hét krajcár|5
Móricz Zsigmond|Rokonok|7
Móricz Zsigmond|Barbárok|7
Molnár Ferenc|A Pál utcai fiúk|4
Molnár Ferenc|Liliom|7
Ady Endre|Párisban járt az Ősz|6
Ady Endre|A magyar Ugaron|6
Ady Endre|Őrizem a szemed|6
Ady Endre|Góg és Magóg fia vagyok én|7
József Attila|Mama|4
József Attila|Külvárosi éj|7
József Attila|Tiszta szívvel|6
József Attila|A Dunánál|7
József Attila|Születésnapomra|5
Babits Mihály|Jónás könyve|7
Babits Mihály|Esti kérdés|7
Kosztolányi Dezső|Édes Anna|6
Kosztolányi Dezső|Hajnali részegség|7
Kosztolányi Dezső|Esti Kornél|7
Radnóti Miklós|Nem tudhatom|5
Radnóti Miklós|Hetedik ecloga|7
Radnóti Miklós|Erőltetett menet|7
Karinthy Frigyes|Tanár úr kérem|5
Karinthy Frigyes|Így írtok ti|7
Katona József|Bánk bán|6
Madách Imre|Az ember tragédiája|7
Örkény István|Egyperces novellák|6
Örkény István|Tóték|7
Kertész Imre|Sorstalanság|7
Szabó Magda|Abigél|5
Szabó Magda|Az ajtó|7
Szabó Magda|Tündér Lala|4
Tamási Áron|Ábel a rengetegben|6
Fekete István|Tüskevár|4
Fekete István|Vuk|4
Weöres Sándor|Bóbita|4
Csokonai Vitéz Mihály|A Reményhez|6
Csokonai Vitéz Mihály|Dorottya|7
Berzsenyi Dániel|A közelítő tél|7
Berzsenyi Dániel|A magyarokhoz|6
Balassi Bálint|Egy katonaének|6
Zrínyi Miklós|Szigeti veszedelem|6
Janus Pannonius|Pannónia dicsérete|6
Homérosz|Odüsszeia|5
Homérosz|Iliász|6
Szophoklész|Antigoné|6
Szophoklész|Oidipusz király|7
William Shakespeare|Romeo és Júlia|5
William Shakespeare|Hamlet|6
Dante Alighieri|Isteni színjáték|6
Miguel de Cervantes|Don Quijote|6
Molière|Tartuffe|6
Johann Wolfgang Goethe|Faust|7
Victor Hugo|A nyomorultak|6
Lev Tolsztoj|Háború és béke|7
Fjodor Dosztojevszkij|Bűn és bűnhődés|7
Charles Dickens|Twist Olivér|5
Antoine de Saint-Exupéry|A kis herceg|4
Franz Kafka|Az átváltozás|7
George Orwell|1984|6
Albert Camus|Közöny|7
Anton Csehov|Sirály|7
Gogol|A köpönyeg|7
Puskin|Anyegin|7
Jules Verne|80 nap alatt a Föld körül|4
Daniel Defoe|Robinson Crusoe|4
Jonathan Swift|Gulliver utazásai|4
Mark Twain|Tom Sawyer kalandjai|4
`);

/* ------------------------------------------------------------------ kérdések: kérdés | helyes | rossz | rossz | rossz */
export const QUIZ = {
  1: rows(`
Melyik állat ad tejet?|🐄|🦁|🐟|🦆
Melyik állat tud repülni?|🦅|🐘|🐢|🐷
Melyik állat él a vízben?|🐟|🐴|🐱|🐒
Melyiket vesszük fel télen?|🧤|🩳|👙|🕶️
Mi süt az égen nappal?|☀️|🌙|💡|🕯️
Mit látunk éjjel az égen?|🌙|☀️|🌈|🦋
Mivel vágunk papírt?|✂️|🥄|🪥|🔑
Mivel mosunk fogat?|🪥|✏️|🔨|🥄
Mivel eszünk levest?|🥄|✂️|🖍️|🔑
Mi véd meg az esőtől?|☂️|🕶️|🎈|🧸
Melyik gyümölcs sárga?|🍌|🍓|🍇|🍒
Melyik gyümölcs piros?|🍓|🍌|🥝|🍋
Melyik állat készít mézet?|🐝|🐞|🕷️|🐌
Melyik állat viszi a hátán a házát?|🐌|🐇|🐝|🐸
Melyik állat ugat?|🐶|🐱|🐮|🐔
Melyik állat nyávog?|🐱|🐶|🐸|🐴
Melyik állatnak van ormánya?|🐘|🦒|🦓|🐻
Melyik állatnak hosszú a nyaka?|🦒|🐘|🐻|🐭
Melyik állat csíkos?|🦓|🐘|🐷|🐻
Mivel közlekedünk a levegőben?|✈️|🚢|🚌|🚲
Mivel közlekedünk a tengeren?|🚢|🚗|🚆|🚲
Mi jár síneken?|🚆|🚗|🚲|✈️
Ki oltja el a tüzet?|👩‍🚒|👩‍🍳|👩‍🎨|👩‍🏫
Ki gyógyítja meg a beteget?|👩‍⚕️|👩‍🚒|👩‍🌾|👩‍🎨
Ki főz az étteremben?|👩‍🍳|👮|👩‍✈️|👩‍🔧
Melyik hideg?|🍦|🔥|☕|🍲
Melyik forró?|🔥|🧊|❄️|🍦
Mivel hallunk?|👂|👃|👁️|👄
Mivel látunk?|👁️|👂|👃|🦶
Mivel szagolunk?|👃|👂|👁️|✋
Mit eszik szívesen a nyuszi?|🥕|🍖|🍕|🧀
Mit szeret az egér?|🧀|🧦|🔑|🎈
Min alszunk?|🛏️|🚲|🪜|🛁
Hol fürdünk?|🛁|🛏️|🪑|🚪
Mivel nyitjuk ki a zárt ajtót?|🔑|🥄|✏️|🧸
Melyik hangszer?|🎸|⚽|🔨|📕
Mivel rajzolunk?|🖍️|🍴|🔑|🧦
Mit húzunk a lábunkra?|🧦|🧢|🧤|🧣
Mit teszünk a fejünkre?|🧢|🧦|👖|👟
Melyiknek van szárnya?|🦋|🐛|🐢|🐟
Mi nő a fán?|🍎|🥕|🥔|🧅
Mi nő a föld alatt?|🥕|🍒|🍌|🍎
Melyik állat tojik tojást?|🐔|🐶|🐱|🐴
Melyik állat ugrál nagyokat?|🦘|🐢|🐌|🐘
Melyik játék?|🧸|🔨|🧅|🚿
Mi esik télen az égből?|❄️|🍂|🌸|🍎
Melyik állat alszik nappal, és jár éjjel?|🦉|🐓|🦋|🐝
Melyik állat sző hálót?|🕷️|🐜|🐞|🦗
Mire nézünk, ha tudni akarjuk, mennyi az idő?|⏰|🪞|📕|🧭
Mit gyújtunk meg a születésnapi tortán?|🕯️|💡|🔦|🎁
`),
  2: rows(`
Hány nap van egy héten?|hét|öt|tíz|tizenkettő
Melyik évszakban esik a hó?|télen|nyáron|tavasszal|ősszel
Melyik hónappal kezdődik az év?|január|március|szeptember|december
Mi Magyarország fővárosa?|Budapest|Debrecen|Szeged|Győr
Milyen színű a magyar zászló alsó csíkja?|zöld|piros|fehér|kék
Melyik állat rovar?|katica|mókus|béka|csiga
Hány lába van a póknak?|nyolc|hat|négy|tíz
Hány lába van a hangyának?|hat|nyolc|négy|kettő
Melyik állat emlős?|bálna|cápa|béka|sas
Mit isznak a növények?|vizet|tejet|teát|olajat
Melyik évszak jön a tavasz után?|nyár|ősz|tél|nincs több
Miből készül a kenyér?|lisztből|sajtból|homokból|cukorból
Miből készül a sajt?|tejből|vízből|lisztből|almából
Melyik közlekedési lámpánál szabad átmenni?|zöld|piros|sárga|kék
Hány hónap van egy évben?|tizenkettő|tíz|hét|harminc
Melyik állat vándorol délre ősszel?|gólya|veréb|galamb|varjú
Melyik érzékszervünkkel ízlelünk?|a nyelvünkkel|az orrunkkal|a fülünkkel|a szemünkkel
Hány óra van egy napban?|huszonnégy|tizenkettő|hatvan|hét
Melyik nap jön szerda után?|csütörtök|kedd|péntek|hétfő
Mikor van karácsony?|decemberben|júniusban|októberben|márciusban
Melyik a legnagyobb tavunk?|Balaton|Velencei-tó|Fertő tó|Tisza-tó
Melyik folyó szeli ketté Budapestet?|Duna|Tisza|Dráva|Rába
Mit csinál a medve télen?|téli álmot alszik|délre repül|úszni tanul|tojást rak
Melyik része a növénynek van a földben?|gyökér|virág|levél|termés
Mi lesz a hernyóból?|lepke|béka|csiga|madár
Mi lesz az ebihalból?|béka|hal|kígyó|gyík
Melyik szervünk dobog a mellkasunkban?|szív|gyomor|agy|máj
Mi a víz fagyott alakja?|jég|gőz|köd|felhő
Kit hívunk, ha tűz van?|a tűzoltókat|a postást|a fodrászt|a pékeket
Hányas számot hívjuk Európában bármilyen vészhelyzetben?|112|100|999|555
Melyik állat él tanyán?|tehén|tigris|jegesmedve|kenguru
Melyik állat él az Északi-sarkon?|jegesmedve|pingvin|zsiráf|teve
Mi a fák zöld része?|levél|kéreg|gyökér|törzs
Melyik gyümölcsnek van magja a külsején?|eper|alma|szőlő|dinnye
Hány perc van egy órában?|hatvan|száz|harminc|huszonnégy
Mi az, aminek van foga, de nem harap?|fésű|kutya|cápa|egér
Melyik állatnak van erszénye?|kenguru|nyúl|elefánt|mókus
Melyik szemétbe dobjuk az újságpapírt?|a papírgyűjtőbe|az üveggyűjtőbe|a műanyaggyűjtőbe|a folyóba
Melyik hangszert fújjuk?|furulya|hegedű|dob|zongora
Melyik bolygón élünk?|a Földön|a Marson|a Holdon|a Napon
Melyik magánhangzó?|á|k|m|sz
Melyik mássalhangzó?|gy|ő|í|e
Hány betűs a magyar ábécé „cs” betűje: hány jelből áll?|kettőből|egyből|háromból|négyből
Mikor van a nyári szünet?|júliusban|januárban|novemberben|áprilisban
Mi hullik le ősszel a fákról?|a levelek|a gyökerek|a hó|a kövek
`).filter(x => !x[0].startsWith('Hány betűs')),
  3: rows(`
Melyik Magyarország legnagyobb folyója?|Duna|Tisza|Rába|Zala
Melyik a legmagasabb hegycsúcsunk?|Kékes|Dobogókő|Írott-kő|Csóványos
Hány megye van Magyarországon?|19|7|12|25
Melyik nem hazánk szomszédja?|Olaszország|Ausztria|Szlovákia|Horvátország
Ki volt az első magyar király?|Szent István|Hunyadi Mátyás|Árpád|Szent László
Ki vezette a honfoglaló magyarokat?|Árpád|Koppány|Kinizsi Pál|Dugovics Titusz
Melyik állat hüllő?|gyík|béka|pisztráng|egér
Melyik állat kétéltű?|béka|kígyó|teknős|sas
Mit lélegzünk be, amire a testünknek szüksége van?|oxigént|szén-dioxidot|gőzt|héliumot
Mivel lélegeznek a halak?|kopoltyúval|tüdővel|bőrrel|orrlyukkal
Milyen halmazállapotú a vízgőz?|légnemű|folyékony|szilárd|egyik sem
Hány fokon fagy meg a víz?|0 °C|10 °C|100 °C|−50 °C
Hány fokon forr a víz?|100 °C|50 °C|0 °C|37 °C
Mennyi az egészséges ember testhőmérséklete?|kb. 36–37 °C|kb. 20 °C|kb. 45 °C|kb. 30 °C
Melyik világtáj felé nyugszik le a Nap?|nyugat|kelet|észak|dél
Melyik világtáj felé kel fel a Nap?|kelet|nyugat|észak|dél
Mi mutat mindig északra?|az iránytű|a hőmérő|az óra|a mérleg
Melyik a Földhöz legközelebbi csillag?|a Nap|a Hold|a Mars|a Sarkcsillag
Mennyi idő alatt kerüli meg a Föld a Napot?|egy év|egy nap|egy hónap|egy hét
Mennyi idő alatt fordul meg a Föld a tengelye körül?|egy nap|egy év|egy óra|egy hét
Melyik a legnagyobb óceán?|Csendes-óceán|Atlanti-óceán|Indiai-óceán|Jeges-tenger
Melyik a legnagyobb földrész?|Ázsia|Európa|Afrika|Ausztrália
Melyik földrészen van Magyarország?|Európa|Ázsia|Afrika|Amerika
Mit ünneplünk március 15-én?|az 1848-as forradalmat|az államalapítást|az 1956-os forradalmat|a munka ünnepét
Mit ünneplünk augusztus 20-án?|Szent Istvánt, az államalapítást|az 1848-as forradalmat|az év végét|a tanévkezdést
Mit ünneplünk október 23-án?|az 1956-os forradalmat|Szent István napját|a honfoglalást|a karácsonyt
Ki írta a Himnusz szövegét?|Kölcsey Ferenc|Petőfi Sándor|Arany János|Vörösmarty Mihály
Melyik állat ragadozó?|farkas|nyúl|őz|tehén
Melyik állat növényevő?|szarvas|hiúz|róka|bagoly
Melyik fának makk a termése?|tölgy|akác|juhar|fenyő
Melyik fa örökzöld?|lucfenyő|tölgy|nyírfa|bükk
Mi a tápláléklánc első tagja általában?|növény|ragadozó|gomba|ember
Melyik őszi hónap?|október|április|július|január
Hány fokos a derékszög?|90°|45°|180°|60°
Hány éle van a kockának?|12|6|8|4
Hány lapja van a kockának?|6|4|8|12
Mi az ige?|cselekvést, történést kifejező szó|tulajdonságot kifejező szó|élőlény neve|számot kifejező szó
Melyik a tulajdonnév?|Tisza|folyó|város|kutya
Melyik a köznév?|hegy|Badacsony|Mátra|Anna
Melyik mondat végére teszünk kérdőjelet?|a kérdő mondat végére|a kijelentő mondat végére|a felkiáltó mondat végére|a felszólító mondat végére
Melyik népmesei szám?|három|tizenegy|húsz|harmincnégy
Ki állt háromszor is bosszút Döbrögin?|Lúdas Matyi|János vitéz|Toldi Miklós|Háry János
Melyik mesterember készít cipőt?|a suszter|a kovács|a kádár|a pék
Mit csinált a kovács?|patkót, vasszerszámot|cipőt|kenyeret|hordót
`),
  4: rows(`
Melyik ókori nép építette a gízai piramisokat?|az egyiptomiak|a görögök|a rómaiak|a perzsák
Ki volt a görög istenek királya?|Zeusz|Poszeidón|Hádész|Apollón
Melyik városállam volt a demokrácia bölcsője?|Athén|Spárta|Trója|Karthágó
Hogyan hívták az egyiptomi uralkodót?|fáraó|császár|szenátor|kán
Melyik lelet segítségével fejtették meg a hieroglifákat?|a rosette-i kő|egy pergamen|Hammurapi oszlopa|egy római érme
Hol küzdöttek a gladiátorok Rómában?|a Colosseumban|a Pantheonban|a Capitoliumon|az Akropoliszon
Mi volt a limes?|a Római Birodalom határvédelmi rendszere|egy római étel|egy görög templom|egy hajótípus
Ki volt a hunok leghíresebb uralkodója?|Attila|Dzsingisz kán|Árpád|Nagy Sándor
Melyik király építtetett várakat a tatárjárás után?|IV. Béla|Szent László|II. Lajos|Zsigmond
Ki volt az „igazságos” király?|Hunyadi Mátyás|Károly Róbert|II. András|Könyves Kálmán
Ki győzött Nándorfehérvárnál 1456-ban?|Hunyadi János|Szulejmán szultán|Dózsa György|II. Lajos
Ki védte meg Eger várát 1552-ben?|Dobó István|Zrínyi Miklós|Kinizsi Pál|Bornemissza Péter
Mi a fotoszintézis fő energiaforrása?|a napfény|a szél|a talaj hője|a holdfény
Melyik gázt veszik fel a növények a fotoszintézishez?|szén-dioxid|oxigén|nitrogén|hélium
Mitől zöldek a levelek?|a klorofilltól|a víztől|a cukortól|az oxigéntől
Mi a pollen?|virágpor|gyökérszőr|mag|levél
Hány foga van egy felnőttnek legfeljebb?|32|20|28|40
Melyik szerv pumpálja a vért?|a szív|a tüdő|a máj|a vese
Melyik szervünk szűri a vért és készít vizeletet?|a vese|a gyomor|az epe|a lép
Melyik a leghosszabb csontunk?|a combcsont|a sípcsont|a felkarcsont|a gerinc
Mi a legnagyobb élő állat a Földön?|a kék bálna|az afrikai elefánt|a cetcápa|a zsiráf
Melyik bolygó van a legközelebb a Naphoz?|Merkúr|Vénusz|Föld|Mars
Melyik a Naprendszer legnagyobb bolygója?|Jupiter|Szaturnusz|Föld|Neptunusz
Melyik bolygó körül látunk látványos gyűrűket?|Szaturnusz|Mars|Vénusz|Merkúr
Melyik a világ legmagasabb hegye?|Mount Everest|Mont Blanc|Kilimandzsáró|K2
Melyik a legnagyobb sivatag forró éghajlaton?|Szahara|Góbi|Kalahári|Namib
Melyik óceán van Európa és Amerika között?|Atlanti-óceán|Csendes-óceán|Indiai-óceán|Jeges-tenger
Mit jelez a térképen a kék szín?|vizet|hegyet|alföldet|erdőt
Mi választja ketté a Földet északi és déli félgömbre?|az Egyenlítő|a kezdő hosszúsági kör|a Ráktérítő|a sarkkör
Milyen kőzet a bazalt?|vulkáni kőzet|üledékes kőzet|átalakult kőzet|mesterséges kőzet
Melyik tájon található a Hortobágy?|az Alföldön|a Dunántúli-középhegységben|az Alpokalján|az Északi-középhegységben
Melyik nemzeti parkunk volt az első?|Hortobágyi Nemzeti Park|Bükki Nemzeti Park|Aggteleki Nemzeti Park|Balaton-felvidéki Nemzeti Park
Mi a rím?|a sorvégek összecsengése|a vers címe|egy versszak|a vers írója
Mi a versszak?|összetartozó verssorok csoportja|egy verssor|a vers utolsó szava|a vers címe
Ki volt Toldi Miklós hű szolgája?|Bence|Toldi György|Laczfi Endre|Piroska
Melyik hangszer vonós?|cselló|oboa|trombita|cintányér
Hány játékosa van egy focicsapatnak a pályán?|11|7|6|9
Mi a jelszó jó tulajdonsága?|hosszú és nehezen kitalálható|a neved|az 1234|mindenhol ugyanaz
Mi a bájt?|8 bit|10 bit|2 bit|100 bit
Melyik eszközzel viszünk be szöveget a számítógépbe?|billentyűzet|monitor|nyomtató|hangszóró
Melyik szám prímszám?|13|9|15|21
Hány foknyi a háromszög belső szögeinek összege?|180°|90°|360°|270°
Mi a számláló?|a törtvonal feletti szám|a törtvonal alatti szám|a törtvonal|a kitevő
`),
  5: rows(`
Mi a sebesség mértékegysége az SI-ben?|m/s|km|N|J
Ki fogalmazta meg az általános tömegvonzás törvényét?|Isaac Newton|Albert Einstein|Galileo Galilei|Arkhimédész
Kinek a törvénye szól a felhajtóerőről?|Arkhimédész|Pitagorasz|Ohm|Newton
Mi az erő mértékegysége?|newton|joule|watt|pascal
Mi az elektromos ellenállás mértékegysége?|ohm|volt|amper|watt
Mit mérünk volttal?|feszültséget|áramerősséget|teljesítményt|ellenállást
Mi a víz képlete?|H₂O|CO₂|O₂|NaCl
Mi a konyhasó képlete?|NaCl|HCl|H₂O|CaCO₃
Milyen kémhatású a citromlé?|savas|lúgos|semleges|sós
Mennyi a tiszta víz pH-ja?|7|1|14|0
Melyik részecske negatív töltésű?|elektron|proton|neutron|atommag
Melyik részecskék vannak az atommagban?|protonok és neutronok|elektronok|csak elektronok és protonok|molekulák
Mi a sejt irányító központja?|a sejtmag|a sejthártya|a sejtfal|a citoplazma
Hol zajlik a gázcsere a tüdőben?|a léghólyagocskákban|a gégében|a légcsőben|a rekeszizomban
Melyik vérsejt szállítja az oxigént?|a vörösvérsejt|a fehérvérsejt|a vérlemezke|a nyiroksejt
Melyik vitamin keletkezik a bőrben napfény hatására?|D-vitamin|C-vitamin|B12-vitamin|K-vitamin
Hol termelődik az inzulin?|a hasnyálmirigyben|a májban|a pajzsmirigyben|a vesében
Ki írta a Nemzeti dalt?|Petőfi Sándor|Arany János|Vörösmarty Mihály|Kölcsey Ferenc
Ki volt a Honvédelmi Bizottmány elnöke 1848-ban?|Kossuth Lajos|Széchenyi István|Deák Ferenc|Görgei Artúr
Ki alapította a Magyar Tudományos Akadémiát felajánlásával?|Széchenyi István|Kossuth Lajos|Batthyány Lajos|Wesselényi Miklós
Ki volt az első felelős magyar miniszterelnök?|Batthyány Lajos|Kossuth Lajos|Andrássy Gyula|Deák Ferenc
Ki volt a „haza bölcse”?|Deák Ferenc|Kossuth Lajos|Görgei Artúr|Széchenyi István
Ki fejlesztette hatékonnyá a gőzgépet az ipari forradalom idején?|James Watt|Thomas Edison|Nikola Tesla|Henry Ford
Melyik országban indult az ipari forradalom?|Angliában|Franciaországban|Oroszországban|Olaszországban
Kinek a meggyilkolása váltotta ki az első világháborút?|Ferenc Ferdinándé|Ferenc Józsefé|IV. Károlyé|II. Vilmosé
Kik alkották az antantot?|Nagy-Britannia, Franciaország, Oroszország|Németország, Olaszország, Japán|Ausztria–Magyarország, Németország|Spanyolország, Svájc, Svédország
Melyik hegységrendszer a legmagasabb Európában?|az Alpok|a Kárpátok|a Pireneusok|az Appenninek
Melyik szigetországban van Tokió?|Japán|Indonézia|Fülöp-szigetek|Új-Zéland
Mi a GPS feladata?|helymeghatározás|hőmérséklet mérése|hangrögzítés|vírusirtás
Melyik szél fúj a szárazföldről az óceán felé télen Dél-Ázsiában?|a téli monszun|a passzát|a tengeri szél|a főn
Mi a mese és a monda közös jellemzője?|epikus műfajok|lírai műfajok|drámai műfajok|versformák
Melyik műnemhez tartozik a regény?|epika|líra|dráma|egyikhez sem
Mi a ballada másik neve Greguss Ágost nyomán?|tragédia dalban elbeszélve|regény versben|vidám dal|rövid mese
Hol játszódik A Pál utcai fiúk?|Budapesten|Debrecenben|Szegeden|Kolozsváron
Hányszögű a grund csatája főhősének, Nemecseknek a rangja: mi volt ő?|közlegény|tábornok|kapitány|hadnagy
Mi a metafora?|két dolog azonosítása hasonlóság alapján|szavak ismétlése|szándékos túlzás|mint szóval kifejezett hasonlítás
Melyik szó összetett szó?|hómunkás|futás|kertész|olvasó
Melyik szó képzett szó?|szépség|hófehér|asztalon|kutyák
Melyik toldalék jel?|-k (többes szám)|-ban|-ság|-hoz
Mennyi egy kilobájt (bináris értelmezésben)?|1024 bájt|100 bájt|8 bájt|1 000 000 bájt
Melyik fájlkiterjesztés kép?|.jpg|.mp3|.docx|.exe
Mi az adathalászat?|személyes adatok megszerzése csalással|fájlok tömörítése|gyors internet|adatok mentése
Mennyi a π közelítő értéke?|3,14|2,72|1,41|3,41
Mi a hatvány alapja a 2⁵-ben?|2|5|10|32
`).map(x => (x[0] = x[0].replace('Hányszögű a grund csatája főhősének, Nemecseknek a rangja: mi volt ő?', 'Milyen rangja volt Nemecsek Ernőnek a Pál utcaiak seregében a regény elején?'), x)).filter(x => !x.includes('hómunkás')),
  6: rows(`
Mit mond ki Newton II. törvénye?|F = m · a|E = m · c²|U = R · I|p = F / A
Mi a munka mértékegysége?|joule|newton|watt|pascal
Mi a teljesítmény mértékegysége?|watt|joule|newton|volt
Mi a nyomás mértékegysége?|pascal|newton|joule|kelvin
Mennyi 0 °C kelvinben?|273 K|0 K|100 K|373 K
Melyik hőterjedés megy végbe vákuumban is?|hősugárzás|hővezetés|hőáramlás|egyik sem
Mi a katalizátor szerepe?|gyorsítja a reakciót|lehűti az anyagot|növeli a termék tömegét|megállítja a reakciót
Hány részecske van 1 mol anyagban?|6 · 10²³|3 · 10⁸|1000|6 · 10¹⁰
Milyen kötés van a konyhasóban?|ionos kötés|kovalens kötés|fémes kötés|hidrogénkötés
Melyik elem alkotja a gyémántot és a grafitot?|szén|szilícium|kén|foszfor
Mi az oxidáció?|elektronleadás|elektronfelvétel|protonfelvétel|neutronleadás
Milyen szerves vegyület az etanol?|alkohol|aldehid|karbonsav|észter
Hol történik a fehérjeszintézis a sejtben?|a riboszómán|a sejtmagban|a sejtfalban|a sejthártyán
Mi a mitokondrium fő feladata?|energiatermelés|fehérjebontás|fotoszintézis|sejtosztódás
Milyen cukor van a DNS-ben?|dezoxiribóz|ribóz|szőlőcukor|gyümölcscukor
Melyik bázis párja az adenin a DNS-ben?|timin|guanin|citozin|uracil
Hány kromoszóma van az emberi testi sejtekben?|46|23|48|44
Ki fogalmazta meg az öröklődés alapszabályait borsókísérletekkel?|Gregor Mendel|Charles Darwin|Louis Pasteur|Robert Koch
Mi volt Hammurapi?|babiloni uralkodó, törvényhozó|egyiptomi fáraó|görög filozófus|római császár
Ki volt az athéni demokrácia fénykorának vezetője?|Periklész|Leónidasz|Szolón|Drakón
Melyik római császár hirdette ki a milánói ediktumot?|Constantinus|Augustus|Nero|Traianus
Mikor volt a keresztények vallásszabadságát kimondó milánói ediktum?|313|476|1054|800
Mi volt a hűbériség alapja?|a hűbérbirtok és a hűségeskü|a pénzbér|a választójog|a rabszolgaság
Ki tűzte ki tételeit Wittenbergben 1517-ben?|Luther Márton|Kálvin János|Loyolai Ignác|Husz János
Melyik fogalom kapcsolódik XIV. Lajoshoz?|abszolutizmus|köztársaság|demokrácia|hűbéri anarchia
Ki adta ki az Aranybullát?|II. András|IV. Béla|Szent István|Károly Róbert
Ki verette az első magyar aranyforintot?|Károly Róbert|Hunyadi Mátyás|Nagy Lajos|Zsigmond
Melyik mű eposz?|Odüsszeia|Antigoné|Romeo és Júlia|Tartuffe
Hány hexameterből áll a disztichon?|egyből (és egy pentameterből)|kettőből|háromból|négyből
Ki az első név szerint ismert magyar költő, aki latinul írt?|Janus Pannonius|Balassi Bálint|Zrínyi Miklós|Csokonai Vitéz Mihály
Hol játszódik a Romeo és Júlia?|Veronában|Rómában|Velencében|Milánóban
Melyik korstílus eszménye az ókor újjászületése?|reneszánsz|barokk|gótika|romantika
Hány soros a szonett?|14|12|16|8
Melyik éghajlati övezetben fekszik Magyarország?|mérsékelt övezetben|forró övezetben|hideg övezetben|térítői övezetben
Mi okozza az évszakok váltakozását?|a Föld tengelyferdesége és keringése|a Hold keringése|a Nap forgása|a felhőzet
Mi a földrengések erősségét jellemző skála neve?|Richter-skála|Beaufort-skála|Celsius-skála|Mohs-skála
Mi az ózonréteg szerepe?|kiszűri az UV-sugárzás nagy részét|melegíti a Földet|esőt készít|szelet kelt
Mi a GDP?|bruttó hazai termék|népességszám|államadósság|árszínvonal
Mi az infláció?|az árszínvonal tartós emelkedése|az árak csökkenése|a bérek eltörlése|a népesség növekedése
Mit jelent a HTTPS-ben az S?|biztonságos (secure)|gyors (speed)|szerver (server)|egyszerű (simple)
Melyik logikai művelet igaz csak akkor, ha mindkét állítás igaz?|ÉS|VAGY|NEM|KIZÁRÓ VAGY
Mennyi az 1010 kettes számrendszerbeli szám tízes számrendszerben?|10|8|12|5
Mi a négyzetgyök 2 közelítő értéke?|1,41|1,73|2,24|1,21
`),
  7: rows(`
Mi a fény sebessége vákuumban?|kb. 300 000 km/s|kb. 340 m/s|kb. 30 000 km/s|kb. 3000 km/s
Ki alkotta meg a relativitáselméletet?|Albert Einstein|Isaac Newton|Niels Bohr|Max Planck
Mi a radioaktív felezési idő?|ennyi idő alatt bomlik el az atommagok fele|az atom élettartama|a sugárzás hatótávolsága|a teljes bomlás ideje
Melyik sugárzás áll héliumatommagokból?|alfa-sugárzás|béta-sugárzás|gamma-sugárzás|röntgensugárzás
Mi a frekvencia mértékegysége?|hertz|tesla|weber|farad
Mit ír le Lenz törvénye?|az indukált áram irányát|a gravitációt|a fénytörést|a gázok nyomását
Melyik nem megújuló energiaforrás?|földgáz|napenergia|szélenergia|geotermikus energia
Milyen vegyületek a zsírok és olajok?|észterek|éterek|aminok|aldehidek
Miből épülnek fel a fehérjék?|aminosavakból|zsírsavakból|nukleotidokból|egyszerű cukrokból
Mi az enzim?|biológiai katalizátor|energiaraktár|sejtfal alkotója|örökítőanyag
Milyen osztódással keletkeznek az ivarsejtek?|meiózissal|mitózissal|bimbózással|hasadással
Mi a mutáció?|az örökítőanyag megváltozása|a sejtek halála|fehérjék emésztése|a vérnyomás emelkedése
Melyik hormon csökkenti a vércukorszintet?|inzulin|glukagon|adrenalin|tiroxin
Ki volt Magyarország kormányzója 1920 és 1944 között?|Horthy Miklós|Károlyi Mihály|Teleki Pál|Bethlen István
Mikor írták alá a trianoni békeszerződést?|1920. június 4.|1918. november 11.|1919. március 21.|1921. december 14.
Melyik államférfi nevéhez fűződik az 1920-as évek konszolidációja?|Bethlen István|Gömbös Gyula|Imrédy Béla|Kun Béla
Ki volt a kommunista diktatúra vezetője Magyarországon 1949 és 1953 között?|Rákosi Mátyás|Nagy Imre|Kádár János|Gerő Ernő
Ki volt az 1956-os forradalom miniszterelnöke?|Nagy Imre|Kádár János|Rákosi Mátyás|Hegedüs András
Mi volt a Marshall-terv?|amerikai segély Európa újjáépítésére|katonai szövetség|szovjet ötéves terv|békeszerződés
Mikor alakult meg az ENSZ?|1945|1919|1957|1989
Melyik szerződés hozta létre az Európai Gazdasági Közösséget 1957-ben?|a római szerződés|a maastrichti szerződés|a versailles-i szerződés|a lisszaboni szerződés
Hány évre választják a magyar országgyűlést?|négy évre|öt évre|három évre|hat évre
Hány képviselője van a magyar Országgyűlésnek 2014 óta?|199|386|300|150
Ki kapott Nobel-díjat a Sorstalanság írójaként?|Kertész Imre|Örkény István|Márai Sándor|Esterházy Péter
Melyik folyóirat indult 1908-ban, és lett a modern magyar irodalom bölcsője?|Nyugat|Kortárs|Tiszatáj|Holmi
Ki volt a Nyugat első nemzedékének tagja?|Babits Mihály|Weöres Sándor|Pilinszky János|Nagy László
Hány színből áll Az ember tragédiája?|15|5|10|12
Melyik irányzathoz köthető az álom és a tudattalan ábrázolása?|szürrealizmus|naturalizmus|klasszicizmus|realizmus
Mi jellemző az egyperces novellákra?|tömörség és groteszk|időmértékes verselés|hosszú leírások|keretes elbeszélés
Ki írta A Dunánál című verset?|József Attila|Ady Endre|Babits Mihály|Radnóti Miklós
Melyik nyelvcsaládba tartozik a magyar?|uráli|indoeurópai|altaji|sémi
Melyik a legrégebbi összefüggő magyar szövegemlékünk?|Halotti beszéd és könyörgés|Ómagyar Mária-siralom|A tihanyi apátság alapítólevele|Károli-biblia
Mi a jelentése a „tautológia” szónak?|szószaporítás, ugyanannak ismétlése|ellentét|túlzás|rejtett célzás
Mi a retorikai kérdés?|kérdés, amely nem vár választ|vizsgakérdés|eldöntendő kérdés|udvarias kérés
Mit mér a Gini-index?|a jövedelmi egyenlőtlenséget|az inflációt|a népsűrűséget|a légszennyezést
Mi a THM?|teljes hiteldíj mutató|teljes havi megtakarítás|tőzsdei hozam mértéke|társasági hozzájárulás
Mi a kereslet törvénye?|ha nő az ár, csökken a keresett mennyiség|ha nő az ár, nő a kereslet|az ár állandó|a kínálat mindig nagyobb
Mit jelent az SQL-ben a SELECT?|adatok lekérdezése|adatok törlése|tábla létrehozása|kapcsolat bontása
Mi az algoritmus bonyolultságának jelölése?|O(n)|H₂O|Σ|π
Mi a deriváltja az x² függvénynek?|2x|x|x³/3|2
Mennyi a sin 90° értéke?|1|0|0,5|−1
Mennyi lg 1000?|3|10|100|1
Mi az ln e értéke?|1|0|e|10
`),
};
/* igaz–hamis állítások: állítás | 1/0 */
export const TF = {
  2: rows(`
A pingvin tud repülni.|0
A bálna a tengerben él.|1
A póknak nyolc lába van.|1
A tehén tojást tojik.|0
A zsiráfnak hosszú nyaka van.|1
A méhek mézet készítenek.|1
Télen gyakran esik a hó.|1
A jég meleg.|0
Nyáron hosszabbak a nappalok.|1
Budapest Magyarország fővárosa.|1
A Hold nagyobb, mint a Föld.|0
A kenguru Ausztráliában él.|1
A Duna egy tó.|0
A Balaton egy tó.|1
Naponta kétszer kell fogat mosni.|1
Az orrunkkal hallunk.|0
Az alvás fontos a testünknek.|1
Egy hétben hét nap van.|1
Egy évben tizenkét hónap van.|1
A december nyári hónap.|0
A háromszögnek négy oldala van.|0
A krumpli gyümölcs.|0
A Nap egy csillag.|1
A Föld a Nap körül kering.|1
A bicikliknek két kerekük van.|1
A piros lámpánál szabad átmenni.|0
Egy óra hatvan percből áll.|1
A 7 páratlan szám.|1
Az 5 nagyobb, mint a 9.|0
A február a leghosszabb hónap.|0
Hétfő után kedd jön.|1
A sajt tejből készül.|1
A citrom édes, mint a méz.|0
A kenyérhez liszt kell.|1
Az almában egy nagy kő van.|0
A magyar zászló piros, fehér és zöld.|1
Szeged egy magyar város.|1
A gulyás magyar étel.|1
A hangyának hat lába van.|1
A cápa emlős.|0
A denevér éjjel vadászik.|1
A kör sarkos.|0
A sün teste tüskés.|1
A gólya fészket rak.|1
A teknős gyorsabb a nyúlnál.|0
A négyzet minden oldala egyforma.|1
`),
  3: rows(`
A béka kétéltű.|1
A pók rovar.|0
A denevér madár.|0
A delfin emlős.|1
A tölgynek makk a termése.|1
A fenyő minden ősszel elveszíti összes levelét.|0
A víz 100 °C-on forr.|1
A jég nehezebb a víznél, ezért elsüllyed.|0
A Nap keleten kel.|1
A Tisza hazánk leghosszabb folyószakasza.|1
A Kékes a legmagasabb hegycsúcsunk.|1
Ausztria szomszédos Magyarországgal.|1
Franciaország szomszédos Magyarországgal.|0
Szent István volt az első magyar király.|1
A római X tízet jelent.|1
A római V tízet jelent.|0
Egy kilogramm 1000 gramm.|1
Egy kilométer 100 méter.|0
Egy nap 24 óra.|1
A szökőévben 366 nap van.|1
A téglalap minden szöge derékszög.|1
A négyzet is téglalap.|1
Minden páros szám osztható kettővel.|1
A 0 páratlan szám.|0
Az ige cselekvést is jelölhet.|1
A tulajdonneveket nagybetűvel kezdjük.|1
A kérdő mondat végére pontot teszünk.|0
A magyar ábécében van dzs betű.|1
Az ibolya virág.|1
A gomba növény.|0
A növényeknek fény is kell az élethez.|1
A Hold saját fényével világít.|0
Az Antarktiszon pingvinek élnek.|1
A jegesmedve pingvinekre vadászik a természetben.|0
A szívünk egy izom.|1
A lepke hernyóból fejlődik.|1
`).filter(x => x[0] !== 'A Tisza hazánk leghosszabb folyószakasza.'),
  4: rows(`
A 2 prímszám.|1
Az 1 prímszám.|0
A 91 prímszám.|0
Minden négyzet rombusz is.|1
A háromszög belső szögeinek összege 360°.|0
0,5 egyenlő az egy ketteddel.|1
Két negatív szám szorzata negatív.|0
Minden 10-zel osztható szám osztható 5-tel.|1
A Jupiter a legnagyobb bolygó a Naprendszerben.|1
A Nap bolygó.|0
Az Egyenlítő az északi és a déli félgömböt választja el.|1
Afrika a legnagyobb földrész.|0
A növények a fotoszintézis során oxigént termelnek.|1
A bálna kopoltyúval lélegzik.|0
A kígyó hüllő.|1
Az emberi testben több csont van, mint 100.|1
Az ókori Egyiptom a Nílus mentén jött létre.|1
Zeusz a római istenek királya volt.|0
Mátyás király apja Hunyadi János volt.|1
A mohácsi csatát a magyarok nyerték meg.|0
Szent István 1000 táján lett király.|1
A tatárjárás idején IV. Béla uralkodott.|1
Az Egri csillagokat Jókai Mór írta.|0
A Toldi szerzője Arany János.|1
A melléknév tulajdonságot fejez ki.|1
A „gyorsan” szó ige.|0
A Colosseum Rómában áll.|1
A Nílus Afrikában folyik.|1
Az Alpok Ázsiában húzódik.|0
A bájt nagyobb egység a bitnél.|1
A jelszavunkat nyugodtan elárulhatjuk az interneten.|0
A hang gyorsabb a fénynél.|0
A mágnes vonzza a vasat.|1
A gomba klorofillt tartalmaz.|0
`),
  5: rows(`
Az ohm az ellenállás mértékegysége.|1
A sebesség egyenlő az út és az idő szorzatával.|0
Az elektron pozitív töltésű.|0
A proton az atommagban van.|1
A pH = 3 oldat savas.|1
A tiszta víz lúgos.|0
A levegő legnagyobb része oxigén.|0
A levegő kb. 78%-a nitrogén.|1
A vörösvérsejtek szállítják az oxigént.|1
Az ember szíve kétüregű.|0
A növényi sejtnek van sejtfala.|1
A vírusok nem sejtes felépítésűek.|1
Az antibiotikum a vírusok ellen hat.|0
Kossuth Lajos kormányzó volt 1849-ben.|1
A kiegyezés 1867-ben jött létre.|1
A francia forradalom 1848-ban tört ki.|0
Az első világháború 1914-ben kezdődött.|1
Széchenyi István kezdeményezésére épült a Lánchíd.|1
A walesi bárdok ballada.|1
A regény lírai műfaj.|0
A hasonlatban gyakran szerepel a „mint” kötőszó.|1
A derékszögű háromszög leghosszabb oldala az átfogó.|1
A √49 értéke 7.|1
Minden egész szám racionális.|1
A π racionális szám.|0
A kör területe r²π.|1
A −5 abszolút értéke −5.|0
A 25% egyenlő az egynegyeddel.|1
Ausztrália fővárosa Sydney.|0
A Himalája Ázsiában van.|1
Brazíliában portugálul beszélnek.|1
Az Északi-sark körül szárazföldi kontinens fekszik.|0
`),
  6: rows(`
A teljesítmény mértékegysége a watt.|1
A tömeg és a súly ugyanazt jelenti a fizikában.|0
A 0 K a lehető legalacsonyabb hőmérséklet.|1
Egyenes vonalú egyenletes mozgásnál a gyorsulás nulla.|1
A katalizátor a reakció végén elfogy.|0
A gyémánt tiszta szén.|1
Az oxidáció elektronfelvétel.|0
A DNS kettős spirál szerkezetű.|1
A mitokondrium a növényi sejtekből hiányzik.|0
Az ember testi sejtjeiben 46 kromoszóma van.|1
Hammurapi törvényei babiloni törvények voltak.|1
A Római Köztársaságot konzulok vezették.|1
Az Aranybullát Szent István adta ki.|0
Károly Róbert Anjou-házi uralkodó volt.|1
Luther Márton a reformáció elindítója.|1
Az Antigoné szerzője Homérosz.|0
Az Iliász a trójai háborúról szól.|1
A szonett 14 soros.|1
Balassi Bálint barokk eposzíró volt.|0
A sin 30° értéke 0,5.|1
Két páratlan szám összege páratlan.|0
Az üres halmaz minden halmaznak részhalmaza.|1
Az x² = −4 egyenletnek van valós megoldása.|0
Egy másodfokú egyenletnek legfeljebb két valós gyöke van.|1
Az infláció az árszínvonal emelkedését jelenti.|1
A GDP egy ország népességszámát mutatja.|0
Az ózonréteg az UV-sugárzást szűri.|1
A kettes számrendszerben csak 0 és 1 számjegy van.|1
Egy kilobájt kisebb, mint egy megabájt.|1
A Richter-skála a szél erősségét méri.|0
`),
  7: rows(`
A lg 100 értéke 2.|1
Az e szám irracionális.|1
A cos 0° értéke 0.|0
A mértani sorozatban a szomszédos tagok különbsége állandó.|0
A deriváltfüggvény értéke az érintő meredekségét adja.|1
Egy esemény valószínűsége lehet 1,2.|0
A gömb térfogata 4r³π/3.|1
Két merőleges vektor skaláris szorzata 0.|1
A gamma-sugárzás elektromágneses sugárzás.|1
A Lenz-törvény az indukált áram irányáról szól.|1
A fény sebessége vákuumban kb. 300 000 km/s.|1
Az enzimek többsége fehérje.|1
A meiózis során testi sejtek keletkeznek.|0
Az inzulin emeli a vércukorszintet.|0
Az aminosavak a fehérjék építőkövei.|1
Horthy Miklós kormányzó volt.|1
A trianoni békeszerződést 1920-ban írták alá.|1
Az 1956-os forradalom miniszterelnöke Kádár János volt.|0
Magyarország 2004-ben lépett be az Európai Unióba.|1
A NATO gazdasági szervezet.|0
A Nyugat folyóirat 1908-ban indult.|1
A Bánk bán szerzője Madách Imre.|0
Az ember tragédiája drámai költemény.|1
A magyar nyelv az uráli nyelvcsaládba tartozik.|1
A Halotti beszéd latin nyelvű költemény.|0
A THM a hitel teljes költségét mutatja.|1
Ha egy termék ára nő, a kereslet általában csökken.|1
Az államadósság és az infláció ugyanaz.|0
Az O(n²) algoritmus nagy n esetén lassabb az O(n)-esnél.|1
A HTML programozási nyelv, amellyel ciklusokat írunk.|0
`),
};
/* mondatok szórendezéshez (a fő sorrend | további elfogadott sorrendek) */
export const SENTENCES = [
  'Ma nagyon hideg van.', 'Télen sok hó esik.', 'Reggel megmosom a fogamat.', 'Kérek egy pohár vizet.', 'Hány óra van most?', 'A nap fényesen süt.', 'A csiga lassan mászik.', 'Hol van a piros labdám?',
  'Ne felejtsd otthon a táskádat!', 'Vigyázz, forró a leves!', 'A pók hálót sző.', 'Papa újságot olvas.', 'A macska tejet iszik.', 'A Mikulás ajándékot hoz.', 'A nyuszi répát rágcsál.', 'Anya finom levest főz.',
  'A piros alma édes.', 'A szakács ebédet főz.', 'A bálna hatalmas állat.', 'Szeretem a csokoládés fagyit.', 'Az elefánt nagyon nagy állat.', 'A rendőr vigyáz ránk.', 'A méhek mézet gyűjtenek.', 'A torta nagyon finom volt.',
  'Hová mentek a nyáron?', 'Mikor kezdődik az előadás?', 'Miért sír a kisbaba?', 'Mennyibe kerül ez a könyv?', 'Kinek a kabátja ez?', 'Csukd be az ajtót, kérlek!', 'Legyen szép napod!', 'De szép ez a virág!',
  'Az órám tíz percet késik.', 'A testvérem gitározni tanul.', 'Ez a feladat nem nehéz.', 'Boldog születésnapot kívánok neked!',
];
