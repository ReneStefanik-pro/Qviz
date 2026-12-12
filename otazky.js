/* ###################################################################
   ##  otazky.js – DATABÁZA OTÁZOK PRE KVÍZ SÚBOJ                    ##
   ##  Produkt by René Štefánik                                      ##
   ###################################################################
   Tento súbor musí byť v TOM ISTOM priečinku ako quiz.html.

   Každá otázka je jeden riadok/blok v tvare:
     {c:"Kategória", p:1, q:"Znenie otázky?", a:["A","B","C","D"], k:1},

   c = názov kategórie (nová kategória vznikne sama, stačí napísať nový názov)
   p = body a náročnosť: 1 = ľahká, 2 = stredná, 3 = ťažká
   q = text otázky (v úvodzovkách)
   a = presne 4 odpovede, oddelené čiarkou
   k = číslo správnej odpovede: 0 = prvá, 1 = druhá, 2 = tretia, 3 = štvrtá

   DÔLEŽITÉ: za každou otázkou musí byť čiarka.
   Vnútri textu nepíš znak " (použi radšej „ “ alebo ').
   Ikony nových kategórií pridáš v quiz.html v premennej ICON.
   ------------------------------------------------------------------
   AKO PRENIESŤ STARÉ OTÁZKY:
   1) V starom súbore nájdi riadok:  const QUESTIONS = [
   2) Označ všetko, čo je POD ním až po riadok  ];  (bez týchto dvoch riadkov)
   3) Vlož to nižšie na miesto označené "VLOŽ SEM".
   ------------------------------------------------------------------ */

