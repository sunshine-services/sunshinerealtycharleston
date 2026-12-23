/* Sunshine Realty — language toggle (EN/RU/UK/DE) and contact form. Shared by every page. */
(function () {
  // Old one-page links (/#contact etc.) now go to their own pages.
  var OLD = { '#services': '/services.html', '#search': '/home-search.html', '#contact': '/contact.html', '#hsf': '/home-search.html#hsf' };
  if ((location.pathname === '/' || location.pathname === '/index.html') && OLD[location.hash]) { location.replace(OLD[location.hash]); return; }
  // Google Apps Script web app that delivers the message, sends the auto-reply, copies Gmail and texts Matt.
  var FORM_URL = 'https://script.google.com/macros/s/AKfycbwZ7ucaD4Xn64LQfxrj3tuMoM6WNJD6VsVWIiXQ70zXOThKeSREfRyUdkcLeKzKsKgZ/exec';

  var RU = { fam0: "Также от Мэтта и Юлии", fam1: "Сертифицированные переводы · русский, украинский, немецкий, английский", fam2: "Наш кирпичный дом начала XX века в историческом районе Джорджтауна — для отдыха", gt1: "1020 Duke St · Джорджтаун, Южная Каролина", gt2: "Лицензированная краткосрочная аренда", gt3: "Джорджтаун, Южная Каролина", gt4: "Управляет", gn1: "Дом",
    // navigation and shared
    n1: 'Чем мы помогаем',
    tb1: 'Агентство недвижимости', tbc: 'Чарльстон,', hm: 'На главную', uc0: 'В разработке', uc1: 'Обучающие материалы по недвижимости', uc2: 'Скоро.',
    tb2: 'Южная Каролина',
    hl3: 'Покупка · Продажа · Новостройки',
    hl3b: 'Международные сделки',
    hj: 'совместно с',
    hct: 'Сертифицированные переводы',
    svm: 'Цифровая визитка Мэтта',
    svj: 'Цифровая визитка Юлии',
    svm2: 'Сохранить контакт Мэтта', dcm: 'Цифровая визитка Мэтта', fol: 'Мы в интернете:', n2: 'О нас', n3: 'Поиск по архивам', n4: 'Контакты', n5: 'Отдых в Джорджтауне', n6: 'Поиск домов',
    e1: 'Чем мы помогаем', e1p: 'Покупка и продажа, иностранные клиенты, инвестиции и исследование права собственности.', e2: 'Поиск домов', e2p: 'Личный портал поиска домов в MLS, который настроит Мэтт.', e3: 'О нас', e3p: 'Мэтт и Юлия: небольшая фирма — сознательно.', e4: 'Поиск по архивам', e4p: 'Сделки, планы участков, наследственные дела и история семьи.', e5: 'Отдых в Джорджтауне', e5p: 'Наш отреставрированный исторический дом в двух шагах от набережной.', e6: 'Контакты', e6p: 'Расскажите о ваших планах — Мэтт ответит лично.',
    call: 'Позвонить ', orcall: 'или звоните',
    fb: 'Мэтт Йингер, ответственный брокер', sis: 'Аффилированная компания:', eho: 'Равные возможности в жилищной сфере',
    // home page
    smile: 'Улыбайтесь чаще.',
    h1: 'Переезд — с радостью, <em>от первого разговора до подписания сделки.</em>',
    hp: 'Sunshine Realty помогает покупателям, продавцам и инвесторам по всему Большому Чарльстону, в том числе клиентам, переезжающим из-за рубежа.',
    hb: 'Напишите нам',
    v1: 'Независимое брокерское агентство.',
    v2: 'Никаких франшиз и передачи клиента из рук в руки. Брокер, с которым вы знакомитесь, сам ведёт вашу сделку.',
    s0: 'Четыре направления работы',
    s1t: 'Жилая недвижимость', s1h: 'Покупка и продажа',
    s1p: 'Покупка и продажа недвижимости по всему Большому Чарльстону, при личном участии брокера в каждой сделке.',
    s2t: 'Специалист CIPS', s2h: 'Иностранные клиенты',
    s2p: 'Как сертифицированный специалист по международной недвижимости (CIPS), Мэтт проводит покупателей и продавцов из-за рубежа через все этапы американской сделки. Мы работаем на английском, русском и немецком языках и читаем документы на украинском.',
    s3t: 'Практический опыт', s3h: 'Инвестиции и ремонт',
    s3p: 'С 2011 года Мэтт и Юлия ремонтируют собственные инвестиционные объекты в Чарльстоне, Джорджтауне и в районе озера Мэрион. Этот опыт помогает при оценке цены, подготовке дома к продаже и понимании того, что действительно нужно дому.',
    s4t: 'Окружные архивы', s4h: 'Исследование права собственности',
    s4p: 'Мы прослеживаем цепочку перехода права собственности по сделкам, планам участков, наследственным делам и наследникам, чтобы заранее выявить пробелы и старые проблемы — до того, как они остановят сделку.',
    s4l: 'Поиск документов и генеалогические исследования &rarr;',
    s4n: 'Исследование помогает вашей проверке объекта. Заключение о праве собственности и закрытие сделки проводит адвокат штата Южная Каролина.',
    a0: 'Небольшая фирма — сознательно',
    cap: 'Мэтт и Юлия', lrn: 'Обучение', mn: 'Мэтт Йингер', alt1: 'Мэтт и Юлия у магазина в районе Чарльстона',
    mr: 'Ответственный брокер · CIPS',
    m1: 'Мэтт работает риелтором (REALTOR®) с 2015 года и брокером в Южной Каролине с 2019 года, когда основал Sunshine Realty. Выпускник Университета штата Флорида, он много лет жил, учился и работал в Германии, Украине и России, в том числе в посольстве США в Москве (1999–2006), где получил награду Государственного департамента за заслуги (Meritorious Honor Award).',
    m2: 'Он имеет квалификацию сертифицированного специалиста по международной недвижимости (CIPS), а в 2025 году три месяца изучал рынки недвижимости в Азии, на Ближнем Востоке и в Европе. Говорит по-русски и по-немецки, читает по-украински.',
    m3: 'Для клиентов это брокер, который на собственном опыте знает, каково покупать, продавать и обустраиваться на новом месте.',
    jn: 'Юлия',
    jr: 'Офис-менеджер и помощник по закрытию сделок',
    j1: 'Приехав в Южную Каролину в 1997 году, Юлия занялась проектированием и строительством домов в Маунт-Плезант в качестве вице-президента местной строительной компании и создавала дома в Rivertowne Country Club и районе Tennyson в Park West. Сочетание лоукантри-стиля с решениями из её родной Европы часто задавало тон в районах, которые она помогала застраивать.',
    j2: 'С 2011 года они с Мэттом вместе ремонтируют собственные инвестиционные объекты, и здесь пригождаются её чувство дизайна, умение работать эффективно и экономно и талант к подготовке дома к показу. Сегодня она играет важную роль в Sunshine Realty и дарит клиентам фирмы много улыбок.',
    c0: 'Расскажите о ваших планах',
    c1: 'Напишите немного о том, что вы ищете, и Мэтт лично свяжется с вами.',
    dph: 'Телефон', dof: 'Офис', dsv: 'Работаем', dsv2: 'Большой Чарльстон', dlic: 'Лицензия', dlic2: 'Южная Каролина', dref: 'Направим к агенту', dref2: 'В любом штате США и за рубежом', gin: 'Заезд', gout: 'Выезд', ggu: 'Количество гостей',
    fn: 'Имя', fp: 'Телефон', fe: 'Эл. почта', ft: 'Меня интересует', fm: 'Сообщение', fs: 'Отправить',
    o1: 'Покупка дома', o2: 'Продажа дома', o3: 'Международная покупка или продажа', o4: 'Инвестиционный объект или ремонт',
    o5: 'Исследование права собственности', o6: 'Другое', o7: 'Отдых в нашем доме в Джорджтауне',
    h_e: 'Ищите дома вместе с нами', h_t: 'Ваш собственный поиск домов прямо из MLS',
    h_p: 'Мы откроем вам личный портал поиска, подключённый к нашей местной базе MLS, — те же актуальные данные, с которыми работают агенты.',
    h_1: 'Смотрите дома из поисков, которые Мэтт настроит под ваши районы и бюджет, с актуальными ценами и статусом',
    h_2: 'Сохраняйте понравившиеся дома и скрывайте неподходящие',
    h_3: 'Получайте письма, когда появляются новые подходящие объекты',
    h_4: 'Одним нажатием запросите показ или задайте Мэтту вопрос',
    h_q: 'Расскажите, где и что вы ищете. Мэтт лично откроет вам доступ и пришлёт приглашение.',
    h_b: 'Получить доступ к поиску', h_n: 'Бесплатно и без обязательств. Ваши данные остаются у нас.',
    h_q: 'Заполните те же данные, которые Мэтт вносит в MLS. Он лично откроет вам доступ и пришлёт приглашение.',
    hf0: 'Ваши данные', hfn: 'Имя', hfm: 'Отчество / второе имя', hfl: 'Фамилия',
    hfa1: 'Имя второго контакта (супруг(а), партнёр)', hfa2: 'Фамилия второго контакта', hfo: 'Организация (если покупаете на компанию)',
    hfe: 'Эл. почта', hfe2: 'Дополнительная эл. почта', hfcc: 'Код страны', hfmo: 'Мобильный (чтобы Мэтт мог вам написать)', hfho: 'Домашний телефон',
    hfaddr: 'Нынешний домашний адрес (по желанию)', hfad1: 'Адрес', hfad2: 'Адрес, строка 2', hfci: 'Город', hfst: 'Штат', hfzip: 'Индекс',
    hf1: 'Что вы ищете', hfpt: 'Тип недвижимости', hpt1: 'Дом (жилая)', hpt2: 'Многоквартирный дом', hpt3: 'Земля', hpt4: 'Аренда',
    hfsub: 'Вид дома', hfco: 'Округ (можно несколько)', hfco2: 'Другие округа Южной Каролины', hfcy: 'Город', hfzc: 'Индекс', hfsd: 'Посёлок (subdivision)',
    hfp1: 'Цена от ($)', hfp2: 'Цена до ($)', hfbd: 'Спален, не меньше', hfbf: 'Полных ванных, не меньше', hfbh: 'Гостевых санузлов, не меньше',
    hfsq: 'Площадь, кв. футов, не меньше', hfac: 'Участок, акров, не меньше', hfyb: 'Год постройки, от',
    hfwh: 'Когда планируете переезд?', hw1: 'В ближайшие 3 месяца', hw2: 'Через 3–6 месяцев', hw3: 'Через 6–12 месяцев', hw4: 'Пока просто смотрю',
    hfnt: 'Что ещё Мэтту стоит знать', hfag: 'Пожалуйста, добавьте меня в контакты и пришлите приглашение на портал поиска домов.',
    hfs: 'Запросить доступ к поиску',
    hs_missing: 'Пожалуйста, укажите имя, фамилию, эл. почту и мобильный телефон и отметьте согласие внизу.',
    hs_ok: 'Спасибо! Мэтт получил ваш запрос и скоро пришлёт приглашение.',
    // Duke St page
    d0: 'Отдых в Джорджтауне', d1: 'Исторический Джорджтаун',
    d2: 'Наш отреставрированный кирпичный дом начала XX века в историческом районе Джорджтауна (Южная Каролина) — для тех, кто хочет настоящего прибрежного Юга без толп.',
    d3: 'Забронировать на Airbnb', d4: 'Спросить нас',
    k1: 'до 9 гостей', k2: '5 спален', k3: '7 кроватей', k4: '2 ванные',
    d5: 'Пешком до всего',
    d6: 'От крыльца — несколько минут пешком до набережной Harborwalk с ресторанами, магазинами и историческими достопримечательностями. Джорджтаун, основанный в 1729 году, — третий по возрасту город Южной Каролины после Чарльстона и Бофорта.',
    d7: 'Дом',
    d8: 'Классический двухэтажный кирпичный дом с колоннами и большим передним крыльцом. Пять спален: внизу — спальня с кроватью king; наверху — две спальни с кроватью queen, одна с двумя кроватями queen и одна с двумя односпальными. Удобно для семей и компаний.',
    d9: 'Фотографии', d10: 'Мы — суперхозяева на Airbnb, и многие гости возвращаются к нам снова. Отзывы и свободные даты смотрите на Airbnb.',
    d11: 'Вопросы о проживании?', d12: 'Длительное проживание, группа, особые пожелания — напишите нам, и мы ответим лично.',
    g0: 'Переднее крыльцо',
    g1: 'Гостиная',
    g2: 'Спальня с кроватью king',
    g3: 'Спальня с кроватью queen',
    g4: 'Вторая спальня queen',
    g5: 'Две кровати queen',
    g6: 'Две односпальные кровати',
    g7: 'Вид с угла',
    g8: 'Двор',
    // form status
    st_missing: 'Пожалуйста, укажите имя, правильный адрес эл. почты и сообщение.',
    st_sending: 'Отправка…',
    st_ok: 'Спасибо! Мы получили ваше сообщение и скоро ответим. Копия подтверждения отправлена вам на почту.',
    st_err: 'К сожалению, сообщение не отправилось. Попробуйте ещё раз чуть позже.'
  };
  var UK = { fam0: "Також від Метта і Юлії", fam1: "Сертифіковані переклади · російська, українська, німецька, англійська", fam2: "Наш цегляний будинок початку XX століття в історичному районі Джорджтауна — для відпочинку", gt1: "1020 Duke St · Джорджтаун, Південна Кароліна", gt2: "Ліцензована короткострокова оренда", gt3: "Джорджтаун, Південна Кароліна", gt4: "Керує", gn1: "Будинок","tb1": "Агентство нерухомості", "tbc": "Чарлстон,", "hm": "На головну", "uc0": "У розробці", "uc1": "Навчальні матеріали з нерухомості", "uc2": "Незабаром.", "tb2": "Південна Кароліна", "n1": "Як ми допомагаємо", "n6": "Пошук будинків", "n3": "Пошук в архівах", "n5": "Житло в Джорджтауні", "n2": "Про нас", "n4": "Контакти", "hl3": "Купівля · Продаж · Новобудови", "hl3b": "Міжнародні угоди", "smile": "Усміхайтеся частіше.", "h1": "Переїзд — з радістю, <em>від першої розмови до підписання угоди.</em>", "hb": "Напишіть нам", "call": "Зателефонувати ", "hj": "спільно з", "hct": "Сертифіковані переклади", "cap": "Метт і Юлія", "v1": "Незалежне брокерське агентство.", "v2": "Жодних франшиз і передачі клієнта з рук у руки. Брокер, з яким ви знайомитеся, сам веде вашу угоду.", "a0": "Невелика фірма — свідомо", "mn": "Метт Їнґер", "mr": "Відповідальний брокер · CIPS", "m1": "Метт працює рієлтором (REALTOR®) з 2015 року і брокером у Південній Кароліні з 2019 року, коли заснував Sunshine Realty. Випускник Університету штату Флорида, він багато років жив, навчався і працював у Німеччині, Україні та Росії, зокрема в посольстві США в Москві (1999–2006), де отримав нагороду Державного департаменту за заслуги (Meritorious Honor Award).", "m2": "Він має кваліфікацію сертифікованого спеціаліста з міжнародної нерухомості (CIPS), а у 2025 році три місяці вивчав ринки нерухомості в Азії, на Близькому Сході та в Європі. Розмовляє російською та німецькою, читає українською.", "m3": "Для клієнтів це брокер, який з власного досвіду знає, як купувати, продавати й облаштовуватися на новому місці.", "svm": "Цифрова візитка Метта", "jn": "Юлія", "jr": "Офіс-менеджер і помічниця із закриття угод", "j1": "Приїхавши до Південної Кароліни у 1997 році, Юлія взялася за проєктування і будівництво будинків у Маунт-Плезант як віцепрезидентка місцевої будівельної компанії та створювала будинки в Rivertowne Country Club і районі Tennyson у Park West. Поєднання стилю Лоукантрі з рішеннями з її рідної Європи часто задавало тон у районах, які вона допомагала забудовувати.", "j2": "З 2011 року вони з Меттом разом ремонтують власні інвестиційні об’єкти, і тут стають у пригоді її чуття дизайну, уміння працювати ефективно й ощадливо та талант до підготовки будинку до показу. Сьогодні вона відіграє важливу роль у Sunshine Realty і дарує клієнтам фірми багато усмішок.", "svj": "Цифрова візитка Юлії", "fb": "Метт Їнґер, відповідальний брокер", "svm2": "Зберегти контакт Метта", "dcm": "Цифрова візитка Метта", "fol": "Ми в інтернеті:", "sis": "Афілійована компанія:", "lrn": "Навчання", "eho": "Рівні можливості у сфері житла", "alt1": "Метт і Юлія біля крамниці в районі Чарлстона", "c0": "Розкажіть про ваші плани", "c1": "Напишіть трохи про те, що ви шукаєте, і Метт особисто зв’яжеться з вами.", "dph": "Телефон", "dlic": "Ліцензія", "dlic2": "Південна Кароліна", "dsv": "Працюємо", "dsv2": "Великий Чарлстон", "dref": "Направимо до агента", "dref2": "У будь-якому штаті США та за кордоном", "fn": "Ім’я", "fp": "Телефон", "fe": "Ел. пошта", "ft": "Мене цікавить", "o1": "Купівля будинку", "o2": "Продаж будинку", "o3": "Міжнародна купівля чи продаж", "o4": "Інвестиційний об’єкт або ремонт", "o5": "Дослідження права власності", "o7": "Відпочинок у нашому будинку в Джорджтауні", "o6": "Інше", "fm": "Повідомлення", "fs": "Надіслати", "d0": "Відпочинок у Джорджтауні", "d1": "Історичний Джорджтаун", "d2": "Наш відреставрований цегляний будинок початку XX століття в історичному районі Джорджтауна (Південна Кароліна) — для тих, хто хоче справжнього прибережного Півдня без натовпів.", "k1": "до 9 гостей", "k2": "5 спалень", "k3": "7 ліжок", "k4": "2 ванні", "d3": "Забронювати на Airbnb", "d4": "Запитати нас", "d5": "Пішки до всього", "d6": "Від ґанку — кілька хвилин пішки до набережної Harborwalk з ресторанами, крамницями та історичними пам’ятками. Джорджтаун, заснований у 1729 році, — третє за віком місто Південної Кароліни після Чарлстона і Бофорта.", "d7": "Будинок", "d8": "Класичний двоповерховий цегляний будинок з колонами та великим переднім ґанком. П’ять спалень: унизу — спальня з ліжком king; нагорі — дві спальні з ліжком queen, одна з двома ліжками queen і одна з двома односпальними. Зручно для сімей і компаній.", "d9": "Фотографії", "d10": "Ми — суперхости на Airbnb, і багато гостей повертаються до нас знову. Відгуки та вільні дати дивіться на Airbnb.", "g0": "Передній ґанок", "g1": "Вітальня", "g2": "Спальня з ліжком king", "g3": "Спальня з ліжком queen", "g4": "Друга спальня queen", "g5": "Два ліжка queen", "g6": "Два односпальні ліжка", "g7": "Вигляд з рогу", "g8": "Подвір’я", "d11": "Питання щодо проживання?", "d12": "Тривале проживання, група, особливі побажання — напишіть нам, і ми відповімо особисто.", "gin": "Заїзд", "gout": "Виїзд", "ggu": "Кількість гостей", "h_e": "Шукайте будинки разом з нами", "h_t": "Ваш власний пошук будинків прямо з MLS", "h_p": "Ми відкриємо вам особистий портал пошуку, підключений до нашої місцевої бази MLS, — ті самі актуальні дані, з якими працюють агенти.", "h_1": "Переглядайте будинки з пошуків, які Метт налаштує під ваші райони та бюджет, з актуальними цінами і статусом", "h_2": "Зберігайте вподобані будинки й приховуйте те, що не підходить", "h_3": "Отримуйте листи, коли з’являються нові відповідні об’єкти", "h_4": "Одним натисканням попросіть показ або поставте Метту запитання", "h_q": "Заповніть ті самі дані, які Метт вносить до MLS. Він особисто відкриє вам доступ і надішле запрошення.", "h_b": "Отримати доступ до пошуку", "h_n": "Безкоштовно і без зобов’язань. Ваші дані залишаються в нас.", "hf0": "Ваші дані", "hfn": "Ім’я", "hfm": "По батькові / друге ім’я", "hfl": "Прізвище", "hfa1": "Ім’я другого контакту (чоловік / дружина, партнер)", "hfa2": "Прізвище другого контакту", "hfo": "Організація (якщо купуєте на компанію)", "hfe": "Ел. пошта", "hfe2": "Додаткова ел. пошта", "hfcc": "Код країни", "hfmo": "Мобільний (щоб Метт міг вам написати)", "hfho": "Домашній телефон", "hfaddr": "Теперішня домашня адреса (за бажанням)", "hfad1": "Адреса", "hfad2": "Адреса, рядок 2", "hfci": "Місто", "hfst": "Штат", "hfzip": "Індекс", "hf1": "Що ви шукаєте", "hfpt": "Тип нерухомості", "hpt1": "Будинок (житлова)", "hpt2": "Багатоквартирний будинок", "hpt3": "Земля", "hpt4": "Оренда", "hfsub": "Вид будинку", "hfco": "Округ (можна кілька)", "hfco2": "Інші округи Південної Кароліни", "hfcy": "Місто", "hfzc": "Індекс", "hfsd": "Селище (subdivision)", "hfp1": "Ціна від ($)", "hfp2": "Ціна до ($)", "hfbd": "Спалень, не менше", "hfbf": "Повних ванних, не менше", "hfbh": "Гостьових санвузлів, не менше", "hfsq": "Площа, кв. футів, не менше", "hfac": "Ділянка, акрів, не менше", "hfyb": "Рік будівництва, від", "hfwh": "Коли плануєте переїзд?", "hw1": "Найближчими 3 місяцями", "hw2": "Через 3–6 місяців", "hw3": "Через 6–12 місяців", "hw4": "Поки що просто дивлюся", "hfnt": "Що ще Метту варто знати", "hfag": "Будь ласка, додайте мене до контактів і надішліть запрошення на портал пошуку будинків.", "hfs": "Запросити доступ до пошуку", "s0": "Чотири напрями роботи", "s1t": "Житлова нерухомість", "s1h": "Купівля та продаж", "s1p": "Купівля та продаж нерухомості по всьому Великому Чарлстону, з особистою участю брокера в кожній угоді.", "s2t": "Спеціаліст CIPS", "s2h": "Іноземні клієнти", "s2p": "Як сертифікований спеціаліст з міжнародної нерухомості (CIPS), Метт проводить покупців і продавців з-за кордону через усі етапи американської угоди. Ми працюємо англійською, російською та німецькою мовами й читаємо документи українською.", "s3t": "Практичний досвід", "s3h": "Інвестиції та ремонт", "s3p": "З 2011 року Метт і Юлія ремонтують власні інвестиційні об’єкти в Чарлстоні, Джорджтауні та в районі озера Меріон. Цей досвід допомагає в оцінці ціни, підготовці будинку до продажу та розумінні того, що справді потрібно будинку.", "s4t": "Окружні архіви", "s4h": "Дослідження права власності", "s4p": "Ми простежуємо ланцюжок переходу права власності за угодами, планами ділянок, спадковими справами та спадкоємцями, щоб заздалегідь виявити прогалини й старі проблеми — до того, як вони зупинять угоду.", "s4l": "Пошук документів і генеалогічні дослідження &rarr;", "s4n": "Дослідження допомагає вашій перевірці об’єкта. Висновок щодо права власності та закриття угоди здійснює адвокат штату Південна Кароліна.", "st_missing": "Будь ласка, вкажіть ім’я, правильну адресу ел. пошти та повідомлення.", "st_sending": "Надсилання…", "st_ok": "Дякуємо! Ми отримали ваше повідомлення і скоро відповімо. Копію підтвердження надіслано вам на пошту.", "st_err": "На жаль, повідомлення не надіслано. Спробуйте ще раз трохи згодом.", "hs_missing": "Будь ласка, вкажіть ім’я, прізвище, ел. пошту й мобільний телефон і позначте згоду внизу.", "hs_ok": "Дякуємо! Метт отримав ваш запит і скоро надішле запрошення."};
  var DE = { fam0: "Ebenfalls von Matt und Julia", fam1: "Beglaubigte Übersetzungen · Russisch, Ukrainisch, Deutsch, Englisch", fam2: "Unser Backsteinhaus aus dem frühen 20. Jahrhundert im historischen Viertel von Georgetown – für Ihren Aufenthalt", gt1: "1020 Duke St · Georgetown, SC", gt2: "Lizenzierte Ferienvermietung", gt3: "Georgetown, South Carolina", gt4: "Verwaltet von", gn1: "Das Haus","tb1": "Immobilienmaklerbüro", "tbc": "Charleston,", "hm": "Startseite", "uc0": "Im Aufbau", "uc1": "Lernangebote rund um Immobilien", "uc2": "Demnächst verfügbar.", "tb2": "South Carolina", "n1": "Unsere Hilfe", "n6": "Haussuche", "n3": "Archivrecherche", "n5": "Urlaub in Georgetown", "n2": "Über uns", "n4": "Kontakt", "hl3": "Kauf · Verkauf · Neubau", "hl3b": "Internationale Transaktionen", "smile": "Lächeln Sie öfter.", "h1": "Freuen Sie sich auf Ihren Umzug, <em>vom ersten Gespräch bis zum Vertragsabschluss.</em>", "hb": "Schreiben Sie uns", "call": "Anrufen ", "hj": "in Zusammenarbeit mit", "hct": "Beglaubigte Übersetzungen", "cap": "Matt und Julia", "v1": "Unabhängig und inhabergeführt.", "v2": "Kein Franchise, keine Übergabe im Team. Der Makler, den Sie kennenlernen, betreut auch Ihre Transaktion.", "a0": "Ein kleines Büro – ganz bewusst", "mn": "Matt Yinger", "mr": "Broker-in-Charge · CIPS", "m1": "Matt ist seit 2015 REALTOR® und seit 2019 Makler (Broker) in South Carolina; im selben Jahr gründete er Sunshine Realty. Der Absolvent der Florida State University hat viele Jahre in Deutschland, der Ukraine und Russland gelebt, studiert und gearbeitet, unter anderem an der US-Botschaft in Moskau (1999–2006), wo er den Meritorious Honor Award des US-Außenministeriums erhielt.", "m2": "Er trägt die Qualifikation Certified International Property Specialist (CIPS) und hat 2025 drei Monate lang Immobilienmärkte in Asien, im Nahen Osten und in Europa erkundet. Er spricht Russisch und Deutsch und liest Ukrainisch.", "m3": "Für Kunden heißt das: ein Makler, der aus eigener Erfahrung weiß, was es bedeutet, an einem neuen Ort zu kaufen, zu verkaufen und sich einzuleben.", "svm": "Matts digitale Visitenkarte", "jn": "Julia", "jr": "Büroleiterin und Assistentin beim Abschluss", "j1": "Als Julia 1997 nach South Carolina kam, entwarf und baute sie als Vizepräsidentin eines örtlichen Bauunternehmens Häuser in Mount Pleasant, im Rivertowne Country Club und im Viertel Tennyson in Park West. Ihre Verbindung des Lowcountry-Stils mit Entwürfen aus ihrer europäischen Heimat setzte in den Vierteln, die sie mitgestaltete, oft Maßstäbe.", "j2": "Seit 2011 renovieren sie und Matt gemeinsam eigene Anlageimmobilien – mit ihrem Gespür für Design, effizientem und kostenbewusstem Arbeiten und ihrem Talent für Home Staging. Heute spielt sie bei Sunshine Realty eine wichtige unterstützende Rolle und zaubert den Kunden so manches Lächeln ins Gesicht.", "svj": "Julias digitale Visitenkarte", "fb": "Matt Yinger, Broker-in-Charge", "svm2": "Matts Kontakt speichern", "dcm": "Matts digitale Visitenkarte", "fol": "Sie finden uns auch auf:", "sis": "Partnerunternehmen:", "lrn": "Lernangebote", "eho": "Chancengleichheit beim Wohnen (Equal Housing Opportunity)", "alt1": "Matt und Julia vor einem Geschäft in der Gegend von Charleston", "c0": "Erzählen Sie uns von Ihren Plänen", "c1": "Schreiben Sie uns kurz, was Sie suchen, und Matt meldet sich persönlich bei Ihnen.", "dph": "Telefon", "dlic": "Lizenziert in", "dlic2": "South Carolina", "dsv": "Tätig in", "dsv2": "Großraum Charleston", "dref": "Vermittlung", "dref2": "In allen US-Bundesstaaten und im Ausland", "fn": "Name", "fp": "Telefon", "fe": "E-Mail", "ft": "Ich interessiere mich für", "o1": "Hauskauf", "o2": "Hausverkauf", "o3": "Internationaler Kauf oder Verkauf", "o4": "Anlage- oder Renovierungsobjekt", "o5": "Eigentumsrecherche", "o7": "Aufenthalt in unserem Haus in Georgetown", "o6": "Etwas anderes", "fm": "Nachricht", "fs": "Nachricht senden", "d0": "Urlaub in Georgetown", "d1": "Historisches Georgetown", "d2": "Unser restauriertes Backsteinhaus aus dem frühen 20. Jahrhundert im historischen Viertel von Georgetown, South Carolina – der echte Süden an der Küste, ohne Touristenmassen.", "k1": "Bis zu 9 Gäste", "k2": "5 Schlafzimmer", "k3": "7 Betten", "k4": "2 Bäder", "d3": "Auf Airbnb buchen", "d4": "Fragen Sie uns", "d5": "Alles zu Fuß erreichbar", "d6": "Von der Veranda sind es nur wenige Schritte zum Harborwalk mit Restaurants am Wasser, Geschäften und historischen Stätten. Georgetown wurde 1729 gegründet und ist nach Charleston und Beaufort die drittälteste Stadt South Carolinas.", "d7": "Das Haus", "d8": "Ein klassisches zweistöckiges Backsteinhaus mit Säulen und großer Veranda. Fünf Schlafzimmer – unten eines mit Kingsize-Bett; oben zwei mit Queensize-Bett, eines mit zwei Queensize-Betten und eines mit zwei Einzelbetten –, sodass Familien und Gruppen viel Platz haben.", "d9": "Fotos", "d10": "Wir sind Superhosts auf Airbnb, und viele unserer Gäste kommen wieder. Bewertungen und freie Termine finden Sie auf Airbnb.", "g0": "Veranda", "g1": "Wohnzimmer", "g2": "Schlafzimmer mit Kingsize-Bett", "g3": "Schlafzimmer mit Queensize-Bett", "g4": "Zweites Queensize-Schlafzimmer", "g5": "Zwei Queensize-Betten", "g6": "Zwei Einzelbetten", "g7": "Blick von der Ecke", "g8": "Seitlicher Garten", "d11": "Fragen zum Aufenthalt?", "d12": "Ein längerer Aufenthalt, eine Gruppe, ein besonderer Wunsch – schreiben Sie uns, wir antworten persönlich.", "gin": "Anreise", "gout": "Abreise", "ggu": "Anzahl der Gäste", "h_e": "Suchen Sie mit uns nach Häusern", "h_t": "Ihre eigene Haussuche, direkt aus dem MLS", "h_p": "Wir richten Ihnen ein persönliches Suchportal ein, das mit unserem örtlichen MLS verbunden ist – dieselben aktuellen Angebotsdaten, mit denen Makler arbeiten.", "h_1": "Sehen Sie Häuser aus den Suchen, die Matt für Ihre Wunschgegenden und Preisspanne einrichtet, mit aktuellen Preisen und Status", "h_2": "Speichern Sie Favoriten und blenden Sie aus, was Ihnen nicht gefällt", "h_3": "Erhalten Sie E-Mails, wenn neue passende Angebote erscheinen", "h_4": "Fordern Sie mit einem Klick eine Besichtigung an oder stellen Sie Matt eine Frage", "h_q": "Geben Sie dieselben Angaben ein, die Matt im MLS erfasst. Er richtet Ihren Zugang persönlich ein und sendet Ihnen die Einladung.", "h_b": "Zugang zur Haussuche erhalten", "h_n": "Kostenlos und unverbindlich. Ihre Daten bleiben bei uns.", "hf0": "Ihre Angaben", "hfn": "Vorname", "hfm": "Zweiter Vorname", "hfl": "Nachname", "hfa1": "Vorname einer weiteren Kontaktperson (Ehepartner, Partner)", "hfa2": "Nachname der weiteren Kontaktperson", "hfo": "Firma (falls Sie für ein Unternehmen kaufen)", "hfe": "E-Mail", "hfe2": "Weitere E-Mail", "hfcc": "Ländervorwahl", "hfmo": "Mobil (damit Matt Ihnen schreiben kann)", "hfho": "Festnetz", "hfaddr": "Aktuelle Wohnadresse (optional)", "hfad1": "Adresse", "hfad2": "Adresszusatz", "hfci": "Stadt", "hfst": "Bundesstaat", "hfzip": "PLZ", "hf1": "Was Sie suchen", "hfpt": "Immobilienart", "hpt1": "Haus (Wohnimmobilie)", "hpt2": "Mehrfamilienhaus", "hpt3": "Grundstück (unbebaut)", "hpt4": "Miete", "hfsub": "Art des Hauses", "hfco": "County (beliebig viele)", "hfco2": "Weitere Countys in South Carolina", "hfcy": "Stadt", "hfzc": "PLZ", "hfsd": "Wohnsiedlung (Subdivision)", "hfp1": "Angebotspreis ab ($)", "hfp2": "Angebotspreis bis ($)", "hfbd": "Schlafzimmer, mindestens", "hfbf": "Vollbäder, mindestens", "hfbh": "Gäste-WCs, mindestens", "hfsq": "Wohnfläche ca. in sq ft, mindestens", "hfac": "Grundstück in Acres, mindestens", "hfyb": "Baujahr ab", "hfwh": "Wann möchten Sie umziehen?", "hw1": "In den nächsten 3 Monaten", "hw2": "In 3 bis 6 Monaten", "hw3": "In 6 bis 12 Monaten", "hw4": "Ich schaue mich nur um", "hfnt": "Was Matt sonst noch wissen sollte", "hfag": "Bitte nehmen Sie mich als Kontakt auf und senden Sie mir die Einladung zum Haussuche-Portal.", "hfs": "Zugang zur Haussuche anfordern", "s0": "Vier Bereiche unserer Arbeit", "s1t": "Wohnimmobilien", "s1h": "Kaufen und verkaufen", "s1p": "Käufe und Verkäufe im gesamten Großraum Charleston, mit persönlichem Einsatz des Maklers bei jeder Transaktion.", "s2t": "CIPS-Spezialist", "s2h": "Internationale Kunden", "s2p": "Als Certified International Property Specialist begleitet Matt Käufer und Verkäufer aus dem Ausland durch eine amerikanische Immobilientransaktion. Wir arbeiten auf Englisch, Russisch und Deutsch und lesen ukrainische Dokumente.", "s3t": "Praktische Erfahrung", "s3h": "Investition und Renovierung", "s3p": "Seit 2011 renovieren Matt und Julia eigene Anlageimmobilien in Charleston, Georgetown und am Lake Marion. Diese Erfahrung hilft bei der Preisfindung, beim Home Staging und bei der Einschätzung, was ein Haus wirklich braucht.", "s4t": "County-Archive", "s4h": "Eigentumsrecherche", "s4p": "Wir verfolgen die Eigentumskette anhand von Urkunden, Lageplänen, Nachlassakten und Erben, um Lücken und alte Probleme früh aufzudecken – bevor sie einen Verkauf aufhalten.", "s4l": "Dokumentensuche und Familienforschung &rarr;", "s4n": "Die Recherche unterstützt Ihre eigene Prüfung (Due Diligence). Rechtsgutachten zum Eigentum und Abschlüsse übernimmt ein Anwalt in South Carolina.", "st_missing": "Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse und eine Nachricht an.", "st_sending": "Wird gesendet…", "st_ok": "Vielen Dank! Wir haben Ihre Nachricht erhalten und melden uns bald. Eine Bestätigung ist unterwegs in Ihr Postfach.", "st_err": "Leider hat das nicht geklappt. Bitte versuchen Sie es gleich noch einmal.", "hs_missing": "Bitte geben Sie Vor- und Nachnamen, E-Mail und Mobilnummer an und setzen Sie unten das Häkchen.", "hs_ok": "Vielen Dank! Matt hat Ihre Anfrage erhalten und sendet Ihnen bald die Einladung."};
  var D = { ru: RU, uk: UK, de: DE };
  // Page-specific text (e.g. Records research) adds keys the shared dictionary lacks.
  if (window.PAGE_I18N) Object.keys(window.PAGE_I18N).forEach(function (l) { if (!D[l]) return; var P = window.PAGE_I18N[l]; Object.keys(P).forEach(function (k) { if (!(k in D[l])) D[l][k] = P[k]; }); });
  var EN_STATUS = {
    st_missing: 'Please add your name, a valid email and a message.',
    st_sending: 'Sending…',
    st_ok: 'Thank you. We received your message, and a confirmation is on its way to your inbox.',
    st_err: 'Sorry, that didn\'t go through. Please try again in a moment.',
    hs_missing: 'Please add your first and last name, email and mobile, and tick the box at the bottom.',
    hs_ok: 'Thank you. Matt has your request and will send your invitation soon.'
  };

  var nodes = document.querySelectorAll('[data-i]');
  // Language pages (/ru/, /uk/, /de/) are built from these pages by _tools/site.py; they carry the English text in EN_BASE.
  var EN = {}; if (window.EN_BASE) Object.keys(window.EN_BASE).forEach(function (k) { EN[k] = window.EN_BASE[k]; });
  nodes.forEach(function (n) { if (!(n.dataset.i in EN)) EN[n.dataset.i] = n.innerHTML; });
  var PL = document.documentElement.getAttribute('data-pl') || 'en';   // language the page was built in
  var lang = PL;

  function keepPlace(fn){
    /* switching language never moves the page: hold the block at mid-screen (or, if the language switch rebuilt it, its nearest surviving container) at the same spot, also while new pictures and text settle */
    var nav=document.querySelector('.top'),off=nav&&/sticky|fixed/.test(getComputedStyle(nav).position)?nav.getBoundingClientRect().bottom:0;
    var html=document.documentElement,sb=html.style.scrollBehavior;html.style.scrollBehavior='auto';
    if(window.scrollY<=0){fn();html.style.scrollBehavior=sb;return;}
    if(window.scrollY+innerHeight>=html.scrollHeight-2){fn();var tb=Date.now();(function bot(){window.scrollTo(0,html.scrollHeight);if(Date.now()-tb<1200)requestAnimationFrame(bot);else html.style.scrollBehavior=sb})();return;}
    var mid=off+(innerHeight-off)/2,a=null;
    var P=document.elementsFromPoint?document.elementsFromPoint(innerWidth/2,mid):[];
    for(var q=0;q<P.length;q++){var rr=P[q].getBoundingClientRect();if(P[q]===html||P[q]===document.body)break;if(rr.height>0&&rr.height<innerHeight*.6&&!(nav&&nav.contains(P[q]))){a=P[q];break}}
    if(!a){var bh=1e9,L=document.querySelectorAll('main h1, main h2, main h3, main p, main li, main img, main figure, main label, main .btn, main .cta, main .vc, main input, main textarea, footer span');
    for(var i=0;i<L.length;i++){var r=L[i].getBoundingClientRect();if(!r.height)continue;if(r.top<=mid&&r.bottom>=mid&&r.height<bh){a=L[i];bh=r.height}else if(!a&&r.top>mid){a=L[i];break}}}
    var chain=[];for(var n=a;n&&n!==document.body;n=n.parentElement)chain.push([n,n.getBoundingClientRect().top,n.parentElement?Array.prototype.indexOf.call(n.parentElement.children,n):0,n.tagName]);
    var H0=html.scrollHeight;
    fn();
    if(html.scrollHeight<H0){html.style.minHeight=H0+'px';var rel=function(){var y=window.scrollY;html.style.minHeight='';if(y+innerHeight>html.scrollHeight){html.style.minHeight=H0+'px'}else{removeEventListener('scroll',rel)}};addEventListener('scroll',rel,{passive:true})}
    function fix(){var ok=function(e){return e.isConnected&&e.getClientRects().length};for(var k=0;k<chain.length;k++){if(!ok(chain[k][0]))continue;var el=chain[k][0],lv=k;for(var j=k-1;j>=0;j--){var c=el.children[chain[j][2]];if(!c||c.tagName!==chain[j][3]||!c.getClientRects().length)break;el=c;lv=j}var d=el.getBoundingClientRect().top-chain[lv][1];if(Math.abs(d)>.5)window.scrollBy(0,d);return}}
    fix();
    var t0=Date.now(),stop=false,ev=['wheel','touchstart','keydown','mousedown'];
    function cancel(){stop=true}
    ev.forEach(function(x){addEventListener(x,cancel,{passive:true})});
    (function loop(){if(stop||Date.now()-t0>1200){ev.forEach(function(x){removeEventListener(x,cancel)});html.style.scrollBehavior=sb;return}fix();requestAnimationFrame(loop)})();
  }
  
  function setLang(l) {
    lang = l;
    nodes.forEach(function (n) {
      var k = n.dataset.i, v = l === 'en' ? EN[k] : (D[l][k] != null ? D[l][k] : EN[k]);
      if (v != null) n.innerHTML = v;
    });
    document.querySelectorAll('[data-ia]').forEach(function (n) { var k = n.getAttribute('data-ia'); if (!n.hasAttribute('data-alt-en')) n.setAttribute('data-alt-en', n.alt); n.alt = l !== 'en' && D[l][k] ? D[l][k] : n.getAttribute('data-alt-en'); });
    document.documentElement.lang = l;
    if (window.PAGE_TITLES && window.PAGE_TITLES[l]) document.title = window.PAGE_TITLES[l];
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
    try { localStorage.setItem('sr-lang', l); } catch (e) {}
    // show the address of the matching language page, without reloading or moving the page
    var alt = document.querySelector('link[rel="alternate"][hreflang="' + l + '"]');
    if (alt && history.replaceState) { try { var u = new URL(alt.href); if (u.pathname !== location.pathname) history.replaceState(null, '', u.pathname + location.search + location.hash); } catch (e) {} }
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { keepPlace(function () { setLang(b.dataset.l); }); });
  });
  var saved = null;
  try { saved = localStorage.getItem('sr-lang'); } catch (e) {}
  var nl = ((navigator.language || '').slice(0, 2)).toLowerCase();
  var ok = function (x) { return x === 'en' || !!D[x]; };
  var start = saved && ok(saved) ? saved : (PL !== 'en' ? PL : (D[nl] ? nl : 'en'));
  if (start !== 'en' || PL !== 'en') setLang(start);

  function t(k) { return lang === 'en' ? EN_STATUS[k] : D[lang][k]; }

  // Home-search request: the same fields as Flexmls "Add Contact" and the Residential search template, sent as a ready-to-enter block.
  var hsf = document.getElementById('hsf');
  if (hsf) hsf.addEventListener('submit', function (e) {
    e.preventDefault();
    var s = document.getElementById('hs-status'), b = hsf.querySelector('button[type=submit]');
    if (!hsf.checkValidity()) { s.textContent = t('hs_missing'); return; }
    var f = new FormData(hsf), v = function (k) { return (f.get(k) || '').toString().trim(); };
    var counties = f.getAll('county');
    var full = [v('first'), v('middle'), v('last')].filter(Boolean).join(' ');
    var L = [
      'NEW MLS CONTACT REQUEST (website) - enter in Flexmls > Contact Management > Add Contact',
      '', '[Add Contact]',
      'First Name: ' + v('first'), 'Middle Name: ' + v('middle'), 'Last Name: ' + v('last'),
      'Additional Contact: ' + [v('add_first'), v('add_last')].filter(Boolean).join(' '),
      'Organization: ' + v('org'),
      'Email: ' + v('email'), 'Additional Email: ' + v('email2'),
      'Country Code: ' + v('cc'), 'Mobile: ' + v('mobile'), 'Home: ' + v('home_phone'),
      'Home Address: ' + v('addr1'), 'Address 2: ' + v('addr2'), 'City: ' + v('city'), 'ST: ' + v('st'), 'ZIP: ' + v('zip'),
      'Create a Portal Account for this Contact: YES (client asked for the invitation)',
      '', '[Saved search - Quick Search template]',
      'Template: ' + v('ptype'), 'Status: Active', 'Sub-Type: ' + (v('subtype') || 'Any'),
      'County: ' + (counties.length ? counties.join('; ') : 'Any'),
      'City: ' + v('cityw'), 'Zip Code: ' + v('zipw'), 'Subdivision: ' + v('subdiv'),
      'List Price: ' + (v('price_min') || '-') + ' to ' + (v('price_max') || '-'),
      'Total Beds (min): ' + (v('beds') || 'Any'), 'Total Baths - Full (min): ' + (v('baths') || 'Any'), 'Total Baths - Half (min): ' + (v('halfbaths') || 'Any'),
      'Total Apx SqFt (min): ' + v('sqft'), 'Acreage (min): ' + v('acres'), 'Year Built (from): ' + v('year'),
      '', 'Timeline: ' + v('timeline'), 'Notes: ' + v('notes'), 'Form language: ' + lang
    ];
    var data = new URLSearchParams();
    data.append('name', full); data.append('email', v('email')); data.append('phone', v('cc').replace(/.*\((\+\d+)\).*/, '$1') + ' ' + v('mobile'));
    data.append('topic', 'Home-search portal access'); data.append('message', L.join('\n'));
    data.append('botcheck', v('botcheck')); data.append('site', 'realty'); data.append('lang', lang); data.append('page', location.pathname + '#search');
    b.disabled = true; s.textContent = t('st_sending');
    fetch(FORM_URL, { method: 'POST', body: data })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j.ok) { hsf.reset(); s.textContent = t('hs_ok'); } else { s.textContent = t('st_err'); } })
      .catch(function () { s.textContent = t('st_err'); })
      .finally(function () { b.disabled = false; });
  });
  var go = document.getElementById('hs-go');
  if (go) go.addEventListener('click', function (e) { e.preventDefault(); hsf.scrollIntoView({ behavior: 'smooth' }); setTimeout(function () { var n = hsf.querySelector('input[name=first]'); if (n) n.focus({ preventScroll: true }); }, 600); });

  var form = document.getElementById('msg');
  if (form && !form.hasAttribute('data-own')) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var s = document.getElementById('f-status'), b = document.getElementById('f-send');
    if (!form.checkValidity()) { s.textContent = t('st_missing'); return; }
    var data = new URLSearchParams(new FormData(form));
    var stay = [].slice.call(form.querySelectorAll('[data-stay]')).filter(function (x) { return x.value; }).map(function (x) { return x.getAttribute('data-stay') + ': ' + x.value; });
    if (stay.length) data.set('message', stay.join('\n') + '\n\n' + (data.get('message') || ''));
    data.append('site', 'realty');
    data.append('lang', lang);
    data.append('page', location.pathname);
    b.disabled = true; s.textContent = t('st_sending');
    fetch(FORM_URL, { method: 'POST', body: data })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j.ok) { form.reset(); s.textContent = t('st_ok'); } else { s.textContent = t('st_err'); } })
      .catch(function () { s.textContent = t('st_err'); })
      .finally(function () { b.disabled = false; });
  });
})();
