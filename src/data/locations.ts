import type { LocationDef } from '../types/game';

export const LOCATIONS: LocationDef[] = [
  {
    id: 1,
    title: {
      uk: 'Сімейна вітальня',
      sk: 'Rodinná obývačka',
    },
    subtitle: {
      uk: 'Ранкові збори та ігровий квест',
      sk: 'Ranné prípravy a hľadací quest',
    },
    featuredCharacter: 'sasha',
    miniStory: {
      uk: 'Сонячний суботній ранок почався з довгоочікуваної новини: уся родина вирушає на Велике свято та пікнік на Святковій галявині! Та варто було мамі Лізі відвернутися, як маленький Міша влаштував у вітальні справжню «піратську бурю» з іграшок і дрібничок. Тато Саша у своєму улюбленому оливковому худі ще допроходить рівень за яскравим комп’ютером, а Міла бере до рук золоту лупу — час навести лад і знайти всі заховані речі!',
      sk: 'Slnečné sobotné ráno sa začalo úžasnou správou: celá rodina ide na Veľkú oslavu a piknik na Slávnostnú lúku! No len čo sa mama Liza otočila, malý Miško urobil v obývačke ozajstnú „pirátsku búrku“ z hračiek a drobností. Ocko Saša vo svojej obľúbenej olivovej mikine ešte dohráva úroveň za svietiacim počítačom a Mila berie do rúk zlatú lupu — je čas nájsť všetky ukryté veci!',
    },
    dialogues: [
      {
        speaker: 'liza',
        text: {
          uk: 'Доброго ранку! Сьогодні наше Велике сімейне свято та пікнік! Тільки подивись, який безлад влаштував Міша…',
          sk: 'Dobré ráno! Dnes je naša Veľká rodinná oslava a piknik! Pozri sa však, aký neporiadok narobil Miško…',
        },
      },
      {
        speaker: 'misha',
        text: {
          uk: 'Хі-хі! Піратський скарб! Ту-ту!',
          sk: 'Hi-hi! Pirátsky poklad! Tu-tú!',
        },
      },
      {
        speaker: 'sasha',
        text: {
          uk: 'Я зараз допройду рівень на комп’ютері й піду заводити машину! Міло, допоможеш мамі прибрати?',
          sk: 'Len dokončím úroveň na počítači a pôjdem naštartovať auto! Mila, pomôžeš mame upratať?',
        },
      },
      {
        speaker: 'mila',
        text: {
          uk: 'Звісно! Моя лупа вже готова — знайду всі речі за пару хвилин!',
          sk: 'Samozrejme! Moja lupa je pripravená — nájdem všetko za pár minút!',
        },
      },
    ],
    outro: {
      uk: 'Мама Ліза: «Яка чистота, Міло! Тепер зазирни на кухню — допоможеш зібрати смаколики для пікніка!»',
      sk: 'Mama Liza: „Aká čistota, Mila! Teraz poď do kuchyne — pomôžeš mi zbaliť maškrty na piknik!“',
    },
    ambient: 'dust',
    cardAccent: 'from-amber-900/80 via-stone-900/75 to-amber-950/90',
  },
  {
    id: 2,
    title: {
      uk: 'Затишна кухня',
      sk: 'Útulná kuchyňa',
    },
    subtitle: {
      uk: 'Аромат чаю та домашніх смаколиків',
      sk: 'Vôňa čaju a domácich dobrôt',
    },
    featuredCharacter: 'liza',
    miniStory: {
      uk: 'На кухні вже щосили кипить чайник, а кімнатою розливається теплий аромат кориці, свіжої випічки та стиглих яблук. Мама Ліза збирає великий кошик для пікніка, але у передсвятковій метушні потрібні баночки, прибори й ласощі розбіглися по всіх поличках. Допоможи Мілі уважно оглянути кожну шафку та стільницю, щоб нічого не забути вдома!',
      sk: 'V kuchyni už vrie kanvica a po stole sa šíri teplá vôňa škorice, čerstvého pečiva a zrelých jabĺk. Mama Liza balí veľký piknikový košík, ale v predsviatočnom zhone sa poháriky, náčinie aj maškrty roztratili po všetkých policiach. Pomôž Mile pozorne prezrieť každú skrinku a linku, aby nič nezostalo doma!',
    },
    dialogues: [
      {
        speaker: 'liza',
        text: {
          uk: 'Чайник уже кипить! Я готую бутерброди та печиво на пікнік. Міло, знайдеш потрібні речі на кухні?',
          sk: 'Kanvica už vrie! Chystám chlebíčky a sušienky na piknik. Mila, nájdeš mi potrebné veci v kuchyni?',
        },
      },
      {
        speaker: 'mila',
        text: {
          uk: 'Із радістю, матусю! Мої очі-локатори вже працюють на повну!',
          sk: 'S radosťou, mami! Moje detektívne oči pracujú naplno!',
        },
      },
    ],
    outro: {
      uk: 'Мама Ліза: «Дякую, сонечко! Тепер зазирни в дитячу — Міша там точно сховав щось важливе!»',
      sk: 'Mama Liza: „Ďakujem, slniečko! Teraz nakukni do detskej izby — Miško tam určite niečo dôležité schoval!“',
    },
    ambient: 'steam',
    cardAccent: 'from-orange-900/80 via-stone-900/75 to-amber-950/90',
  },
  {
    id: 3,
    title: {
      uk: 'Дитяча кімната',
      sk: 'Detská izba',
    },
    subtitle: {
      uk: 'Схованки іграшок і секретів Міші',
      sk: 'Tajné skrýše Miškových hračiek',
    },
    featuredCharacter: 'misha',
    miniStory: {
      uk: 'У дитячій кімнаті панує справжнє диво: яскраві кубики, залізниця, плюшеві звірята та книжки з казками. Але перед поїздкою зникли улюблена шпилька Міли та дорожні іграшки Міші, без яких малюк нізащо не погодиться сісти в автокрісло. Міша хитро усміхається й підморгує — доведеться проявити справжню детективну кмітливість!',
      sk: 'V detskej izbe vládne pravé čaro: pestré kocky, vláčiková dráha, plyšové zvieratká a rozprávkové knižky. Pred výletom však zmizla Milina obľúbená sponka aj Miškove hračky na cestu, bez ktorých si malý za nič nesadne do autosedačky. Miško sa šibalsky usmieva a žmurká — bude treba skutočný detektívny postreh!',
    },
    dialogues: [
      {
        speaker: 'mila',
        text: {
          uk: 'Мішо, куди ти сховав мою улюблену шпильку та іграшки в дорогу?',
          sk: 'Miško, kam si schoval moju obľúbenú sponku a hračky na cestu?',
        },
      },
      {
        speaker: 'misha',
        text: {
          uk: 'Секрет! Шукай-шукай, Міло!',
          sk: 'Tajomstvo! Hľadaj, hľadaj, Mila!',
        },
      },
    ],
    outro: {
      uk: 'Міла: «Усе знайшла! Тато каже, бінокль і літній капелюшок залишилися на балконі — біжу туди!»',
      sk: 'Mila: „Všetko som našla! Ocko hovorí, že ďalekohľad a letný klobúk zostali na balkóne — bežím tam!“',
    },
    ambient: 'dust',
    cardAccent: 'from-rose-900/75 via-stone-900/75 to-amber-950/90',
  },
  {
    id: 4,
    title: {
      uk: 'Сонячний балкон',
      sk: 'Slnečný balkón',
    },
    subtitle: {
      uk: 'Квітучий оазис під теплим вітерцем',
      sk: 'Kvitnúca oáza v teplom vánku',
    },
    featuredCharacter: 'mila',
    miniStory: {
      uk: 'Затишний балкон потопає в герані, соняшниках і виткій зелені, за якими з любов’ю доглядає мама Ліза. Легкий ранковий вітерець колише плетені кашпо, а сонячні промені заливають столик із лійками та садовими дрібничками. Серед яскравих пелюсток і подушок загубилися татів бінокль, сонячні окуляри та капелюшок для пікніка — час відшукати їх усі!',
      sk: 'Útulný balkón sa topí v muškátoch, slnečniciach a popínavej zeleni, o ktorú sa s láskou stará mama Liza. Ľahký ranný vánok pohojdáva prútené kvetináče a slnečné lúče zalievajú stolík s krhlami a záhradnými drobnosťami. Medzi farebnými lupeňmi a vankúšmi sa zatúlali ockov ďalekohľad, slnečné okuliare aj klobúk na piknik — poďme ich všetky nájsť!',
    },
    dialogues: [
      {
        speaker: 'sasha',
        text: {
          uk: 'Міло, глянь на балконі серед квітів — там сушилися капелюшок і наш бінокль!',
          sk: 'Mila, pozri sa na balkón medzi kvety — tam sa sušil klobúk a náš ďalekohľad!',
        },
      },
      {
        speaker: 'mila',
        text: {
          uk: 'Який теплий вітерець! І метелик прилетів! Зараз усе зберу!',
          sk: 'Aký teplý vánok! Aj motýlik priletel! Hneď všetko pozbieram!',
        },
      },
    ],
    outro: {
      uk: 'Міла: «Чудово, усе зі мною! Родина вже чекає в передпокої — час взуватися й виходити!»',
      sk: 'Mila: „Skvelé, všetko mám pri sebe! Rodinka už čaká v predsieni — je čas obuť sa a vyraziť!“',
    },
    ambient: 'breeze',
    cardAccent: 'from-emerald-900/80 via-stone-900/75 to-amber-950/90',
  },
  {
    id: 5,
    title: {
      uk: 'Сімейний передпокій',
      sk: 'Rodinná predsieň',
    },
    subtitle: {
      uk: 'Останні хвилини перед виходом',
      sk: 'Posledné minúty pred odchodom',
    },
    featuredCharacter: 'sasha',
    miniStory: {
      uk: 'У передпокої пахне свіжістю та передчуттям подорожі: на вішалці висять легкі куртки, у великому дзеркалі відбивається ранкове світло, а на полицях стоять десятки пар взуття й дорожніх сумок. В останню мить з’ясовується, що зникли ключі від машини, парасолька про всяк випадок та улюблений чобіток Міші. Допоможи Мілі обшукати кожен куточок передпокою, щоб родина не спізнилася!',
      sk: 'V predsieni vonia sviežosť a radosť z výletu: na vešiaku visia ľahké bundy, vo veľkom zrkadle sa odráža ranné svetlo a na policiach stoja páry topánok a cestovné tašky. V poslednej chvíli sa ukáže, že zmizli kľúče od auta, dáždnik pre každý prípad aj Miškova obľúbená čižmička. Pomôž Mile prezrieť každý kút predsiene, aby rodina nemeškala!',
    },
    dialogues: [
      {
        speaker: 'sasha',
        text: {
          uk: 'Усі готові, але куди поділися ключі від машини, парасолька та другий чобіток Міші?',
          sk: 'Všetci sme pripravení, ale kam sa podeli kľúče od auta, dáždnik a Miškova druhá čižmička?',
        },
      },
      {
        speaker: 'mila',
        text: {
          uk: 'Я знаю всі схованки в передпокої — дай мені пару хвилин, тату!',
          sk: 'Poznám všetky skrýše v predsieni — daj mi pár minút, oci!',
        },
      },
    ],
    outro: {
      uk: 'Тато Саша: «Ключі знайшлися! Виходимо у двір! Ой, тримайте Мішу — він уже біжить до пісочниці!»',
      sk: 'Ocko Saša: „Kľúče sa našli! Ideme na dvor! Jéj, chyťte Miška — už beží k pieskovisku!“',
    },
    ambient: 'dust',
    cardAccent: 'from-stone-800/85 via-stone-900/80 to-amber-950/90',
  },
  {
    id: 6,
    title: {
      uk: 'Двір і дитячий майданчик',
      sk: 'Dvor a detské ihrisko',
    },
    subtitle: {
      uk: 'Сонячний переполох біля пісочниці',
      sk: 'Slnečný rozruch pri pieskovisku',
    },
    featuredCharacter: 'misha',
    miniStory: {
      uk: 'У дворі лунає пташиний хор, крутиться різнокольоровий вітрячок, а під тінистим кленом ваблять гойдалки й дерев’яна гірка. Щойно вибігши на вулицю, Міша перечепився через свій відкритий рюкзачок — і всі іграшки, пасочки та дрібнички розлетілися по всьому майданчику! Поки тато Саша відкриває гараж, Міла й мама Ліза влаштовують швидку рятувальну операцію.',
      sk: 'Na dvore spieva vtáčí zbor, krúti sa farebný veterník a pod tienistým javorom lákajú hojdačky aj drevená šmýkačka. Len čo Miško vybehol von, zakopol o svoj otvorený batôžtek — a všetky hračky, formičky aj drobnosti sa rozleteli po celom ihrisku! Kým ocko Saša otvára garáž, Mila s mamou Lizou rozbiehajú rýchlu záchrannú akciu.',
    },
    dialogues: [
      {
        speaker: 'misha',
        text: {
          uk: 'Гойдалки! Пісок! Вжух!',
          sk: 'Hojdačky! Piesok! Fíha!',
        },
      },
      {
        speaker: 'liza',
        text: {
          uk: 'Із рюкзачка Міші висипалися іграшки просто на майданчик! Міло, збереш їх, поки тато відкриває гараж?',
          sk: 'Z Miškovho batôžka sa vysypali hračky priamo na ihrisko! Mila, pozbieraš ich, kým ocko otvorí garáž?',
        },
      },
    ],
    outro: {
      uk: 'Міла: «Готово, жодної іграшки не загубили! Біжімо до тата в гараж — допоможемо завантажити багажник!»',
      sk: 'Mila: „Hotovo, ani jedna hračka sa nestratila! Bežme za ockom do garáže — pomôžeme naložiť kufor!“',
    },
    ambient: 'breeze',
    cardAccent: 'from-lime-900/80 via-stone-900/75 to-emerald-950/90',
  },
  {
    id: 7,
    title: {
      uk: 'Сімейний гараж',
      sk: 'Rodinná garáž',
    },
    subtitle: {
      uk: 'Майстерня тата Саші та збори в дорогу',
      sk: 'Dielňa ocka Sašu a prípravy na cestu',
    },
    featuredCharacter: 'sasha',
    miniStory: {
      uk: 'Сімейний гараж тата Саші — справжня скарбниця: на стелажах рівними рядами стоять банки з фарбою, велосипедні шоломи, рибальські снасті, туристичний термос і ціла стіна інструментів. Сімейний автомобіль уже блищить і готовий рушати в путь, залишилося лише знайти необхідні речі для поїздки на природу. Озбройся лупою й допоможи татові відшукати все на його верстаку та полицях!',
      sk: 'Rodinná garáž ocka Sašu je ozajstná pokladnica: na regáloch stoja v radoch plechovky s farbou, cyklistické prilby, rybárske potreby, turistická termoska a celá stena náradia. Rodinné auto sa už leskne a je pripravené vyraziť, stačí len nájsť potrebné veci na výlet do prírody. Vezmi lupu a pomôž ockovi všetko nájsť na pracovnom stole a policiach!',
    },
    dialogues: [
      {
        speaker: 'sasha',
        text: {
          uk: 'Машина готова, залишилося знайти термос і потрібні інструменти про запас! Допоможеш татові, Міло?',
          sk: 'Auto je pripravené, zostáva nájsť termosku a potrebné náradie do zásoby! Pomôžeš ockovi, Mila?',
        },
      },
      {
        speaker: 'mila',
        text: {
          uk: 'Звісно, тату! Зараз усе знайду на твоїх поличках!',
          sk: 'Jasné, oci! Hneď všetko nájdem na tvojich poličkách!',
        },
      },
    ],
    outro: {
      uk: 'Тато Саша: «Чудово! Виїжджаємо в місто — спершу заїдемо до квіткової крамниці по букет для мами!»',
      sk: 'Ocko Saša: „Výborne! Vyrážame do mesta — najprv sa zastavíme v kvetinárstve po kyticu pre mamu!“',
    },
    ambient: 'dust',
    cardAccent: 'from-slate-800/85 via-stone-900/80 to-zinc-950/90',
  },
  {
    id: 8,
    title: {
      uk: 'Квіткова крамниця',
      sk: 'Kvetinárstvo',
    },
    subtitle: {
      uk: 'Море бутонів, стрічок і ароматів',
      sk: 'More púčikov, stužiek a vôní',
    },
    featuredCharacter: 'liza',
    miniStory: {
      uk: 'Перша зупинка в місті — затишна кутова квіткова крамниця, де повітря просякнуте ароматом троянд, лаванди й евкаліпта. Дерев’яні вітрини заставлені глиняними горщиками, плетеними кошиками, шовковими стрічками та садовими ножицями. Мама Ліза обирає найкрасивіший букет на святковий стіл, а Міла вирушає шукати заховані серед квітів скарби!',
      sk: 'Prvou zastávkou v meste je útulné rohové kvetinárstvo, kde vzduch vonia ružami, levanduľou a eukalyptom. Drevené pulty sú plné hlinených kvetináčov, prútených košíkov, hodvábnych stúh a záhradných nožníc. Mama Liza vyberá tú najkrajšiu kyticu na slávnostný stôl a Mila sa púšťa do hľadania pokladov ukrytých medzi kvetmi!',
    },
    dialogues: [
      {
        speaker: 'liza',
        text: {
          uk: 'Який чудовий аромат! Хочу взяти яскравий букет на святковий стіл. Міло, допоможеш відшукати потрібні дрібнички серед квітів?',
          sk: 'Aká úžasná vôňa! Chcem vziať pestrú kyticu na slávnostný stôl. Mila, pomôžeš mi nájsť potrebné drobnosti medzi kvetmi?',
        },
      },
      {
        speaker: 'mila',
        text: {
          uk: 'Ой, тут навіть весела бджілка літає! Починаю пошук!',
          sk: 'Jéj, veď tu lieta aj veselá včielka! Začínam hľadať!',
        },
      },
    ],
    outro: {
      uk: 'Мама Ліза: «Букет просто казковий! А поруч пахне свіжою випічкою — зазирнемо до пекарні по торт!»',
      sk: 'Mama Liza: „Kytica je priam rozprávková! A hneď vedľa vonia čerstvé pečivo — zájdime do pekárne po tortu!“',
    },
    ambient: 'breeze',
    cardAccent: 'from-pink-900/75 via-stone-900/75 to-emerald-950/90',
  },
  {
    id: 9,
    title: {
      uk: 'Солодка пекарня',
      sk: 'Sladká pekáreň',
    },
    subtitle: {
      uk: 'Круасани, ягоди та святковий торт',
      sk: 'Croissanty, ovocie a slávnostná torta',
    },
    featuredCharacter: 'mila',
    miniStory: {
      uk: 'Дзвін дзвіночка над дверима зустрічає родину хмаркою ванілі, теплих круасанів і свіжозвареного какао. Скляні вітрини вгинаються від ягідних тартів, розписних пряників і цукрових кексів, а на найпочеснішому місці красується сімейний торт. Поки пекар дбайливо пакує частування, Міла допомагає знайти свічки, формочки та солодкі прикраси серед затишного безладу пекарні!',
      sk: 'Cinknutie zvončeka nad dverami víta rodinku obláčikom vanilky, teplých croissantov a čerstvého kakaa. Sklenené vitríny sú plné ovocných koláčikov, zdobených medovníkov a sladkých muffinov a na najčestnejšom mieste žiari rodinná torta. Kým pekár opatrne balí maškrtu, Mila pomáha nájsť sviečky, formičky a sladké ozdoby v útulnom ruchu pekárne!',
    },
    dialogues: [
      {
        speaker: 'mila',
        text: {
          uk: 'Ммм, як смачно пахне ваніллю й полуницею! Наш святковий торт уже майже готовий!',
          sk: 'Mmm, ako krásne to vonia vanilkou a jahodami! Naša slávnostná torta je už skoro hotová!',
        },
      },
      {
        speaker: 'liza',
        text: {
          uk: 'Допоможемо пекарю знайти свічку, ягоди й усе для прикрашання, поки він зав’язує стрічку!',
          sk: 'Pomôžme pekárovi nájsť sviečku, jahody a všetko na zdobenie, kým uviaže stužku!',
        },
      },
    ],
    outro: {
      uk: 'Міла: «Торт у коробочці! Тепер прогуляймося через міський парк до ставочка з качечками!»',
      sk: 'Mila: „Torta je v krabici! Teraz sa prejdime cez mestský park k rybníku s kačičkami!“',
    },
    ambient: 'steam',
    cardAccent: 'from-amber-800/80 via-rose-950/75 to-stone-950/90',
  },
  {
    id: 10,
    title: {
      uk: 'Парк біля ставочка',
      sk: 'Park pri rybníku',
    },
    subtitle: {
      uk: 'Качечки, місток і зниклий кораблик',
      sk: 'Kačičky, mostík a stratená loďka',
    },
    featuredCharacter: 'misha',
    miniStory: {
      uk: 'У старому міському парку золотиться листя плакучих верб, виблискує на сонці фонтан, а дзеркальною водою ставочка поважно плавають качечки. Міша запустив свій улюблений кораблик, але бешкетний порив вітру відніс його аж до латаття разом із кількома речами з лавочки. Час уважно обстежити берег, місток і тінисті алеї парку!',
      sk: 'V starom mestskom parku sa zlatí lístie smútočných vŕb, na slnku sa trbliece fontána a po zrkadlovej hladine rybníka sa dôstojne plavia kačičky. Miško pustil svoju obľúbenú loďku, no hravý závan vetra ju odfúkol až k leknám spolu s niekoľkými drobnosťami z lavičky. Je čas pozorne prezrieť breh, mostík aj tienisté chodníky parku!',
    },
    dialogues: [
      {
        speaker: 'misha',
        text: {
          uk: 'Кря-кря! Кораблик поплив!',
          sk: 'Kač-kač! Loďka odplávala!',
        },
      },
      {
        speaker: 'mila',
        text: {
          uk: 'Не засмучуйся, Мішеньку! Зараз знайдемо і твій кораблик, і всі інші речі на березі!',
          sk: 'Nesmutni, Miško! Hneď nájdeme tvoju loďku aj všetky ostatné veci na brehu!',
        },
      },
    ],
    outro: {
      uk: 'Міла: «Ура, кораблик врятовано! Дивіться, за поворотом уже видніється млин мініферми — Міша точно зрадіє кроликам!»',
      sk: 'Mila: „Hurá, loďka je zachránená! Pozrite, za zákrutou už vidno mlyn minifarmy — Miško sa zajkom určite poteší!“',
    },
    ambient: 'breeze',
    cardAccent: 'from-teal-900/80 via-emerald-950/75 to-stone-950/90',
  },
  {
    id: 11,
    title: {
      uk: 'Затишна мініферма',
      sk: 'Útulná minifarma',
    },
    subtitle: {
      uk: 'Кролики, млин і тепле сіно',
      sk: 'Zajačiky, mlyn a voňavé seno',
    },
    featuredCharacter: 'sasha',
    miniStory: {
      uk: 'На сонячному передмісті крутяться дерев’яні лопаті старого млина, а біля червоної комори бавляться пухнасті кролики й кудкудачуть курочки. У повітрі витає запах свіжого сіна, стиглої моркви та домашнього сиру. Тато Саша пропонує ненадовго зупинитися, щоб погодувати звірят і розшукати всі фермерські скарби, заховані навколо комори й городу!',
      sk: 'Na slnečnom predmestí sa krútia drevené lopatky starého mlyna a pri červenej stodole poskakujú huňaté zajačiky a kotkodákajú sliepočky. Vo vzduchu vonia čerstvé seno, zrelá mrkva a domáci syr. Ocko Saša navrhuje na chvíľu sa zastaviť, nakŕmiť zvieratká a nájsť všetky farmárske poklady ukryté okolo stodoly a záhradky!',
    },
    dialogues: [
      {
        speaker: 'sasha',
        text: {
          uk: 'Заїхали на хвилинку погодувати кроликів! Міло, допоможеш знайти морквинку, частування й фермерські штучки біля комори?',
          sk: 'Zastavili sme sa na chvíľku nakŕmiť zajačiky! Mila, pomôžeš nájsť mrkvu, maškrty a farmárske veci pri stodole?',
        },
      },
      {
        speaker: 'mila',
        text: {
          uk: 'Ого, як здорово крутиться млин! Зараз усе знайду для звірят!',
          sk: 'Páni, ako parádne sa krúti mlyn! Hneď všetko pre zvieratká nájdem!',
        },
      },
    ],
    outro: {
      uk: 'Тато Саша: «Кролики в захваті! Перед набережною зазирнемо до книгарні — візьмемо казку для Міші та карту до галявини!»',
      sk: 'Ocko Saša: „Zajačiky sú nadšené! Pred nábrežím nazrieme do kníhkupectva — vezmeme rozprávku pre Miška a mapu na lúku!“',
    },
    ambient: 'breeze',
    cardAccent: 'from-amber-900/80 via-red-950/70 to-stone-950/90',
  },
  {
    id: 12,
    title: {
      uk: 'Книгарня див',
      sk: 'Kníhkupectvo zázrakov',
    },
    subtitle: {
      uk: 'Старовинні полиці, глобус і рудий кіт',
      sk: 'Starožitné police, glóbus a ryšavý kocúr',
    },
    featuredCharacter: 'mila',
    miniStory: {
      uk: 'У крихітній книгарні панує напівтемрява, зігріта бурштиновим світлом вітражних ламп. Високі дубові стелажі до стелі заставлені барвистими палітурками, старовинними глобусами, компасами та сувоями карт, а на теплій полиці солодко дрімає рудий кіт. Тут зберігається старовинна карта короткої стежки до Святкової галявини — допоможи Мілі й мамі Лізі відшукати її разом з іншими дивовижними речами!',
      sk: 'V maličkom kníhkupectve vládne príjemné prítmie zohriate jantárovým svetlom vitrážových lámp. Vysoké dubové regály až po strop sú plné farebných kníh, starých glóbusov, kompasov a zvitkov máp a na teplej polici sladko drieme ryšavý kocúr. Práve tu sa skrýva starodávna mapa krátkej cestičky na Slávnostnú lúku — pomôž Mile a mame Lize nájsť ju spolu s ďalšími čarovnými drobnosťami!',
    },
    dialogues: [
      {
        speaker: 'mila',
        text: {
          uk: 'Ух ти, яка чарівна книгарня! Тут і старовинний глобус, і сплячий рудий котик!',
          sk: 'Vau, aké čarovné kníhkupectvo! Je tu starý glóbus aj spiaci ryšavý kocúrik!',
        },
      },
      {
        speaker: 'liza',
        text: {
          uk: 'Знайдімо карту-сувій до Святкової галявини, компас і всі чарівні дрібнички на полицях!',
          sk: 'Poďme nájsť mapový zvitok na Slávnostnú lúku, kompas a všetky čarovné drobnosti na policiach!',
        },
      },
    ],
    outro: {
      uk: 'Міла: «Карта в нас! По ній видно, що шлях до галявини веде через сонячну набережну біля старого маяка!»',
      sk: 'Mila: „Mapu máme! Podľa nej vedie cesta na lúku cez slnečné nábrežie pri starom majáku!“',
    },
    ambient: 'dust',
    cardAccent: 'from-amber-950/90 via-stone-900/80 to-yellow-950/90',
  },
  {
    id: 13,
    title: {
      uk: 'Набережна біля маяка',
      sk: 'Nábrežie pri majáku',
    },
    subtitle: {
      uk: 'Морський бриз, мушлі та вітрильники',
      sk: 'Morský vánok, mušle a plachetnice',
    },
    featuredCharacter: 'liza',
    miniStory: {
      uk: 'Дерев’яний причал веде просто до смугастого маяка, повз який бірюзовою бухтою ковзають білі вітрильники. Кричать чайки, пахне солоним бризом, а вздовж канатів і рибальських сіток розкидані перламутрові мушлі та морські зірки. Тато Саша мріє зробити сімейне фото на згадку, але фотоапарат і морські сувеніри спершу треба розшукати на жвавій набережній!',
      sk: 'Drevené mólo vedie priamo k pruhovanému majáku, popri ktorom sa po tyrkysovej zátoke plavia biele plachetnice. Kričia čajky, vonia slaný vánok a popri lanách a rybárskych sieťach ležia perleťové mušle a morské hviezdice. Ocko Saša chce urobiť rodinnú fotku na pamiatku, ale fotoaparát a morské suveníry treba najskôr nájsť na rušnom nábreží!',
    },
    dialogues: [
      {
        speaker: 'sasha',
        text: {
          uk: 'Який морський бриз! Хочу сфотографувати вас на тлі маяка — але куди поділися фотоапарат і бінокль?',
          sk: 'Aký morský vánok! Chcem vás odfotiť pri majáku — ale kam sa podeli fotoaparát a ďalekohľad?',
        },
      },
      {
        speaker: 'mila',
        text: {
          uk: 'А я ще хочу зібрати гарні мушлі та морську зірочку на згадку!',
          sk: 'A ja chcem ešte nazbierať krásne mušle a morskú hviezdicu na pamiatku!',
        },
      },
    ],
    outro: {
      uk: 'Тато Саша: «Чудовий знімок! Попереду вже засвітилося колесо огляду — завітаймо на веселий вечірній ярмарок!»',
      sk: 'Ocko Saša: „Skvelá fotka! Vpredu sa už rozsvietilo ruské koleso — zájdime na veselý večerný jarmok!“',
    },
    ambient: 'sea',
    cardAccent: 'from-sky-900/80 via-slate-900/80 to-cyan-950/90',
  },
  {
    id: 14,
    title: {
      uk: 'Веселий ярмарок',
      sk: 'Veselý jarmok',
    },
    subtitle: {
      uk: 'Вогні каруселей і конкурс «Пильне око»',
      sk: 'Svetlá kolotočov a súťaž „Bystré oko“',
    },
    featuredCharacter: 'mila',
    miniStory: {
      uk: 'Над містом опускаються теплі оксамитові сутінки, і старовинний ярмарок спалахує тисячами золотих гірлянд. У повітрі лине аромат солодкого попкорну й карамельних яблук, повільно обертається величезне колесо огляду, а в смугастих наметах чекають призи. Якщо Міла переможе в конкурсі «Пильне око» й відшукає всі заховані предмети, Міша отримає в подарунок величезного плюшевого ведмедика!',
      sk: 'Nad mestom sa znáša teplý zamatový súmrak a starodávny jarmok sa rozžiari tisíckami zlatých svetielok. Vo vzduchu vonia sladký pukancový karamel a jablká v poleve, pomaly sa krúti veľké ruské koleso a v pruhovaných stánkoch čakajú ceny. Ak Mila vyhrá súťaž „Bystré oko“ a nájde všetky ukryté predmety, Miško dostane obrovského plyšového medvedíka!',
    },
    dialogues: [
      {
        speaker: 'mila',
        text: {
          uk: 'Ура, ярмарок! Якщо я виграю в конкурсі «Пильне око», то отримаю для Міші великого плюшевого ведмедика!',
          sk: 'Hurá, jarmok! Ak vyhrám v súťaži „Bystré oko“, získam pre Miška veľkého plyšového medvedíka!',
        },
      },
      {
        speaker: 'misha',
        text: {
          uk: 'Ведмедика! Ура-ура!',
          sk: 'Medvedíka! Hurá, hurá!',
        },
      },
    ],
    outro: {
      uk: 'Міла: «Є! Ми виграли приз для Міші! А он і вхід на нашу Святкову галявину — остання, найчарівніша зупинка!»',
      sk: 'Mila: „MÁME HO! Vyhrali sme cenu pre Miška! A tam je už vstup na našu Slávnostnú lúku — posledná, najčarovnejšia zastávka!“',
    },
    ambient: 'twinkle',
    cardAccent: 'from-indigo-950/85 via-amber-950/75 to-rose-950/90',
  },
  {
    id: 15,
    title: {
      uk: 'Святкова галявина',
      sk: 'Slávnostná lúka',
    },
    subtitle: {
      uk: 'Золотий захід сонця та Велике сімейне свято',
      sk: 'Zlatý západ slnka a Veľká rodinná oslava',
    },
    featuredCharacter: 'liza',
    miniStory: {
      uk: 'Ось вона — чарівна Святкова галявина в променях малиново-золотого заходу сонця! Між розлогими дубами натягнуті теплі гірлянди, у траві танцюють світлячки, а на великому картатому пледі вже розставлені частування, подарунки й сімейні світлини. Залишився фінальний пошук Міли: знайди останні святкові скарби, щоб запалити вогні й відсвяткувати найкращий сімейний день у році!',
      sk: 'Tu je — čarovná Slávnostná lúka v lúčoch malinovo-zlatého západu slnka! Medzi mohutnými dubmi žiaria teplé svetielka, v tráve tancujú svätojánske mušky a na veľkej károvanej deke už čakajú maškrty, darčeky a rodinné fotografie. Zostáva Milino finálne hľadanie: nájdi posledné slávnostné poklady, aby sa rozsvietili svetlá a mohol sa začať najkrajší rodinný deň v roku!',
    },
    dialogues: [
      {
        speaker: 'liza',
        text: {
          uk: 'Ми на місці! Як гарно горять вогники на нашій Святковій галявині!',
          sk: 'Sme tu! Ako krásne svietia svetielka na našej Slávnostnej lúke!',
        },
      },
      {
        speaker: 'sasha',
        text: {
          uk: 'Міло, залишилося розшукати останні святкові скарби — і можна починати наш найкращий сімейний вечір!',
          sk: 'Mila, zostáva nájsť posledné slávnostné poklady — a môžeme začať náš najkrajší rodinný večer!',
        },
      },
      {
        speaker: 'mila',
        text: {
          uk: 'Це була найкрутіша пригода у світі! Поїхали — фінальний пошук!',
          sk: 'Toto bolo najlepšie dobrodružstvo na svete! Poďme na to — finálne hľadanie!',
        },
      },
    ],
    outro: {
      uk: 'Уся родина разом: «УРА! Дякуємо, Міло — ти справжній майстер пошуку! Найкращий Сімейний день вдався на славу!»',
      sk: 'Celá rodina spolu: „HURÁ! Ďakujeme, Mila — si skutočná majsterka hľadania! Najlepší Rodinný deň sa vydaril na jednotku!“',
    },
    ambient: 'twinkle',
    cardAccent: 'from-amber-800/80 via-orange-950/75 to-indigo-950/90',
  },
];

export function getLocationById(id: number): LocationDef {
  return LOCATIONS.find((loc) => loc.id === id) ?? LOCATIONS[0];
}
