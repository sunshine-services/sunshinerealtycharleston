/* Sunshine Realty — language toggle (EN/RU) and contact form. Shared by every page. */
(function () {
  // Old one-page links (/#contact etc.) now go to their own pages.
  var OLD = { '#services': '/services.html', '#search': '/home-search.html', '#about': '/about.html', '#contact': '/contact.html', '#hsf': '/home-search.html#hsf' };
  if ((location.pathname === '/' || location.pathname === '/index.html') && OLD[location.hash]) { location.replace(OLD[location.hash]); return; }
  // Google Apps Script web app that delivers the message, sends the auto-reply, copies Gmail and texts Matt.
  var FORM_URL = 'https://script.google.com/macros/s/AKfycbwZ7ucaD4Xn64LQfxrj3tuMoM6WNJD6VsVWIiXQ70zXOThKeSREfRyUdkcLeKzKsKgZ/exec';

  var RU = {
    // navigation and shared
    n1: 'Чем мы помогаем',
    tb1: 'Лицензированное агентство недвижимости',
    tb2: 'Южная Каролина',
    hl3: 'Покупка · Продажа · Новостройки',
    hl3b: 'Международные сделки',
    hj: 'совместно с',
    hct: 'Сертифицированные переводы',
    svm: 'Сохранить контакт Мэтта',
    svj: 'Сохранить контакт Юлии',
    svm2: 'Сохранить контакт Мэтта', n2: 'О нас', n3: 'Поиск по архивам', n4: 'Контакты', n5: 'Отдых в Джорджтауне', n6: 'Поиск домов',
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
    st_err: 'К сожалению, сообщение не отправилось. Позвоните, пожалуйста: 843.291.2704.'
  };
  var EN_STATUS = {
    st_missing: 'Please add your name, a valid email and a message.',
    st_sending: 'Sending…',
    st_ok: 'Thank you. We received your message, and a confirmation is on its way to your inbox.',
    st_err: 'Sorry, that didn\'t go through. Please call 843.291.2704.',
    hs_missing: 'Please add your first and last name, email and mobile, and tick the box at the bottom.',
    hs_ok: 'Thank you. Matt has your request and will send your invitation soon.'
  };

  var nodes = document.querySelectorAll('[data-i]');
  var EN = {};
  nodes.forEach(function (n) { if (!(n.dataset.i in EN)) EN[n.dataset.i] = n.innerHTML; });
  var lang = 'en';

  function setLang(l) {
    lang = l;
    nodes.forEach(function (n) {
      var k = n.dataset.i, v = l === 'ru' ? RU[k] : EN[k];
      if (v != null) n.innerHTML = v;
    });
    document.querySelectorAll('[data-ia]').forEach(function (n) { var k = n.getAttribute('data-ia'); if (!n.hasAttribute('data-alt-en')) n.setAttribute('data-alt-en', n.alt); n.alt = l === 'ru' && RU[k] ? RU[k] : n.getAttribute('data-alt-en'); });
    document.documentElement.lang = l;
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === l)); });
    try { localStorage.setItem('sr-lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.l); });
  });
  var saved = null;
  try { saved = localStorage.getItem('sr-lang'); } catch (e) {}
  if (saved === 'ru' || (!saved && /^ru\b/i.test(navigator.language || ''))) setLang('ru');

  function t(k) { return lang === 'ru' ? RU[k] : EN_STATUS[k]; }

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
  if (form) form.addEventListener('submit', function (e) {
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
