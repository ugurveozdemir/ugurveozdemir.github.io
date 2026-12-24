(function () {
  'use strict';

  var PLAY_STORE_URL =
    'https://play.google.com/store/apps/details?id=com.ugurozdemir.carhardcrush';

  var GALLERY_ITEMS = [
    {
      id: 'cover-slalom',
      src: './images/cover-slalom.jpg',
      category: 'covers',
      title: { en: 'Car Hard Crush Cover', tr: 'Car Hard Crush Kapak' },
      caption: {
        en: 'Full throttle wrong-way run in the red muscle car through sunny Suburb.',
        tr: 'Kırmızı kaslı araçla gündüz Suburb otoyolunda ters yönde tam gaz.',
      },
      alt: {
        en: 'Car Hard Crush logo with the red muscle car speeding down the highway',
        tr: 'Car Hard Crush logosu ve ters yönde ilerleyen kırmızı araç',
      },
    },
    {
      id: 'monster-mode',
      src: './images/monster.jpg',
      category: 'powerups',
      title: { en: 'Monster Mode', tr: 'Monster Modu' },
      caption: {
        en: 'Transform with giant tires, smash oncoming cars aside, and rack up CRUNCH! points.',
        tr: 'Dev lastiklerle dönüşüm geçir, gelen araçları kenara fırlat ve CRUNCH! puanı kap.',
      },
      alt: {
        en: 'Red car in Monster mode crushing two vehicles sideways under a city overpass',
        tr: 'Monster modunda dev tekerlekli kırmızı aracın iki aracı ezip geçtiği an',
      },
    },
    {
      id: 'slow-motion',
      src: './images/slow-mo.jpg',
      category: 'powerups',
      title: { en: 'Slow-Mo Power-Up', tr: 'Slow-Mo Zamanı' },
      caption: {
        en: 'Slow time across the sunset arch bridge to thread traffic and snag cones.',
        tr: 'Çelik köprü üzerinde zamanı yavaşlat, konileri topla ve dar boşluklardan sıyrıl.',
      },
      alt: {
        en: 'Car crossing a crimson sunset bridge with Slow-Mo active',
        tr: 'Gün batımı köprüsünde Slow-Mo güçlendiricisi açıkken ilerleyen araç',
      },
    },
    {
      id: 'industrial-zone',
      src: './images/industrial.jpg',
      category: 'zones',
      title: { en: 'Industrial · Weave x3', tr: 'Industrial · Weave x3' },
      caption: {
        en: 'Thread the needle between an oncoming truck and school bus at sunset.',
        tr: 'Gün batımında fabrika bacaları arasında kamyon ve okul otobüsünün arasından sıyrıl.',
      },
      alt: {
        en: 'Sunset Industrial zone showing a WEAVE x3 close-call combo between a truck and bus',
        tr: 'Gün batımında Industrial bölgesinde WEAVE x3 kombosu yapılan sahne',
      },
    },
    {
      id: 'suburb-zone',
      src: './images/suburb.jpg',
      category: 'zones',
      title: { en: 'Suburb · Zone 1', tr: 'Suburb · Zone 1' },
      caption: {
        en: 'Start in sunny Suburb, collect cone chains, and fill the 30-cone meter.',
        tr: 'Aydınlık banliyö caddelerinde koni dizilerini topla ve 30/30 hedefine ulaş.',
      },
      alt: {
        en: 'Suburb Zone 1 highway sign with lines of orange traffic cones on the road',
        tr: 'Suburb Zone 1 tabelası altında turuncu trafik konilerini toplayan araç',
      },
    },
    {
      id: 'downtown-zone',
      src: './images/downtown.jpg',
      category: 'zones',
      title: { en: 'Downtown · Chaos Ahead', tr: 'Downtown · Chaos Uyarısı' },
      caption: {
        en: 'Overhead WARNING: CHAOS AHEAD sign heralding dense skyscraper traffic.',
        tr: 'Yüksek binalar arasında WARNING: CHAOS AHEAD tabelasıyla yoğunlaşan trafik dalgası.',
      },
      alt: {
        en: 'Downtown street with overhead WARNING CHAOS AHEAD sign and tanker truck',
        tr: 'Downtown bölgesinde WARNING CHAOS AHEAD tabelası ve tanker kamyon',
      },
    },
    {
      id: 'pine-forest-zone',
      src: './images/pine-forest.jpg',
      category: 'zones',
      title: { en: 'Pine Forest · Zone 4', tr: 'Pine Forest · Zone 4' },
      caption: {
        en: 'Race through twilight pine woods at 173 KM/H as dusk deepens.',
        tr: 'Kızıl alacakaranlık gökyüzünde çam ağaçları arasından 173 KM/H hızla geçiş.',
      },
      alt: {
        en: 'Pine Forest Zone 4 sign under a crimson twilight sky with pine trees',
        tr: 'Pine Forest Zone 4 tabelası ve pembe-mor alacakaranlıkta ilerleyen araç',
      },
    },
    {
      id: 'witch-town-zone',
      src: './images/witch-town.jpg',
      category: 'zones',
      title: { en: 'Witch Town · Night Combo', tr: 'Witch Town · Gece Kombosu' },
      caption: {
        en: 'Pull off 195 KM/H close calls beneath the red blood moon.',
        tr: 'Kanlı ay altında 195 KM/H hızla yakın geçiş yapıp büyük kombo zincirleri kur.',
      },
      alt: {
        en: 'Witch Town at night with a red moon and WEAVE x3 close call',
        tr: 'Witch Town gecesinde kırmızı ay ve WEAVE x3 kombosu',
      },
    },
    {
      id: 'cover-highway',
      src: './images/cover-highway.jpg',
      category: 'covers',
      title: { en: 'Car Hard Crush · Highway', tr: 'Car Hard Crush · Otoyol' },
      caption: {
        en: 'Dodge oncoming buses and weave through open lanes with one thumb.',
        tr: 'Tek parmak kaydırmayla karşı şeritteki otobüslerden ve engellerden kaç.',
      },
      alt: {
        en: 'Car Hard Crush alternate cover featuring an oncoming white bus in Suburb',
        tr: 'Car Hard Crush kapak görseli ve karşıdan gelen beyaz otobüs',
      },
    },
  ];

  var HERO_SHOWCASE = [
    GALLERY_ITEMS[0],
    GALLERY_ITEMS[1],
    GALLERY_ITEMS[2],
    GALLERY_ITEMS[7],
  ];

  var ZONES = [
    {
      id: 'suburb',
      signTitle: 'SUBURB',
      signSubtitle: { en: 'ZONE 1', tr: 'ZONE 1' },
      timeOfDay: { en: 'Daylight · Clear Sky', tr: 'Gündüz · Açık Gökyüzü' },
      name: 'Suburb',
      description: {
        en: 'Wide-open starting stretch packed with orange cone chains for your first Monster run.',
        tr: 'İlk Monster dönüşümün için turuncu koni dizileriyle dolu geniş başlangıç etabı.',
      },
      src: './images/suburb.jpg',
      alt: {
        en: 'Suburb Zone 1 overhead highway sign with orange cones',
        tr: 'Suburb Zone 1 otoyol tabelası ve koni dizileri',
      },
      speed: '135 KM/H',
    },
    {
      id: 'downtown',
      signTitle: 'DOWNTOWN',
      signSubtitle: { en: 'Golden Hour · City Center', tr: 'Altın Saat · Şehir Merkezi' },
      timeOfDay: { en: 'Golden Hour · City Center', tr: 'Altın Saat · Şehir Merkezi' },
      name: 'Downtown',
      description: {
        en: 'Tighter city lanes with heavy tankers when WARNING: CHAOS AHEAD flashes.',
        tr: 'WARNING: CHAOS AHEAD uyarısıyla yoğunlaşan şehir içi şeritler ve tankerler.',
      },
      src: './images/downtown.jpg',
      alt: {
        en: 'Downtown street under the WARNING CHAOS AHEAD overhead sign',
        tr: 'Downtown bölgesinde Chaos Ahead uyarı tabelası',
      },
      speed: '143 KM/H',
    },
    {
      id: 'industrial',
      signTitle: 'INDUSTRIAL',
      signSubtitle: { en: 'Sunset · Industrial Strip', tr: 'Gün Batımı · Fabrika Hattı' },
      timeOfDay: { en: 'Sunset · Industrial Strip', tr: 'Gün Batımı · Fabrika Hattı' },
      name: 'Industrial',
      description: {
        en: 'Big rigs and school buses at sunset — prime ground for WEAVE x3 combos.',
        tr: 'Gün batımında tırlar ve otobüsler arasında WEAVE x3 kombo hattı.',
      },
      src: './images/industrial.jpg',
      alt: {
        en: 'Industrial sunset zone with close-call truck and bus dodge',
        tr: 'Gün batımında Industrial bölgesinde yakın geçiş sahnesi',
      },
      speed: '155 KM/H',
    },
    {
      id: 'pine-forest',
      signTitle: 'PINE FOREST',
      signSubtitle: { en: 'ZONE 4', tr: 'ZONE 4' },
      timeOfDay: { en: 'Dusk · Forest Highway', tr: 'Alacakaranlık · Orman Yolu' },
      name: 'Pine Forest',
      description: {
        en: '170+ KM/H crimson dusk highway where Slow-Mo saves tight runs.',
        tr: '170+ KM/H hızda kızıl alacakaranlık; Slow-Mo burada hayat kurtarır.',
      },
      src: './images/pine-forest.jpg',
      alt: {
        en: 'Pine Forest Zone 4 highway sign framed by pine trees',
        tr: 'Pine Forest Zone 4 tabelası ve orman yolu',
      },
      speed: '173 KM/H',
    },
    {
      id: 'witch-town',
      signTitle: 'WITCH TOWN',
      signSubtitle: { en: 'Night · Blood Moon', tr: 'Gece · Kanlı Ay' },
      timeOfDay: { en: 'Night · Blood Moon', tr: 'Gece · Kanlı Ay' },
      name: 'Witch Town',
      description: {
        en: 'Peak 195 KM/H night speed beneath the red blood moon.',
        tr: 'Kanlı ay altında 195 KM/H zirve hız ve gece komboları.',
      },
      src: './images/witch-town.jpg',
      alt: {
        en: 'Witch Town night scene under a glowing red blood moon',
        tr: 'Witch Town gecesinde kırmızı ay ve hızlı geçiş',
      },
      speed: '195 KM/H',
    },
  ];

  var STRINGS = {
    en: {
      pageTitle: 'Car Hard Crush — Wrong-Way Arcade Driving Game for Android',
      navGameplay: 'Gameplay',
      navMechanics: 'Mechanics',
      navZones: 'Zones',
      navGallery: 'Gallery',
      navFaq: 'FAQ',
      heroMeta: 'Android · Free Download · Offline Play',
      heroHeadline: 'Wrong way, full speed. Crush everything.',
      heroSubhead:
        'One-thumb arcade driving. Grab 30 cones, go Monster, and smash oncoming traffic.',
      heroPrimaryCta: 'Get it on Google Play',
      heroSecondaryCta: 'View screenshots',
      statZonesLabel: 'Day-to-night zones',
      statConesLabel: 'Cones for Monster',
      statThumbLabel: 'Thumb swipe control',
      videoKicker: '01. Gameplay',
      videoTitle: '225 KM/H. 57 near misses. Zero crashes.',
      videoSubtitle: '27 seconds of real 60 FPS Android gameplay.',
      videoStatSpeed: 'KM/H top pace',
      videoStatMisses: 'Near misses',
      videoStatFps: 'FPS capture',
      videoYoutubeCta: 'Watch on YouTube',
      videoPlayAria: 'Play Car Hard Crush gameplay video',
      mechKicker: '02. Mechanics',
      mechTitle: 'Dodge, charge, smash',
      monsterTitle: 'Grab 30 Cones, Go Monster',
      monsterDesc:
        'Collect 30 cones (+10) to trigger Monster tires and smash traffic for CRUNCH! (+60).',
      meterLabel: 'Cone Meter',
      modeNormalBtn: 'Cone Run',
      modeMonsterBtn: 'Monster Mode',
      meterMonsterNote: 'Monster active — plow straight through oncoming traffic.',
      meterNormalNote: '27 more cones needed to trigger Monster mode.',
      slowTitle: 'Slow-Mo',
      slowDesc: 'Slow time with the hourglass to slip through tight gaps and snag cones.',
      weaveTitle: 'Weave Combos',
      weaveDesc: 'Skim past headlights without a scratch to stack WEAVE (+15) multipliers.',
      chaosTitle: 'WARNING: CHAOS AHEAD',
      chaosDesc: 'Pace spikes with tankers, buses, and trucks when the warning sign flashes.',
      zonesKicker: '03. 5 Zones',
      zonesTitle: 'Daylight to blood moon',
      speedLabel: 'Captured speed',
      galKicker: '04. Gallery',
      galTitle: 'Real gameplay frames',
      filterAll: 'All',
      filterPowerups: 'Power-Ups',
      filterZones: 'Zones',
      filterCovers: 'Covers',
      galCtaTitle: 'Get it on Google Play',
      galCtaDesc: 'Free download, offline play, and endless wrong-way chaos.',
      galCtaLink: 'Open store',
      faqKicker: '05. FAQ',
      faqTitle: 'Quick answers',
      faq1Q: 'What is Car Hard Crush?',
      faq1A:
        'Car Hard Crush is a free one-finger wrong-way arcade driving game for Android by Uğur Özdemir. Swipe against oncoming traffic across 5 day-to-night zones, chain WEAVE combos, and smash cars in Monster Mode.',
      faq2Q: 'Can I play Car Hard Crush offline?',
      faq2A: 'Yes. Car Hard Crush is free on Google Play and works fully offline on Android.',
      faq3Q: 'How do you activate Monster Mode?',
      faq3A:
        'Collect 30 orange traffic cones (+10 each) to fill the meter, grow giant Monster wheels, and plow through oncoming traffic for CRUNCH! (+60) bonuses.',
      ctaTitle: 'Hit the wrong lane',
      ctaSubtitle: 'Free offline Android arcade driving on Google Play.',
      ctaDownload: 'Download Free on Google Play',
      ctaCopy: 'Copy Store Link',
      ctaCopied: 'Copied',
      ctaCopyError: 'Copy failed',
      footerMeta: 'Developer: Uğur Özdemir · © 2026 Uğur Özdemir. All rights reserved.',
      footerPlay: 'Google Play Listing',
      footerPrivacy: 'Privacy Policy',
      footerContact: 'Contact',
      footerHome: 'Uğur Özdemir',
      footerLangBtn: 'TR',
      themeToDark: 'Dark',
      themeToLight: 'Light',
      themeAriaDark: 'Switch to dark theme',
      themeAriaLight: 'Switch to light theme',
    },
    tr: {
      pageTitle: 'Car Hard Crush — Ters Yönde Tam Gaz Arcade Yarış',
      navGameplay: 'Oynanış',
      navMechanics: 'Mekanikler',
      navZones: 'Bölgeler',
      navGallery: 'Galeri',
      navFaq: 'SSS',
      heroMeta: 'Android · Ücretsiz · Çevrimdışı Oynanır',
      heroHeadline: 'Ters yönde tam gaz, önüne çıkanı ez.',
      heroSubhead:
        'Tek parmakla ters şeritte sür. 30 koniyi topla, Monster ol, trafiği ez.',
      heroPrimaryCta: "Google Play'de İndir",
      heroSecondaryCta: 'Ekran görüntülerini gör',
      statZonesLabel: 'Gündüzden geceye bölge',
      statConesLabel: 'Monster için koni',
      statThumbLabel: 'Tek parmak kontrol',
      videoKicker: '01. Oynanış',
      videoTitle: '225 KM/H. 57 yakın geçiş. Sıfır kaza.',
      videoSubtitle: 'Android sürümünden 27 saniyelik gerçek 60 FPS oynanış.',
      videoStatSpeed: 'KM/H tepe hız',
      videoStatMisses: 'Yakın geçiş',
      videoStatFps: 'FPS kayıt',
      videoYoutubeCta: "YouTube'da İzle",
      videoPlayAria: 'Car Hard Crush oynanış videosunu oynat',
      mechKicker: '02. Mekanikler',
      mechTitle: 'Sıyrıl, doldur, ez',
      monsterTitle: '30 Koniyi Topla, Monster Ol',
      monsterDesc:
        '30 koni (+10) topla, dev lastiklerle araçları ezerek CRUNCH! (+60) kazan.',
      meterLabel: 'Koni Sayacı',
      modeNormalBtn: 'Normal Sürüş',
      modeMonsterBtn: 'Monster Modu',
      meterMonsterNote: 'Monster aktif — araçları ezerek ilerle.',
      meterNormalNote: 'Dönüşüm için 27 koni daha gerekiyor.',
      slowTitle: 'Slow-Mo',
      slowDesc: 'Kum saatiyle zamanı yavaşlat, dar aralıklardan hasarsız geç.',
      weaveTitle: 'Weave Komboları',
      weaveDesc: 'Araçların yanından kıl payı geçip WEAVE (+15) çarpanını büyüt.',
      chaosTitle: 'WARNING: CHAOS AHEAD',
      chaosDesc: 'Uyarı tabelasıyla tempo artar; tankerler, otobüsler ve kamyonlar üst üste gelir.',
      zonesKicker: '03. 5 Bölge',
      zonesTitle: 'Gündüzden kanlı aya',
      speedLabel: 'Ekran görüntüsü hızı',
      galKicker: '04. Galeri',
      galTitle: 'Oyundan gerçek kareler',
      filterAll: 'Tümü',
      filterPowerups: 'Güçlendiriciler',
      filterZones: 'Bölgeler',
      filterCovers: 'Kapaklar',
      galCtaTitle: "Google Play'de İndir",
      galCtaDesc: 'Ücretsiz indir, çevrimdışı oyna ve ters şeritte rekor kır.',
      galCtaLink: 'Mağazayı aç',
      faqKicker: '05. SSS',
      faqTitle: 'Kısa yanıtlar',
      faq1Q: 'Car Hard Crush nasıl bir oyun?',
      faq1A:
        'Car Hard Crush, Uğur Özdemir tarafından geliştirilen ücretsiz ve tek parmakla oynanan Android ters yön arcade sürüş oyunudur. 5 bölgede WEAVE komboları kurar, Monster Modu ile araçları ezersin.',
      faq2Q: 'Car Hard Crush çevrimdışı oynanır mı?',
      faq2A: 'Evet. Google Play’de ücretsizdir ve Android’de tamamen internetsiz oynanabilir.',
      faq3Q: 'Monster Modu nasıl açılır?',
      faq3A:
        '30 turuncu trafik konisi (+10) toplayarak sayacı doldur, dev lastiklerle karşıdan gelen araçları ezerek CRUNCH! (+60) kazan.',
      ctaTitle: 'Ters şeride çık',
      ctaSubtitle: "Google Play'de ücretsiz ve çevrimdışı Android arcade sürüş.",
      ctaDownload: "Google Play'de Ücretsiz İndir",
      ctaCopy: 'Bağlantıyı Kopyala',
      ctaCopied: 'Kopyalandı',
      ctaCopyError: 'Kopyalanamadı',
      footerMeta: 'Geliştirici: Uğur Özdemir · © 2026 Uğur Özdemir. Tüm hakları saklıdır.',
      footerPlay: 'Google Play Sayfası',
      footerPrivacy: 'Gizlilik Politikası',
      footerContact: 'İletişim',
      footerHome: 'Uğur Özdemir',
      footerLangBtn: 'EN',
      themeToDark: 'Koyu',
      themeToLight: 'Açık',
      themeAriaDark: 'Koyu temaya geç',
      themeAriaLight: 'Açık temaya geç',
    },
  };

  var state = {
    locale: 'en',
    theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
    heroIdx: 0,
    driveMode: 'monster',
    zoneIdx: 0,
    galleryFilter: 'all',
    lightboxIdx: null,
  };

  function applyTheme(nextTheme) {
    state.theme = nextTheme;
    var isDark = nextTheme === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('chc-theme', nextTheme);
    } catch (err) {
      // Ignore storage errors in restricted environments
    }

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0F1016' : '#F6F5F0');
    }

    var dict = STRINGS[state.locale];
    var navThemeBtn = document.getElementById('theme-toggle-btn');
    var footerThemeBtn = document.getElementById('footer-theme-btn');
    navThemeBtn.setAttribute('aria-label', isDark ? dict.themeAriaLight : dict.themeAriaDark);
    footerThemeBtn.textContent = isDark ? dict.themeToLight : dict.themeToDark;
  }

  function stepIndex(current, delta, total) {
    return (current + delta + total) % total;
  }

  function getVisibleGalleryItems() {
    if (state.galleryFilter === 'all') {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter(function (item) {
      return item.category === state.galleryFilter;
    });
  }

  // Hero showcase
  function renderHero() {
    var total = HERO_SHOWCASE.length;
    var current = HERO_SHOWCASE[state.heroIdx];
    var prev = HERO_SHOWCASE[stepIndex(state.heroIdx, -1, total)];
    var next = HERO_SHOWCASE[stepIndex(state.heroIdx, 1, total)];

    var mainImg = document.getElementById('hero-main-img');
    var prevImg = document.getElementById('hero-prev-img');
    var nextImg = document.getElementById('hero-next-img');
    var titleEl = document.getElementById('hero-slide-title');
    var countEl = document.getElementById('hero-slide-count');

    mainImg.src = current.src;
    mainImg.alt = current.alt[state.locale];
    prevImg.src = prev.src;
    prevImg.alt = prev.alt[state.locale];
    nextImg.src = next.src;
    nextImg.alt = next.alt[state.locale];
    titleEl.textContent = current.title[state.locale];
    countEl.textContent = state.heroIdx + 1 + ' / ' + total;
  }

  // Mechanics Monster/Normal toggle
  function renderDriveMode() {
    var isMonster = state.driveMode === 'monster';
    var img = document.getElementById('mode-img');
    var tag = document.getElementById('mode-tag');
    var count = document.getElementById('meter-count');
    var fill = document.getElementById('meter-fill');
    var note = document.getElementById('meter-note');
    var normalBtn = document.getElementById('mode-normal-btn');
    var monsterBtn = document.getElementById('mode-monster-btn');
    var dict = STRINGS[state.locale];

    img.src = isMonster ? './images/monster.jpg' : './images/suburb.jpg';
    img.alt = isMonster ? GALLERY_ITEMS[1].alt[state.locale] : GALLERY_ITEMS[4].alt[state.locale];
    tag.textContent = isMonster ? 'CRUNCH! +60' : 'CONES 3/30 · +10';
    count.textContent = isMonster ? '30 / 30' : '3 / 30';
    fill.classList.toggle('meter__fill--normal', !isMonster);
    note.textContent = isMonster ? dict.meterMonsterNote : dict.meterNormalNote;

    normalBtn.setAttribute('aria-pressed', String(!isMonster));
    monsterBtn.setAttribute('aria-pressed', String(isMonster));
    normalBtn.classList.toggle('is-normal-active', !isMonster);
    monsterBtn.classList.toggle('is-monster-active', isMonster);
  }

  // Zones section
  function renderZone() {
    var zone = ZONES[state.zoneIdx];
    var tabs = document.querySelectorAll('.zone-tab');
    var dots = document.querySelectorAll('.sign-dot');

    tabs.forEach(function (tab, idx) {
      tab.setAttribute('aria-selected', String(idx === state.zoneIdx));
    });
    dots.forEach(function (dot, idx) {
      dot.classList.toggle('is-active', idx === state.zoneIdx);
    });

    document.getElementById('zone-sign-title').textContent = zone.signTitle;
    document.getElementById('zone-sign-sub').textContent = zone.signSubtitle[state.locale];
    document.getElementById('zone-time').textContent = zone.timeOfDay[state.locale];
    document.getElementById('zone-speed').textContent =
      STRINGS[state.locale].speedLabel + ': ' + zone.speed;
    document.getElementById('zone-name').textContent = zone.name;
    document.getElementById('zone-desc').textContent = zone.description[state.locale];

    var img = document.getElementById('zone-img');
    img.src = zone.src;
    img.alt = zone.alt[state.locale];
  }

  // Gallery filter + localized card captions
  function renderGallery() {
    var filterBtns = document.querySelectorAll('.gallery-filter-btn');
    filterBtns.forEach(function (btn) {
      btn.setAttribute('aria-selected', String(btn.dataset.filter === state.galleryFilter));
    });

    var cards = document.querySelectorAll('.gallery-card');
    cards.forEach(function (card) {
      var item = GALLERY_ITEMS[Number(card.dataset.index)];
      var visible = state.galleryFilter === 'all' || item.category === state.galleryFilter;
      card.hidden = !visible;
      card.querySelector('.gallery-card__title').textContent = item.title[state.locale];
      card.querySelector('img').alt = item.alt[state.locale];
    });

    var ctaCard = document.getElementById('gallery-cta-card');
    ctaCard.hidden = state.galleryFilter !== 'all';
  }

  // Lightbox
  function renderLightbox() {
    var modal = document.getElementById('lightbox');
    if (state.lightboxIdx === null) {
      modal.hidden = true;
      document.body.style.overflow = '';
      return;
    }

    var visibleItems = getVisibleGalleryItems();
    var item = visibleItems[state.lightboxIdx];
    if (!item) {
      state.lightboxIdx = null;
      modal.hidden = true;
      document.body.style.overflow = '';
      return;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    var img = document.getElementById('lightbox-img');
    img.src = item.src;
    img.alt = item.alt[state.locale];
    document.getElementById('lightbox-title').textContent = item.title[state.locale];
    document.getElementById('lightbox-count').textContent =
      state.lightboxIdx + 1 + ' / ' + visibleItems.length;
    document.getElementById('lightbox-caption').textContent = item.caption[state.locale];
  }

  // Locale update
  function applyLocale(nextLocale) {
    state.locale = nextLocale;
    var dict = STRINGS[nextLocale];
    document.documentElement.lang = nextLocale;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === nextLocale));
    });

    renderHero();
    renderDriveMode();
    renderZone();
    renderGallery();
    renderLightbox();
    applyTheme(state.theme);

    var playBtn = document.getElementById('gameplay-play-btn');
    if (playBtn) {
      playBtn.setAttribute('aria-label', dict.videoPlayAria);
    }
  }

  // Event bindings
  document.getElementById('theme-toggle-btn').addEventListener('click', function () {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('footer-theme-btn').addEventListener('click', function () {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  applyTheme(state.theme);
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLocale(btn.dataset.lang);
    });
  });

  document.getElementById('footer-lang-btn').addEventListener('click', function () {
    applyLocale(state.locale === 'en' ? 'tr' : 'en');
  });

  document.querySelectorAll('[data-hero-step]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var delta = Number(btn.getAttribute('data-hero-step'));
      state.heroIdx = stepIndex(state.heroIdx, delta, HERO_SHOWCASE.length);
      renderHero();
    });
  });

  document.getElementById('mode-normal-btn').addEventListener('click', function () {
    state.driveMode = 'normal';
    renderDriveMode();
  });

  document.getElementById('mode-monster-btn').addEventListener('click', function () {
    state.driveMode = 'monster';
    renderDriveMode();
  });

  document.querySelectorAll('.zone-tab').forEach(function (tab, idx) {
    tab.addEventListener('click', function () {
      state.zoneIdx = idx;
      renderZone();
    });
  });

  document.querySelectorAll('[data-zone-step]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var delta = Number(btn.getAttribute('data-zone-step'));
      state.zoneIdx = stepIndex(state.zoneIdx, delta, ZONES.length);
      renderZone();
    });
  });

  document.getElementById('zone-tablist').addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      state.zoneIdx = stepIndex(state.zoneIdx, 1, ZONES.length);
      renderZone();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      state.zoneIdx = stepIndex(state.zoneIdx, -1, ZONES.length);
      renderZone();
    }
  });

  document.querySelectorAll('.gallery-filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.galleryFilter = btn.dataset.filter;
      state.lightboxIdx = null;
      renderGallery();
      renderLightbox();
    });
  });

  document.querySelectorAll('.gallery-card').forEach(function (card) {
    card.addEventListener('click', function () {
      var item = GALLERY_ITEMS[Number(card.dataset.index)];
      var visibleItems = getVisibleGalleryItems();
      state.lightboxIdx = visibleItems.indexOf(item);
      renderLightbox();
    });
  });

  document.getElementById('lightbox').addEventListener('click', function (event) {
    if (event.target.id === 'lightbox') {
      state.lightboxIdx = null;
      renderLightbox();
    }
  });

  document.getElementById('lightbox-close').addEventListener('click', function () {
    state.lightboxIdx = null;
    renderLightbox();
  });

  document.getElementById('lightbox-prev').addEventListener('click', function () {
    var visibleItems = getVisibleGalleryItems();
    state.lightboxIdx = stepIndex(state.lightboxIdx, -1, visibleItems.length);
    renderLightbox();
  });

  document.getElementById('lightbox-next').addEventListener('click', function () {
    var visibleItems = getVisibleGalleryItems();
    state.lightboxIdx = stepIndex(state.lightboxIdx, 1, visibleItems.length);
    renderLightbox();
  });

  window.addEventListener('keydown', function (event) {
    if (state.lightboxIdx === null) {
      return;
    }
    var visibleItems = getVisibleGalleryItems();
    if (event.key === 'Escape') {
      state.lightboxIdx = null;
      renderLightbox();
    } else if (event.key === 'ArrowRight') {
      state.lightboxIdx = stepIndex(state.lightboxIdx, 1, visibleItems.length);
      renderLightbox();
    } else if (event.key === 'ArrowLeft') {
      state.lightboxIdx = stepIndex(state.lightboxIdx, -1, visibleItems.length);
      renderLightbox();
    }
  });

  // Lite YouTube embed (loads iframe only on click)
  var gameplayPlayBtn = document.getElementById('gameplay-play-btn');
  if (gameplayPlayBtn) {
    gameplayPlayBtn.addEventListener('click', function () {
      var videoId = gameplayPlayBtn.getAttribute('data-video-id');
      var box = document.getElementById('gameplay-video-box');
      if (!videoId || !box) {
        return;
      }
      var iframe = document.createElement('iframe');
      iframe.className = 'video-lite__iframe';
      iframe.src =
        'https://www.youtube-nocookie.com/embed/' +
        videoId +
        '?autoplay=1&rel=0&playsinline=1';
      iframe.title = 'Car Hard Crush Gameplay — 225 km/h. 57 near misses. Zero crashes.';
      iframe.setAttribute(
        'allow',
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
      );
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.allowFullscreen = true;
      box.innerHTML = '';
      box.appendChild(iframe);
    });
  }

  // Copy store link
  var copyBtn = document.getElementById('copy-link-btn');
  var copyLabel = document.getElementById('copy-link-label');
  var copyTimer = null;

  copyBtn.addEventListener('click', function () {
    var onSuccess = function () {
      copyLabel.textContent = STRINGS[state.locale].ctaCopied;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        copyLabel.textContent = STRINGS[state.locale].ctaCopy;
      }, 2600);
    };

    var onError = function () {
      copyLabel.textContent = STRINGS[state.locale].ctaCopyError;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        copyLabel.textContent = STRINGS[state.locale].ctaCopy;
      }, 2600);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PLAY_STORE_URL).then(onSuccess, onError);
    } else {
      try {
        var input = document.createElement('input');
        input.value = PLAY_STORE_URL;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        onSuccess();
      } catch (err) {
        onError();
      }
    }
  });
})();