const QUESTIONS = [
    /* ╔══════════════════════════════════════════════════════════╗
       ║  ⬇⬇⬇  VLOŽ SEM SVOJE STARÉ / NOVÉ OTÁZKY  ⬇⬇⬇            ║
       ║  Vlož ich PRESNE pod tento rámik. Každá končí čiarkou.   ║
       ╚══════════════════════════════════════════════════════════╝ */

            /* ----- Kategória: Geografia ----- */
            {
                c: "Geografia",
                p: 1,
                q: "Ktoré je hlavné mesto Slovenska?",
                a: ["Košice", "Bratislava", "Žilina", "Nitra"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Na ktorom kontinente leží Egypt?",
                a: ["Ázia", "Európa", "Afrika", "Austrália"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá rieka je najdlhšia v Európe?",
                a: ["Dunaj", "Volga", "Rýn", "Visla"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktoré mesto je hlavným mestom Austrálie?",
                a: ["Sydney", "Melbourne", "Canberra", "Perth"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorá krajina má na svete najviac jazier?",
                a: ["Fínsko", "Kanada", "Rusko", "Brazília"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Kanady?",
                a: ["Toronto", "Vancouver", "Montreal", "Ottawa"],
                k: 3
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý oceán je najväčší na Zemi?",
                a: ["Atlantický", "Indický", "Tichý", "Severný ľadový"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát má najväčšiu rozlohu na svete?",
                a: ["Kanada", "Čína", "USA", "Rusko"],
                k: 3
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Talianska?",
                a: ["Miláno", "Rím", "Neapol", "Benátky"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorá rieka preteká cez Londýn?",
                a: ["Seina", "Temža", "Rýn", "Labe"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktoré pohorie je najvyššie na Slovensku?",
                a: ["Nízke Tatry", "Vysoké Tatry", "Malá Fatra", "Veľká Fatra"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Na ktorom kontinente sa nachádza Brazília?",
                a: ["Severná Amerika", "Afrika", "Južná Amerika", "Ázia"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Španielska?",
                a: ["Barcelona", "Madrid", "Valencia", "Sevilla"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktoré more oddeľuje Európu od Afriky?",
                a: ["Čierne more", "Severné more", "Stredozemné more", "Červené more"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát je známy ako krajina vychádzajúceho slnka?",
                a: ["Čína", "Južná Kórea", "Japonsko", "Thajsko"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Českej republiky?",
                a: ["Brno", "Ostrava", "Praha", "Plzeň"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý kontinent je najmenší na svete?",
                a: ["Európa", "Antarktída", "Austrália", "Južná Amerika"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorá púšť je najväčšia horúca púšť na svete?",
                a: ["Gobi", "Sahara", "Kalahari", "Atacama"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Francúzska?",
                a: ["Lyon", "Marseille", "Paríž", "Nice"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát má tvar čižmy?",
                a: ["Grécko", "Španielsko", "Taliansko", "Portugalsko"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Nemecka?",
                a: ["Mníchov", "Frankfurt", "Hamburg", "Berlín"],
                k: 3
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý najvyšší vrch sveta leží v Himalájach?",
                a: ["K2", "Mount Everest", "Kilimandžáro", "Mont Blanc"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorá rieka preteká cez Bratislavu?",
                a: ["Váh", "Hron", "Dunaj", "Morava"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktoré je hlavné mesto Nového Zélandu?",
                a: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý prieplav spája Stredozemné more s Červeným morom?",
                a: ["Panamský", "Suezský", "Kielský", "Korintský"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá rieka má najväčšie povodie a prietok na svete?",
                a: ["Níl", "Amazonka", "Jang-c’-ťiang", "Mississippi"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Turecka?",
                a: ["Istanbul", "Ankara", "Izmir", "Antalya"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý štát susedí so Slovenskom na severe?",
                a: ["Česko", "Maďarsko", "Poľsko", "Ukrajina"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktoré jazero je najhlbšie na svete?",
                a: ["Tanganika", "Bajkal", "Kaspické more", "Viktóriino jazero"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Na ktorom ostrove leží hlavné mesto Indonézie Jakarta?",
                a: ["Sumatra", "Borneo", "Jáva", "Bali"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Argentíny?",
                a: ["Santiago", "Lima", "Buenos Aires", "Montevideo"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý prieliv oddeľuje Áziu od Severnej Ameriky?",
                a: ["Gibraltársky", "Beringov", "Bosporský", "Magalhaesov"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý najvyšší vrch Afriky leží v Tanzánii?",
                a: ["Mount Kenya", "Kilimandžáro", "Toubkal", "Ruwenzori"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Švajčiarska?",
                a: ["Zürich", "Ženeva", "Bern", "Bazilej"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá krajina má najviac časových pásiem vrátane zámorských území?",
                a: ["Rusko", "USA", "Francúzsko", "Čína"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá slovenská rieka je najdlhšia?",
                a: ["Hron", "Váh", "Hornád", "Nitra"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý polostrov je najväčší na svete?",
                a: ["Pyrenejský", "Škandinávsky", "Arabský", "Apéninský"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Nórska?",
                a: ["Štokholm", "Helsinki", "Oslo", "Kodaň"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý vodopád je najvyšší neprerušovaný vodopád na svete?",
                a: ["Niagarské vodopády", "Viktóriine vodopády", "Salto Ángel", "Iguazú"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý štát nepatrí do pobaltských republík?",
                a: ["Estónsko", "Lotyšsko", "Litva", "Bielorusko"],
                k: 3
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré je hlavné mesto Kazachstanu?",
                a: ["Almaty", "Astana", "Taškent", "Biškek"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý štát je vnútrozemský a obklopený výhradne Juhoafrickou republikou?",
                a: ["Eswatini", "Lesotho", "Botswana", "Namíbia"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré more nemá žiadne pobrežie a je ohraničené iba morskými prúdmi?",
                a: ["Sargasové more", "Biele more", "Karské more", "Barentsovo more"],
                k: 0
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Srí Lanky?",
                a: ["Colombo", "Šrí Džajavardanapura Kotte", "Kandy", "Galle"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý z týchto štátov leží na ostrove Borneo?",
                a: ["Brunej", "Východný Timor", "Singapur", "Filípíny"],
                k: 0
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré pohorie tvorí prirodzenú hranicu medzi Európou a Áziou?",
                a: ["Kaukaz", "Ural", "Alpy", "Karpaty"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Mongolska?",
                a: ["Ulanbátar", "Astana", "Dušanbe", "Ašchabad"],
                k: 0
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorá rieka ústi do Kaspického mora?",
                a: ["Don", "Dneper", "Volga", "Ural"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý ostrov je najväčší na svete (ak nepočítame Austráliu)?",
                a: ["Nová Guinea", "Borneo", "Madagaskar", "Grónsko"],
                k: 3
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Bolívie (ústavné a súdne)?",
                a: ["La Paz", "Sucre", "Santa Cruz", "Cochabamba"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý štát leží najjužnejšie v kontinentálnej Afrike?",
                a: ["Namíbia", "Mozambik", "Juhoafrická republika", "Lesotho"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorá priekopa je najhlbším miestom svetového oceánu?",
                a: ["Portorická priekopa", "Mariánska priekopa", "Jávska priekopa", "Tongská priekopa"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Mjanmarska?",
                a: ["Rangún", "Mandalaj", "Nepjito", "Vientian"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré slovenské pohorie má najvyšší vrch Ďumbier?",
                a: ["Vysoké Tatry", "Západné Tatry", "Nízke Tatry", "Belianske Tatry"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý z nasledujúcich štátov je dvojnásobne vnútrozemský?",
                a: ["Švajčiarsko", "Lichtenštajnsko", "Rakúsko", "Luxembursko"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Islandu?",
                a: ["Reykjavík", "Akureyri", "Keflavík", "Hafnarfjörður"],
                k: 0
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Poľska?",
                a: ["Krakov", "Varšava", "Gdansk", "Vroclav"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát má najväčší počet obyvateľov na svete?",
                a: ["Čína", "USA", "India", "Indonézia"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Rakúska?",
                a: ["Salzburg", "Graz", "Viedeň", "Linz"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Na ktorom kontinente sa nachádza Peru?",
                a: ["Severná Amerika", "Afrika", "Južná Amerika", "Ázia"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktoré slovenské mesto je druhé najväčšie podľa počtu obyvateľov?",
                a: ["Prešov", "Žilina", "Košice", "Nitra"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Maďarska?",
                a: ["Debrecín", "Segedín", "Budapešť", "Miškovec"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý svetadiel je najchladnejší a nemá stálych obyvateľov?",
                a: ["Arktída", "Antarktída", "Grónsko", "Aljaška"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorá rieka preteká cez Paríž?",
                a: ["Loira", "Rhôna", "Seina", "Garonna"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Spojeného kráľovstva?",
                a: ["Manchester", "Birmingham", "Londýn", "Edinburgh"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát sa nachádza južne od USA?",
                a: ["Kanada", "Mexiko", "Kuba", "Brazília"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Grécka?",
                a: ["Solún", "Atény", "Patras", "Heraklion"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktoré pohorie je najvyššie v Európe (vrátane Kaukazu)?",
                a: ["Alpy", "Pyreneje", "Kaukaz", "Karpaty"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Portugalska?",
                a: ["Porto", "Lisabon", "Faro", "Braga"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý oceán leží medzi Európou a Severnou Amerikou?",
                a: ["Tichý", "Indický", "Atlantický", "Severný ľadový"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý vrch je najvyšší na Slovensku?",
                a: ["Lomnický štít", "Kriváň", "Gerlachovský štít", "Rysy"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Ukrajiny?",
                a: ["Ľvov", "Odesa", "Kyjev", "Charkov"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát je preslávený tulipánmi a veternými mlynmi?",
                a: ["Belgicko", "Dánsko", "Holandsko", "Švédsko"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Maroka?",
                a: ["Casablanca", "Marrákeš", "Rabat", "Fés"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá púšť sa rozprestiera na území Číny a Mongolska?",
                a: ["Taklamakan", "Gobi", "Thár", "Kyzylkum"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý prieplav spája Tichý a Atlantický oceán?",
                a: ["Suezský", "Panamský", "Kielský", "Erijský"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Južnej Kórey?",
                a: ["Pusan", "Soul", "Inčchon", "Tegu"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktoré jazero je najväčšie na svete podľa rozlohy?",
                a: ["Horné jazero", "Viktóriino jazero", "Kaspické more", "Hurónske jazero"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Fínska?",
                a: ["Tampere", "Turku", "Helsinki", "Espoo"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý najvyšší vrch Severnej Ameriky leží na Aljaške?",
                a: ["Mount Logan", "Denali", "Mount Rainier", "Pico de Orizaba"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá rieka tvorí veľkú časť hranice medzi USA a Mexikom?",
                a: ["Colorado", "Mississippi", "Rio Grande", "Missouri"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Írska?",
                a: ["Belfast", "Cork", "Dublin", "Galway"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý ostrov v Stredozemnom mori je najväčší?",
                a: ["Sardínia", "Korzika", "Sicília", "Cyprus"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Vietnamu?",
                a: ["Hočiminovo Mesto", "Hanoj", "Da Nang", "Hue"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý štát Južnej Ameriky nemá prístup k moru okrem Bolívie?",
                a: ["Uruguaj", "Paraguaj", "Ekvádor", "Surinam"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Švédska?",
                a: ["Göteborg", "Malmö", "Štokholm", "Uppsala"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá sopka v Taliansku zničila v roku 79 n. l. Pompeje?",
                a: ["Etna", "Stromboli", "Vezuv", "Vulcano"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Egypta?",
                a: ["Alexandria", "Gíza", "Káhira", "Luxor"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý z týchto štátov nehraničí s Nemeckom?",
                a: ["Dánsko", "Švajčiarsko", "Taliansko", "Poľsko"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý slovenský národný park je najstarší?",
                a: ["PIENAP", "TANAP", "NAPANT", "Slovenský raj"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto nigérijského štátu?",
                a: ["Lagos", "Abuja", "Kano", "Ibadan"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorá púšť je najsuchšou nepolárnou púšťou na svete?",
                a: ["Sahara", "Atacama", "Mojave", "Namib"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý prieliv oddeľuje Európu od Afriky?",
                a: ["Bosporský", "Gibraltársky", "Messinský", "Dardanely"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Uzbekistanu?",
                a: ["Samarkand", "Buchara", "Taškent", "Biškek"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý štát má ako jediný na svete nepravouhlú (dvojtrojuholníkovú) vlajku?",
                a: ["Bhután", "Nepál", "Srí Lanka", "Maldivy"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Tanzánie?",
                a: ["Dar es Salaam", "Dodoma", "Arusha", "Mwanza"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré jazero v Európe je najväčšie podľa rozlohy?",
                a: ["Onežské jazero", "Ladožské jazero", "Vänern", "Balaton"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Pobrežia Slonoviny?",
                a: ["Abidjan", "Yamoussoukro", "Bouaké", "Daloa"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý ostrovný štát leží najjužnejšie v Ázii?",
                a: ["Maldivy", "Srí Lanka", "Indonézia", "Singapur"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorá rieka preteká cez najviac hlavných miest na svete?",
                a: ["Rýn", "Dunaj", "Volga", "Níl"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Ekvádoru?",
                a: ["Guayaquil", "Quito", "Cuenca", "Ambato"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý najvyšší vrch Oceánie (vrátane Austrálie a Novej Guiney) meria 4 884 m?",
                a: ["Mount Kosciuszko", "Puncak Jaya", "Aoraki / Mount Cook", "Mount Wilhelm"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Bieloruska?",
                a: ["Brest", "Gomeľ", "Minsk", "Vitebsk"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý z týchto ostrovov patrí Dánsku, hoci leží v Severnej Amerike?",
                a: ["Island", "Faerské ostrovy", "Grónsko", "Špicbergy"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý prítok Dunaja sa vlieva do neho v Komárne?",
                a: ["Hron", "Váh", "Ipeľ", "Morava"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Senegalu?",
                a: ["Banjul", "Dakar", "Bamako", "Conakry"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Japonska?",
                a: ["Osaka", "Kjóto", "Tokio", "Nagoja"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát sa nachádza na Pyrenejskom polostrove spolu so Španielskom?",
                a: ["Taliansko", "Portugalsko", "Grécko", "Francúzsko"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Číny?",
                a: ["Šanghaj", "Peking", "Kanton", "Šen-čen"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorá rieka preteká cez Egypt a je najdlhšia v Afrike?",
                a: ["Kongo", "Niger", "Níl", "Zambezi"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Belgicka?",
                a: ["Antverpy", "Bruggy", "Brusel", "Gent"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý kontinent je druhý najväčší na svete?",
                a: ["Severná Amerika", "Ázia", "Afrika", "Južná Amerika"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Dánska?",
                a: ["Aarhus", "Odense", "Kodaň", "Aalborg"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát má hlavné mesto Moskva?",
                a: ["Ukrajina", "Bielorusko", "Rusko", "Kazachstan"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktoré pohorie sa tiahne pozdĺž západného pobrežia Južnej Ameriky?",
                a: ["Skalnaté vrchy", "Andy", "Alpy", "Apalačské vrchy"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Chorvátska?",
                a: ["Split", "Záhreb", "Rijeka", "Dubrovník"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý oceán obmýva východné pobrežie Afriky?",
                a: ["Atlantický", "Tichý", "Indický", "Severný ľadový"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Holandska?",
                a: ["Rotterdam", "Haag", "Amsterdam", "Utrecht"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát je známy javorovým listom na svojej vlajke?",
                a: ["USA", "Kanada", "Austrália", "Nový Zéland"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Rumunska?",
                a: ["Kluž", "Temešvár", "Bukurešť", "Brašov"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý svetadiel má najviac štátov?",
                a: ["Ázia", "Európa", "Afrika", "Severná Amerika"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktoré slovenské mesto je známe ako centrum Kysúc?",
                a: ["Žilina", "Čadca", "Námestovo", "Dolný Kubín"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Bulharska?",
                a: ["Plovdiv", "Varna", "Sofia", "Burgas"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Kolumbie?",
                a: ["Medellín", "Cali", "Bogota", "Cartagena"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý prieliv oddeľuje Veľkú Britániu od pevninskej Európy?",
                a: ["Gibraltársky", "Lamanšský prieliv", "Bosporský", "Dánsky"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Thajska?",
                a: ["Phuket", "Chiang Mai", "Bangkok", "Pattaya"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý z týchto štátov neleží v Škandinávii?",
                a: ["Nórsko", "Švédsko", "Estónsko", "Dánsko"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Izraela?",
                a: ["Tel Aviv", "Jeruzalem", "Haifa", "Eilat"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá rieka tečie cez Budapešť, Belehrad aj Bratislavu?",
                a: ["Tisa", "Sáva", "Dunaj", "Dráva"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Kene?",
                a: ["Mombasa", "Nairobi", "Kisumu", "Nakuru"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý ostrovný štát leží juhovýchodne od Indie v Indickom oceáne?",
                a: ["Madagaskar", "Srí Lanka", "Maurícius", "Seychely"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Čile?",
                a: ["Valparaíso", "Santiago", "Concepción", "Antofagasta"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktoré more leží medzi Talianskom a Balkánskym polostrovom?",
                a: ["Tyrrhenské more", "Jadranské more", "Egejské more", "Iónske more"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Filipín?",
                a: ["Cebu", "Davao", "Manila", "Quezon City"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý štát USA je rozlohou najväčší?",
                a: ["Texas", "Kalifornia", "Aljaška", "Montana"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Estónska?",
                a: ["Riga", "Vilnius", "Tallinn", "Tartu"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá rieka preteká cez Viedeň?",
                a: ["Inn", "Enns", "Dunaj", "Morava"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Saudskej Arábie?",
                a: ["Džidda", "Mekka", "Rijád", "Medina"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý najvyšší vrch Slovenského rudohoria meria 1 476 m?",
                a: ["Kráľova hoľa", "Stolica", "Poľana", "Veľká Javorina"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Slovinska?",
                a: ["Maribor", "Koper", "Ľubľana", "Celje"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Madagaskaru?",
                a: ["Toamasina", "Antananarivo", "Antsirabe", "Mahajanga"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorá úžina spája Čierne more s Marmarským morom?",
                a: ["Dardanely", "Bospor", "Kerčský prieliv", "Otrantský prieliv"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Pakistanu?",
                a: ["Karáči", "Láhaur", "Islamabad", "Rávalpindí"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý štát má najdlhšie pobrežie na svete?",
                a: ["Rusko", "Indonézia", "Kanada", "Austrália"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Etiópie?",
                a: ["Dire Dawa", "Addis Abeba", "Gondar", "Mekele"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorá rieka v Ázii je najdlhšia a tretia najdlhšia na svete?",
                a: ["Žltá rieka", "Mekong", "Jang-c’-ťiang", "Ganga"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Litvy?",
                a: ["Kaunas", "Klaipėda", "Vilnius", "Šiauliai"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré jazero v Afrike je najväčšie podľa rozlohy?",
                a: ["Tanganika", "Malawi", "Viktóriino jazero", "Čadské jazero"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Nepálu?",
                a: ["Pokhara", "Káthmandu", "Lalitpur", "Biratnagar"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý z týchto štátov nehraničí s Brazíliou?",
                a: ["Peru", "Kolumbia", "Čile", "Venezuela"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Gruzínska?",
                a: ["Batumi", "Kutaisi", "Tbilisi", "Rustavi"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý najvyšší vrch západnej Európy (Alpy) meria 4 808 m?",
                a: ["Matterhorn", "Monte Rosa", "Mont Blanc", "Dufourspitze"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Uruguaja?",
                a: ["Salto", "Paysandú", "Montevideo", "Maldonado"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý ostrov leží medzi Austráliou a Novým Zélandom v Tasmanovom mori?",
                a: ["Tasmánia", "Ostrov Norfolk", "Nová Kaledónia", "Fidži"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré slovenské mesto leží na sútoku riek Váh a Kysuca?",
                a: ["Bytča", "Žilina", "Považská Bystrica", "Kysucké Nové Mesto"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Azerbajdžanu?",
                a: ["Ganja", "Sumqayit", "Baku", "Mingachevir"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Indie?",
                a: ["Bombaj", "Naí Dillí", "Kalkata", "Bangalúr"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý svetadiel leží južne od Stredozemného mora?",
                a: ["Ázia", "Afrika", "Južná Amerika", "Austrália"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Srbska?",
                a: ["Nový Sad", "Niš", "Belehrad", "Kragujevac"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát je ostrovným štátom v Karibskom mori a jeho hlavným mestom je Havana?",
                a: ["Jamajka", "Haiti", "Kuba", "Portoriko"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Spojených štátov amerických?",
                a: ["New York", "Los Angeles", "Washington, D.C.", "Chicago"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorá rieka preteká cez Prahu?",
                a: ["Labe", "Vltava", "Morava", "Odra"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Cypru?",
                a: ["Limassol", "Larnaka", "Nikózia", "Pafos"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý kontinent je najľudnatejší na Zemi?",
                a: ["Afrika", "Európa", "Ázia", "Severná Amerika"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Luxemburska?",
                a: ["Esch-sur-Alzette", "Luxemburg", "Differdange", "Dudelange"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktoré slovenské mesto je známe ako centrum Spišského regiónu a leží pod Tatrami?",
                a: ["Kežmarok", "Poprad", "Levoča", "Spišská Nová Ves"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Malty?",
                a: ["Sliema", "Birkirkara", "Valletta", "Mosta"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý oceán je najmenší a najplytší na svete?",
                a: ["Indický", "Atlantický", "Severný ľadový", "Južný"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Čiernej Hory?",
                a: ["Budva", "Kotor", "Podgorica", "Nikšić"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát hraničí so Slovenskom na západe?",
                a: ["Rakúsko", "Česko", "Poľsko", "Maďarsko"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Albánska?",
                a: ["Drač", "Vlorë", "Tirana", "Skadar"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý polostrov sa nachádza na juhu Talianska a je obklopený Stredozemným morom?",
                a: ["Pyrenejský", "Balkánsky", "Apeninský", "Škandinávsky"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Bosny a Hercegoviny?",
                a: ["Mostar", "Banja Luka", "Sarajevo", "Tuzla"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Lotyšska?",
                a: ["Tallinn", "Vilnius", "Riga", "Liepāja"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktoré pohorie oddeľuje Francúzsko od Španielska?",
                a: ["Alpy", "Apeniny", "Pyreneje", "Jura"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Peru?",
                a: ["Cusco", "Arequipa", "Lima", "Trujillo"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý najvyšší vrch Slovenska mimo Vysokých Tatier leží v Nízkych Tatrách?",
                a: ["Chopok", "Ďumbier", "Kráľova hoľa", "Veľký Choč"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Malajzie?",
                a: ["Penang", "Johor Bahru", "Kuala Lumpur", "Malakka"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý záliv je najväčší na svete?",
                a: ["Mexický záliv", "Bengálsky záliv", "Perzský záliv", "Guinejský záliv"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Juhoafrickej republiky (výkonné)?",
                a: ["Kapské Mesto", "Johannesburg", "Pretória", "Durban"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá rieka tvorí hranicu medzi Slovenskom a Českou republikou v ich južnej časti?",
                a: ["Váh", "Morava", "Myjava", "Kysuca"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Kuby?",
                a: ["Santiago de Cuba", "Camagüey", "Havana", "Varadero"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý ostrov patrí Taliansku a leží západne od jeho pevniny?",
                a: ["Sicília", "Sardínia", "Elba", "Capri"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Alžírska?",
                a: ["Oran", "Constantine", "Alžír", "Annaba"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktoré more sa nachádza medzi Gréckom a Tureckom?",
                a: ["Iónske more", "Egejské more", "Čierne more", "Jadranské more"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Venezueley?",
                a: ["Maracaibo", "Valencia", "Caracas", "Barquisimeto"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý štát USA je najľudnatejší?",
                a: ["Texas", "Florida", "Kalifornia", "New York"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Iránu?",
                a: ["Isfahán", "Šíráz", "Teherán", "Mašhad"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá vodná nádrž na Slovensku je najväčšia podľa objemu vody?",
                a: ["Zemplínska šírava", "Oravská priehrada", "Liptovská Mara", "Veľká Domaša"],
                k: 2
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Severného Macedónska?",
                a: ["Bitola", "Ohrid", "Skopje", "Tetovo"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Bhutánu?",
                a: ["Paro", "Thimphu", "Punakha", "Phuntsholing"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorá rieka v Afrike preteká dvakrát cez rovník?",
                a: ["Níl", "Zambezi", "Kongo", "Niger"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Kirgizska?",
                a: ["Oš", "Biškek", "Džalal-Abad", "Karakol"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý štát má najviac ostrovov na svete (vyše 260 000)?",
                a: ["Indonézia", "Filipíny", "Švédsko", "Nórsko"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Namíbie?",
                a: ["Swakopmund", "Walvis Bay", "Windhoek", "Oshakati"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorá sopka je najvyššia aktívna sopka v Európe?",
                a: ["Vezuv", "Stromboli", "Etna", "Hekla"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Arménska?",
                a: ["Gjumri", "Vanadzor", "Jerevan", "Vagharšapat"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré jazero v Južnej Amerike je najvyššie položeným splavným jazerom na svete?",
                a: ["Maracaibo", "Poopó", "Titicaca", "Junín"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Ománu?",
                a: ["Salála", "Suhár", "Maskat", "Nizwá"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý z týchto štátov neleží na rovníku?",
                a: ["Ekvádor", "Keňa", "Peru", "Indonézia"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Moldavska?",
                a: ["Tiraspol", "Bălți", "Kišiňov", "Bender"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý prieliv oddeľuje ostrov Tasmánia od pevninskej Austrálie?",
                a: ["Torresov prieliv", "Cookov prieliv", "Bassov prieliv", "Dampierov prieliv"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré slovenské pohorie má najvyšší vrch Veľký Kriváň?",
                a: ["Veľká Fatra", "Malá Fatra", "Chočské vrchy", "Strážovské vrchy"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Paraguaja?",
                a: ["Ciudad del Este", "Encarnación", "Asunción", "San Lorenzo"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý štát v Európe má najmenšiu rozlohu po Vatikáne?",
                a: ["San Maríno", "Lichtenštajnsko", "Monako", "Malta"],
                k: 2
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Tadžikistanu?",
                a: ["Chudžand", "Kurgonteppa", "Dušanbe", "Kulob"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Kanady?",
                a: ["Toronto", "Vancouver", "Montreal", "Ottawa"],
                k: 3
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát sa nachádza na juhu Pyrenejského polostrova a patrí Spojenému kráľovstvu?",
                a: ["Andorra", "Gibraltár", "Malorka", "Ceuta"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Dánska?",
                a: ["Oslo", "Štokholm", "Kodaň", "Helsinki"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý svetadiel má najnižšiu hustotu zaľudnenia (ak nerátame Antarktídu)?",
                a: ["Južná Amerika", "Afrika", "Austrália", "Severná Amerika"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Švédska?",
                a: ["Malmö", "Štokholm", "Göteborg", "Uppsala"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorá rieka preteká cez Budapešť?",
                a: ["Tisa", "Dunaj", "Dráva", "Sáva"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát je preslávený fjordmi a polnočným slnkom?",
                a: ["Fínsko", "Dánsko", "Nórsko", "Island"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Portugalska?",
                a: ["Porto", "Lisabon", "Coimbra", "Faro"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktoré slovenské mesto je známe baníckou históriou a zapísané v UNESCO?",
                a: ["Banská Bystrica", "Banská Štiavnica", "Kremnica", "Zvolen"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Írska?",
                a: ["Cork", "Galway", "Dublin", "Limerick"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý štát leží východne od Slovenska?",
                a: ["Poľsko", "Maďarsko", "Ukrajina", "Česko"],
                k: 2
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Grécka?",
                a: ["Solún", "Atény", "Patras", "Larisa"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktoré more obmýva severné pobrežie Poľska?",
                a: ["Severné more", "Baltské more", "Nórske more", "Biele more"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Fínska?",
                a: ["Turku", "Helsinki", "Oulu", "Tampere"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý vrch je symbolom Slovenska a nachádza sa vo Vysokých Tatrách?",
                a: ["Ďumbier", "Kriváň", "Chopok", "Veľký Rozsutec"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Aké je hlavné mesto Švajčiarska?",
                a: ["Ženeva", "Bern", "Zürich", "Lausanne"],
                k: 1
            },
            {
                c: "Geografia",
                p: 1,
                q: "Ktorý kontinent leží medzi Tichým a Atlantickým oceánom na severnej pologuli?",
                a: ["Južná Amerika", "Severná Amerika", "Európa", "Ázia"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Čile?",
                a: ["Valparaíso", "Santiago", "La Serena", "Temuco"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý ostrovný štát leží v Karibiku južne od Kuby?",
                a: ["Bahamy", "Jamajka", "Barbados", "Trinidad a Tobago"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Thajska?",
                a: ["Pattaya", "Bangkok", "Phuket", "Chiang Mai"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá rieka v Ázii je posvätná pre hinduistov?",
                a: ["Indus", "Ganga", "Brahmaputra", "Mekong"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Tuniska?",
                a: ["Sfax", "Tunis", "Sousse", "Bizerte"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý najvyšší vrch Poľska leží na hranici so Slovenskom?",
                a: ["Kasprowy Wierch", "Rysy", "Giewont", "Świnica"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Singapuru?",
                a: ["Jurong", "Singapur", "Woodlands", "Tampines"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý štát v Južnej Amerike je známy súostrovím Galapágy?",
                a: ["Peru", "Ekvádor", "Kolumbia", "Čile"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Libanonu?",
                a: ["Tripolis", "Bejrút", "Sidon", "Tyros"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktoré pohorie v Severnej Amerike sa tiahne od Kanady až po Nové Mexiko?",
                a: ["Apalačské vrchy", "Skalnaté vrchy", "Kaskádové vrchy", "Sierra Nevada"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Jordánska?",
                a: ["Akaba", "Ammán", "Irbid", "Zarká"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorá slovenská jaskyňa je jedinou sprístupnenou aragonitovou jaskyňou v Európe?",
                a: ["Demänovská jaskyňa slobody", "Ochtinská aragonitová jaskyňa", "Dobšinská ľadová jaskyňa", "Domica"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Panama?",
                a: ["Colón", "Panama", "David", "La Chorrera"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý z týchto štátov nemá prístup k Stredozemnému moru?",
                a: ["Chorvátsko", "Portugalsko", "Albánsko", "Slovinsko"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Iraku?",
                a: ["Basra", "Bagdad", "Mosul", "Erbíl"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Ktorý polostrov v Európe zahŕňa Nórsko a Švédsko?",
                a: ["Kola", "Škandinávsky polostrov", "Jutský polostrov", "Krymský polostrov"],
                k: 1
            },
            {
                c: "Geografia",
                p: 2,
                q: "Aké je hlavné mesto Kostariky?",
                a: ["Alajuela", "San José", "Cartago", "Heredia"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Turkménska?",
                a: ["Mary", "Ašchabad", "Türkmenabat", "Daşoguz"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý štát v Afrike bol v minulosti známy ako Habeš?",
                a: ["Sudán", "Etiópia", "Somálsko", "Eritrea"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Laosu?",
                a: ["Luang Prabang", "Vientian", "Pakse", "Savannakhet"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý najvyšší vrch v Severnej Amerike mimo Aljašky (5 959 m) leží v Kanade?",
                a: ["Mount Rainier", "Mount Logan", "Mount Saint Elias", "Mount Robson"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Ghany?",
                a: ["Kumasi", "Akkra", "Tamale", "Sekondi-Takoradi"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré more leží medzi Austráliou a Novou Guineou?",
                a: ["Timorské more", "Arafurské more", "Koralové more", "Tasmanovo more"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Nikaraguy?",
                a: ["León", "Managua", "Granada", "Masaya"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý z nasledujúcich štátov má najvyšší podiel zalesneného územia na svete (vyše 97 %)?",
                a: ["Fínsko", "Surinam", "Gabon", "Guyana"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Kambodže?",
                a: ["Siem Reap", "Phnom Pénh", "Battambang", "Sihanoukville"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý prieliv oddeľuje Madagaskar od pevninskej Afriky?",
                a: ["Báb el-Mandeb", "Mozambický prieliv", "Hormuzský prieliv", "Zanzibarský prieliv"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Botswany?",
                a: ["Francistown", "Gaborone", "Maun", "Molepolole"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktoré slovenské pohorie má najvyšší vrch Ostredok (1 596 m)?",
                a: ["Malá Fatra", "Veľká Fatra", "Nízke Tatry", "Oravská Magura"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Suriname?",
                a: ["Lelydorp", "Paramaribo", "Nieuw Nickerie", "Moengo"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý ostrov je najväčším ostrovom v Stredozemnom mori po Sicílii?",
                a: ["Cyprus", "Sardínia", "Korzika", "Kréta"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Aké je hlavné mesto Eritrey?",
                a: ["Massawa", "Asmara", "Keren", "Assab"],
                k: 1
            },
            {
                c: "Geografia",
                p: 3,
                q: "Ktorý štát v Oceánii je najmenším republikánskym štátom na svete?",
                a: ["Tuvalu", "Nauru", "Palau", "Marshallove ostrovy"],
                k: 1
            },

            /* ----- Kategória: História ----- */
            {
                c: "História",
                p: 1,
                q: "Kto bol prvým prezidentom USA?",
                a: ["Lincoln", "Jefferson", "Washington", "Adams"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku vznikla samostatná Slovenská republika?",
                a: ["1989", "1993", "1998", "2004"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku padol Berlínsky múr?",
                a: ["1985", "1987", "1989", "1991"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Kto objavil Ameriku v roku 1492?",
                a: ["Magalhães", "Kolumbus", "Vasco da Gama", "Cook"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorého cisára porazili pri Waterloo?",
                a: ["Napoleona", "Karola V.", "Fridricha II.", "Alexandra I."],
                k: 0
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý knieža pozval na Veľkú Moravu Cyrila a Metoda?",
                a: ["Svätopluk", "Mojmír", "Rastislav", "Pribina"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku sa začala druhá svetová vojna?",
                a: ["1914", "1939", "1941", "1945"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol prvým prezidentom Československa?",
                a: ["Edvard Beneš", "Milan Rastislav Štefánik", "Tomáš Garrigue Masaryk", "Alexander Dubček"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku sa skončila prvá svetová vojna?",
                a: ["1917", "1918", "1919", "1920"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol prvým človekom vo vesmíre?",
                a: ["Neil Armstrong", "Jurij Gagarin", "Buzz Aldrin", "John Glenn"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku prebehla Nežná revolúcia v Československu?",
                a: ["1968", "1985", "1989", "1993"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá staroveká civilizácia postavila pyramídy v Gíze?",
                a: ["Rimania", "Gréci", "Egypťania", "Peržania"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol prvým človekom, ktorý vstúpil na Mesiac?",
                a: ["Jurij Gagarin", "Neil Armstrong", "Michael Collins", "Alan Shepard"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku sa potopil legendárny parník Titanic?",
                a: ["1905", "1912", "1918", "1923"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol vodcom nacistického Nemecka počas druhej svetovej vojny?",
                a: ["Benito Mussolini", "Adolf Hitler", "Josif Stalin", "Heinrich Himmler"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku vypuklo Slovenské národné povstanie (SNP)?",
                a: ["1939", "1942", "1944", "1945"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Ktoré mesto bolo zničené výbuchom sopky Vezuv v roku 79 n. l.?",
                a: ["Rím", "Pompeje", "Neapol", "Kartágo"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol slávnym macedónskym vojvodcom, ktorý dobyl Perzskú ríšu?",
                a: ["Július Cézar", "Alexander Veľký", "Leonidas", "Hannibal"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku vznikla Československá republika?",
                a: ["1914", "1918", "1920", "1938"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá panovníčka vládla Rakúsko-Uhorsku ako jediná žena na habsburskom tróne?",
                a: ["Alžbeta Bavorská (Sissi)", "Mária Terézia", "Katarína Veľká", "Viktória"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol rímskym diktátorom zavraždeným v senáte v roku 44 pred n. l.?",
                a: ["Nero", "Augustus", "Gaius Iulius Caesar", "Caligula"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku došlo k havárii jadrovej elektrárne v Černobyle?",
                a: ["1982", "1986", "1989", "1991"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto vynašiel kníhtlač s pohyblivými literami v Európe?",
                a: ["Leonardo da Vinci", "Johannes Gutenberg", "Galileo Galilei", "Isaac Newton"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku prišli na Veľkú Moravu solúnski bratia Cyril a Metod?",
                a: ["833", "863", "896", "907"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Kto bol najznámejším panovníkom Veľkej Moravy, za ktorého dosiahla najväčší rozmach?",
                a: ["Mojmír I.", "Rastislav", "Svätopluk", "Pribina"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa odohrala bitka pri Moháči, po ktorej sa Uhorsko rozpadlo?",
                a: ["1453", "1492", "1526", "1683"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Kto bol vodcom husitského hnutia upáleným v Kostnici v roku 1415?",
                a: ["Jan Žižka", "Ján Hus", "Prokop Holý", "Jerome Pražský"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa začala Veľká francúzska revolúcia dobytím Bastily?",
                a: ["1776", "1789", "1799", "1815"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý slovenský dejateľ kodifikoval spisovnú slovenčinu v roku 1843?",
                a: ["Anton Bernolák", "Ľudovít Štúr", "Jozef Miloslav Hurban", "Michal Miloslav Hodža"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku vstúpila Slovenská republika do Európskej únie?",
                a: ["1999", "2002", "2004", "2009"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Kto bol vodcom Sovietskeho zväzu počas druhej svetovej vojny?",
                a: ["Vladimír Iľjič Lenin", "Josif Vissarionovič Stalin", "Nikita Chruščov", "Leonid Brežnev"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bola podpísaná Deklarácia nezávislosti USA?",
                a: ["1773", "1776", "1783", "1789"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý moreplavec uskutočnil prvú plavbu okolo sveta (dokončila ju jeho posádka)?",
                a: ["Krištof Kolumbus", "Vasco da Gama", "Fernão de Magalhães", "Amerigo Vespucci"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku obsadili vojská Varšavskej zmluvy Československo?",
                a: ["1956", "1968", "1977", "1981"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý uhorský kráľ založil v Bratislave v roku 1465 univerzitu Academia Istropolitana?",
                a: ["Žigmund Luxemburský", "Matej Korvín", "Ľudovít I. Veľký", "Belo IV."],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa rozpadol Sovietsky zväz?",
                a: ["1989", "1990", "1991", "1993"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Kto bol prvým prezidentom samostatnej Slovenskej republiky v roku 1993?",
                a: ["Rudolf Schuster", "Michal Kováč", "Ivan Gašparovič", "Vladimír Mečiar"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku vypukla americká občianska vojna (vojna Severu proti Juhu)?",
                a: ["1850", "1861", "1865", "1871"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorá francúzska hrdinka viedla vojsko počas storočnej vojny a bola upálená v Rouene?",
                a: ["Mária Antoinetta", "Jana z Arku", "Katarína Medicejská", "Olympe de Gouges"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku zhodili USA atómové bomby na Hirošimu a Nagasaki?",
                a: ["1943", "1944", "1945", "1946"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka pri Bratislave, v ktorej Starí Maďari porazili Bavorov?",
                a: ["894", "907", "955", "1000"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Kto bol zakladateľom a prvým veľkým chánom Mongolskej ríše?",
                a: ["Kublajchán", "Džingischán", "Tamerlán", "Bátú"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bola podpísaná Mníchovská dohoda o odstúpení československého pohraničia?",
                a: ["1936", "1937", "1938", "1939"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý anglický kráľ bol známy tým, že mal šesť manželiek a založil anglikánsku cirkev?",
                a: ["Henrich VII.", "Henrich VIII.", "Richard III.", "Eduard VI."],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku dobyli Osmanskí Turci Konštantínopol a zanikla Byzantská ríša?",
                a: ["1389", "1453", "1492", "1526"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Kto bol veliteľom nemeckého Afrikakorpsu počas druhej svetovej vojny, prezývaný Púštna líška?",
                a: ["Heinz Guderian", "Erwin Rommel", "Erich von Manstein", "Friedrich Paulus"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku vydal uhorský kráľ Ondrej II. Zlatú bulu, ktorá obmedzila kráľovskú moc?",
                a: ["1000", "1222", "1241", "1301"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý rímsky cisár presunul hlavné mesto ríše do Konštantínopolu a zrovnoprávnil kresťanstvo?",
                a: ["Dioklecián", "Konštantín I. Veľký", "Theodosius I.", "Traján"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bol spáchaný atentát na následníka trónu Františka Ferdinanda d'Este v Sarajeve?",
                a: ["1912", "1914", "1915", "1916"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý babylonský panovník je známy jedným z najstarších zachovaných zákonníkov na svete?",
                a: ["Nabuchodonozor II.", "Chammurapi", "Sargon Akkadský", "Aššurbanipal"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bola prijatá Magna charta libertatum v Anglicku?",
                a: ["1066", "1215", "1337", "1485"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Kto bol posledným ruským cárom z dynastie Romanovovcov?",
                a: ["Alexander II.", "Alexander III.", "Mikuláš I.", "Mikuláš II."],
                k: 3
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku vtrhli Mongoli (Tatári) do Uhorska a pustošili územie Slovenska?",
                a: ["1222", "1241", "1278", "1301"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý slávny kartáginský vojvodca prekročil Alpy so slonmi počas druhej púnskej vojny?",
                a: ["Hamilkar Barkas", "Hannibal", "Hasdrubal", "Scipio Africanus"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa uskutočnilo vylodenie spojencov v Normandii (Deň D)?",
                a: ["1942", "1943", "1944", "1945"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Kto bol vedúcou osobnosťou Pražskej jari v roku 1968?",
                a: ["Gustáv Husák", "Antonín Novotný", "Alexander Dubček", "Ludvík Svoboda"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku sa začala prvá svetová vojna?",
                a: ["1912", "1914", "1916", "1918"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol prvým rímskym cisárom?",
                a: ["Július Cézar", "Augustus", "Nero", "Caligula"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku sa skončila druhá svetová vojna v Európe?",
                a: ["1943", "1944", "1945", "1946"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý egyptský faraón mal hrobku objavenú takmer neporušenú v roku 1922?",
                a: ["Ramesse II.", "Tutanchamón", "Cheops", "Achnaton"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol slávnym slovenským astronómom, generálom a spoluzakladateľom ČSR?",
                a: ["Ľudovít Štúr", "Milan Rastislav Štefánik", "Andrej Hlinka", "Jozef Tiso"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá krajina darovala Spojeným štátom americkým Sochu slobody?",
                a: ["Veľká Británia", "Francúzsko", "Španielsko", "Taliansko"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom meste sa v roku 1945 konala konferencia Veľkej trojky na Kryme?",
                a: ["Postupim", "Teherán", "Jalta", "Moskva"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol zakladateľom a prvým vodcom Sovietskeho zväzu?",
                a: ["Josif Stalin", "Vladimír Iľjič Lenin", "Lev Trockij", "Michail Gorbačov"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá staroveká ríša postavila Veľký čínsky múr na obranu pred nájazdníkmi?",
                a: ["Japonsko", "Čína", "Mongolsko", "Kórea"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol americkým prezidentom počas americkej občianskej vojny, ktorý zrušil otroctvo?",
                a: ["George Washington", "Thomas Jefferson", "Abraham Lincoln", "Theodore Roosevelt"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý slávny grécky filozof bol učiteľom Alexandra Veľkého?",
                a: ["Sokrates", "Platón", "Aristoteles", "Pytagoras"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku došlo k teroristickým útokom na Svetové obchodné centrum v New Yorku?",
                a: ["1999", "2001", "2003", "2005"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto namaľoval slávny obraz Mona Lisa počas talianskej renesancie?",
                a: ["Michelangelo", "Leonardo da Vinci", "Rafael", "Donatello"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý kov dal názov historickému obdobiu, ktoré nasledovalo po dobe kamennej?",
                a: ["Železo", "Bronz", "Zlato", "Striebro"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol posledným prezidentom Československa pred jeho rozdelením?",
                a: ["Gustáv Husák", "Václav Havel", "Ludvík Svoboda", "Antonín Novotný"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá bitka v roku 1815 znamenala definitívny koniec vlády Napoleona Bonaparta?",
                a: ["Bitka pri Slavkove", "Bitka pri Lipsku", "Bitka pri Waterloo", "Bitka pri Trafalgare"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol legendárnym zbojníkom popraveným v Liptovskom Mikuláši v roku 1713?",
                a: ["Juraj Jánošík", "Tomáš Uhorčík", "Mikuláš Šuhaj", "Ondráš"],
                k: 0
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bol korunovaný prvý uhorský kráľ Štefan I.?",
                a: ["955", "1000", "1054", "1100"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý nemecký mních začal v roku 1517 reformáciu pribitím 95 téz vo Wittenbergu?",
                a: ["Ján Kalvín", "Martin Luther", "Ulrich Zwingli", "Tomáš Müntzer"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku vstúpilo Slovensko do Severoatlantickej aliancie (NATO)?",
                a: ["1999", "2002", "2004", "2007"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý moreplavec ako prvý oboplával Afriku a našiel námornú cestu do Indie?",
                a: ["Bartolomeu Dias", "Vasco da Gama", "Krištof Kolumbus", "Fernão de Magalhães"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bola založená Matica slovenská v Martine?",
                a: ["1848", "1861", "1863", "1867"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý rímsky cisár dal postaviť slávne Koloseum v Ríme?",
                a: ["Nero", "Vespazián", "Traján", "Hadrián"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku napadlo Japonsko americkú námornú základňu Pearl Harbor?",
                a: ["1939", "1940", "1941", "1942"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Kto bol prvým predsedom vlády samostatnej Slovenskej republiky v roku 1993?",
                a: ["Mikuláš Dzurinda", "Vladimír Mečiar", "Jozef Moravčík", "Robert Fico"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku vzniklo Rakúsko-Uhorsko po rakúsko-uhorskom vyrovnaní?",
                a: ["1848", "1860", "1867", "1878"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorá anglická kráľovná vládla v rokoch 1837 – 1901 a dala meno celej jednej epoche?",
                a: ["Alžbeta I.", "Viktória", "Anna", "Mária I."],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa začala studená vojna medzi USA a Sovietskym zväzom (približne po 2. sv. vojne)?",
                a: ["1945", "1947", "1950", "1953"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý slovenský kňaz kodifikoval prvú spisovnú slovenčinu (bernolákovčinu) v roku 1787?",
                a: ["Ľudovít Štúr", "Anton Bernolák", "Jozef Ignác Bajza", "Ján Hollý"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa uskutočnila Veľká októbrová socialistická revolúcia v Rusku?",
                a: ["1905", "1914", "1917", "1922"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý panovník založil Nitrianske kniežatstvo a dal v Nitre postaviť prvý kresťanský kostol?",
                a: ["Mojmír I.", "Pribina", "Koceľ", "Rastislav"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bol zvrhnutý komunistický režim v Maďarsku počas protikomunistického povstania?",
                a: ["1953", "1956", "1968", "1989"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý slávny spartský kráľ viedol 300 bojovníkov v bitke pri Termopylách?",
                a: ["Leonidas I.", "Pausanias", "Agésilaos II.", "Lykurgos"],
                k: 0
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bola v Bratislave vyhlásená prvá Slovenská republika (vojnový štát)?",
                a: ["1938", "1939", "1940", "1941"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka pri Slavkove (bitka troch cisárov)?",
                a: ["1800", "1805", "1809", "1812"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý uhorský rod vymrel po meči smrťou Ondreja III. v roku 1301?",
                a: ["Anjouovci", "Arpádovci", "Jagelovci", "Luxemburgovci"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bola podpísaná Trianonská mierová zmluva, ktorá určila hranice Maďarska?",
                a: ["1918", "1919", "1920", "1921"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Kto bol posledným západorímskym cisárom zosadeným v roku 476?",
                a: ["Honorius", "Romulus Augustulus", "Valentinián III.", "Julius Nepos"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka na Bielej hore, ktorá znamenala porážku českého stavovského povstania?",
                a: ["1618", "1620", "1648", "1683"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý ruský cár založil mesto Petrohrad a zmodernizoval Rusko?",
                a: ["Ivan IV. Hrozný", "Peter I. Veľký", "Alexander I.", "Mikuláš I."],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa skončila tridsaťročná vojna podpísaním Vestfálskeho mieru?",
                a: ["1618", "1635", "1648", "1659"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý starogrécky historik je nazývaný otcom dejepisu?",
                a: ["Tukydides", "Herodotos", "Xenofón", "Plutarchos"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bola v USA zrušená prohibícia alkoholu?",
                a: ["1920", "1929", "1933", "1939"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý husitský vojvodca nikdy neprehral žiadnu bitku?",
                a: ["Prokop Holý", "Jan Žižka", "Jan Roháč z Dubé", "Žigmund Korybutovič"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa uskutočnila bitka pri Viedni, v ktorej poľský kráľ Ján III. Sobieski porazil Turkov?",
                a: ["1526", "1664", "1683", "1699"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Kto bol zakladateľom Franskej ríše z dynastie Merovejovcov, ktorý prijal kresťanstvo?",
                a: ["Karol Veľký", "Chlodovik I.", "Pipin Krátky", "Karol Martel"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bol prijatý tolerančný patent cisára Jozefa II.?",
                a: ["1774", "1780", "1781", "1785"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý aztécky vládca vládol v Tenochtitlane v čase príchodu Hernána Cortésa?",
                a: ["Montezuma II.", "Cuauhtémoc", "Itzcóatl", "Ahuitzotl"],
                k: 0
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa začala kórejská vojna?",
                a: ["1948", "1950", "1953", "1955"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Kto bol hlavným autorom americkej Deklarácie nezávislosti z roku 1776?",
                a: ["George Washington", "Benjamin Franklin", "Thomas Jefferson", "John Adams"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku došlo k pádu Západorímskej ríše?",
                a: ["395", "476", "527", "800"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá egyptská kráľovná bola milenkou Júlia Cézara a Marca Antonia?",
                a: ["Nefertiti", "Hatšepsut", "Kleopatra", "Kijá"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku sa začala studená vojna medzi západným a východným blokom?",
                a: ["1939", "1945", "1947", "1955"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol prvým černošským prezidentom Spojených štátov amerických?",
                a: ["Martin Luther King", "Barack Obama", "Nelson Mandela", "Colin Powell"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom meste bol v roku 1963 spáchaný atentát na prezidenta Johna F. Kennedyho?",
                a: ["Washington", "New York", "Dallas", "Los Angeles"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá krajina ako prvá vypustila umelú družicu Sputnik 1 na obežnú dráhu Zeme?",
                a: ["USA", "Sovietsky zväz", "Čína", "Nemecko"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku sa uskutočnilo prvé pristátie človeka na Mesiaci?",
                a: ["1965", "1967", "1969", "1971"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol slávnym bojom proti apartheidu a prvým černošským prezidentom Juhoafrickej republiky?",
                a: ["Desmond Tutu", "Nelson Mandela", "Kofi Annan", "Robert Mugabe"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý staroveký národ vynašiel olympijské hry?",
                a: ["Rimania", "Egypťania", "Gréci", "Peržania"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku vypukla veľká hospodárska kríza pádom burzy na Wall Street?",
                a: ["1920", "1925", "1929", "1933"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol vodcom Talianska počas druhej svetovej vojny?",
                a: ["Francisco Franco", "Benito Mussolini", "Viktor Emanuel III.", "Pietro Badoglio"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý slovanský štát existoval na našom území v 9. storočí?",
                a: ["Samova ríša", "Veľká Morava", "Nitrianske kniežatstvo", "Uhorsko"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol slávnym moreplavcom, po ktorom je pomenovaný americký kontinent?",
                a: ["Krištof Kolumbus", "Amerigo Vespucci", "John Cabot", "James Cook"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku prijala Slovenská republika spoločnú európsku menu euro?",
                a: ["2004", "2007", "2009", "2011"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol vodcom kubánskej revolúcie a dlhoročným lídrom Kuby?",
                a: ["Che Guevara", "Fidel Castro", "Fulgencio Batista", "Raúl Castro"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý staroveký div sveta sa ako jediný zachoval dodnes?",
                a: ["Visuté záhrady Semiramidiny", "Cheopsova pyramída v Gíze", "Rodoský kolos", "Maják na ostrove Faros"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol zakladateľom svetového náboženstva budhizmus?",
                a: ["Konfucius", "Siddhártha Gautama", "Lao-c’", "Mahávíra"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku vznikla Samova ríša, prvý známy nadkmeňový útvar Slovanov?",
                a: ["568", "623", "833", "863"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý franský kráľ bol v roku 800 korunovaný v Ríme za cisára?",
                a: ["Chlodovik I.", "Pipin Krátky", "Karol Veľký", "Ľudovít Pobožný"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa skončila vojna vo Vietname pádom Saigonu?",
                a: ["1968", "1973", "1975", "1979"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý uhorský kráľ získal prezývku Záchranca vlasti po vpáde Tatárov v roku 1241?",
                a: ["Ondrej II.", "Belo IV.", "Štefan V.", "Ladislav IV."],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa odohrala námorná bitka pri Trafalgare, v ktorej zahynul admirál Nelson?",
                a: ["1798", "1805", "1812", "1815"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorá dynastia vládla v Číne počas výstavby najznámejšej časti Veľkého čínskeho múru?",
                a: ["Chan", "Tchang", "Ming", "Čching"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bola podpísaná Pittsburská dohoda o spoločnom štáte Čechov a Slovákov?",
                a: ["1915", "1917", "1918", "1919"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Kto bol španielskym diktátorom, ktorý vyhral španielsku občiansku vojnu v roku 1939?",
                a: ["Miguel Primo de Rivera", "Francisco Franco", "Antonio de Oliveira Salazar", "Juan Carlos I."],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa uskutočnila karibská (kubánska) raketová kríza?",
                a: ["1959", "1961", "1962", "1965"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý slovenský politik a kňaz stál na čele Hlinkovej slovenskej ľudovej strany?",
                a: ["Jozef Tiso", "Andrej Hlinka", "Vavro Šrobár", "Milan Hodža"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku zanikla Rakúsko-uhorská monarchia?",
                a: ["1914", "1916", "1918", "1920"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý slávny vynálezca si dal v roku 1876 patentovať telefón?",
                a: ["Thomas Alva Edison", "Alexander Graham Bell", "Nikola Tesla", "Guglielmo Marconi"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa začal stavať Berlínsky múr?",
                a: ["1949", "1953", "1961", "1968"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorá bitka v roku 1942 – 1943 znamenala zásadný obrat na východnom fronte 2. svetovej vojny?",
                a: ["Bitka pri Kursku", "Bitka o Stalingrad", "Bitka o Moskvu", "Bitka o Berlín"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bola vyhlásená Čínska ľudová republika na čele s Mao Ce-tungom?",
                a: ["1945", "1947", "1949", "1951"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý uhorský kráľ bol v roku 1526 zabitý pri úteku z bitky pri Moháči?",
                a: ["Matej Korvín", "Vladislav II. Jagelovský", "Ľudovít II. Jagelovský", "Ferdinand I."],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku prijalo Valné zhromaždenie OSN Všeobecnú deklaráciu ľudských práv?",
                a: ["1945", "1948", "1950", "1955"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka pri Wogastisburgu, kde Samo porazil franského kráľa Dagoberta?",
                a: ["623", "631", "658", "796"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý zmluvný dokument z roku 843 rozdelil Franskou ríšu medzi troch vnukov Karola Veľkého?",
                a: ["Štrasburské prísahy", "Verdunská zmluva", "Mersenská zmluva", "Ribemontská zmluva"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa začala prvá križiacka výprava na výzvu pápeža Urbana II.?",
                a: ["1054", "1096", "1147", "1189"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Kto bol prvým predsedom vlády Československej republiky v roku 1918?",
                a: ["Tomáš Garrigue Masaryk", "Karel Kramář", "Edvard Beneš", "Vavro Šrobár"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka pri Kressenbrunne, v ktorej Přemysl Otakar II. porazil Bela IV.?",
                a: ["1241", "1260", "1278", "1301"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý rímsky cisár rozdelil ríšu na tetrarchiu (vládu štyroch) koncom 3. storočia?",
                a: ["Konštantín I.", "Dioklecián", "Aurelián", "Maxentián"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bola v USA založená organizácia Spojených národov (OSN)?",
                a: ["1941", "1944", "1945", "1946"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý benátsky kupec a cestovateľ strávil v 13. storočí 17 rokov na dvore Kublajchána?",
                a: ["Amerigo Vespucci", "Marco Polo", "Giovanni Caboto", "Niccolò de' Conti"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku uzavrel pápež Alexander VI. zmluvu z Tordesillas o rozdelení sveta medzi Španielsko a Portugalsko?",
                a: ["1492", "1494", "1498", "1500"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Kto bol vodcom povstania proti Habsburgovcom v rokoch 1703 – 1711 v Uhorsku?",
                a: ["Štefan Bočkaj", "Gabriel Betlen", "František II. Rákoci", "Imrich Tököli"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka pri Hastings, po ktorej Viliam Dobyvateľ ovládol Anglicko?",
                a: ["1016", "1066", "1099", "1154"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý starogrécky zákonodarca zaviedol v Aténach mimoriadne prísne zákony (odtiaľ slovo drakonický)?",
                a: ["Solón", "Drakón", "Kleisthenes", "Perikles"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku prebehol Februárový prevrat (Víťazný február) v Československu?",
                a: ["1945", "1946", "1948", "1950"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý incký panovník bol zajatý a popravený španielskym dobyvateľom Franciscom Pizarrom?",
                a: ["Manco Capac", "Pachacútec", "Atahualpa", "Huáscar"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bola vyhlásená Slovenská republika rád v Prešove?",
                a: ["1918", "1919", "1920", "1921"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý byzantský cisár dal v 6. storočí spísať zbierku rímskeho práva Corpus iuris civilis?",
                a: ["Konštantín I.", "Justinián I.", "Herakleios", "Bazil II."],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý slávny bojovník proti rasovej segregácii v USA predniesol prejav „Mám sen“?",
                a: ["Malcolm X", "Martin Luther King Jr.", "Rosa Parks", "Nelson Mandela"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku bola založená Európska únia Maastrichtskou zmluvou (vstup do platnosti)?",
                a: ["1989", "1991", "1993", "1995"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá krajina bola v roku 1939 napadnutá Nemeckom, čím sa začala druhá svetová vojna?",
                a: ["Francúzsko", "Československo", "Poľsko", "Rakúsko"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol legendárnym vodcom otrokov, ktorý viedol najväčšie povstanie proti Rímu?",
                a: ["Hannibal", "Spartakus", "Vercingetorix", "Arminius"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom storočí sa odohrala Veľká francúzska revolúcia?",
                a: ["17. storočie", "18. storočie", "19. storočie", "20. storočie"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý americký prezident nariadil zhodenie atómových bômb na Japonsko?",
                a: ["Franklin D. Roosevelt", "Harry S. Truman", "Dwight D. Eisenhower", "John F. Kennedy"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktoré mesto bolo hlavným mestom Byzantskej ríše?",
                a: ["Rím", "Atény", "Konštantínopol", "Alexandria"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku došlo k rozdeleniu Československa na Česko a Slovensko?",
                a: ["1989", "1991", "1992", "1993"],
                k: 3
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá staroveká ríša mala ako symbol orla a jej centrom bolo mesto na rieke Tiber?",
                a: ["Grécka ríša", "Rímska ríša", "Perzská ríša", "Egyptská ríša"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol prvým kráľom Anglicka z normanskej dynastie po dobytí v roku 1066?",
                a: ["Richard Levie srdce", "Viliam I. Dobyvateľ", "Henrich VIII.", "Alfréd Veľký"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá krajina v 15. a 16. storočí dobyla ríšu Aztékov a Inkov?",
                a: ["Portugalsko", "Španielsko", "Anglicko", "Francúzsko"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol britským premiérom počas väčšiny druhej svetovej vojny?",
                a: ["Neville Chamberlain", "Winston Churchill", "Clement Attlee", "Anthony Eden"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku sa skončila studená vojna rozpadom ZSSR?",
                a: ["1989", "1990", "1991", "1992"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý slávny objaviteľ sa ako prvý Európan doplavil k brehom Austrálie a preskúmal Tichomorie?",
                a: ["Fernão de Magalhães", "James Cook", "Francis Drake", "Vasco da Gama"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol zakladateľom dynastie Habsburgovcov na uhorskom tróne v roku 1526?",
                a: ["Karol V.", "Ferdinand I.", "Maximilián II.", "Rudolf II."],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom meste boli v roku 1945 – 1946 súdení hlavní nacistickí vojnoví zločinci?",
                a: ["Berlín", "Mníchov", "Norimberg", "Viedeň"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý slávny staroveký chrám stojí na aténskej Akropole?",
                a: ["Panteón", "Parthenón", "Koloseum", "Hagia Sofia"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa odohrala bitka pri Lepante, kde kresťanská flotila porazila Osmanskú ríšu?",
                a: ["1526", "1571", "1683", "1718"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý slovenský buditeľ vydal v roku 1783 prvý slovenský román René mládenca príhody a skúsenosti?",
                a: ["Anton Bernolák", "Jozef Ignác Bajza", "Juraj Fándly", "Ján Kollár"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bola podpísaná Martinská deklarácia, ktorou sa Slováci prihlásili k spoločnému štátu s Čechmi?",
                a: ["1914", "1917", "1918", "1920"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý ruský cár zrušil v roku 1861 nevoľníctvo v Rusku?",
                a: ["Mikuláš I.", "Alexander II.", "Alexander III.", "Mikuláš II."],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa uskutočnila Bostonská čajová párty, ktorá predchádzala americkej vojne za nezávislosť?",
                a: ["1765", "1770", "1773", "1776"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý uhorský kráľ založil slávny rytiersky Dračí rád a stal sa aj rímsko-nemeckým cisárom?",
                a: ["Ľudovít I. Veľký", "Žigmund Luxemburský", "Matej Korvín", "Karol Róbert"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku prebehlo povstanie v Poľsku vedené hnutím Solidarita na čele s Lechom Wałęsom (vznik hnutia)?",
                a: ["1976", "1980", "1985", "1989"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorá anglická panovníčka vládla počas porážky španielskej Armady v roku 1588?",
                a: ["Mária I. Krvavá", "Alžbeta I.", "Viktória", "Mária Stuartová"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bola v Bratislave slávnostne korunovaná Mária Terézia za uhorskú kráľovnú?",
                a: ["1740", "1741", "1745", "1765"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý nemecký kancelár zjednotil Nemecko v roku 1871 pomocou politiky „železa a krvi“?",
                a: ["Konrad Adenauer", "Otto von Bismarck", "Willy Brandt", "Helmut Kohl"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa začala občianska vojna v Španielsku?",
                a: ["1931", "1934", "1936", "1939"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý staroveký perzský kráľ vydal tzv. Kýrov valec, považovaný za prvú deklaráciu ľudských práv?",
                a: ["Dáreios I.", "Kýros II. Veľký", "Xerxes I.", "Kambýses II."],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku vstúpila do platnosti Schengenská dohoda pre Slovensko (zrušenie hraničných kontrol)?",
                a: ["2004", "2007", "2009", "2011"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý slávny škótsky bojovník viedol povstanie proti anglickému kráľovi Eduardovi I. koncom 13. storočia?",
                a: ["Robert Bruce", "William Wallace", "Macbeth", "Rob Roy"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa odohrala bitka pri Kursku, najväčšia tanková bitka v dejinách?",
                a: ["1941", "1942", "1943", "1944"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Kto bol posledným sovietskym lídrom, ktorý zaviedol reformy perestrojka a glasnosť?",
                a: ["Leonid Brežnev", "Jurij Andropov", "Konstantin Černenko", "Michail Gorbačov"],
                k: 3
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bol prijatý zákon o zrušení poddanstva v Uhorsku počas revolúcie?",
                a: ["1846", "1848", "1849", "1867"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka na Moravskom poli, kde Rudolf I. Habsburský porazil Přemysla Otakara II.?",
                a: ["1260", "1278", "1301", "1312"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý byzantský cisár mal prezývku Bulharobijca (Bulgaroktonos)?",
                a: ["Justinián I.", "Herakleios", "Bazil II.", "Alexios I. Komnenos"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bol vydaný Nantský edikt, ktorý zaručil náboženskú slobodu francúzskym hugenotom?",
                a: ["1572", "1589", "1598", "1685"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý uhorský magnát ovládal začiatkom 14. storočia takmer celé územie dnešného Slovenska a nazývali ho Pán Váhu a Tatier?",
                a: ["Omodej Aba", "Matúš Čák Trenčiansky", "Ján Jiskra z Brandýsa", "Stibor zo Stiboríc"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa uskutočnilo rozdelenie kresťanskej cirkvi na západnú (katolícku) a východnú (pravoslávnu) – Veľká schizma?",
                a: ["800", "962", "1054", "1204"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý rímsky cisár napísal počas vojenských ťažení pri rieke Hron filozofické dielo Hovory k sebe samému?",
                a: ["Traján", "Hadrián", "Marcus Aurelius", "Commodus"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bol podpísaný Karlovický mier, ktorým Osmanská ríša stratila väčšinu Uhorska?",
                a: ["1683", "1699", "1711", "1718"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý švédsky kráľ zahynul v roku 1632 v bitke pri Lützene počas tridsaťročnej vojny?",
                a: ["Karol XII.", "Gustáv II. Adolf", "Karol X. Gustáv", "Kristína I."],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka pri Rozhanovciach, v ktorej kráľ Karol Róbert porazil Omodejovcov a vojská Matúša Čáka?",
                a: ["1301", "1312", "1321", "1335"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý anglický kráľ zahynul v bitke pri Bosworthe v roku 1485, čím sa skončila vojna ruží?",
                a: ["Henrich VI.", "Eduard IV.", "Richard III.", "Henrich VII."],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bola v USA zrušená rasová segregácia na školách rozhodnutím Najvyššieho súdu (Brown v. Board of Education)?",
                a: ["1948", "1954", "1963", "1968"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý japonský šógun zjednotil Japonsko po bitke pri Sekigahare v roku 1600?",
                a: ["Oda Nobunaga", "Tojotomi Hidejoši", "Tokugawa Iejasu", "Minamoto no Joritomo"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bola podpísaná Zmluva z Rapalla medzi Nemeckom a Sovietskym Ruskom?",
                a: ["1918", "1920", "1922", "1925"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý pápež vyhlásil v roku 1095 na koncile v Clermonte prvú križiacku výpravu?",
                a: ["Gregor VII.", "Urban II.", "Inocent III.", "Lev IX."],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa uskutočnil Viedenský kongres, ktorý prekreslil mapu Európy po napoleonských vojnách?",
                a: ["1812", "1814 – 1815", "1820", "1830"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý stredoveký cestovateľ z Maroka precestoval v 14. storočí takmer celý islamský svet a Áziu (vyše 117 000 km)?",
                a: ["Al-Idrísí", "Ibn Battúta", "Ibn Chaldún", "Al-Bírúní"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý slávny bojovník a kráľ Macedónie zomrel v Babylone vo veku 32 rokov?",
                a: ["Filip II.", "Alexander Veľký", "Pyrrhos", "Perikles"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku bola v New Yorku slávnostne odhalená Socha slobody?",
                a: ["1876", "1886", "1896", "1906"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá krajina ako prvá na svete zaviedla v roku 1893 volebné právo pre ženy?",
                a: ["USA", "Veľká Británia", "Nový Zéland", "Švédsko"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol slávnym kartáginským vojvodcom v druhej púnskej vojne proti Rímu?",
                a: ["Spartakus", "Hannibal", "Scipio", "Cézar"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku sa začala studená vojna medzi západným blokom na čele s USA a východným blokom na čele so ZSSR?",
                a: ["1939", "1945", "1947", "1953"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý staroveký národ postavil mesto Machu Picchu v peruánskych Andách?",
                a: ["Aztékovia", "Mayovia", "Inkovia", "Olmékovia"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom meste bol v roku 1914 spáchaný atentát, ktorý spustil prvú svetovú vojnu?",
                a: ["Viedeň", "Belehrad", "Sarajevo", "Budapešť"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol zakladateľom svetového náboženstva islam?",
                a: ["Abú Bakr", "Mohamed", "Alí", "Umar"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku bola založená organizácia UNESCO?",
                a: ["1945", "1948", "1952", "1955"],
                k: 0
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý slávny rímsky generál a politik prešiel rieku Rubikon so slovami „Kocky sú hodené“?",
                a: ["Pompeius", "Gaius Iulius Caesar", "Marcus Antonius", "Augustus"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorá krajina viedla v rokoch 1979 – 1989 vojnu v Afganistane?",
                a: ["USA", "Veľká Británia", "Sovietsky zväz", "Čína"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol prvým prezidentom Spojených štátov amerických?",
                a: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku sa uskutočnila prvá moderná olympiáda v Aténach?",
                a: ["1888", "1896", "1900", "1904"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý slávny slovenský politik bol predsedom vlády Československa v rokoch 1935 – 1938?",
                a: ["Vavro Šrobár", "Milan Hodža", "Ivan Dérer", "Jozef Tiso"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "Ktorý staroveký div sveta stál v egyptskej Alexandrii a slúžil námorníkom?",
                a: ["Rodoský kolos", "Maják na ostrove Faros", "Artemidin chrám", "Mauzóleum v Halikarnasse"],
                k: 1
            },
            {
                c: "História",
                p: 1,
                q: "V ktorom roku došlo k pádu Berlínskeho múru?",
                a: ["1987", "1988", "1989", "1990"],
                k: 2
            },
            {
                c: "História",
                p: 1,
                q: "Kto bol vodcom indického hnutia za nezávislosť známeho nenásilným odporom?",
                a: ["Džaváharlál Néhrú", "Mahátma Gándhí", "Indira Gándhíová", "Subháš Čandra Bose"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku vydal cisár Jozef II. patent o zrušení nevoľníctva v Uhorsku?",
                a: ["1780", "1781", "1785", "1790"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý uhorský kráľ získal v roku 1485 Viedeň a urobil z nej svoje sídlo?",
                a: ["Žigmund Luxemburský", "Matej Korvín", "Ľudovít I. Veľký", "Vladislav II."],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa začala krymská vojna medzi Ruskom a koalíciou Osmanskej ríše, Británie a Francúzska?",
                a: ["1848", "1853", "1861", "1877"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý slávny moreplavec v službách Anglicka ako druhý oboplával svet v rokoch 1577 – 1580?",
                a: ["Walter Raleigh", "Francis Drake", "Henry Hudson", "John Hawkins"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bol v Paríži podpísaný mier, ktorý ukončil prvú svetovú vojnu s Nemeckom (Versailleská zmluva)?",
                a: ["1918", "1919", "1920", "1921"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý československý štátnik zomrel tragicky pri leteckom nešťastí pri Ivanke pri Dunaji v roku 1919?",
                a: ["Tomáš Garrigue Masaryk", "Milan Rastislav Štefánik", "Edvard Beneš", "Alois Rašín"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa odohrala bitka pri Midway, kľúčový obrat v tichomorskej vojne počas 2. sv. vojny?",
                a: ["1941", "1942", "1943", "1944"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorá dynastia vládla vo Francúzsku od roku 1589 až do Veľkej francúzskej revolúcie?",
                a: ["Kapetovci", "Valoisovci", "Bourbonovci", "Karolovci"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bola založená Spoločnosť národov, predchodkyňa OSN?",
                a: ["1918", "1919", "1920", "1922"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý slovenský buditeľ a básnik napísal slávnu skladbu Slávy dcéra?",
                a: ["Ján Hollý", "Ján Kollár", "Samo Chalupka", "Andrej Sládkovič"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku prebehlo povstanie dekabristov v Rusku proti cárovi Mikulášovi I.?",
                a: ["1812", "1825", "1848", "1861"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý rímsky cisár dal postaviť obranný val v severnej Británii, ktorý dodnes nesie jeho meno?",
                a: ["Traján", "Hadrián", "Antoninus Pius", "Septimius Severus"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa uskutočnila tzv. Sviečková manifestácia v Bratislave za náboženské a občianske práva?",
                a: ["1985", "1987", "1988", "1989"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorý čínsky cestovateľ a admirál viedol v 15. storočí obrovské námorné výpravy do Indického oceánu a Afriky?",
                a: ["Čeng Che", "Süan-cang", "Fa-sien", "Čang Čchien"],
                k: 0
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku bola v USA zrušená otroctvo 13. dodatkom ústavy?",
                a: ["1861", "1863", "1865", "1868"],
                k: 2
            },
            {
                c: "História",
                p: 2,
                q: "Ktorá španielska kráľovská dvojica zjednotila Španielsko a financovala výpravu Krištofa Kolumba?",
                a: ["Filip II. a Mária I.", "Ferdinand II. Aragónsky a Izabela I. Kastílska", "Karol I. a Izabela Portugalská", "Alfonz XIII. a Viktória Eugénia"],
                k: 1
            },
            {
                c: "História",
                p: 2,
                q: "V ktorom roku sa začala studená vojna blokádou Západného Berlína Sovietskym zväzom?",
                a: ["1945", "1947", "1948", "1950"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka pri Lechovom poli (Augsburgu), kde Oto I. zastavil nájazdy Starých Maďarov?",
                a: ["907", "933", "955", "973"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý uhorský kráľ založil v roku 1335 stretnutie kráľov vo Vyšehrade (Vyšehradský kongres)?",
                a: ["Belo IV.", "Karol Róbert z Anjou", "Ľudovít I. Veľký", "Žigmund Luxemburský"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bol v Konstanzskom koncile upálený český reformátor Hieronym Pražský (rok po Jánovi Husovi)?",
                a: ["1415", "1416", "1417", "1419"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý staroveký kartáginský moreplavec oboplával v 5. storočí pred n. l. západné pobrežie Afriky?",
                a: ["Himilko", "Hanno Moreplavec", "Hamilkar", "Hasdrubal"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bol podpísaný Satmársky mier, ktorý ukončil stavovské povstanie Františka II. Rákociho?",
                a: ["1703", "1708", "1711", "1718"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý rímsky vojvodca a štátnik porazil Marca Antonia a Kleopatru v námornej bitke pri Actiu v roku 31 pred n. l.?",
                a: ["Marcus Vipsanius Agrippa (za Octaviana)", "Gaius Cassius Longinus", "Marcus Junius Brutus", "Sextus Pompeius"],
                k: 0
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku vydal pápež Ján VIII. bulu Industriae tuae, ktorou potvrdil slovanskú liturgiu na Veľkej Morave?",
                a: ["863", "869", "880", "885"],
                k: 2
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý anglický kráľ viedol tretiu križiacku výpravu proti sultánovi Saladinovi?",
                a: ["Henrich II.", "Richard I. Levie srdce", "Ján Bezzemok", "Eduard I."],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa uskutočnilo povstanie boxerov v Číne proti cudziemu vplyvu?",
                a: ["1894 – 1895", "1899 – 1901", "1911 – 1912", "1927"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý slovenský vedec a vynálezca skonštruoval v roku 1913 prvý použiteľný padák?",
                a: ["Aurel Stodola", "Štefan Banič", "Jozef Murgaš", "Ján Bahýľ"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka pri Trenčíne, v ktorej cisárske vojská porazili kurucov Františka II. Rákociho?",
                a: ["1704", "1708", "1710", "1711"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý starogrécky štátnik zaviedol v Aténach demokratické reformy a ostrakizmus (črepinový súd)?",
                a: ["Solón", "Kleisthenes", "Perikles", "Temistokles"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku bola podpísaná Brestlitovská mierová zmluva medzi Sovietskym Ruskom a Ústrednými mocnosťami?",
                a: ["1917", "1918", "1919", "1920"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý uhorský palatín viedol v roku 1611 súdny proces s Alžbetou Bátoriovou v Bytči?",
                a: ["Štefan Illésházy", "Juraj Turzo", "Mikuláš Esterházi", "František Vešeléni"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "V ktorom roku sa odohrala bitka pri Zente, v ktorej princ Eugen Savojský drvivo porazil osmanskú armádu?",
                a: ["1683", "1697", "1699", "1716"],
                k: 1
            },
            {
                c: "História",
                p: 3,
                q: "Ktorý portugalský princ založil v 15. storočí námornú školu v Sagresi a podporoval zámorské objavy?",
                a: ["Ján II.", "Henrich Moreplavec", "Manuel I.", "Alfonz V."],
                k: 1
            },

            /* ----- Kategória: Veda ----- */
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka vody?",
                a: ["CO2", "H2O", "O2", "NaCl"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko planét má Slnečná sústava?",
                a: ["7", "8", "9", "10"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý plyn tvorí najväčšiu časť zemskej atmosféry?",
                a: ["Kyslík", "Dusík", "Argón", "Vodík"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá planéta je najväčšia?",
                a: ["Saturn", "Neptún", "Jupiter", "Zem"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je chemická značka zlata?",
                a: ["Ag", "Gd", "Go", "Au"],
                k: 3
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je približná rýchlosť svetla?",
                a: ["30 000 km/s", "300 000 km/s", "3 000 000 km/s", "3 000 km/s"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá planéta je najbližšie k Slnku?",
                a: ["Venuša", "Merkúr", "Mars", "Zem"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka kyslíka?",
                a: ["O", "K", "Ky", "Ox"],
                k: 0
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko kostí má dospelý ľudský organizmus?",
                a: ["186", "206", "226", "256"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá planéta Slnečnej sústavy je najväčšia?",
                a: ["Saturn", "Urán", "Jupiter", "Neptún"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aký plyn potrebujú rastliny na fotosyntézu zo vzduchu?",
                a: ["Kyslík", "Dusík", "Oxid uhličitý", "Vodík"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Pri akej teplote vrie čistá voda pri normálnom atmosférickom tlaku?",
                a: ["80 °C", "90 °C", "100 °C", "120 °C"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý orgán v ľudskom tele pumpuje krv?",
                a: ["Pľúca", "Pečeň", "Srdce", "Obličky"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka zlata?",
                a: ["Ag", "Au", "Fe", "Pb"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá hviezda je najbližšie k Zemi?",
                a: ["Polárka", "Sírius", "Slnko", "Proxima Centauri"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko nôh má pavúk?",
                a: ["6", "8", "10", "12"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý vitamín sa tvorí v ľudskej koži pôsobením slnečného žiarenia?",
                a: ["Vitamín A", "Vitamín C", "Vitamín D", "Vitamín K"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je základná jednotka elektrického prúdu v sústave SI?",
                a: ["Volt", "Ampér", "Ohm", "Watt"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý kov je pri izbovej teplote kvapalný?",
                a: ["Olovo", "Cín", "Ortuť", "Hliník"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko planét má Slnečná sústava?",
                a: ["7", "8", "9", "10"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý vedec sformuloval zákon gravitácie po pozorovaní padajúceho jablka?",
                a: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Nikola Tesla"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aký je najtvrdší prírodný minerál na Zemi?",
                a: ["Kremeň", "Korund", "Diamant", "Topás"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý plyn tvorí najväčšiu časť zemskej atmosféry (asi 78 %)?",
                a: ["Kyslík", "Oxid uhličitý", "Dusík", "Argón"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka sodíka?",
                a: ["So", "Sd", "Na", "S"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá krvná skupina je univerzálnym darcom červených krviniek?",
                a: ["A+", "B-", "AB+", "0-"],
                k: 3
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je približná rýchlosť svetla vo vákuu?",
                a: ["30 000 km/s", "150 000 km/s", "300 000 km/s", "1 000 000 km/s"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý vedec objavil penicilín v roku 1928?",
                a: ["Louis Pasteur", "Alexander Fleming", "Robert Koch", "Edward Jenner"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka železa?",
                a: ["Ir", "Fe", "Ze", "In"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá planéta Slnečnej sústavy je známa svojimi výraznými prstencami?",
                a: ["Jupiter", "Saturn", "Urán", "Neptún"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá časť bunky sa nazýva jej energetickou elektrárňou?",
                a: ["Ribozóm", "Jadro", "Mitochondria", "Lyzozóm"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Kto sformuloval teóriu relativity?",
                a: ["Niels Bohr", "Max Planck", "Albert Einstein", "Werner Heisenberg"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je hodnota pH čistej neutrálnej vody pri 25 °C?",
                a: ["0", "5", "7", "14"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý najväčší orgán ľudského tela pokrýva jeho povrch?",
                a: ["Pečeň", "Koža", "Črevo", "Mozog"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aký je najľahší chemický prvok v periodickej tabuľke?",
                a: ["Hélium", "Vodík", "Lítium", "Bór"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá kosť v ľudskom tele je najdlhšia a najsilnejšia?",
                a: ["Ramenná kosť", "Stehenná kosť", "Píšťala", "Panvová kosť"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Kto zostavil prvú verziu periodickej tabuľky chemických prvkov?",
                a: ["Antoine Lavoisier", "Dmitrij Ivanovič Mendelejev", "Marie Curie", "John Dalton"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý mesiac Jupitera je najväčším mesiacom v celej Slnečnej sústave?",
                a: ["Európa", "Io", "Ganymedes", "Kallisto"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je základná jednotka sily v sústave SI?",
                a: ["Joule", "Pascal", "Newton", "Watt"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý hormón produkovaný pankreasom znižuje hladinu cukru v krvi?",
                a: ["Adrenalín", "Inzulín", "Glukagón", "Tiroxín"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ako sa nazýva premena látky priamo z tuhého skupenstva na plynné?",
                a: ["Kondenzácia", "Sublimácia", "Evaporácia", "Depozícia"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je chemická značka volfrámu?",
                a: ["Vo", "V", "W", "Wf"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá častica v atómovom jadre nemá elektrický náboj?",
                a: ["Protón", "Elektrón", "Neutrón", "Pozitrón"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Kto objavil chemické prvky polónium a rádium?",
                a: ["Lise Meitnerová", "Marie Curie-Skłodowská", "Irène Joliot-Curie", "Rosalind Franklinová"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je hodnota absolútnej nuly v stupňoch Celzia?",
                a: ["-100 °C", "-273,15 °C", "-373,15 °C", "-459,67 °C"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá najmenšia kostička v ľudskom tele sa nachádza v strednom uchu?",
                a: ["Kladivko", "Nákovka", "Strmienok", "Slimák"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Aký je názov najjasnejšej hviezdy na nočnej oblohe?",
                a: ["Betelgeuze", "Vega", "Sírius", "Rigel"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá kyselina sa nachádza v žalúdočnej šťave človeka a pomáha pri trávení?",
                a: ["Kyselina sírová", "Kyselina chlorovodíková", "Kyselina dusičná", "Kyselina octová"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý fyzikálny zákon hovorí, že teleso ponorené do kvapaliny je nadľahčované silou rovnajúcou sa tiaži vytlačenej kvapaliny?",
                a: ["Pascalov zákon", "Archimedov zákon", "Bernoulliho rovnica", "Hookov zákon"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Koľko párov chromozómov má zdravá ľudská telová bunka?",
                a: ["21", "22", "23", "46"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý vzácny plyn má atómové číslo 2 a používa sa na plnenie balónov?",
                a: ["Neón", "Hélium", "Argón", "Kryptón"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva vrstva zemskej atmosféry, v ktorej sa odohráva väčšina počasia?",
                a: ["Stratosféra", "Troposféra", "Mezosféra", "Termosféra"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý vedec objavil krvné skupiny A, B, AB a 0?",
                a: ["Jan Janský", "Karl Landsteiner", "William Harvey", "Robert Koch"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aký je chemický vzorec kuchynskej soli?",
                a: ["KCl", "NaCl", "CaCO3", "NaOH"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá planéta Slnečnej sústavy sa otáča okolo svojej osi opačným smerom ako väčšina ostatných (retrográdne)?",
                a: ["Merkúr", "Venuša", "Mars", "Jupiter"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva jednotka elektrického odporu?",
                a: ["Farad", "Henry", "Ohm", "Siemens"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý biologický proces opisuje delenie telových buniek na dve geneticky identické dcérske bunky?",
                a: ["Meióza", "Mitóza", "Osmóza", "Endocytóza"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá planéta sa často nazýva Červená planéta?",
                a: ["Venuša", "Mars", "Jupiter", "Merkúr"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka striebra?",
                a: ["St", "Sr", "Ag", "Si"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý zmyslový orgán človeka obsahuje rohovku a sietnicu?",
                a: ["Ucho", "Nos", "Oko", "Jazyk"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aký je hlavný zdroj energie pre život na Zemi?",
                a: ["Mesiac", "Slnko", "Zemské jadro", "Vietor"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko komôr má ľudské srdce?",
                a: ["2", "3", "4", "5"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktoré skupenstvo má voda pri teplote -10 °C za normálneho tlaku?",
                a: ["Kvapalné", "Plynné", "Tuhé", "Plazma"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka uhlíka?",
                a: ["U", "Uh", "C", "Ca"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý živočích je najväčším cicavcom na Zemi?",
                a: ["Slon africký", "Vráskavec obrovský", "Žirafa", "Vorvaň tuponosý"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ako sa nazýva prírodná družica Zeme?",
                a: ["Fobos", "Titan", "Mesiac", "Európa"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý plyn vydychuje človek vo zvýšenej miere pri dýchaní?",
                a: ["Kyslík", "Hélium", "Oxid uhličitý", "Metán"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je základná jednotka hmotnosti v sústave SI?",
                a: ["Gram", "Kilogram", "Tona", "Newton"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktoré zelené farbivo v rastlinách umožňuje fotosyntézu?",
                a: ["Karotén", "Chlorofyl", "Melanín", "Hemoglobín"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko zubov má úplný trvalý chrup dospelého človeka?",
                a: ["28", "30", "32", "34"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá sila spôsobuje, že predmety padajú smerom k Zemi?",
                a: ["Magnetická sila", "Odstredivá sila", "Gravitačná sila", "Trecia sila"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka dusíka?",
                a: ["D", "Du", "N", "Ni"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý vynálezca je známy zdokonalením žiarovky a založením prvej elektrárne?",
                a: ["Nikola Tesla", "Thomas Alva Edison", "Alexander Graham Bell", "James Watt"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko minút trvá približne cesta svetla zo Slnka na Zem?",
                a: ["1 minútu", "8 minút", "30 minút", "60 minút"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka draslíka?",
                a: ["Dr", "D", "K", "P"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý orgán v ľudskom tele produkuje žlč?",
                a: ["Žalúdok", "Pankreas", "Pečeň", "Slezina"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je základná jednotka tlaku v sústave SI?",
                a: ["Bar", "Pascal", "Torr", "Atmosféra"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá planéta má najkratší obeh okolo Slnka (iba 88 pozemských dní)?",
                a: ["Merkúr", "Venuša", "Mars", "Urán"],
                k: 0
            },
            {
                c: "Veda",
                p: 2,
                q: "Ako sa nazýva bielkovina v červených krvinkách, ktorá prenáša kyslík?",
                a: ["Inzulín", "Kolagén", "Hemoglobín", "Keratín"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý vedec je považovaný za zakladateľa modernej genetiky vďaka pokusom s hrachom?",
                a: ["Charles Darwin", "Gregor Mendel", "Louis Pasteur", "James Watson"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka medi?",
                a: ["Me", "Md", "Cu", "Co"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá časť ľudského mozgu riadi rovnováhu a koordináciu pohybov?",
                a: ["Predný mozog", "Mozoček", "Predĺžená miecha", "Medzimozog"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aký typ vlnenia predstavuje zvuk šíriaci sa vzduchom?",
                a: ["Elektromagnetické vlnenie", "Mechanické pozdĺžne vlnenie", "Gravitačné vlnenie", "Tepelné žiarenie"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý chemický prvok je základom všetkých organických zlúčenín?",
                a: ["Kyslík", "Vodík", "Uhlík", "Dusík"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá planéta Slnečnej sústavy má najväčší počet potvrdených mesiacov?",
                a: ["Jupiter", "Saturn", "Urán", "Neptún"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ako sa nazýva prístroj na meranie atmosférického tlaku?",
                a: ["Teplomer", "Vlhkomer", "Barometer", "Anemometer"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý vitamín je nevyhnutný pre správne zrážanie krvi?",
                a: ["Vitamín B12", "Vitamín C", "Vitamín E", "Vitamín K"],
                k: 3
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka olova?",
                a: ["Ol", "O", "Pb", "Sn"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Kto publikoval v roku 1859 dielo O pôvode druhov, ktoré položilo základy evolučnej biológie?",
                a: ["Alfred Russel Wallace", "Charles Darwin", "Jean-Baptiste Lamarck", "Carl Linné"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá vrstva oka obsahuje svetlocitlivé bunky (tyčinky a čapíky)?",
                a: ["Bielko", "Dúhovka", "Sietnica", "Šošovka"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je základná jednotka energie a práce v sústave SI?",
                a: ["Watt", "Newton", "Joule", "Kalória"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je chemická značka cínu?",
                a: ["Ci", "Cn", "Sn", "Sb"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý fyzikálny jav vysvetľuje zmenu frekvencie vlnenia pri vzájomnom pohybe zdroja a pozorovateľa?",
                a: ["Comptonov jav", "Dopplerov jav", "Fotoelektrický jav", "Tyndallov jav"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aký je názov najväčšieho mesiaca planéty Saturn?",
                a: ["Enceladus", "Titan", "Rhea", "Iapetus"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá štruktúra v bunke zodpovedá za syntézu bielkovín?",
                a: ["Golgiho aparát", "Ribozóm", "Endoplazmatické retikulum", "Peroxizóm"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Kto v roku 1953 spolu s Francisom Crickom opísal dvojzávitnicovú štruktúru molekuly DNA?",
                a: ["Linus Pauling", "James Watson", "Maurice Wilkins", "Erwin Chargaff"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je chemická značka ortuti?",
                a: ["Or", "Ot", "Hg", "Mg"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá elementárna častica má záporný elektrický náboj a obieha okolo atómového jadra?",
                a: ["Protón", "Neutrón", "Elektrón", "Kvark"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva najnižšia vrstva atmosféry Slnka, z ktorej k nám prichádza viditeľné svetlo?",
                a: ["Koróna", "Chromosféra", "Fotosféra", "Konvektívna zóna"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý slovenský fyzik a vynálezca pôsobil v oblasti parných turbín a bol učiteľom Alberta Einsteina v Zürichu?",
                a: ["Jozef Murgaš", "Aurel Stodola", "Štefan Banič", "Dionýz Ilkovič"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aký je chemický názov zlúčeniny CaCO3, ktorá tvorí vápenec a mramor?",
                a: ["Oxid vápenatý", "Hydroxid vápenatý", "Uhličitan vápenatý", "Síran vápenatý"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý zákon termodynamiky hovorí, že entropia izolovaného systému nikdy neklesá?",
                a: ["Nultý zákon", "Prvý zákon", "Druhý zákon", "Tretí zákon"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je základná jednotka elektrickej kapacity v sústave SI?",
                a: ["Henry", "Farad", "Tesla", "Weber"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý hlavový nerv je najdlhší a inervuje aj orgány hrudnej a brušnej dutiny?",
                a: ["Trojklanný nerv", "Blúdivý nerv", "Zrakový nerv", "Tvárny nerv"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva bod na obežnej dráhe planéty, v ktorom je najbližšie k Slnku?",
                a: ["Afélium", "Perihélium", "Apogeum", "Perigeum"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý chemický prvok má najvyššiu elektronegativitu zo všetkých prvkov?",
                a: ["Kyslík", "Chlór", "Fluór", "Dusík"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý vedec zaviedol binomickú nomenklatúru (dvojslovné vedecké názvoslovie organizmov)?",
                a: ["Charles Darwin", "Carl Linné", "Gregor Mendel", "Alexander von Humboldt"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá planéta je najhorúcejšou planétou Slnečnej sústavy?",
                a: ["Merkúr", "Venuša", "Mars", "Jupiter"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka vodíka?",
                a: ["Vo", "V", "H", "He"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý orgán v ľudskom tele slúži na dýchanie a výmenu plynov?",
                a: ["Pečeň", "Srdce", "Pľúca", "Obličky"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aký tvar má dráha, po ktorej obiehajú planéty okolo Slnka?",
                a: ["Dokonalý kruh", "Elipsa", "Špirála", "Priamka"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka vápnika?",
                a: ["Va", "Vp", "Ca", "Cl"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý zmysel zabezpečujú chuťové poháriky na jazyku?",
                a: ["Čuch", "Chuť", "Hmat", "Sluch"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko nôh má dospelý hmyz?",
                a: ["4", "6", "8", "10"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aký je hlavný plyn, z ktorého sa skladá Slnko?",
                a: ["Kyslík", "Vodík", "Dusík", "Uhlík"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá jednotka sa používa na meranie frekvencie?",
                a: ["Newton", "Hertz", "Joule", "Pascal"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aký je názov galaxie, v ktorej sa nachádza naša Slnečná sústava?",
                a: ["Andromeda", "Mliečna cesta", "Trojuholník", "Sombrero"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý vitamín sa vo veľkom množstve nachádza v citrusových plodoch?",
                a: ["Vitamín A", "Vitamín B1", "Vitamín C", "Vitamín D"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka hliníka?",
                a: ["Hl", "Hi", "Al", "Au"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý vedec zostrojil prvý ďalekohľad na astronomické pozorovania a objavil mesiace Jupitera?",
                a: ["Mikuláš Kopernik", "Johannes Kepler", "Galileo Galilei", "Tycho Brahe"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ako sa nazýva premena vody z kvapalného skupenstva na vodnú paru?",
                a: ["Topenie", "Tuhnutie", "Vyparovanie", "Sublimácia"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá časť rastliny prijíma vodu a minerálne látky z pôdy?",
                a: ["List", "Stonka", "Koreň", "Kvet"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aký elektrický náboj má protón?",
                a: ["Záporný", "Kladný", "Neutrálny", "Striedavý"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý živočích dokáže ako jediný cicavec aktívne lietať?",
                a: ["Poletucha", "Netopier", "Veverica", "Pštros"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka horčíka?",
                a: ["Ho", "Hr", "Mg", "Mn"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý orgán v ľudskom tele filtruje krv a tvorí moč?",
                a: ["Pečeň", "Slezina", "Obličky", "Pankreas"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá planéta má najdlhší deň (rotáciu okolo vlastnej osi trvajúcu 243 pozemských dní)?",
                a: ["Merkúr", "Venuša", "Mars", "Saturn"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je základná jednotka elektrického napätia v sústave SI?",
                a: ["Ampér", "Volt", "Watt", "Coulomb"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý poľský astronóm sformuloval heliocentrickú teóriu, podľa ktorej Zem obieha okolo Slnka?",
                a: ["Giordano Bruno", "Mikuláš Kopernik", "Johannes Kepler", "Edmond Halley"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka kremíka?",
                a: ["Kr", "Km", "Si", "Se"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá žľaza v ľudskom tele produkuje hormón rastu a riadi mnohé ďalšie žľazy?",
                a: ["Štítna žľaza", "Nadobličky", "Podmozgová žľaza (hypofýza)", "Šuškovité teliesko"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ako sa nazýva stupnica na meranie tvrdosti minerálov od 1 do 10?",
                a: ["Richterova stupnica", "Mohsova stupnica", "Beaufortova stupnica", "Kelvinova stupnica"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý plyn je hlavnou príčinou zosilňovania skleníkového efektu v dôsledku ľudskej činnosti?",
                a: ["Dusík", "Kyslík", "Oxid uhličitý", "Argón"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Aký je názov najväčšej tepny v ľudskom tele, ktorá vychádza z ľavej komory srdca?",
                a: ["Horná dutá žila", "Pľúcnica", "Srdcovnica (aorta)", "Krčnica"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý vedec objavil zákon elektromagnetickej indukcie?",
                a: ["André-Marie Ampère", "Michael Faraday", "Georg Simon Ohm", "Heinrich Hertz"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka fosforu?",
                a: ["Fo", "Fs", "P", "F"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá časť zeme sa nachádza priamo pod zemskou kôrou?",
                a: ["Vonkajšie jadro", "Zemský plášť", "Vnútorné jadro", "Astenosféra"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ako sa nazýva veda, ktorá sa zaoberá štúdiom húb?",
                a: ["Botanika", "Zoológia", "Mykológia", "Bryológia"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá planéta bola objavená ako prvá pomocou ďalekohľadu v roku 1781 Williamom Herschelom?",
                a: ["Saturn", "Urán", "Neptún", "Pluto"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je základná jednotka výkonu v sústave SI?",
                a: ["Joule", "Newton", "Watt", "Volt"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý typ krviniek zabezpečuje obranyschopnosť organizmu a imunitu?",
                a: ["Červené krvinky", "Biele krvinky", "Krvné doštičky", "Krvná plazma"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je chemická značka antimónu?",
                a: ["An", "At", "Sb", "Sn"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý fyzikálny princíp hovorí, že nemožno súčasne presne určiť polohu aj hybnosť kvantovej častice?",
                a: ["Pauliho vylučovací princíp", "Heisenbergov princíp neurčitosti", "Schrödingerova rovnica", "Planckov zákon"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aký je názov najväčšieho mesiaca planéty Neptún, ktorý obieha retrográdne?",
                a: ["Proteus", "Triton", "Nereida", "Charón"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý enzým v ľudských slinách začína štiepiť škrob už v ústnej dutine?",
                a: ["Pepsín", "Trypsín", "Ptyalín (slinná amyláza)", "Lipáza"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Kto v roku 1895 objavil röntgenové žiarenie?",
                a: ["Henri Becquerel", "Wilhelm Conrad Röntgen", "Pierre Curie", "J. J. Thomson"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je chemická značka mangánu?",
                a: ["Mg", "Ma", "Mn", "Mo"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva jav, pri ktorom sa biele svetlo rozkladá pri prechode optickým hranolom na spektrum farieb?",
                a: ["Interferencia", "Difrakcia", "Disperzia svetla", "Polarizácia"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá zložka krvi je zodpovedná za jej zrážanie a zastavenie krvácania?",
                a: ["Erytrocyty", "Leukocyty", "Trombocyty", "Lymfocyty"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je základná jednotka magnetickej indukcie v sústave SI?",
                a: ["Weber", "Henry", "Tesla", "Gauss"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý chemický prvok má najvyšší bod topenia zo všetkých čistých kovov (3 422 °C)?",
                a: ["Titán", "Platina", "Volfrám", "Osmium"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva vrstva zemskej atmosféry, v ktorej sa nachádza väčšina ozónovej vrstvy?",
                a: ["Troposféra", "Stratosféra", "Mezosféra", "Exosféra"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý dánsky fyzik vytvoril v roku 1913 kvantový model atómu vodíka?",
                a: ["Ernest Rutherford", "Niels Bohr", "Erwin Schrödinger", "Werner Heisenberg"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aký je názov najväčšej sopky v celej Slnečnej sústave, ktorá sa nachádza na Marse?",
                a: ["Mauna Kea", "Olympus Mons", "Maxwell Montes", "Pavonis Mons"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá organela v rastlinnej bunke udržiava vnútorný tlak (turgor) a skladuje vodu a zásobné látky?",
                a: ["Chloroplast", "Vakuola", "Ribozóm", "Peroxizóm"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je hodnota Avogadrovej konštanty (počet častíc v 1 móle látky) približne?",
                a: ["6,022 × 10^20", "6,022 × 10^23", "3,14 × 10^8", "9,81 × 10^2"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý slovenský chemik a fyzik získal svetové uznanie ako zakladateľ polarografie (spolupracovník Jaroslava Heyrovského)?",
                a: ["Aurel Stodola", "Dionýz Ilkovič", "Jozef Murgaš", "Maximilián Hell"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý plyn potrebujú ľudia a zvieratá na dýchanie?",
                a: ["Dusík", "Kyslík", "Oxid uhličitý", "Hélium"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka chlóru?",
                a: ["Ch", "Cl", "Cr", "Co"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá planéta je najvzdialenejšia od Slnka v Slnečnej sústave?",
                a: ["Saturn", "Urán", "Neptún", "Pluto"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je základná jednotka času v sústave SI?",
                a: ["Minúta", "Hodina", "Sekunda", "Deň"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý orgán ľudského tela riadi nervovú sústavu a myslenie?",
                a: ["Srdce", "Mozog", "Pečeň", "Žalúdok"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aký tvar má molekula vody (H2O)?",
                a: ["Lineárny", "Lomený (tvar písmena V)", "Kruhový", "Kockatý"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý kov je najlepším vodičom elektrického prúdu pri izbovej teplote?",
                a: ["Zlato", "Meď", "Striebro", "Hliník"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko stavcov má krčná chrbtica človeka?",
                a: ["5", "7", "9", "12"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka síry?",
                a: ["Si", "Sr", "S", "Sb"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý proces mení vodnú paru v oblakoch späť na kvapky vody?",
                a: ["Vyparovanie", "Kondenzácia", "Sublimácia", "Topenie"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý vták kladie najväčšie vajcia na svete?",
                a: ["Orol skalný", "Pštros dvojprstý", "Tučniak cisársky", "Albatros sťahovavý"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je základná jednotka dĺžky v sústave SI?",
                a: ["Centimeter", "Kilometer", "Meter", "Milimeter"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý vitamín je dôležitý pre dobrý zrak a nachádza sa napríklad v mrkve?",
                a: ["Vitamín A", "Vitamín C", "Vitamín D", "Vitamín E"],
                k: 0
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko ramien má chobotnica?",
                a: ["6", "8", "10", "12"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je teplota topenia čistého ľadu pri normálnom atmosférickom tlaku?",
                a: ["-10 °C", "0 °C", "4 °C", "10 °C"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá planéta má charakteristickú Veľkú červenú škvrnu?",
                a: ["Mars", "Jupiter", "Saturn", "Neptún"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka jódu?",
                a: ["Jo", "Jd", "I", "In"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý vedec objavil zákon zachovania hmotnosti pri chemických reakciách?",
                a: ["John Dalton", "Antoine Lavoisier", "Robert Boyle", "Amedeo Avogadro"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je základná jednotka látkového množstva v sústave SI?",
                a: ["Gram", "Mól", "Kilogram", "Liter"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá časť tráviacej sústavy človeka vstrebáva väčšinu živín do krvi?",
                a: ["Žalúdok", "Tenké črevo", "Hrubé črevo", "Pažerák"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka zinku?",
                a: ["Zi", "Zk", "Zn", "Zr"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý astronomický jav nastane, keď sa Mesiac dostane presne medzi Slnko a Zem?",
                a: ["Zatmenie Mesiaca", "Zatmenie Slnka", "Spln", "Nov"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aký je názov najtvrdšej tkanivovej štruktúry v ľudskom tele?",
                a: ["Kosť", "Zubná sklovina", "Chrupavka", "Necht"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý plyn spôsobuje typický zápach po pokazených vajciach?",
                a: ["Amoniak", "Sírovodík", "Metán", "Oxid siričitý"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý nemecký astronóm sformuloval tri zákony pohybu planét okolo Slnka?",
                a: ["Tycho Brahe", "Johannes Kepler", "Mikuláš Kopernik", "William Herschel"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka titánu?",
                a: ["Tt", "Tn", "Ti", "Tl"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý hormón sa vylučuje pri strese a pripravuje telo na reakciu „útok alebo útek“?",
                a: ["Melatonín", "Adrenalín", "Serotonín", "Estrogén"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ako sa nazýva prechod elektrického prúdu bez akéhokoľvek elektrického odporu pri veľmi nízkych teplotách?",
                a: ["Polovodivosť", "Supravodivosť", "Elektrolýza", "Indukcia"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá vrstva Zeme je zodpovedná za vytváranie zemského magnetického poľa?",
                a: ["Zemská kôra", "Zemský plášť", "Tekuté vonkajšie jadro", "Pevné vnútorné jadro"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Aký je chemický vzorec oxidu uhličitého?",
                a: ["CO", "CO2", "C2O", "CH4"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý vedec vyvinul prvú úspešnú vakcínu proti pravým kiahňam v roku 1796?",
                a: ["Louis Pasteur", "Edward Jenner", "Robert Koch", "Jonas Salk"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Koľko párov rebier má spravidla človek?",
                a: ["10", "12", "14", "16"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ako sa nazýva najjasnejšia kométa viditeľná zo Zeme približne každých 75 – 76 rokov?",
                a: ["Hale-Boppova kométa", "Halleyova kométa", "Shoemaker-Levy 9", "Enckeho kométa"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka niklu?",
                a: ["Nk", "Nl", "Ni", "N"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je chemická značka olova v periodickej tabuľke (odvodená z latinského plumbum)?",
                a: ["Pl", "Pm", "Pb", "Po"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý fyzikálny jav vysvetľuje uvoľňovanie elektrónov z povrchu kovu po dopade svetla?",
                a: ["Hallov jav", "Fotoelektrický jav", "Seebeckov jav", "Zeemanov jav"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aký je názov najmenšej funkčnej a stavebnej jednotky obličiek?",
                a: ["Neurón", "Alveola", "Nefrón", "Hepatocyt"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý chemický prvok bol objavený najprv v slnečnom spektre (v roku 1868) ešte predtým, než bol nájdený na Zemi?",
                a: ["Neón", "Hélium", "Argón", "Kryptón"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Kto v roku 1896 objavil prirodzenú rádioaktivitu pri skúmaní uránových solí?",
                a: ["Pierre Curie", "Henri Becquerel", "Ernest Rutherford", "James Chadwick"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je základná jednotka svietivosti v sústave SI?",
                a: ["Lumen", "Lux", "Kandela", "Watt"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá aminokyselina je najjednoduchšia a nemá chirálne centrum?",
                a: ["Alanín", "Glycín", "Valín", "Leucín"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva teoretická hranica okolo čiernej diery, spoza ktorej už nemôže uniknúť ani svetlo?",
                a: ["Singularita", "Horizont udalostí", "Schwarzschildov polomer", "Ergosféra"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý britský fyzik objavil v roku 1932 neutrón?",
                a: ["J. J. Thomson", "Ernest Rutherford", "James Chadwick", "Paul Dirac"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Aký je chemický názov zlúčeniny H2SO4?",
                a: ["Kyselina siričitá", "Kyselina sírová", "Sírovodík", "Kyselina sírnatá"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá časť ľudského oka mení svoj tvar a ohniskovú vzdialenosť pri zaostrovaní na blízke a vzdialené predmety?",
                a: ["Rohovka", "Dúhovka", "Šošovka", "Sklovec"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva bod v atmosfére alebo na obežnej dráhe, kde sa teleso nachádza najďalej od Slnka?",
                a: ["Perihélium", "Afélium", "Apogeum", "Zenit"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý zákon chemickej kinetiky alebo rovnováhy hovorí, že ak na systém v rovnováhe pôsobí vonkajší vplyv, systém posunie rovnováhu tak, aby tento vplyv zmiernil?",
                a: ["Hessov zákon", "Le Chatelierov princíp", "Raoultov zákon", "Daltonov zákon"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je základná jednotka rádioaktivity v sústave SI?",
                a: ["Sievert", "Gray", "Becquerel", "Curie"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý bunkový proces zabezpečuje prenos molekúl vody cez polopriepustnú membránu z prostredia s nižšou koncentráciou rozpustených látok do prostredia s vyššou koncentráciou?",
                a: ["Difúzia", "Osmóza", "Aktívny transport", "Fagocytóza"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý slovenský kňaz, astronóm a matematik pôsobil v 18. storočí ako riaditeľ cisárskeho observatória vo Viedni?",
                a: ["Jozef Murgaš", "Maximilián Hell", "Matej Bel", "Ján Andrej Segner"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý plyn tvorí približne 21 % zemskej atmosféry a je nevyhnutný pre dýchanie?",
                a: ["Dusík", "Kyslík", "Argón", "Vodík"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka platiny?",
                a: ["Pl", "Pa", "Pt", "Pu"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá planéta je druhá od Slnka?",
                a: ["Merkúr", "Venuša", "Mars", "Zem"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ako sa nazýva prístroj na pozorovanie veľmi malých objektov, napríklad buniek?",
                a: ["Ďalekohľad", "Mikroskop", "Periskop", "Stetoskop"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá časť rastliny zabezpečuje najmä fotosyntézu?",
                a: ["Koreň", "Kvet", "List", "Plod"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je základná jednotka teploty v medzinárodnej sústave SI?",
                a: ["Stupeň Celzia", "Stupeň Fahrenheita", "Kelvin", "Joule"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý živočích je najrýchlejším suchozemským cicavcom na svete?",
                a: ["Lev", "Gepard", "Antilopa", "Kôň"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka neónu?",
                a: ["No", "N", "Ne", "Na"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý zmysel zabezpečuje slimák vo vnútornom uchu?",
                a: ["Zrak", "Čuch", "Sluch", "Chuť"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko stupňov má pravý uhol?",
                a: ["45°", "90°", "180°", "360°"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorá krvinka prenáša kyslík z pľúc do celého tela?",
                a: ["Biela krvinka", "Červená krvinka", "Krvná doštička", "Lymfocyt"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Aký je názov prírodného javu, pri ktorom sa na oblohe po daždi objaví farebný oblúk?",
                a: ["Polárna žiara", "Dúha", "Haló", "Fatamorgána"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý kov sa používa na výrobu konzerv a je známy tým, že nehrdzavie?",
                a: ["Železo", "Hliník", "Sodík", "Draslík"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Koľko planét v Slnečnej sústave má prstence (vrátane slabých)?",
                a: ["1", "2", "4", "6"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Aká je chemická značka uránu?",
                a: ["Ur", "Un", "U", "Ua"],
                k: 2
            },
            {
                c: "Veda",
                p: 1,
                q: "Ktorý vedec je známy objavom pasterizácie a vakcíny proti besnote?",
                a: ["Alexander Fleming", "Louis Pasteur", "Robert Koch", "Gregor Mendel"],
                k: 1
            },
            {
                c: "Veda",
                p: 1,
                q: "Ako sa nazýva sústava kostí v ľudskom tele?",
                a: ["Svalová sústava", "Kostra", "Nervová sústava", "Cievna sústava"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka brómu?",
                a: ["B", "Bo", "Br", "Bm"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá žľaza s vnútorným vylučovaním produkuje hormón melatonín riadiaci spánkový cyklus?",
                a: ["Štítna žľaza", "Šuškovité teliesko (epifýza)", "Nadobličky", "Týmus"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aký je názov najmenšej planéty Slnečnej sústavy?",
                a: ["Mars", "Merkúr", "Venuša", "Neptún"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý fyzikálny zákon opisuje priamu úmernosť medzi elektrickým napätím a prúdom vo vodiči?",
                a: ["Coulombov zákon", "Ohmov zákon", "Ampérov zákon", "Joulov zákon"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka argónu?",
                a: ["Ag", "Ar", "An", "As"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá bielkovina tvorí hlavnú štrukturálnu zložku ľudských vlasov a nechtov?",
                a: ["Kolagén", "Keratín", "Elastín", "Myozín"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ako sa nazýva premena atómových jadier, pri ktorej sa ľahké jadrá spájajú do ťažších a uvoľňuje sa obrovská energia (napr. v Slnku)?",
                a: ["Štiepenie jadra", "Termojadrová fúzia", "Rádioaktívny rozpad", "Ionizácia"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý vedec objavil elektrón v roku 1897 pomocou katódových lúčov?",
                a: ["Ernest Rutherford", "J. J. Thomson", "Niels Bohr", "Robert Millikan"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aký je chemický vzorec metánu, hlavnej zložky zemného plynu?",
                a: ["C2H6", "CH4", "C3H8", "CO"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorá časť oka reguluje množstvo svetla dopadajúceho na sietnicu zmenou veľkosti zrenice?",
                a: ["Rohovka", "Dúhovka", "Šošovka", "Sietnica"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ako sa nazýva prístroj na meranie sily zemetrasenia?",
                a: ["Barometer", "Seizmograf", "Hygrometer", "Manometer"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý vitamín je rozpustný vo vode a jeho nedostatok spôsobuje chorobu skorbut?",
                a: ["Vitamín A", "Vitamín C", "Vitamín D", "Vitamín E"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je chemická značka chrómu?",
                a: ["Ch", "Cm", "Cr", "Co"],
                k: 2
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý plyn sa používa v chladiacich zariadeniach a pri teplote -196 °C je kvapalný?",
                a: ["Kyslík", "Dusík", "Oxid uhličitý", "Hélium"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ako sa nazýva veda o stavbe a vývoji Zeme?",
                a: ["Geografia", "Geológia", "Meteorológia", "Astronómia"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Ktorý mesiac planéty Mars je väčší a bližší k planéte?",
                a: ["Deimos", "Fobos", "Titan", "Io"],
                k: 1
            },
            {
                c: "Veda",
                p: 2,
                q: "Aká je základná jednotka elektrického náboja v sústave SI?",
                a: ["Ampér", "Volt", "Coulomb", "Farad"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je chemická značka molybdénu?",
                a: ["Md", "Mb", "Mo", "Mn"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý enzymatický komplex v mitochondriách priamo syntetizuje molekuly ATP?",
                a: ["RNA polymeráza", "ATP syntáza", "Helikáza", "Rubisco"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva teoretická teplota, pri ktorej prestáva tepelný pohyb častíc (0 K)?",
                a: ["Kritický bod", "Trojný bod", "Absolútna nula", "Curieho bod"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý chemický prvok má najvyššiu hustotu zo všetkých prirodzene sa vyskytujúcich prvkov na Zemi?",
                a: ["Olovo", "Urán", "Osmium", "Platina"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Kto v roku 1929 objavil rozpínanie vesmíru pozorovaním červeného posunu galaxií?",
                a: ["Albert Einstein", "Edwin Hubble", "Georges Lemaître", "Carl Sagan"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aký je chemický názov zlúčeniny NH3?",
                a: ["Metán", "Amoniak (čpavok)", "Hydrazín", "Oxid dusnatý"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý typ žiarenia má najkratšiu vlnovú dĺžku a najvyššiu energiu v elektromagnetickom spektre?",
                a: ["Röntgenové žiarenie", "Ultrafialové žiarenie", "Gama žiarenie", "Infračervené žiarenie"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva časť mozgu, ktorá spája mozgovú kôru s miechou a riadi základné životné funkcie ako dýchanie a srdcový tep?",
                a: ["Mozoček", "Predĺžená miecha", "Talamus", "Hypotalamus"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý fyzik sformuloval štyri rovnice zjednocujúce elektrinu a magnetizmus do elektromagnetizmu?",
                a: ["Michael Faraday", "James Clerk Maxwell", "Heinrich Hertz", "Hendrik Lorentz"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Aká je základná jednotka magnetického toku v sústave SI?",
                a: ["Tesla", "Weber", "Henry", "Siemens"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorá báza sa nachádza v molekule RNA namiesto tymínu, ktorý je prítomný v DNA?",
                a: ["Adenín", "Guanín", "Uracil", "Cytozín"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva jav, pri ktorom svetlo mení smer šírenia pri prechode z jedného optického prostredia do druhého (napr. zo vzduchu do vody)?",
                a: ["Odraz svetla", "Lom svetla (refrakcia)", "Difrakcia", "Absorpcia"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý chemický prvok má atómové číslo 79?",
                a: ["Striebro", "Platina", "Zlato", "Ortuť"],
                k: 2
            },
            {
                c: "Veda",
                p: 3,
                q: "Kto bol prvým laureátom Nobelovej ceny za fyziku v roku 1901 za objav röntgenového žiarenia?",
                a: ["Henri Becquerel", "Wilhelm Conrad Röntgen", "Pierre Curie", "Hendrik Lorentz"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ako sa nazýva najvzdialenejšia oblasť Slnečnej sústavy, z ktorej pochádzajú dlhoperiodické kométy?",
                a: ["Kuiperov pás", "Oortov oblak", "Pásmo planétok", "Heliopauza"],
                k: 1
            },
            {
                c: "Veda",
                p: 3,
                q: "Ktorý slovenský kňaz a priekopník bezdrôtovej telegrafie uskutočnil v roku 1904 v USA slávny rádiotelegrafický prenos?",
                a: ["Aurel Stodola", "Jozef Murgaš", "Štefan Banič", "Ján Bahýľ"],
                k: 1
            },

            /* ----- Kategória: Šport ----- */
            {
                c: "Šport",
                p: 1,
                q: "Koľko hráčov má futbalový tím na ihrisku?",
                a: ["9", "10", "11", "12"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko kruhov má olympijská vlajka?",
                a: ["4", "5", "6", "7"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Kde sa konali olympijské hry v roku 2016?",
                a: ["Londýn", "Peking", "Rio de Janeiro", "Tokio"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko bodov sa dáva za kôš spoza trojbodovej čiary?",
                a: ["2", "3", "4", "5"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom roku získalo Slovensko zlato na MS v hokeji?",
                a: ["1998", "2002", "2010", "2015"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorá krajina vyhrala MS vo futbale v roku 2014?",
                a: ["Brazília", "Argentína", "Španielsko", "Nemecko"],
                k: 3
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko hráčov jedného tímu je súčasne na ihrisku počas futbalového zápasu?",
                a: ["9", "10", "11", "12"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa používa košík s pierkami (košíček)?",
                a: ["Tenis", "Bedminton", "Squash", "Stolný tenis"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko kruhov tvorí olympijský symbol?",
                a: ["4", "5", "6", "7"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorá slovenská lyžiarka získala zlatú olympijskú medailu v slalome na ZOH 2022 v Pekingu?",
                a: ["Veronika Velez-Zuzulová", "Petra Vlhová", "Jana Gantnerová", "Rebeka Jančová"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko minút trvá riadny hrací čas jedného futbalového zápasu?",
                a: ["60", "80", "90", "100"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport je známy ako kráľovná športov?",
                a: ["Plávanie", "Atletika", "Gymnastika", "Cyklistika"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko hráčov jedného tímu je v hokeji na ľade pri plnom počte (vrátane brankára)?",
                a: ["5", "6", "7", "8"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorej krajine vznikol moderný futbal?",
                a: ["Brazília", "Anglicko", "Španielsko", "Taliansko"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Aká je dĺžka maratónskeho behu?",
                a: ["21,097 km", "40,195 km", "42,195 km", "45,195 km"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý slovenský cyklista vyhral sedemkrát bodovaciu súťaž (zelený dres) na Tour de France?",
                a: ["Ján Svorada", "Peter Velits", "Peter Sagan", "Martin Velits"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe súťažia jazdci na okruhoch ako Monza, Silverstone alebo Spa-Francorchamps?",
                a: ["MotoGP", "Formula 1", "NASCAR", "Rally Dakar"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko bodov má klasický trojbodový hod v basketbale?",
                a: ["1", "2", "3", "4"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorá krajina vyhrala najviac titulov majstra sveta vo futbale?",
                a: ["Nemecko", "Taliansko", "Argentína", "Brazília"],
                k: 3
            },
            {
                c: "Šport",
                p: 1,
                q: "Na akom povrchu sa hrá tenisový grandslamový turnaj Wimbledon?",
                a: ["Antuka", "Tráva", "Tvrdý povrch", "Koberec"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko tretín má zápas v ľadovom hokeji?",
                a: ["2", "3", "4", "5"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šprintér z Jamajky drží svetový rekord v behu na 100 metrov (9,58 s)?",
                a: ["Yohan Blake", "Asafa Powell", "Usain Bolt", "Tyson Gay"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktoré mesto hostilo letné olympijské hry v roku 2024?",
                a: ["Londýn", "Tokio", "Paríž", "Los Angeles"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom roku získala slovenská hokejová reprezentácia zlatú medailu na MS v Göteborgu?",
                a: ["2000", "2002", "2003", "2012"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko jamiek má štandardné golfové ihrisko?",
                a: ["9", "12", "18", "24"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý tenista získal najviac grandslamových titulov v mužskej dvojhre (24)?",
                a: ["Roger Federer", "Rafael Nadal", "Novak Djoković", "Pete Sampras"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ako sa nazýva najprestížnejšia trofej v severoamerickej hokejovej lige NHL?",
                a: ["Calderov pohár", "Stanleyho pohár", "Prezidentská trofej", "Hartova trofej"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom športe sa používa výraz „strike“ a „spare“?",
                a: ["Bejzbal", "Bowling", "Kriket", "Golf"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý plavec získal rekordných 28 olympijských medailí (z toho 23 zlatých)?",
                a: ["Ian Thorpe", "Mark Spitz", "Michael Phelps", "Caeleb Dressel"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Na akom povrchu sa hrá grandslamový turnaj Roland Garros v Paríži?",
                a: ["Tráva", "Antuka", "Tvrdý povrch", "Asfalt"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko hráčov má na ihrisku jeden tím vo volejbale?",
                a: ["5", "6", "7", "9"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý futbalista získal najviac ocenení Zlatá lopta (Ballon d'Or)?",
                a: ["Cristiano Ronaldo", "Lionel Messi", "Michel Platini", "Johan Cruyff"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom meste sa v roku 1896 konali prvé novodobé olympijské hry?",
                a: ["Paríž", "Londýn", "Atény", "Rím"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský hokejista odohral v NHL najviac zápasov zo všetkých Slovákov (1 487)?",
                a: ["Peter Šťastný", "Marián Hossa", "Zdeno Chára", "Stan Mikita"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Aká je dĺžka olympijského plaveckého bazéna?",
                a: ["25 metrov", "50 metrov", "75 metrov", "100 metrov"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý šport kombinuje beh na lyžiach a streľbu z malokalibrovky?",
                a: ["Severská kombinácia", "Biatlon", "Skialpinizmus", "Akrobatické lyžovanie"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorá krajina vyhrala majstrovstvá sveta vo futbale v roku 2022 v Katare?",
                a: ["Francúzsko", "Brazília", "Argentína", "Chorvátsko"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko bodov má najvyššia možná hodnota jedného hodu tromi šípkami v šípkach?",
                a: ["150", "160", "170", "180"],
                k: 3
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý pilot Formuly 1 získal spolu s Michaelom Schumacherom rekordných 7 titulov majstra sveta?",
                a: ["Ayrton Senna", "Sebastian Vettel", "Lewis Hamilton", "Alain Prost"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ako sa nazýva najvyššia futbalová ligová súťaž na Slovensku?",
                a: ["Fortuna liga", "Niké liga", "Corgoň liga", "Mars superliga"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský boxer získal v roku 1952 v Helsinkách zlatú olympijskú medailu?",
                a: ["Ján Franek", "Július Torma", "Ján Zachara", "Tomi Kid Kovács"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko štvorcov má klasická šachovnica?",
                a: ["36", "49", "64", "81"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý krajinský tím vyhral úplne prvé majstrovstvá sveta vo futbale v roku 1930?",
                a: ["Brazília", "Argentína", "Uruguaj", "Taliansko"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je hmotnosť mužskej gule vo vrhu guľou v atletike?",
                a: ["5,26 kg", "6,00 kg", "7,26 kg", "8,15 kg"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský krasokorčuliar získal zlatú medailu na ZOH 1972 v Sappore?",
                a: ["Karol Divín", "Ondrej Nepela", "Jozef Sabovčík", "Ivan Righini"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom športe sa udeľuje Trofej Vince Lombardiho?",
                a: ["Bejzbal (MLB)", "Basketbal (NBA)", "Americký futbal (NFL)", "Ľadový hokej (NHL)"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko sekúnd má tím v NBA na zakončenie útoku (shot clock)?",
                a: ["20 sekúnd", "24 sekúnd", "30 sekúnd", "35 sekúnd"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý tenista ako prvý v histórii vyhral všetky štyri grandslamové turnaje v jednom kalendárnom roku (1938)?",
                a: ["Rod Laver", "Don Budge", "Fred Perry", "Björn Borg"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorá slovenská vodná slalomárka získala dve zlaté olympijské medaily v kategórii K1 (2004 a 2008)?",
                a: ["Jana Dukátová", "Elena Kaliská", "Eliška Mintálová", "Zuzana Paňková"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je výška basketbalového koša od palubovky podľa pravidiel FIBA a NBA?",
                a: ["2,95 m", "3,00 m", "3,05 m", "3,15 m"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý šachový veľmajster držal titul majstra sveta v rokoch 1985 – 2000?",
                a: ["Anatolij Karpov", "Garri Kasparov", "Bobby Fischer", "Magnus Carlsen"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom meste sa nachádza slávny tenisový areál Flushing Meadows (dejisko US Open)?",
                a: ["Los Angeles", "Chicago", "New York", "Miami"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko hráčov je na ihrisku v jednom tíme pri ragby (Rugby Union)?",
                a: ["11", "13", "15", "17"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský reprezentant vo vodnom slalome v kategórii C1 získal spolu 5 olympijských medailí (2 zlaté, 2 strieborné, 1 bronzovú)?",
                a: ["Matej Beňuš", "Michal Martikán", "Alexander Slafkovský", "Juraj Minčík"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je presná vzdialenosť medzi odhadzovacou čiarou a stredom terča v šípkach?",
                a: ["2,15 m", "2,37 m", "2,50 m", "2,75 m"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý futbalový klub vyhral najviac titulov v Lige majstrov UEFA (vrátane Pohára európskych majstrov)?",
                a: ["AC Miláno", "Bayern Mníchov", "Real Madrid", "FC Liverpool"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa používa biela loptička s priehlbinami (jamkami)?",
                a: ["Tenis", "Golf", "Bejzbal", "Kriket"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko rokov je spravidla medzi dvoma letnými olympijskými hrami?",
                a: ["2 roky", "3 roky", "4 roky", "5 rokov"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý slovenský futbalista dlhé roky pôsobil ako kapitán SSC Neapol a slovenskej reprezentácie?",
                a: ["Martin Škrtel", "Marek Hamšík", "Milan Škriniar", "Stanislav Lobotka"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom bojovom športe sa bojuje v ringu v rukaviciach a nesmie sa kopať?",
                a: ["Kickbox", "Box", "Karate", "Taekwondo"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko setov musí vyhrať muž na víťazstvo v zápase na grandslamovom tenisovom turnaji?",
                a: ["2", "3", "4", "5"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý plavecký spôsob je najrýchlejší?",
                a: ["Prsia", "Znak", "Kraul (voľný spôsob)", "Motýlik"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorej krajine sa každoročne konajú slávne cyklistické preteky Tour de France?",
                a: ["Taliansko", "Španielsko", "Francúzsko", "Belgicko"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport sa hrá s oranžovou loptou a cieľom je trafiť ju do koša?",
                a: ["Hádzaná", "Basketbal", "Volejbal", "Vodné pólo"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko gólov musí streliť hráč v jednom futbalovom alebo hokejovom zápase, aby dosiahol hetrik?",
                a: ["2", "3", "4", "5"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorá krajina je domovom bojového umenia džudo?",
                a: ["Čína", "Južná Kórea", "Japonsko", "Thajsko"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa používa pálka, rukavica a beží sa po métach?",
                a: ["Kriket", "Bejzbal", "Softbal", "Lakros"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktoré slovenské mesto každoročne hostí najstarší maratón v Európe?",
                a: ["Bratislava", "Košice", "Žilina", "Banská Bystrica"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ako sa nazýva najprestížnejšia basketbalová liga v Severnej Amerike?",
                a: ["NHL", "NFL", "NBA", "MLB"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorá farba karty vo futbale znamená okamžité vylúčenie hráča z ihriska?",
                a: ["Žltá", "Zelená", "Červená", "Modrá"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom zimnom športe sa súťaží na upravených zasnežených tratiach s bránkami na lyžiach?",
                a: ["Bežecké lyžovanie", "Alpské lyžovanie", "Skoky na lyžiach", "Curling"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý slávny basketbalista nosil dres s číslom 23 v tíme Chicago Bulls?",
                a: ["Kobe Bryant", "LeBron James", "Michael Jordan", "Shaquille O'Neal"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko minút trvá jedna tretina v ľadovom hokeji?",
                a: ["15 minút", "20 minút", "25 minút", "30 minút"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom meste sa konali zimné olympijské hry v roku 2022?",
                a: ["Pchjongčchang", "Tokio", "Peking", "Miláno"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský hokejista získal trikrát Stanleyho pohár s tímom Chicago Blackhawks?",
                a: ["Zdeno Chára", "Marián Hossa", "Marián Gáborík", "Miroslav Šatan"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ako sa nazýva najprestížnejšie cyklistické podujatie v Taliansku, kde víťaz nosí ružový dres?",
                a: ["Vuelta a España", "Giro d'Italia", "Tour de Suisse", "Miláno – San Remo"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko bodov získa tím za položený touchdown v americkom futbale (bez následného kopu)?",
                a: ["3", "5", "6", "7"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý futbalový klub je známy pod prezývkou Červení diabli (Red Devils)?",
                a: ["FC Liverpool", "Arsenal FC", "Manchester United", "Chelsea FC"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom športe sa používa ťažký žulový kameň a metly na ľade?",
                a: ["Boby", "Curling", "Sánkovanie", "Skeleton"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý španielsky tenista vyhral rekordných 14 titulov na antukovom Roland Garros?",
                a: ["Carlos Alcaraz", "Rafael Nadal", "David Ferrer", "Juan Carlos Ferrero"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko disciplín tvorí mužský desaťboj v atletike?",
                a: ["7", "8", "10", "12"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorá krajina vyhrala majstrovstvá sveta v ľadovom hokeji najviac krát v histórii (vrátane ZSSR)?",
                a: ["Kanada", "Rusko / ZSSR", "Švédsko", "Česko / ČSSR"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom roku sa konali majstrovstvá sveta v ľadovom hokeji na Slovensku v Bratislave a Košiciach prvýkrát v ére samostatnosti?",
                a: ["2002", "2011", "2015", "2019"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý automobilový pretekár vyhral najviac titulov majstra sveta v rally (WRC) – rekordných 9?",
                a: ["Colin McRae", "Sébastien Loeb", "Carlos Sainz", "Tommi Mäkinen"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko hráčov jedného tímu je v bazéne počas zápasu vo vodnom póle?",
                a: ["5", "6", "7", "8"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský brankár chytal za Slovensko pri zisku zlata na MS 2002 vo finále proti Rusku?",
                a: ["Rastislav Staňa", "Ján Lašák", "Jaroslav Halák", "Peter Budaj"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Na akú vzdialenosť sa behá najkratší olympijský šprint pod holým nebom?",
                a: ["50 m", "60 m", "100 m", "200 m"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý grandslamový tenisový turnaj sa hrá v januári v Melbourne?",
                a: ["US Open", "Wimbledon", "Australian Open", "Roland Garros"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý legendárny boxer sa narodil ako Cassius Clay?",
                a: ["Mike Tyson", "Joe Frazier", "Muhammad Ali", "George Foreman"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko bodov musí získať hráč na víťazstvo v jednom sete v stolnom tenise (pri rozdiele aspoň 2 bodov)?",
                a: ["11", "15", "21", "25"],
                k: 0
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský chodec získal zlatú olympijskú medailu v chôdzi na 50 km na OH 2016 v Riu de Janeiro?",
                a: ["Jozef Pribilinec", "Matej Tóth", "Pavol Blažek", "Igor Kollár"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom roku bol založený Medzinárodný olympijský výbor (MOV) Pierrom de Coubertinom?",
                a: ["1892", "1894", "1896", "1900"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý futbalový hráč strelil najviac gólov v histórii záverečných turnajov majstrovstiev sveta vo futbale (16 gólov)?",
                a: ["Ronaldo Nazário", "Miroslav Klose", "Gerd Müller", "Pelé"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je presná hmotnosť stolnotenisovej loptičky podľa pravidiel ITTF?",
                a: ["2,0 g", "2,7 g", "3,5 g", "4,2 g"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorá slovenská strelkyňa získala zlatú olympijskú medailu v trape na OH 2020 v Tokiu?",
                a: ["Danka Barteková", "Zuzana Rehák-Štefečeková", "Vanesa Hocková", "Jana Hyblerová"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom športe sa udeľuje trofej Zelené sako (Green Jacket) víťazovi turnaja Masters v Auguste?",
                a: ["Tenis", "Golf", "Snooker", "Kriket"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko farebných gulí (okrem bielej a 15 červených) sa používa pri hre snooker?",
                a: ["4", "5", "6", "7"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý hokejista drží historický rekord NHL v počte bodov v základnej časti (2 857 bodov)?",
                a: ["Mario Lemieux", "Gordie Howe", "Wayne Gretzky", "Jaromír Jágr"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom meste sa v roku 1924 konali úplne prvé zimné olympijské hry?",
                a: ["St. Moritz", "Chamonix", "Lake Placid", "Oslo"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je výška volejbalovej siete v mužskej kategórii podľa medzinárodných pravidiel?",
                a: ["2,24 m", "2,35 m", "2,43 m", "2,50 m"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý československý vytrvalec získal tri zlaté medaily na jedných olympijských hrách v Helsinkách 1952 (5 000 m, 10 000 m a maratón)?",
                a: ["Jozef Plachý", "Emil Zátopek", "Ludvík Daněk", "Jan Železný"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský tenista bol v roku 1988 prvým olympijským víťazom v mužskej dvojhre po návrate tenisu na OH v Soule?",
                a: ["Karol Kučera", "Miloslav Mečíř", "Dominik Hrbatý", "Martin Kližan"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko šípov vystrelí lukostrelec v jednej sade počas vyraďovacej časti individuálnej olympijskej súťaže?",
                a: ["2", "3", "5", "6"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý svetový rekord v skoku o žrdi drží švédsky atlét Armand Duplantis (prekonaný opakovane v rokoch 2020 – 2026)?",
                a: ["6,16 m", "6,20 m", "Nad 6,25 m", "6,05 m"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom roku vyhral ŠK Slovan Bratislava Pohár víťazov pohárov (PVP) vo finále proti FC Barcelona?",
                a: ["1965", "1969", "1972", "1976"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko minút trvá jeden polčas v zápase v hádzanej v kategórii dospelých?",
                a: ["20 minút", "25 minút", "30 minút", "35 minút"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa používa puk namiesto lopty?",
                a: ["Pozemný hokej", "Ľadový hokej", "Florbal", "Hádzaná"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko hráčov je v jednom tíme na ihrisku počas plážového volejbalu?",
                a: ["2", "3", "4", "6"],
                k: 0
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport sa hrá s raketou na kurte rozdelenom sieťou a skóre sa počíta ako 15, 30, 40?",
                a: ["Bedminton", "Tenis", "Stolný tenis", "Squash"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe súťaží slovenský reprezentant Juraj Slafkovský?",
                a: ["Futbal", "Ľadový hokej", "Cyklistika", "Tenis"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko bodov má trestný hod v basketbale?",
                a: ["1", "2", "3", "4"],
                k: 0
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom bojovom športe súťažiaci nosia kimoná a farebné opasky podľa technickej vyspelosti?",
                a: ["Box", "Džudo", "Zápasenie", "Šerm"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport je hlavnou náplňou slávnych pretekov Tour de France?",
                a: ["Beh", "Cyklistika", "Plávanie", "Triatlon"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Aký tvar má lopta používaná v americkom futbale a ragby?",
                a: ["Guľatý", "Oválny (šišatý)", "Kockatý", "Valcovitý"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa skáče cez kozu, cvičí na kladine a bradlách?",
                a: ["Atletika", "Športová gymnastika", "Moderná gymnastika", "Akrobacia"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko minút trvá polčas vo futbale?",
                a: ["30 minút", "40 minút", "45 minút", "60 minút"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorá krajina je kolískou ľadového hokeja?",
                a: ["Rusko", "Švédsko", "Kanada", "USA"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa používa kord, fleret alebo šabľa?",
                a: ["Lukostreľba", "Šerm", "Moderný päťboj", "Zápasenie"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý slovenský futbalový obranca pôsobil ako kapitán reprezentácie a hral za Inter Miláno či PSG?",
                a: ["Martin Škrtel", "Milan Škriniar", "Dávid Hancko", "Peter Pekarík"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko bodov získa tím za víťazstvo v zápase v európskych futbalových ligách?",
                a: ["1", "2", "3", "4"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport kombinuje plávanie, cyklistiku a beh?",
                a: ["Desaťboj", "Triatlon", "Moderný päťboj", "Duatlon"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom zimnom športe sa pretekári spúšťajú ľadovým korytom na sánkach hlavou napred?",
                a: ["Boby", "Sánkovanie", "Skeleton", "Rýchlokorčuľovanie"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý futbalový turnaj majstrovstiev Európy vyhralo Československo v roku 1976 v Belehrade?",
                a: ["ME 1972", "ME 1976", "ME 1980", "ME 1984"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský hokejista bol v roku 2022 vybraný ako celková jednotka draftu NHL tímom Montreal Canadiens?",
                a: ["Šimon Nemec", "Juraj Slafkovský", "Dalibor Dvorský", "Filip Mešár"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko kôl má klasický zápas v profesionálnom boxe o titul majstra sveta?",
                a: ["8", "10", "12", "15"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom meste sídli slávny futbalový klub FC Barcelona?",
                a: ["Madrid", "Valencia", "Barcelona", "Sevilla"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ako sa nazýva najprestížnejšie cyklistické podujatie v Španielsku?",
                a: ["Giro d'Italia", "Vuelta a España", "Tour de Romandie", "Critérium du Dauphiné"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý atlét drží svetový rekord v behu na 200 metrov (19,19 s)?",
                a: ["Michael Johnson", "Usain Bolt", "Noah Lyles", "Yohan Blake"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko hráčov je v jednom tíme na ihrisku v hádzanej (vrátane brankára)?",
                a: ["5", "6", "7", "8"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský tenista sa v roku 2005 dostal do finále Davisovho pohára v Bratislave ako tímová jednotka?",
                a: ["Karol Kučera", "Dominik Hrbatý", "Martin Kližan", "Lukáš Lacko"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom športe sa používa výraz „eagle“ a „birdie“?",
                a: ["Bedminton", "Golf", "Šípky", "Lukostreľba"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý tím NHL získal najviac Stanleyho pohárov v histórii (24 titulov)?",
                a: ["Toronto Maple Leafs", "Detroit Red Wings", "Montreal Canadiens", "Boston Bruins"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko metrov meria plavecký bazén v tzv. krátkom bazéne?",
                a: ["20 m", "25 m", "33,3 m", "50 m"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorá tenistka vyhrala rekordných 24 grandslamových titulov v ženskej dvojhre v otvorenej ére (23) a celkovo (24)?",
                a: ["Steffi Grafová", "Serena Williamsová", "Margaret Courtová", "Martina Navrátilová"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom meste sa nachádza slávny futbalový štadión Wembley?",
                a: ["Manchester", "Liverpool", "Londýn", "Birmingham"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský vodný slalomár získal na OH 2024 v Paríži bronzovú medailu v disciplíne C1?",
                a: ["Michal Martikán", "Matej Beňuš", "Alexander Slafkovský", "Jakub Grigar"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko štvrtín má basketbalový zápas podľa pravidiel FIBA aj NBA?",
                a: ["2", "3", "4", "5"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý pretekársky okruh Formuly 1 je známy svojimi mestskými ulicami a najslávnejšou veľkou cenou v kalendári?",
                a: ["Monza", "Monako", "Silverstone", "Suzuka"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorá krajina vyhrala majstrovstvá Európy vo futbale v roku 2024 v Nemecku?",
                a: ["Anglicko", "Francúzsko", "Španielsko", "Nemecko"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Aká je dĺžka polmaratónu?",
                a: ["10 km", "15 km", "21,0975 km", "25 km"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý československý oštepár drží dodnes svetový rekord v hode oštepom mužov výkonom 98,48 m z roku 1996?",
                a: ["Ludvík Daněk", "Jan Železný", "Jakub Vadlejch", "Vítězslav Veselý"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom roku vyhral Antonín Panenka finále ME vo futbale slávnym dloubákom v penaltovom rozstrele proti NSR?",
                a: ["1972", "1976", "1980", "1984"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko disciplín tvorí moderný päťboj (vrátane laserového behu)?",
                a: ["3", "4", "5", "6"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský cyklista vyhral v roku 2010 etapu na Vuelta a España a stal sa prvým Slovákom na pódiu Grand Tour?",
                a: ["Peter Sagan", "Peter Velits", "Martin Velits", "Ján Svorada"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aký je priemer basketbalovej obruče (koša) v centimetroch?",
                a: ["40 cm", "45 cm", "50 cm", "55 cm"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý futbalista strelil najviac gólov v jednom kalendárnom roku v histórii (91 gólov v roku 2012)?",
                a: ["Cristiano Ronaldo", "Lionel Messi", "Gerd Müller", "Pelé"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom športe sa súťaží o Pohár Ameriky (America's Cup), najstaršiu medzinárodnú športovú trofej na svete?",
                a: ["Golf", "Jachting", "Veslovanie", "Konské dostihy"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko minút trvá vylúčenie hráča za menší trest v ľadovom hokeji?",
                a: ["1 minútu", "2 minúty", "4 minúty", "5 minút"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý pilot Formuly 1 zahynul tragicky 1. mája 1994 na okruhu Imola počas Veľkej ceny San Marína?",
                a: ["Gilles Villeneuve", "Ayrton Senna", "Roland Ratzenberger", "Niki Lauda"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je presná výška mužských prekážok v behu na 110 metrov cez prekážky?",
                a: ["0,914 m", "0,991 m", "1,067 m", "1,100 m"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský hokejista získal v sezóne 1980/1981 Calderovu trofej pre najlepšieho nováčika NHL?",
                a: ["Anton Šťastný", "Peter Šťastný", "Marián Šťastný", "Zdeno Chára"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko hráčov je v jednom tíme na ihrisku pri vodnom póle v poli (bez brankára)?",
                a: ["5", "6", "7", "8"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý tenista vyhral najviac titulov na Wimbledone v mužskej dvojhre (8 titulov)?",
                a: ["Pete Sampras", "Novak Djoković", "Roger Federer", "Björn Borg"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom roku sa uskutočnil prvý ročník Tour de France?",
                a: ["1896", "1903", "1911", "1920"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorá slovenská reprezentantka v streľbe získala bronzovú medailu v skeete na OH 2012 v Londýne a je členkou MOV?",
                a: ["Zuzana Rehák-Štefečeková", "Danka Barteková", "Jozef Gönci", "Daniela Pešková"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko jamiek sa hrá štandardne na profesionálnom štvordňovom golfovom turnaji PGA Tour?",
                a: ["36", "54", "72", "90"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa používa žltá plstená loptička a sieť uprostred kurtu?",
                a: ["Bedminton", "Tenis", "Stolný tenis", "Padel"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko bodov získa tím za strelený gól v ľadovom hokeji?",
                a: ["1", "2", "3", "6"],
                k: 0
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorej krajine sa nachádza slávny futbalový klub Real Madrid?",
                a: ["Taliansko", "Portugalsko", "Španielsko", "Francúzsko"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý zimný šport sa hrá na ľade s pukom a hokejkami?",
                a: ["Bandy", "Ľadový hokej", "Curling", "Rýchlokorčuľovanie"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko kilometrov meria beh na 10 000 metrov?",
                a: ["1 km", "5 km", "10 km", "100 km"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe súťažia pretekári v disciplínach ako slalom, obrovský slalom a zjazd?",
                a: ["Bežecké lyžovanie", "Alpské lyžovanie", "Skoky na lyžiach", "Snowboarding"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport sa hrá na kurte bez siete, kde hráči odrážajú malú gumenú loptičku o stenu?",
                a: ["Tenis", "Squash", "Bedminton", "Stolný tenis"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko farieb majú olympijské kruhy?",
                a: ["4", "5", "6", "7"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý slovenský futbalový stredopoliar pôsobí ako opora talianskeho klubu SSC Neapol a slovenskej reprezentácie?",
                a: ["Juraj Kucka", "Stanislav Lobotka", "Ondrej Duda", "Matúš Bero"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa používa luk a šípy?",
                a: ["Šerm", "Lukostreľba", "Biathlon", "Moderný päťboj"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko hráčov je na ľade v každom tíme počas predĺženia v základnej časti NHL (3 na 3)?",
                a: ["3", "4", "5", "6"],
                k: 0
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport sa hrá v bazéne s loptou a bránkami na oboch koncoch?",
                a: ["Synchronizované plávanie", "Vodné pólo", "Skoky do vody", "Diaľkové plávanie"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom meste sa nachádza slávny futbalový klub Bayern Mníchov?",
                a: ["Berlín", "Mníchov", "Dortmund", "Hamburg"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport je hlavnou disciplínou podujatia Ironman (okrem plávania a behu)?",
                a: ["Veslovanie", "Cyklistika", "Kanoistika", "Bežecké lyžovanie"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko minút trvá prestávka medzi tretinami v ľadovom hokeji?",
                a: ["10 minút", "15 minút", "20 minút", "25 minút"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorá krajina usporiadala majstrovstvá sveta vo futbale v roku 2018?",
                a: ["Brazília", "Rusko", "Katar", "Nemecko"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa skáče do diaľky, do výšky a o žrdi?",
                a: ["Gymnastika", "Atletika", "Akrobacia", "Parkour"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský tenista bol v roku 2000 semifinalistom Australian Open a v rebríčku ATP dosiahol 6. miesto?",
                a: ["Dominik Hrbatý", "Karol Kučera", "Miloslav Mečíř", "Martin Kližan"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko bodov dostane víťaz pretekov Formuly 1 (bez započítania šprintu)?",
                a: ["15", "20", "25", "30"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom meste sa konali letné olympijské hry v roku 2016?",
                a: ["Londýn", "Peking", "Rio de Janeiro", "Tokio"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý futbalista je najlepším strelcom v histórii slovenskej futbalovej reprezentácie?",
                a: ["Róbert Vittek", "Marek Hamšík", "Szilárd Németh", "Róbert Boženík"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko setov sa hrá na víťazstvo v ženskej dvojhre na grandslamových tenisových turnajoch?",
                a: ["2", "3", "4", "5"],
                k: 0
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom športe súťaží americká liga MLB?",
                a: ["Americký futbal", "Basketbal", "Bejzbal", "Ľadový hokej"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský hokejista strelil víťazný gól vo finále MS 2002 proti Rusku 100 sekúnd pred koncom?",
                a: ["Žigmund Pálffy", "Peter Bondra", "Miroslav Šatan", "Jozef Stümpel"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Aká je dĺžka bežeckého oválu na štandardnom atletickom štadióne pod holým nebom?",
                a: ["200 m", "300 m", "400 m", "500 m"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorá krajina vyhrala najviac titulov na majstrovstvách Európy vo futbale (4 tituly – 1964, 2008, 2012, 2024)?",
                a: ["Nemecko", "Španielsko", "Taliansko", "Francúzsko"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom športe sa používa výraz „ippon“ pre okamžité víťazstvo?",
                a: ["Karate", "Džudo", "Taekwondo", "Kendo"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý golfista vyhral 15 major turnajov a je považovaný za jednu z najväčších ikon golfu?",
                a: ["Jack Nicklaus", "Tiger Woods", "Rory McIlroy", "Phil Mickelson"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko hráčov je na ihrisku v jednom tíme pri florbale (vrátane brankára)?",
                a: ["5", "6", "7", "8"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom meste sa nachádza slávny futbalový štadión Camp Nou?",
                a: ["Madrid", "Valencia", "Barcelona", "Sevilla"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský hokejový obranca pôsobil ako dlhoročný kapitán Bostonu Bruins a meria 206 cm?",
                a: ["Ľubomír Višňovský", "Zdeno Chára", "Andrej Sekera", "Martin Marinčin"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Aký je názov najprestížnejšieho tenisového turnaja hraného v Londýne?",
                a: ["US Open", "Roland Garros", "Wimbledon", "Queen's Club"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko bodov má hod zo šestky (sedemmetrový hod) v hádzanej?",
                a: ["1", "2", "3", "5"],
                k: 0
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorá krajina hostila zimné olympijské hry v roku 2026?",
                a: ["Francúzsko", "Taliansko (Miláno a Cortina d'Ampezzo)", "Švajčiarsko", "Rakúsko"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský zápasník získal na OH 1988 v Soule striebornú medailu vo voľnom štýle (do 100 kg)?",
                a: ["Jozef Lohyňa", "Boris Kitka", "Tajmuraz Salkazanov", "Achsarbek Gulajev"],
                k: 0
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom roku sa uskutočnilo slávne hokejové finále „Zázrak na ľade“ (Miracle on Ice), kde USA porazili ZSSR?",
                a: ["1976", "1980", "1984", "1988"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je presná hmotnosť štandardného hokejového puku podľa pravidiel IIHF a NHL?",
                a: ["115 – 130 g", "156 – 170 g", "185 – 200 g", "210 – 225 g"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý futbalista strelil najviac gólov v histórii Lige majstrov UEFA (140 gólov)?",
                a: ["Lionel Messi", "Cristiano Ronaldo", "Robert Lewandowski", "Karim Benzema"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom meste sa konali letné olympijské hry v roku 1980, ktoré bojkotovalo viacero západných krajín?",
                a: ["Montreal", "Moskva", "Los Angeles", "Soul"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko figúrok má jeden hráč na začiatku šachovej partie?",
                a: ["12", "14", "16", "18"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorá slovenská biatlonistka získala tri zlaté a tri strieborné olympijské medaily (v rokoch 2010, 2014 a 2018)?",
                a: ["Martina Halinárová", "Anastasia Kuzminová", "Paulína Bátovská Fialková", "Ivona Fialková"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je dĺžka tenisového kurtu pre dvojhru aj štvorhru v metroch?",
                a: ["21,77 m", "23,77 m", "25,77 m", "27,77 m"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý jazdec Formuly 1 drží rekord v počte získaných pole position (104 a viac)?",
                a: ["Michael Schumacher", "Ayrton Senna", "Lewis Hamilton", "Max Verstappen"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom športe sa udeľuje trofej Davisov pohár (Davis Cup)?",
                a: ["Golf", "Tenis", "Jachting", "Pólo"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko minút trvá jedno predĺženie vo futbale (rozdelené na dva polčasy po 15 minút)?",
                a: ["15 minút", "20 minút", "30 minút", "45 minút"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský futbalista strelil štyri góly na MS 2010 v Juhoafrickej republike (vrátane dvoch proti Taliansku)?",
                a: ["Marek Hamšík", "Róbert Vittek", "Stanislav Šesták", "Erik Jendrišek"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aký je priemer štandardnej futbalovej lopty veľkosti 5 (obvod 68 – 70 cm)?",
                a: ["Približne 18 cm", "Približne 22 cm", "Približne 26 cm", "Približne 30 cm"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý basketbalista drží historický rekord v počte bodov v NBA (prekonaný v roku 2023)?",
                a: ["Kareem Abdul-Jabbar", "LeBron James", "Karl Malone", "Kobe Bryant"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom roku vyhral československý tím prvýkrát majstrovstvá sveta v ľadovom hokeji v Prahe?",
                a: ["1938", "1947", "1949", "1972"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko šípov tvorí štandardnú výbavu pretekára v biatlone (počte nábojov v zásobníku na jednu streľbu bez dobíjania v štafete)?",
                a: ["3", "5", "6", "8"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa používa najťažšia lopta (okolo 7 kg pri bowlingu, resp. 4 – 5 kg pri medicinbale), no v kolektívnych loptových hrách je najťažšia lopta vo vodnom póle alebo basketbale?",
                a: ["Stolný tenis", "Basketbal", "Bedminton", "Golf"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko hráčov je v jednom tíme na ihrisku počas zápasu v plážovom futbale?",
                a: ["4", "5", "6", "7"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport sa hrá na ľade so štyrmi korčuliarmi a cieľom je dostať puk do bránky súpera?",
                a: ["Bandy", "Ľadový hokej", "Curling", "Ringette"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa udeľuje Zlatá lopta pre najlepšieho hráča sveta?",
                a: ["Basketbal", "Futbal", "Ľadový hokej", "Tenis"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko bodov získa tím za premenený pokutový kop (penaltu) vo futbale?",
                a: ["1", "2", "3", "6"],
                k: 0
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorej krajine sa každoročne koná slávny tenisový turnaj Wimbledon?",
                a: ["Francúzsko", "Spojené kráľovstvo", "USA", "Austrália"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport sa hrá s raketou a pierkovým košíčkom cez vysokú sieť?",
                a: ["Tenis", "Squash", "Bedminton", "Stolný tenis"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko kruhov je v hornom rade olympijského symbolu?",
                a: ["2", "3", "4", "5"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe sa používa termín „offside“ (postavenie mimo hry)?",
                a: ["Basketbal", "Volejbal", "Futbal", "Tenis"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý slovenský cyklista získal tri tituly majstra sveta v cestnej cyklistike v rade (2015, 2016, 2017)?",
                a: ["Peter Velits", "Peter Sagan", "Martin Velits", "Ján Svorada"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko metrov má bazén v plávaní na 100 metrov voľný spôsob v olympijskom bazéne (počet dĺžok)?",
                a: ["1 dĺžka", "2 dĺžky", "4 dĺžky", "8 dĺžok"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom športe súťažia pretekári na bicykloch v teréne s prekážkami a skokmi (BMX)?",
                a: ["Cestná cyklistika", "Bikros (BMX)", "Dráhová cyklistika", "Cyklokros"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý bojový šport pochádza z Kórey a kladie veľký dôraz na kopy?",
                a: ["Džudo", "Taekwondo", "Sumo", "Aikido"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko hráčov je v posádke štvorkajaku (K4) v rýchlostnej kanoistike?",
                a: ["2", "3", "4", "6"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "V ktorom meste sídli slávny anglický futbalový klub FC Liverpool?",
                a: ["Londýn", "Manchester", "Liverpool", "Leeds"],
                k: 2
            },
            {
                c: "Šport",
                p: 1,
                q: "Ktorý šport sa hrá na kurte s malou celuloidovou alebo plastovou loptičkou na stole?",
                a: ["Tenis", "Stolný tenis", "Bedminton", "Squash"],
                k: 1
            },
            {
                c: "Šport",
                p: 1,
                q: "Koľko minút trvá zápas v rugby (Rugby Union) v riadnom hracom čase?",
                a: ["60 minút", "70 minút", "80 minút", "90 minút"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský hokejista získal v roku 2002 na MS v Göteborgu ocenenie pre najužitočnejšieho hráča turnaja (MVP)?",
                a: ["Peter Bondra", "Miroslav Šatan", "Žigmund Pálffy", "Ján Lašák"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom meste sa nachádza slávny tenisový areál Roland Garros?",
                a: ["Lyon", "Marseille", "Paríž", "Nice"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko bodov získa tím za víťazstvo v zápase v základnej časti NHL (v riadnom hracom čase aj v predĺžení)?",
                a: ["1", "2", "3", "4"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý automobilový pretekár vyhral štyri tituly majstra sveta Formuly 1 v rade v rokoch 2021 – 2024?",
                a: ["Lewis Hamilton", "Max Verstappen", "Charles Leclerc", "Lando Norris"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ako sa nazýva najprestížnejšia klubová futbalová súťaž v Európe?",
                a: ["Európska liga UEFA", "Liga majstrov UEFA", "Konferenčná liga UEFA", "Superpohár UEFA"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý slovenský hokejový obranca vyhral v roku 2009 Norrisovu trofej pre najlepšieho obrancu NHL?",
                a: ["Ľubomír Višňovský", "Zdeno Chára", "Andrej Sekera", "Róbert Švehla"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko setov sa hrá na víťazstvo v mužskom volejbalovom zápase?",
                a: ["2", "3", "4", "5"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom športe sa používa výraz „hole-in-one“?",
                a: ["Biliard", "Golf", "Bowling", "Kriket"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorá krajina vyhrala majstrovstvá sveta v ľadovom hokeji v roku 2024 v Prahe a Ostrave?",
                a: ["Kanada", "Česko", "Švajčiarsko", "Švédsko"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Aká je dĺžka plaveckej časti v olympijskom triatlone?",
                a: ["750 m", "1 500 m", "3 000 m", "3 800 m"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý futbalový klub vyhral najviac titulov v anglickej Premier League (vrátane najvyššej anglickej súťaže od jej vzniku)?",
                a: ["Arsenal FC", "Manchester United", "Chelsea FC", "Manchester City"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom športe súťaží slovenský reprezentant Jakub Grigar, strieborný medailista z OH v Tokiu?",
                a: ["Rýchlostná kanoistika", "Vodný slalom (K1)", "Veslovanie", "Jachting"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko minút trvá jedna štvrtina v zápase basketbalovej ligy NBA?",
                a: ["10 minút", "12 minút", "15 minút", "20 minút"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorý tenista získal v roku 2024 na OH v Paríži zlatú olympijskú medailu v mužskej dvojhre a skompletizoval tzv. Career Golden Slam?",
                a: ["Carlos Alcaraz", "Novak Djoković", "Jannik Sinner", "Alexander Zverev"],
                k: 1
            },
            {
                c: "Šport",
                p: 2,
                q: "V ktorom meste sa nachádza slávny hokejový štadión Madison Square Garden?",
                a: ["Boston", "Chicago", "New York", "Toronto"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Koľko hráčov je v jednom tíme na ihrisku v krikete?",
                a: ["9", "10", "11", "12"],
                k: 2
            },
            {
                c: "Šport",
                p: 2,
                q: "Ktorá krajina získala najviac medailí v celkovej medailovej bilancii na LOH 2024 v Paríži?",
                a: ["Čína", "USA", "Francúzsko", "Japonsko"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský krasokorčuliar ako prvý na svete skočil štvoritý skok (štvoritý toeloop) na majstrovstvách sveta v roku 1988 v Budapešti?",
                a: ["Ondrej Nepela", "Jozef Sabovčík", "Karol Divín", "Lukáš Csölley"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom roku sa konali prvé majstrovstvá Európy vo futbale (vtedy pod názvom Pohár európskych národov)?",
                a: ["1956", "1960", "1964", "1968"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je presná vzdialenosť bieleho bodu pokutového kopu od bránkovej čiary vo futbale?",
                a: ["9,15 m", "11 m", "12 m", "16,5 m"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý hokejista nastrieľal v NHL najviac gólov v základnej časti v histórii (prekonal rekord Waynea Gretzkého 894 gólov)?",
                a: ["Gordie Howe", "Jaromír Jágr", "Alexander Ovečkin", "Brett Hull"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom meste sa nachádza slávny atletický štadión Olympiastadion, kde Jesse Owens získal 4 zlaté medaily v roku 1936?",
                a: ["Mníchov", "Berlín", "Frankfurt", "Hamburg"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko váži disk v mužskej atletickej disciplíne hod diskom?",
                a: ["1,0 kg", "1,5 kg", "2,0 kg", "2,5 kg"],
                k: 2
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský futbalový brankár chytal za Československo na víťazných ME 1976 aj na MS 1962 v Čile (ako náhradník, resp. opora v 70. rokoch)?",
                a: ["Viliam Schrojf", "Ivo Viktor", "Alexander Vencel st.", "Ján Mucha"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je dĺžka cyklistickej dráhy (velodrómu) na olympijských hrách?",
                a: ["200 m", "250 m", "333,3 m", "400 m"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý šachový veľmajster sa stal majstrom sveta v roku 2013 a titul obhájil štyrikrát (do roku 2023)?",
                a: ["Viswanathan Anand", "Magnus Carlsen", "Fabiano Caruana", "Jan Nepomňaščij"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom športe sa udeľuje trofej Borg-Warner Trophy pre víťaza slávnych pretekov 500 míľ Indianapolis?",
                a: ["Formula 1", "IndyCar", "NASCAR", "24 hodín Le Mans"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko štvorcových metrov má tatami (zápasisko) v džude vrátane bezpečnostnej zóny (štandardne 14 × 14 m až 16 × 16 m, pričom vnútorná plocha má 8 × 8 až 10 × 10 m)?",
                a: ["36 m²", "64 – 100 m² (vnútorná plocha)", "150 m²", "200 m²"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý slovenský golfista reprezentoval Slovensko na olympijských hrách v Tokiu 2020 a získal striebornú medailu?",
                a: ["Jakub Hrinda", "Rory Sabbatini", "Tadeáš Teťák", "Peter Valášek"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "V ktorom roku vyhral ŠK Slovan Bratislava svoj prvý titul majstra samostatného Slovenska v sezóne 1993/1994?",
                a: ["1993", "1994", "1995", "1996"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Aká je presná výška siete v bedmintone na okrajoch kurtu (pri stĺpikoch)?",
                a: ["1,45 m", "1,55 m", "1,65 m", "1,75 m"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Ktorý plavec ako prvý na svete zaplával 100 metrov voľný spôsob pod 47 sekúnd (46,91 s v roku 2009)?",
                a: ["Michael Phelps", "César Cielo", "Alain Bernard", "Pan Zhanle"],
                k: 1
            },
            {
                c: "Šport",
                p: 3,
                q: "Koľko terčov musí zasiahnuť biatlonista pri jednej streleckej položke?",
                a: ["3", "4", "5", "6"],
                k: 2
            },

            /* ----- Kategória: Zábava ----- */
            {
                c: "Zábava",
                p: 1,
                q: "Akej farby je Pikachu?",
                a: ["Modrej", "Červenej", "Žltej", "Zelenej"],
                k: 2
            },
            {
                c: "Zábava",
                p: 1,
                q: "Koľko strún má klasická gitara?",
                a: ["4", "5", "6", "8"],
                k: 2
            },
            {
                c: "Zábava",
                p: 2,
                q: "Kto namaľoval Monu Lisu?",
                a: ["Michelangelo", "Leonardo da Vinci", "Rembrandt", "Picasso"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Do akej školy chodí Harry Potter?",
                a: ["Rokfort", "Kruval", "Bradavice", "Salem"],
                k: 0
            },
            {
                c: "Zábava",
                p: 3,
                q: "Kto napísal Hamleta?",
                a: ["Dickens", "Goethe", "Shakespeare", "Moliere"],
                k: 2
            },
            {
                c: "Zábava",
                p: 3,
                q: "Kto je autorom knihy Hobit?",
                a: ["C. S. Lewis", "J. R. R. Tolkien", "J. K. Rowlingová", "R. Dahl"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Kto je autorom knižnej série o mladom čarodejníkovi Harrym Potterovi?",
                a: ["Stephenie Meyerová", "J. K. Rowlingová", "Suzanne Collinsová", "Veronica Rothová"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý animovaný film štúdia Disney rozpráva príbeh o levíčati menom Simba?",
                a: ["Kniha džunglí", "Leví kráľ", "Aladin", "Tarzan"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá britská hudobná skupina naspievala hity ako Hey Jude, Let It Be a Yesterday?",
                a: ["The Rolling Stones", "The Beatles", "Queen", "Pink Floyd"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávny americký sitkom o šiestich priateľoch žijúcich v New Yorku (Ross, Rachel, Chandler, Monica, Joey a Phoebe)?",
                a: ["Ako som spoznal vašu mamu", "Priatelia", "Teória veľkého tresku", "Seinfeld"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý superhrdina zo sveta DC Comics má civilné meno Bruce Wayne?",
                a: ["Superman", "Batman", "Flash", "Aquaman"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá zelený zlobor z animovanej filmovej série štúdia DreamWorks, ktorý žije v močiari?",
                a: ["Hulk", "Shrek", "Grinch", "Mike Wazowski"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý spevák bol známy ako Kráľ popu?",
                a: ["Elvis Presley", "Michael Jackson", "Prince", "Freddie Mercury"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "V ktorom slávnom filme z roku 1997 stvárnili hlavné úlohy Leonardo DiCaprio a Kate Winsletová na palube potápajúcej sa lode?",
                a: ["Pearl Harbor", "Titanic", "Veľký Gatsby", "Počiatok"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá hlavní hrdina videohernej série Super Mario od spoločnosti Nintendo?",
                a: ["Luigi", "Mario", "Wario", "Yoshi"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá fiktívna krajina je dejiskom knižnej a filmovej trilógie Pán prsteňov?",
                a: ["Narnia", "Stredozem", "Západozemie", "Rokfort"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá speváčka, ktorá preslávila hity Shake It Off, Blank Space a Anti-Hero?",
                a: ["Katy Perry", "Taylor Swift", "Ariana Grande", "Lady Gaga"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá slávna slovenská vianočná rozprávka s Jurajom Jakubiskom v režisérskom kresle rozpráva o Jakubovi a Alžbetke?",
                a: ["Popolvár najväčší na svete", "Perinbaba", "Soľ nad zlato", "Kráľ Drozdia brada"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá fiktívny agent britskej tajnej služby MI6 s označením 007?",
                a: ["Jason Bourne", "Ethan Hunt", "James Bond", "Jack Ryan"],
                k: 2
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá hudobná skupina mala za speváka charizmatického Freddieho Mercuryho?",
                a: ["Led Zeppelin", "Queen", "AC/DC", "U2"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá modrý ježko, známy maskot hernej spoločnosti Sega?",
                a: ["Crash Bandicoot", "Sonic", "Spyro", "Pac-Man"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý filmový režisér stojí za klasikami ako Čeľuste, E.T. – Mimozemšťan a Jurský park?",
                a: ["George Lucas", "Steven Spielberg", "James Cameron", "Christopher Nolan"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá hlavná postava animovaného seriálu o žltej rodinke zo Springfieldu?",
                a: ["Peter Griffin", "Homer Simpson", "Stan Smith", "Randy Marsh"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý film získal rekordných 11 Oscarov spolu s filmami Ben-Hur a Pán prsteňov: Návrat kráľa?",
                a: ["Krstný otec", "Titanic", "Forrest Gump", "Gladiátor"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá fiktívne mestečko v štáte Indiana, v ktorom sa odohráva väčšina deja seriálu Stranger Things?",
                a: ["Riverdale", "Hawkins", "Twin Peaks", "Derry"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá slovenská rocková kapela nahrala legendárne albumy ako Ôsmy svetadiel a Hodina slovenčiny?",
                a: ["Tublatanka", "Elán", "Team", "Hex"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Kto režíroval sci-fi trilógiu Matrix (1999 – 2003)?",
                a: ["Sestry Wachowské", "Christopher Nolan", "Ridley Scott", "Denis Villeneuve"],
                k: 0
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá hlavný záporák vo filmovej ságe Hviezdne vojny (Star Wars), ktorý dýcha cez čiernu masku?",
                a: ["Darth Maul", "Darth Vader", "Kylo Ren", "Palpatine"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý herec stvárnil postavu kapitána Jacka Sparrowa v sérii Piráti z Karibiku?",
                a: ["Orlando Bloom", "Johnny Depp", "Geoffrey Rush", "Javier Bardem"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá najpredávanejší hudobný album všetkých čias od Michaela Jacksona z roku 1982?",
                a: ["Bad", "Thriller", "Dangerous", "Off the Wall"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý seriál z produkcie HBO adaptoval knižnú ságu Pieseň ľadu a ohňa od Georgea R. R. Martina?",
                a: ["Zaklínač", "Hra o tróny", "Vikingovia", "Posledné kráľovstvo"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá najpredávanejšia videohra všetkých čias, v ktorej hráči stavajú svet z kociek?",
                a: ["Tetris", "Minecraft", "Grand Theft Auto V", "Fortnite"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý československý film získal v roku 1966 Oscara za najlepší cudzojazyčný film (režiséri Ján Kadár a Elmar Klos)?",
                a: ["Ostro sledované vlaky", "Obchod na korze", "Hoří, má panenko", "Marketa Lazarová"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá speváčka, ktorá naspievala titulnú pieseň My Heart Will Go On k filmu Titanic?",
                a: ["Whitney Houston", "Céline Dion", "Mariah Carey", "Madonna"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý komiksový hrdina zo sveta Marvel má civilné meno Peter Parker?",
                a: ["Iron Man", "Spider-Man", "Captain America", "Ant-Man"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávny hudobný festival, ktorý sa každý rok koná na letisku v Trenčíne?",
                a: ["Grape", "Pohoda", "Uprising", "Topfest"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý herec získal svojho prvého Oscara za hlavnú úlohu vo filme Zmŕtvychvstanie (The Revenant)?",
                a: ["Brad Pitt", "Leonardo DiCaprio", "Matthew McConaughey", "Joaquin Phoenix"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá fiktívna škola čarodejníckeho umenia v knihách o Harrym Potterovi?",
                a: ["Durmstrang", "Rokfort", "Beauxbatons", "Ilvermorny"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá švédska popová skupina vyhrala v roku 1974 súťaž Eurovision Song Contest s piesňou Waterloo?",
                a: ["Roxette", "ABBA", "Ace of Base", "Europe"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá hlavný hrdina seriálu Perníkový tatko (Breaking Bad), učiteľ chémie, ktorý začne variť metamfetamín?",
                a: ["Jesse Pinkman", "Walter White", "Saul Goodman", "Hank Schrader"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý režisér natočil kultové filmy Pulp Fiction: Historky z podsvetia, Nehanební bastardi a Vtedy v Hollywoode?",
                a: ["Martin Scorsese", "Quentin Tarantino", "Coenovci", "Guy Ritchie"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá prvá celovečerná animovaná rozprávka štúdia Walt Disney z roku 1937?",
                a: ["Popoluška", "Snehulienka a sedem trpaslíkov", "Pinocchio", "Bambi"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slovenský herec stvárnil hlavnú úlohu v kultovom filme Pásla kone na betóne (1982) po boku Milky Zimkovej?",
                a: ["Jozef Kroner", "Ľubomír Paulovič", "Marián Labuda", "Milan Lasica"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá slávny album skupiny Pink Floyd z roku 1973 s hranolom na obale?",
                a: ["The Wall", "The Dark Side of the Moon", "Wish You Were Here", "Animals"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý herec stvárnil postavu Jokera vo filme Temný rytier (2008) a získal za ňu posmrtného Oscara?",
                a: ["Jack Nicholson", "Heath Ledger", "Joaquin Phoenix", "Jared Leto"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá najprestížnejšia európska filmová cena udeľovaná na festivale v Cannes?",
                a: ["Zlatý medveď", "Zlatá palma", "Zlatý lev", "Krištáľový glóbus"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slovenský skladateľ zložil hudbu k prvému slovenskému celovečernému zvukovému filmu Zem spieva (1933)?",
                a: ["Eugen Suchoň", "František Škvor", "Ján Cikker", "Alexander Moyzes"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá pôvodná japonská logická videohra z roku 1980, v ktorej žltá postavička požiera bodky v bludisku a uniká duchom?",
                a: ["Donkey Kong", "Pac-Man", "Space Invaders", "Galaga"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý film režiséra Bong Joon-hoa sa v roku 2020 stal prvým neanglicky hovoriacim filmom, ktorý získal Oscara za najlepší film?",
                a: ["Oldboy", "Parazit", "Spomienky na vraha", "Minari"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá hlavný hrdina literárnej a hernej série Zaklínač (The Witcher) od Andrzeja Sapkowského?",
                a: ["Vesemir", "Geralt z Rivie", "Jaskier", "Eskel"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý hudobný nástroj preslávil legendárny americký gitarista Jimi Hendrix?",
                a: ["Basgitara", "Elektrická gitara", "Bicie", "Saxofón"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "V ktorom roku mala premiéru úplne prvá epizóda kultového sci-fi seriálu Star Trek?",
                a: ["1962", "1966", "1969", "1977"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorá slovenská speváčka naspievala v roku 1979 legendárny hit Vyznanie?",
                a: ["Beáta Dubasová", "Marika Gombitová", "Jana Kirschner", "Zuzana Smatanová"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá fiktívna planéta, na ktorej sa odohráva dej sci-fi filmu Avatar (2009) režiséra Jamesa Camerona?",
                a: ["Arrakis", "Pandora", "Tatooine", "Krypton"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slávny komik vytvoril postavu Tuláka (The Tramp) v ére nemého filmu?",
                a: ["Buster Keaton", "Charlie Chaplin", "Harold Lloyd", "Stan Laurel"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá prestížna americká televízna cena, ktorá je televíznym ekvivalentom filmových Oscarov?",
                a: ["Grammy", "Emmy", "Tony", "Zlatý glóbus"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávny snehuliak z animovaného filmu Ľadové kráľovstvo (Frozen)?",
                a: ["Sven", "Olaf", "Kristoff", "Hans"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá americká speváčka je známa pod prezývkou Kráľovná popu a preslávila hity Like a Virgin či Vogue?",
                a: ["Britney Spears", "Madonna", "Cher", "Whitney Houston"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá hlavný hrdina filmovej série Indiana Jones, ktorého stvárnil Harrison Ford?",
                a: ["Han Solo", "Indiana Jones", "Rick Deckard", "Jack Ryan"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá animovaná rozprávka od Pixaru rozpráva príbeh o hračkách, ktoré ožívajú, keď nie sú ľudia nablízku?",
                a: ["Príšerky s.r.o.", "Príbeh hračiek (Toy Story)", "Autá", "Hľadá sa Nemo"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý spevák bol prezývaný Kráľ rokenrolu?",
                a: ["Chuck Berry", "Elvis Presley", "Johnny Cash", "Little Richard"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá hlavná hrdinka knižnej a filmovej série Hry o život (Hunger Games)?",
                a: ["Tris Priorová", "Katniss Everdeenová", "Bella Swanová", "Hermiona Grangerová"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý komiksový superhrdina zo sveta Marvel používa ako zbraň nezničiteľný okrúhly štít?",
                a: ["Thor", "Captain America", "Iron Man", "Hawkeye"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávna slovenská vianočná rozprávka s kráľom, ktorému dcéra Maruška povie, že ho má rada ako soľ?",
                a: ["Popolvár najväčší na svete", "Soľ nad zlato", "Plavčík a Vratko", "Mahuliena, zlatá panna"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá hudobná skupina nahrala legendárny rockový hit Stairway to Heaven?",
                a: ["Pink Floyd", "Led Zeppelin", "Deep Purple", "The Doors"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá hlavný hrdina animovaného seriálu SpongeBob v nohaviciach, ktorý býva v ananáse na dne mora?",
                a: ["Patrik Hviezdička", "SpongeBob", "Sépiák", "Pán Krabs"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý filmový režisér vytvoril vesmírnu ságu Hviezdne vojny (Star Wars)?",
                a: ["Steven Spielberg", "George Lucas", "James Cameron", "Ridley Scott"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávny detektív z Baker Street v Londýne, ktorého vytvoril Arthur Conan Doyle?",
                a: ["Hercule Poirot", "Sherlock Holmes", "Slečna Marplová", "Columbo"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá videohra typu battle royale od štúdia Epic Games je známa stavaním a tancami postáv?",
                a: ["PUBG", "Fortnite", "Apex Legends", "Call of Duty: Warzone"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá verný chlpatý spolupilot Hana Sola vo filmoch Hviezdne vojny?",
                a: ["Yoda", "Chewbacca", "R2-D2", "C-3PO"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá slovenská speváčka naspievala hity ako Voda čo ma drží nad vodou (ako duet s Jožom Rážom) či Modrá?",
                a: ["Marika Gombitová", "Jana Kirschner", "Zuzana Smatanová", "Katarína Knechtová"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávna stolová hra, v ktorej hráči kupujú ulice, stavajú domy a hotely a snažia sa priviesť súperov k bankrotu?",
                a: ["Osadníci z Katanu", "Monopoly", "Dostihy a sázky", "Carcassonne"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý herec stvárnil postavu Iron Mana (Tonyho Starka) vo filmoch štúdia Marvel?",
                a: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý film režiséra Francisa Forda Coppolu z roku 1972 rozpráva príbeh mafiánskej rodiny Corleoneovcov?",
                a: ["Mafiáni", "Krstný otec", "Zjazvená tvár", "Kasíno"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá fiktívny kov, z ktorého je vyrobený štít Kapitána Ameriky?",
                a: ["Adamantium", "Vibránium", "Mithril", "Kryptonit"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá slovenská hudobná skupina nahrala hity ako Reklama na ticho, Nároční a Severanka?",
                a: ["Elán", "Team", "Tublatanka", "IMT Smile"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá hlavný hrdina seriálu Teória veľkého tresku, teoretický fyzik s vysokým IQ a nedostatkom sociálnych zručností?",
                a: ["Leonard Hofstadter", "Sheldon Cooper", "Howard Wolowitz", "Rajesh Koothrappali"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý herec získal Oscara za hlavnú úlohu vo filme Forrest Gump (1994)?",
                a: ["Robin Williams", "Tom Hanks", "Kevin Costner", "Morgan Freeman"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávny americký hudobný festival z roku 1969, ktorý sa stal symbolom éry hippies?",
                a: ["Coachella", "Woodstock", "Glastonbury", "Lollapalooza"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá videohra z roku 1984 pochádzajúca zo Sovietskeho zväzu je postavená na skladaní padajúcich kociek (tetromín)?",
                a: ["Pac-Man", "Tetris", "Arkanoid", "Pong"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá spevák skupiny U2, vlastným menom Paul David Hewson?",
                a: ["Sting", "Bono", "The Edge", "Morrissey"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý film Christophera Nolana sa odohráva vo svete zdieľaných snov a hlavnú úlohu v ňom stvárnil Leonardo DiCaprio?",
                a: ["Interstellar", "Počiatok (Inception)", "Tenet", "Dokonalý trik"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá hlavná ženská postava zo série hier Tomb Raider, britská archeologička a dobrodružka?",
                a: ["Jill Valentine", "Lara Croft", "Aloy", "Ellie"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý slovenský režisér nakrútil kultové filmy Tisícročná včela a Sedím na konári a je mi dobre?",
                a: ["Dušan Hanák", "Juraj Jakubisko", "Martin Šulík", "Štefan Uher"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá drak, ktorý stráži poklad v Osamelej hore v knihe a filme Hobit?",
                a: ["Balerion", "Smaug", "Drogon", "Bezzubka"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá speváčka naspievala slávnu bondovku Skyfall v roku 2012 a získala za ňu Oscara?",
                a: ["Billie Eilish", "Adele", "Sam Smith", "Madonna"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá španielsky seriál o skupine lupičov pod vedením Profesora, ktorí prepadnú Kráľovskú mincovňu v Madride?",
                a: ["Elita", "Papierový dom (La Casa de Papel)", "Narcos", "Vis a vis"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý herec stvárnil hlavnú úlohu v kultovom akčnom filme Smrtonosná pasca (Die Hard) ako policajt John McClane?",
                a: ["Sylvester Stallone", "Bruce Willis", "Arnold Schwarzenegger", "Mel Gibson"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá fiktívna kontinentálna krajina, v ktorej sa odohráva väčšina boja o Železný trón v seriáli Hra o tróny?",
                a: ["Essos", "Západozemie (Westeros)", "Sothoryos", "Ulthos"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá slovenská kapela má za lídra Ivana Táslera a preslávila hity ako Nepoznám či Opri sa o mňa?",
                a: ["Desmod", "IMT Smile", "No Name", "Para"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý film získal ako úplne prvý v histórii Oscara za najlepší film na 1. ročníku udeľovania cien Akadémie v roku 1929?",
                a: ["Svetlá veľkomesta", "Krídla (Wings)", "Jazzový spevák", "Na západe nič nového"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá slávny skladateľ filmovej hudby, ktorý zložil hudbu k filmom Počiatok, Interstellar, Gladiátor a Leví kráľ?",
                a: ["John Williams", "Hans Zimmer", "Ennio Morricone", "Howard Shore"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slovenský herec stvárnil hlavnú úlohu Tóna Brtka v oscarovom filme Obchod na korze (1965)?",
                a: ["Ladislav Chudík", "Jozef Kroner", "Július Pántik", "Viliam Záborský"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá fiktívny jazyk, ktorý vytvoril J. R. R. Tolkien pre elfov v Stredozemi (jeden z dvoch hlavných)?",
                a: ["Klingončina", "Sindarčina", "Dothračtina", "Valyrijčina"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý album skupiny Nirvana z roku 1991 obsahuje slávny grungeový hit Smells Like Teen Spirit?",
                a: ["Bleach", "Nevermind", "In Utero", "MTV Unplugged in New York"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "V ktorom roku bola uvedená na trh prvá herná konzola Sony PlayStation v Japonsku?",
                a: ["1991", "1994", "1996", "1998"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý herec drží rekord v počte získaných Oscarov za herectvo v mužskej kategórii (3 sošky)?",
                a: ["Jack Nicholson", "Daniel Day-Lewis", "Marlon Brando", "Tom Hanks"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá kultový sci-fi seriál z dielne BBC o mimozemskom cestovateľovi v čase, ktorý cestuje v modrej policajnej búdke TARDIS?",
                a: ["Červený trpaslík", "Pán času (Doctor Who)", "Hviezdna brána", "Akty X"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorá slovenská rozprávka z roku 1952 podľa predlohy Boženy Němcovej bola prvým farebným československým hraným filmom?",
                a: ["Kráľ Drozdia brada", "Pyšná princezná", "Princezná so zlatou hviezdou", "Byl jednou jeden král"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá hlavný záporák v hernej sérii The Legend of Zelda od spoločnosti Nintendo?",
                a: ["Bowser", "Ganondorf", "Sephiroth", "Ridley"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý britský režisér natočil kultové thrillery Psycho, Vtáci a Okno do dvora?",
                a: ["Stanley Kubrick", "Alfred Hitchcock", "David Lean", "Carol Reed"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá slávna operná ária Nessun dorma, ktorú preslávil tenorista Luciano Pavarotti, z ktorej opery pochádza?",
                a: ["Tosca", "Turandot", "Bohéma", "La Traviata"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slovenský hudobník a spevák bol frontmanom skupiny Prúdy a zložil legendárnu pieseň Zvoňte, zvonky?",
                a: ["Dežo Ursiny", "Pavol Hammel", "Marián Varga", "Jaro Filip"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "V ktorom roku vyšiel prvý diel knižnej série Harry Potter a Kameň mudrcov vo Veľkej Británii?",
                a: ["1995", "1997", "1999", "2001"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá fiktívna spoločnosť, ktorá v sci-fi sérii Votrelec (Alien) vyslala posádku lode Nostromo?",
                a: ["Tyrell Corporation", "Weyland-Yutani", "Cyberdyne Systems", "Umbrella Corporation"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý americký režisér natočil kultové filmy Taxikár, Zúriaci býk a Vlk z Wall Street?",
                a: ["Francis Ford Coppola", "Martin Scorsese", "Brian De Palma", "Steven Spielberg"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá malá modrá postavička z belgického komiksu a animovaného seriálu, ktorá žije v hubových domčekoch v lese?",
                a: ["Mimon", "Šmolko", "Gumkáč", "Pokémón"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý animovaný film štúdia Pixar rozpráva príbeh o klaunovi očkatovom menom Marlin, ktorý hľadá svojho strateného syna?",
                a: ["Príbeh žraloka", "Hľadá sa Nemo", "Malá morská víla", "Luca"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávna bábika od spoločnosti Mattel, ktorá sa stala predlohou pre úspešný film z roku 2023?",
                a: ["Bratz", "Barbie", "Polly Pocket", "Monster High"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý hudobný žáner vznikol na Jamajke a jeho najznámejším predstaviteľom bol Bob Marley?",
                a: ["Ska", "Reggae", "Calypso", "Dancehall"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá verný psí spoločník Shaggyho v animovanom seriáli o záhadách?",
                a: ["Pluto", "Scooby-Doo", "Snoopy", "Goofy"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá slovenská komédia z roku 1982 s Júliusom Satinským, Milanom Lasicom a Václavom Postráneckým sa odohráva v zasnežených horách?",
                a: ["Pacho, hybský zbojník", "S tebou mě baví svět", "Vesničko má středisková", "Pelíšky"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá superhrdina zo sveta DC Comics, ktorý pochádza z planéty Krypton a jeho civilné meno je Clark Kent?",
                a: ["Batman", "Superman", "Green Lantern", "Shazam"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá videohra od štúdia Rockstar Games sa odohráva vo fiktívnom štáte San Andreas a má troch hlavných hrdinov (Michaela, Franklina a Trevora)?",
                a: ["Red Dead Redemption 2", "Grand Theft Auto V", "Max Payne 3", "Bully"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávny myšiak, ktorý je hlavným maskotom spoločnosti Walt Disney?",
                a: ["Káčer Donald", "Mickey Mouse", "Goofy", "Jerry"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá britská speváčka naspievala hity ako Hello, Rolling in the Deep a Someone Like You?",
                a: ["Amy Winehouse", "Adele", "Dua Lipa", "Jessie J"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá drevená bábka z talianskej rozprávky, ktorej pri každom klamstve narastie nos?",
                a: ["Petrík", "Pinocchio", "Geppetto", "Harlekýn"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý herec stvárnil hlavnú úlohu Terminátora v kultovom sci-fi filme z roku 1984?",
                a: ["Sylvester Stallone", "Arnold Schwarzenegger", "Jean-Claude Van Damme", "Dolph Lundgren"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávna slovenská pop-rocková skupina, ktorej spevákom je Igor Timko a preslávila hity Ty a tvoja sestra či Žily?",
                a: ["Desmod", "No Name", "Horkýže Slíže", "Polemic"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý kartový herný fenomén s príšerkami ako Pikachu a Charizard pochádza z Japonska?",
                a: ["Yu-Gi-Oh!", "Pokémon", "Digimon", "Magic: The Gathering"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá princezná zo série videohier Super Mario, ktorú hlavný hrdina najčastejšie zachraňuje pred Bowserom?",
                a: ["Zelda", "Peach", "Daisy", "Rosalina"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý filmový žáner je zameraný na vyvolanie strachu, napätia a hrôzy u diváka?",
                a: ["Komédia", "Horor", "Muzikál", "Western"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá najslávnejší kocúr, ktorý neustále naháňa malého hnedého myšiaka Jerryho?",
                a: ["Garfield", "Tom", "Sylvester", "Felix"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý film režiséra Jamesa Camerona z roku 2009 sa stal najzárobkovejším filmom v histórii kinematografie?",
                a: ["Titanic", "Avatar", "Terminátor 2", "Votrelci"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá fiktívny kontinent alebo krajina za šatníkom v knižnej sérii C. S. Lewisa?",
                a: ["Stredozem", "Narnia", "Zememorí", "Fantázia"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý raper z Detroitu, vlastným menom Marshall Mathers, preslávil hity Lose Yourself a The Real Slim Shady?",
                a: ["50 Cent", "Eminem", "Dr. Dre", "Snoop Dogg"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá kultový americký seriál zo stredovekého fantasy prostredia, v ktorom sa rod Starkovcov riadi heslom „Zima sa blíži“?",
                a: ["Zaklínač", "Hra o tróny", "Koleso času", "Pán prsteňov: Prstene moci"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý herec stvárnil hlavnú úlohu gladiátora Maxima vo filme Gladiátor (2000)?",
                a: ["Mel Gibson", "Russell Crowe", "Gerard Butler", "Joaquin Phoenix"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá legendárna slovenská punk-rocková kapela z Nitry, ktorá nahrala hity Malá Žužu a Silný refrén?",
                a: ["Ine Kafe", "Horkýže Slíže", "Slobodná Európa", "Konflikt"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá speváčka stvárnila hlavnú ženskú úlohu po boku Bradleyho Coopera v hudobnom filme Zrodila sa hviezda (2018)?",
                a: ["Beyoncé", "Lady Gaga", "Rihanna", "Miley Cyrus"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá stolová hra, v ktorej hráči hádajú tajné slová svojho tímu na základe jednoslovných indícií špióna?",
                a: ["Dixit", "Krycie mená (Codenames)", "Activity", "Tabu"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý režisér natočil trilógiu Temný rytier o Batmanovi s Christianom Baleom v hlavnej úlohe?",
                a: ["Tim Burton", "Christopher Nolan", "Zack Snyder", "Matt Reeves"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávna fiktívna vesmírna loď kapitána Jamesa T. Kirka a Jeana-Luca Picarda v sérii Star Trek?",
                a: ["Millennium Falcon", "USS Enterprise", "Nostromo", "Serenity"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá juhoafrická herečka získala Oscara za úlohu v dráme Monštrum a zahrala si aj Furiosu vo filme Šialený Max: Zbesilá cesta?",
                a: ["Nicole Kidman", "Charlize Theron", "Cate Blanchett", "Margot Robbie"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá známa videohra od štúdia Mojang, ktorá má dva hlavné herné režimy: Survival a Creative?",
                a: ["Roblox", "Minecraft", "Terraria", "Valheim"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý slovenský režisér nakrútil film Záhrada (1995), ktorý získal päť Českých levov?",
                a: ["Juraj Jakubisko", "Martin Šulík", "Dušan Hanák", "Peter Bebjak"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá spevák skupiny Coldplay?",
                a: ["Brandon Flowers", "Chris Martin", "Thom Yorke", "Matt Bellamy"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý film z roku 1994 s Timom Robbinsom a Morganom Freemanom sa odohráva vo väznici a dlhodobo vedie rebríčky diváckeho hodnotenia?",
                a: ["Zelená míľa", "Vykúpenie z väznice Shawshank", "Útek z Alcatrazu", "Motýlik"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávna japonská animačná spoločnosť, ktorú spoluzaložil režisér Hajao Mijazaki (Cesta do fantázie)?",
                a: ["Toei Animation", "Studio Ghibli", "Madhouse", "Kyoto Animation"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá speváčka preslávila hity Bad Guy a What Was I Made For?, za ktorý získala svojho druhého Oscara?",
                a: ["Olivia Rodrigo", "Billie Eilish", "Lorde", "Lana Del Rey"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý film Orsona Wellesa z roku 1941 je filmovými kritikmi často označovaný za najlepší film všetkých čias?",
                a: ["Casablanca", "Občan Kane", "Vertigo", "Krstný otec"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá prvý celovečerný počítačovo animovaný film v histórii kinematografie z roku 1995?",
                a: ["Život chrobáka", "Príbeh hračiek (Toy Story)", "Shrek", "Doba ľadová"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý britský hudobník bol zakladateľom a pôvodným lídrom skupiny Pink Floyd, než ho v roku 1968 nahradil David Gilmour?",
                a: ["Roger Waters", "Syd Barrett", "Richard Wright", "Nick Mason"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá slovenský film režiséra Martina Hollého ml. z roku 1980 o troch zbojníkoch v zime, v ktorom hrali Michal Dočolomanský, Juraj Kukura a Ivan Rajniak?",
                a: ["Pacho, hybský zbojník", "Noční jazdci", "Medená veža", "Orlie pierko"],
                k: 2
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorá herečka získala rekordných 4 Oscarov za najlepší ženský herecký výkon v hlavnej úlohe?",
                a: ["Meryl Streepová", "Katharine Hepburnová", "Ingrid Bergmanová", "Bette Davisová"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá stolová hra z roku 1995 od autora Klausa Teubera, v ktorej hráči zbierajú suroviny (drevo, tehly, ovce, obilie, rudu) a stavajú cesty a osady?",
                a: ["Carcassonne", "Osadníci z Katanu (Catan)", "Ticket to Ride", "Agricola"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý taliansky skladateľ zložil ikonickú hudbu k spaghetti westernom Sergia Leoneho (Dobrý, zlý a škaredý; Vtedy na Západe)?",
                a: ["Nino Rota", "Ennio Morricone", "Giorgio Moroder", "Ludovico Einaudi"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá hlavný hrdina kultovej videohernej série Metal Gear Solid, ktorého vytvoril Hideo Kodžima?",
                a: ["Sam Fisher", "Solid Snake", "Max Payne", "Agent 47"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý československý film režiséra Jiřího Menzela získal v roku 1968 Oscara za najlepší cudzojazyčný film?",
                a: ["Obchod na korze", "Ostro sledované vlaky", "Lásky jedné plavovlásky", "Hoří, má panenko"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá slávny muzikál Andrewa Lloyda Webbera o maskovanom géniovi žijúcom v podzemí parížskej opery?",
                a: ["Mačky", "Fantóm opery", "Bedári", "Evita"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý režisér natočil sci-fi klasiky Blade Runner (1982) a Votrelec (1979)?",
                a: ["James Cameron", "Ridley Scott", "Stanley Kubrick", "David Fincher"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá slávna fiktívna škola pre nadaných mladých mutantov, ktorú vedie profesor Charles Xavier v sérii X-Men?",
                a: ["Rokfort", "Xavierov inštitút", "Akadémia Umbrella", "S.H.I.E.L.D."],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slovenský bábkový a animovaný film režiséra Viktora Kubala z roku 1976 rozpráva príbeh slávneho zbojníka?",
                a: ["Krvavá pani", "Zbojník Jurko", "Pacho, hybský zbojník", "Dita na stope"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá album skupiny Michael Jackson z roku 1987, z ktorého vzišlo rekordných päť singlov na 1. mieste rebríčka Billboard Hot 100?",
                a: ["Thriller", "Bad", "Dangerous", "HIStory"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorá videohra od štúdia FromSoftware získala v roku 2022 ocenenie Hra roka (The Game Awards) a spolupracoval na nej spisovateľ George R. R. Martin?",
                a: ["Dark Souls III", "Elden Ring", "Sekiro: Shadows Die Twice", "Bloodborne"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá fiktívna novinárska cena alebo ocenenie, ktoré je najvyššou divadelnou cenou na Broadwayi v USA?",
                a: ["Emmy", "Tony", "Grammy", "Olivier"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá hlavný hrdina animovanej rozprávky Aladin, ktorý nájde čarovnú lampu s džinom?",
                a: ["Jafar", "Aladin", "Ali Baba", "Sindibád"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá rocková skupina naspievala legendárny hit Bohemian Rhapsody?",
                a: ["The Beatles", "Queen", "Led Zeppelin", "AC/DC"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávny medvedík z rozprávok A. A. Milnea, ktorý miluje med a býva v Stoakrovom lese?",
                a: ["Medvedík Paddington", "Macko Puf", "Balú", "Yogi"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý superhrdina zo sveta Marvel sa pri hneve mení na obrovské zelené monštrum?",
                a: ["Thor", "Hulk", "Iron Man", "Hawkeye"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávna slovenská vianočná komédia o rodinách Šebkovcov a Krausovcov odohrávajúca sa v roku 1968?",
                a: ["S tebou mě baví svět", "Pelíšky", "Pupendo", "Obecná škola"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý animovaný film štúdia Pixar rozpráva príbeh o potkanovi menom Remy, ktorý sa chce stať šéfkuchárom v Paríži?",
                a: ["Úžasní", "Ratatouille", "V hlave", "Duša"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá malý zelený majster Jedi z filmovej ságy Hviezdne vojny?",
                a: ["Obi-Wan Kenobi", "Yoda", "Mace Windu", "Qui-Gon Jinn"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá americká speváčka preslávila hity Poker Face, Bad Romance a Shallow?",
                a: ["Katy Perry", "Lady Gaga", "Rihanna", "Beyoncé"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá najznámejší videoherný inštalatér v červenej čiapke a modrých montérkach?",
                a: ["Luigi", "Mario", "Sonic", "Crash"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá rozprávková postava zanechá na plese o polnoci sklenenú črievičku?",
                a: ["Snehulienka", "Popoluška", "Šípková Ruženka", "Kráska"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávny americký animovaný seriál o bláznivej rodine z mesta Quahog, v ktorom vystupuje hovoriaci pes Brian?",
                a: ["Simpsonovci", "Griffinovci (Family Guy)", "Americký otec", "Futurama"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá britská skupina naspievala hity Satisfaction, Paint It Black a Angie?",
                a: ["The Who", "The Rolling Stones", "The Kinks", "Oasis"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá fiktívny ostrov s dinosaurami v slávnom filme Stevena Spielberga z roku 1993?",
                a: ["Ostrov lebiek", "Jurský park (Isla Nublar)", "Neverland", "Atlantída"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý komiksový hrdina je bohom hromu z Asgardu a ovláda kladivo Mjolnir?",
                a: ["Loki", "Thor", "Odin", "Heimdall"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slovenská speváčka, ktorá vyhrala prvú sériu speváckej súťaže Slovensko hľadá SuperStar v roku 2005?",
                a: ["Zdenka Predná", "Katarína Koščová", "Martina Schindlerová", "Dominika Mirgová"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá stolová hra je postavená na skladaní slov z písmen na hracej doske s bodovými políčkami?",
                a: ["Monopoly", "Scrabble", "Cluedo", "Risk"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá hlavný hrdina filmovej série Rýchlo a zbesilo, ktorého stvárnil Vin Diesel?",
                a: ["Brian O'Conner", "Dominic Toretto", "Luke Hobbs", "Roman Pearce"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý film režiséra Roberta Zemeckisa z roku 1985 rozpráva o cestovaní v čase v upravenom aute DeLorean?",
                a: ["Terminátor", "Návrat do budúcnosti", "Krotitelia duchov", "E.T. – Mimozemšťan"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávny americký seriál z lekárskeho prostredia, v ktorom hlavnú úlohu geniálneho, no cynického diagnostika stvárnil Hugh Laurie?",
                a: ["Pohotovosť", "Dr. House", "Klinika Grace", "Dobrý doktor"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá slovenská hudobná skupina naspievala hity ako Všetko bude dobré, Keď sa baba zblázni a Maťo a Linda?",
                a: ["Elán", "Hex", "Vidiek", "Polemic"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá hlavný záporák v sérii o Harrym Potterovi, ktorého meno sa čarodejníci boja vysloviť?",
                a: ["Gellert Grindelwald", "Lord Voldemort", "Lucius Malfoy", "Severus Snape"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý herec stvárnil postavu Neo v sci-fi filme Matrix (1999)?",
                a: ["Will Smith", "Keanu Reeves", "Brad Pitt", "Tom Cruise"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávna videoherná séria od štúdia Ubisoft, v ktorej hráči prežívajú spomienky predkov z rádu zabijakov cez zariadenie Animus?",
                a: ["Prince of Persia", "Assassin's Creed", "Far Cry", "Watch Dogs"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý americký spevák a hudobník bol lídrom grungeovej skupiny Nirvana?",
                a: ["Eddie Vedder", "Kurt Cobain", "Chris Cornell", "Layne Staley"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávny bábkový večerníčkový seriál o dvoch nešikovných majstroch v žltom a červenom svetri?",
                a: ["Bob a Bobek", "Pat a Mat", "Mach a Šebestová", "Kremienok a Chocholúšik"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý film režiséra Ridleyho Scotta z roku 1979 sa odohráva na vesmírnej nákladnej lodi Nostromo?",
                a: ["Blade Runner", "Votrelec", "Marťan", "Prometheus"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávna kanadská speváčka, ktorá preslávila hity Complicated, Sk8er Boi a Girlfriend?",
                a: ["Alanis Morissette", "Avril Lavigne", "Nelly Furtado", "Shania Twain"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý herec získal Oscara za stvárnenie Freddieho Mercuryho v životopisnom filme Bohemian Rhapsody (2018)?",
                a: ["Taron Egerton", "Rami Malek", "Austin Butler", "Sacha Baron Cohen"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá fiktívny prsteň v trilógii Pán prsteňov, ktorý musí Frodo Bublík zničiť v Hore osudu?",
                a: ["Prsteň moci (Jeden prsteň)", "Nenya", "Narya", "Vilya"],
                k: 0
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá slovenská komédia režiséra Martina Ťapáka z roku 1975 s Jozefom Kronerom rozpráva humorný príbeh o zbojníkovi z Hybe?",
                a: ["Sváko Ragan", "Pacho, hybský zbojník", "Rysavá jalovica", "Kubko a Maťko"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá populárna hudobná streamovacia služba so zeleným logom založená vo Švédsku?",
                a: ["Deezer", "Spotify", "Tidal", "SoundCloud"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý režisér nakrútil kultové psychologické thrillery Sedem (Se7en), Klub bitkárov (Fight Club) a Stratené dievča?",
                a: ["Christopher Nolan", "David Fincher", "Denis Villeneuve", "Darren Aronofsky"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávna stolová detektívna hra, v ktorej hráči zisťujú, kto, kde a akou zbraňou spáchal vraždu v sídle pána Boddyho?",
                a: ["Scotland Yard", "Cluedo (Clue)", "Mysterium", "Dixit"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý slovenský raper pôsobil v skupine Kontrafakt a vydal sólové albumy ako Bengoro či Krstný otec?",
                a: ["Majk Spirit", "Rytmus (Patrik Vrbovský)", "Ego", "Separ"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý film režiséra Akiru Kurosawu z roku 1954 sa stal predlohou pre slávny americký western Sedem statočných?",
                a: ["Rašómon", "Sedem samurajov", "Jódžimbó", "Ran"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá prvý celovečerný zvukový film v histórii kinematografie z roku 1927?",
                a: ["Svetlá veľkomesta", "Jazzový spevák", "Metropolis", "Krídla"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slovenský divadelný a filmový herec stvárnil hlavnú úlohu v kultovom televíznom seriáli Sváko Ragan (1976)?",
                a: ["Michal Dočolomanský", "Jozef Kroner", "Štefan Kvietik", "Karol Machata"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá slávny konceptuálny rockový album skupiny Pink Floyd z roku 1979, podľa ktorého vznikol aj rovnomenný film Alana Parkera?",
                a: ["Animals", "The Wall", "Meddle", "The Division Bell"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý herec stvárnil plukovníka Hansa Landu vo filme Nehanební bastardi (2009) a získal za túto rolu Oscara?",
                a: ["Daniel Brühl", "Christoph Waltz", "Til Schweiger", "Michael Fassbender"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá fiktívna herná konzola alebo prvý komerčne úspešný arkádový automat z roku 1972 simulujúci stolný tenis?",
                a: ["Spacewar!", "Pong", "Breakout", "Asteroids"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý československý animovaný seriál o krtkovi v modrých nohaviciach vytvoril výtvarník Zdeněk Miler v roku 1957?",
                a: ["O krtkovi (Krtek)", "Rákosníček", "Ferdo Mravec", "Maxipes Fík"],
                k: 0
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá hlavná cena udeľovaná na Medzinárodnom filmovom festivale v Benátkach?",
                a: ["Zlatý medveď", "Zlatý lev", "Zlatá palma", "Zlatý glóbus"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý hudobník zložil legendárnu operu Carmen, z ktorej pochádza slávna ária Habanera?",
                a: ["Giuseppe Verdi", "Georges Bizet", "Giacomo Puccini", "Gioachino Rossini"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá kultový sci-fi seriál z roku 1993 o dvoch agentoch FBI Foxovi Mulderovi a Dane Scullyovej, ktorí vyšetrujú paranormálne javy?",
                a: ["Twin Peaks", "Akty X", "Hranica", "Stratení"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slovenský skladateľ a hudobník vytvoril v roku 1969 kultový artrockový album Zvoňte, zvonky spolu s Pavlom Hammelom?",
                a: ["Dežo Ursiny", "Marián Varga", "Jaro Filip", "Vlado Krausz"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá videohra od štúdia Valve z roku 2007, v ktorej hráč rieši priestorové hádanky pomocou zbrane vytvárajúcej prepojené portály?",
                a: ["Half-Life 2", "Portal", "Team Fortress 2", "Left 4 Dead"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý film získal v roku 2024 Oscara za najlepší film a rozpráva životný príbeh otca atómovej bomby?",
                a: ["Barbie", "Oppenheimer", "Chudiatko", "Zabijaci rozkvitnutého mesiaca"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá fiktívny jazyk, ktorým hovoria Mimoni (Minions) v animovanej sérii Ja, zloduch?",
                a: ["Simlish", "Minionese (Banánový jazyk)", "Klingončina", "Elvish"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý americký režisér natočil kultové filmy Mechanický pomaranč, Osvietenie a 2001: Vesmírna odysea?",
                a: ["Francis Ford Coppola", "Stanley Kubrick", "Roman Polanski", "Miloš Forman"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slovenský film režiséra Dušana Hanáka z roku 1972 bol počas normalizácie trezorovým filmom a získal medzinárodné uznanie až po roku 1989?",
                a: ["Ružové sny", "Obrazy starého sveta", "Ja milujem, ty miluješ", "Papierové hlavy"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávna slovenská večerníčková rozprávka o dvoch valachoch a ich ovečkách, ktorých vytvoril Viktor Kubal?",
                a: ["Pásli ovce valasi", "Kubko a Maťko", "Jurošík", "Dita na stope"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý animovaný film štúdia Pixar rozpráva príbeh o autách na čele s pretekárom Bleskom McQueenom?",
                a: ["Lietadlá", "Autá (Cars)", "Turbo", "Príbeh hračiek"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávna britská speváčka a bývalá členka skupiny Spice Girls, známa ako Posh Spice?",
                a: ["Melanie C", "Victoria Beckham", "Geri Halliwell", "Emma Bunton"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý superhrdina zo sveta DC Comics má schopnosť pohybovať sa nadľudskou rýchlosťou a nosí červený oblek s bleskom?",
                a: ["Green Lantern", "Flash", "Aquaman", "Cyborg"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávny americký hudobný a tanečný film z roku 1978, v ktorom hlavné úlohy stvárnili John Travolta a Olivia Newton-Johnová?",
                a: ["Hriešny tanec", "Pomáda (Grease)", "Horúčka sobotňajšej noci", "Footloose"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá videohra od spoločnosti Nintendo umožňuje hráčom prechádzať sa po ostrove, chytať hmyz, loviť ryby a zariaďovať si domček?",
                a: ["The Legend of Zelda", "Animal Crossing: New Horizons", "Splatoon", "Fire Emblem"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá verný oslík v animovanej filmovej sérii Shrek, ktorého v origináli daboval Eddie Murphy?",
                a: ["Kocúr v čižmách", "Oslík (Donkey)", "Perníček", "Pinocchio"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá slovenská popová skupina naspievala hity ako Kristínka iba spí, Úsmev a Ľalia poľná?",
                a: ["Elán", "Modus", "Team", "Tublatanka"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá hlavná postava animovaného seriálu o dievčatku s ružovou košieľkou a jej bračekovi Georgovi?",
                a: ["Máška a medveď", "Prasiatko Peppa", "Bluey", "Dora prieskumníčka"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý slávny americký herec stvárnil hlavnú úlohu v akčnej špionážnej sérii Mission: Impossible ako Ethan Hunt?",
                a: ["Brad Pitt", "Tom Cruise", "Matt Damon", "Keanu Reeves"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá fiktívny kovboj, ktorý je obľúbenou hračkou chlapca Andyho vo filme Príbeh hračiek?",
                a: ["Buzz Lightyear", "Woody", "Jessie", "Rex"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá americká speváčka preslávila hity Umbrella, Diamonds a We Found Love?",
                a: ["Beyoncé", "Rihanna", "Nicki Minaj", "Alicia Keys"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávna stolová strategická hra, v ktorej hráči rozmiestňujú armády na mape sveta a snažia sa dobyť územia súperov?",
                a: ["Monopoly", "Risk", "Osadníci z Katanu", "Šach"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorý animovaný film štúdia Disney rozpráva príbeh o čínskej bojovníčke, ktorá sa v prestrojení za muža pridá k armáde namiesto svojho chorého otca?",
                a: ["Pocahontas", "Mulan", "Merida", "Vaiana"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá malý upratovací robot na opustenej Zemi v rovnomennom animovanom filme štúdia Pixar z roku 2008?",
                a: ["EVE", "WALL-E", "R2-D2", "BB-8"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ktorá hudobná skupina naspievala legendárne rockové hity Highway to Hell a Back in Black?",
                a: ["Metallica", "AC/DC", "Guns N' Roses", "Iron Maiden"],
                k: 1
            },
            {
                c: "Zábava",
                p: 1,
                q: "Ako sa volá slávny americký seriál z prostredia kancelárie papierenskej spoločnosti Dunder Mifflin, v ktorom šéfa Michaela Scotta hral Steve Carell?",
                a: ["Parky a oddych", "Kancelária (The Office)", "Brooklyn 99", "Taká moderná rodinka"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý film režiséra Quentina Tarantina z roku 1994 rozpráva prepletené príbehy zločincov v Los Angeles a hrajú v ňom John Travolta a Samuel L. Jackson?",
                a: ["Gauneri", "Pulp Fiction: Historky z podsvetia", "Jackie Brown", "Kill Bill"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá fiktívna planéta pokrytá púšťou, na ktorej sa ťaží vzácne korenie melanž v sci-fi sérii Duna?",
                a: ["Tatooine", "Arrakis", "Caladan", "Giedi Prime"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá slovenská rocková skupina nahrala v 80. rokoch hity ako Pravda víťazí, Dnes a Skúsime to cez vesmír?",
                a: ["Elán", "Tublatanka", "Team", "Banket"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávny britský seriál o gangsterskej rodine Shelbyovcov v Birminghame po prvej svetovej vojne?",
                a: ["Impérium – Mafia v Atlantic City", "Peaky Blinders (Gangy z Birminghamu)", "Tabu", "Sherlock"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý herec získal Oscara za hlavnú úlohu vo filme Joker (2019)?",
                a: ["Heath Ledger", "Joaquin Phoenix", "Christian Bale", "Robert Pattinson"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá populárna videohra od štúdia Riot Games, ktorá patrí medzi najhranejšie tímové hry žánru MOBA?",
                a: ["Dota 2", "League of Legends", "Overwatch", "Valorant"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý spevák bol frontmanom skupiny The Doors a naspieval hity ako Light My Fire a Riders on the Storm?",
                a: ["Robert Plant", "Jim Morrison", "Mick Jagger", "Roger Daltrey"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávny americký hudobný film z roku 1987 odohrávajúci sa v letnom rezorte Kellerman's, kde zaznela pieseň (I've Had) The Time of My Life?",
                a: ["Pomáda", "Hriešny tanec", "Flashdance", "Mamma Mia!"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý slovenský herec stvárnil hlavnú úlohu v kriminálnom seriáli Za sklom po boku Tomáša Maštalíra?",
                a: ["Alexander Bárta", "Ján Koleník", "Milan Ondrík", "Richard Stanke"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá fiktívna kontinentálna oblasť v seriáli Zaklínač, v ktorej žije Geralt z Rivie?",
                a: ["Stredozem", "Kontinent", "Západozemie", "Tamriel"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá speváčka naspievala titulnú pieseň No Time to Die k rovnomennej bondovke z roku 2021 a získala za ňu Oscara?",
                a: ["Adele", "Billie Eilish", "Dua Lipa", "Lana Del Rey"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávna hra s farebnými kartami, v ktorej hráči musia zakričať názov hry, keď im zostane v ruke posledná karta?",
                a: ["Poker", "UNO", "Bang!", "Žolík"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý režisér natočil sci-fi film Interstellar (2014) o cestovaní červou dierou pri hľadaní nového domova pre ľudstvo?",
                a: ["Denis Villeneuve", "Christopher Nolan", "Ridley Scott", "Alfonso Cuarón"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá hlavný záporák v komiksovom filme Avengers: Nekonečná vojna a Endgame, ktorý zbiera Kamene nekonečna?",
                a: ["Ultron", "Thanos", "Loki", "Kang"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorá slovenská popová kapela má za speváka Mária „Kulyho“ Kollára a preslávila hity ako To nie je možné či Lavíny?",
                a: ["No Name", "Desmod", "Gladiator", "Peha"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ako sa volá slávny americký seriál o skupine preživších po zombie apokalypse, v ktorom bol hlavným hrdinom šerif Rick Grimes?",
                a: ["The Last of Us", "Walking Dead (Živí mŕtvi)", "Z Nation", "Fear the Walking Dead"],
                k: 1
            },
            {
                c: "Zábava",
                p: 2,
                q: "Ktorý film štúdia Disney/Pixar z roku 2017 sa inšpiroval mexickým sviatkom Dňa mŕtvych a rozpráva o chlapcovi Miguelovi, ktorý túži byť hudobníkom?",
                a: ["Encanto", "Coco", "Duša", "Luca"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý film režiséra Alfreda Hitchcocka z roku 1960 obsahuje slávnu sprchovú scénu s hudbou Bernarda Herrmanna?",
                a: ["Vtáci", "Psycho", "Vertigo", "Sever-severozápad"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá prvá komerčne úspešná domáca herná konzola z roku 1972, ktorú navrhol Ralph Baer?",
                a: ["Atari 2600", "Magnavox Odyssey", "Nintendo Entertainment System", "ColecoVision"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý herec stvárnil postavu deda Komárka vo filme Na samotě u lesa (1976)?",
                a: ["Jozef Kroner", "Josef Kemr", "Marián Labuda", "Július Satinský"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá kultový album skupiny The Beatles z roku 1967, na ktorého obale je koláž desiatok slávnych osobností?",
                a: ["Abbey Road", "Sgt. Pepper's Lonely Hearts Club Band", "Revolver", "Rubber Soul"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý režisér natočil trilógiu Pán prsteňov na Novom Zélande?",
                a: ["Guillermo del Toro", "Peter Jackson", "Sam Raimi", "Tim Burton"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá slávna stolová hra z roku 2000 od autora Klaus-Jürgena Wredeho, v ktorej hráči prikladajú kartičky krajiny s cestami, mestami a kláštormi?",
                a: ["Osadníci z Katanu", "Carcassonne", "Ticket to Ride", "7 divov sveta"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý americký skladateľ zložil slávnu hudbu k filmom Čeľuste, Hviezdne vojny, Indiana Jones a Jurský park?",
                a: ["Hans Zimmer", "John Williams", "Danny Elfman", "James Horner"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá kultový japonský animovaný film režiséra Hajaa Mijazakiho z roku 2001, ktorý získal Oscara za najlepší animovaný film?",
                a: ["Môj sused Totoro", "Cesta do fantázie", "Princezná Mononoke", "Zámok v oblakoch"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slovenský hudobník a spevák bol lídrom skupiny Banket a preslávil hity ako Po schodoch či Salama-Alejkum?",
                a: ["Robo Grigorov", "Richard Müller", "Pavol Habera", "Miro Žbirka"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá fiktívne mestečko v štáte Washington, v ktorom agent FBI Dale Cooper vyšetruje vraždu Laury Palmerovej v kultovom seriáli Davida Lyncha?",
                a: ["Hawkins", "Twin Peaks", "Fargo", "Bates Motel"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý herec získal Oscara za hlavnú úlohu Hannibala Lectera vo filme Mlčanie jahniat (1991), hoci sa na plátne objavil len približne 16 minút?",
                a: ["Gary Oldman", "Anthony Hopkins", "Kevin Spacey", "Jeremy Irons"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá videohra od štúdia CD Projekt Red z roku 2015 s podtitulom Divoký hon (Wild Hunt), ktorá získala stovky ocenení Hra roka?",
                a: ["Cyberpunk 2077", "Zaklínač 3 (The Witcher 3)", "Skyrim", "Dragon Age: Inquisition"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý francúzsky režisér natočil romantickú komédiu Amélia z Montmartru (2001) s Audrey Tautouovou v hlavnej úlohe?",
                a: ["Luc Besson", "Jean-Pierre Jeunet", "François Truffaut", "Michel Gondry"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ako sa volá prestížna britská hudobná cena, ktorá je britským ekvivalentom amerických cien Grammy?",
                a: ["Mercury Prize", "BRIT Awards", "Ivor Novello Awards", "MOBO Awards"],
                k: 1
            },
            {
                c: "Zábava",
                p: 3,
                q: "Ktorý slovenský spevák bol prvým československým interpretom, ktorý získal ocenenie Zlatý slávik (v roku 1982)?",
                a: ["Jožo Ráž", "Miroslav Žbirka", "Pavol Hammel", "Peter Nagy"],
                k: 1
            },










    /* ⬆⬆⬆  KONIEC OTÁZOK – pod túto čiaru už nič nevkladaj  ⬆⬆⬆ */
];
