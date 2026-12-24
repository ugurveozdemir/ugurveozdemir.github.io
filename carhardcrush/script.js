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
        en: 'Bright, wide-open starting stretch. Chain orange traffic cones (+10 each) to charge your first Monster transformation fast.',
        tr: 'Geniş görüş açılı güneşli başlangıç etabı. Ardışık turuncu koni sıralarını toplayarak (+10) ilk Monster dönüşümünü hızla doldur.',
      },
      highlights: {
        en: 'Cone chains · Suburban streets · Opening speed ramp',
        tr: 'Koni zincirleri · Banliyö evleri · İlk ısınma temposu',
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
        en: 'Traffic tightens between high-rises and elevated rail tracks. Brace for heavy tankers when WARNING: CHAOS AHEAD appears.',
        tr: 'Yüksek binalar ve tren viyadüğü arasında trafik yoğunlaşıyor. WARNING: CHAOS AHEAD tabelası belirdiğinde tankerlere dikkat et.',
      },
      highlights: {
        en: 'Chaos waves · Elevated train · Heavy tanker trucks',
        tr: 'Chaos dalgaları · Tren viyadüğü · Tanker kamyonlar',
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
        en: 'Big rigs and school buses fill the lanes beneath an amber sky. Slip through tight gaps to build Weave x3 multipliers.',
        tr: 'Turuncu ufuk çizgisi altında tırlar ve okul otobüsleri şeritleri dolduruyor. Dar aralıklardan geçip Weave x3 kombolarını büyüt.',
      },
      highlights: {
        en: 'Weave combos · Heavy trucks · Amber sunset glow',
        tr: 'Weave komboları · Ağır vasıtalar · Gün batımı ışığı',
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
        en: 'Past 170 KM/H, tall pines and crimson dusk narrow your sightlines. Well-timed Slow-Mo runs shine through this stretch.',
        tr: 'Hız 170 KM/H bandını aşarken kızıl gökyüzü ve sık çam ormanı görüş hattını daraltıyor. Slow-Mo zamanlaması burada hayat kurtarır.',
      },
      highlights: {
        en: 'Crimson dusk · High velocity · Sweeping curves',
        tr: 'Kızıl alacakaranlık · Yüksek hız · Keskin virajlar',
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
        en: 'Maximum night-time tempo. Blaze past traffic at 195 KM/H beneath the blood moon and push every combo to the limit.',
        tr: 'Gecenin en yüksek temposu. Kanlı ayın altında 195 KM/H hızla ters şeritte ak, yakın geçişlerle rekor skoru zorla.',
      },
      highlights: {
        en: '195 KM/H pace · Night atmosphere · Massive combos',
        tr: '195 KM/H tempo · Gece atmosferi · Büyük kombolar',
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
      navFeatures: 'Features',
      navGallery: 'Gallery',
      navFaq: 'FAQ',
      heroMeta: 'Android · Free Download · Offline Play',
      heroHeadline: 'Wrong way, full speed. Crush everything.',
      heroSubhead:
        'Swipe lanes with one thumb, grab 30 cones, trigger giant Monster wheels, and smash oncoming traffic across 5 day-to-night zones.',
      heroPrimaryCta: 'Get it on Google Play',
      heroSecondaryCta: 'View screenshots',
      statZonesLabel: 'Highway zones',
      statZonesNote: 'Day to night',
      statConesLabel: 'Cone goal',
      statConesNote: 'Triggers Monster mode',
      statThumbLabel: 'Thumb control',
      statThumbNote: 'Instant lane swipes',
      videoKicker: '01. Gameplay Video',
      videoTitle: '225 KM/H. 57 near misses. Zero crashes.',
      videoSubtitle:
        'Watch 27 seconds of real 60 FPS wrong-way slalom gameplay straight from Car Hard Crush on Android. Click play to stream directly here.',
      videoStatSpeed: 'KM/H top pace',
      videoStatMisses: 'Near misses',
      videoStatFps: 'FPS capture',
      videoYoutubeCta: 'Watch on YouTube',
      videoPlayAria: 'Play Car Hard Crush gameplay video',
      mechKicker: '02. Core Mechanics',
      mechTitle: 'Speed, close calls, and pure destruction',
      mechSubtitle:
        'Every run is built for sharp reflexes. Take risks in oncoming lanes to grow your multiplier and unlock Monster mode.',
      monsterTitle: 'Grab 30 Cones, Go Monster',
      monsterDesc:
        'Collect orange traffic cones (+10 each) to fill the 30-cone meter. Once Monster tires kick in, plow straight through traffic for CRUNCH! (+60) bonuses.',
      meterLabel: 'Cone Meter',
      modeNormalBtn: 'Cone Run',
      modeMonsterBtn: 'Monster Mode',
      meterMonsterNote: 'Monster active — plow straight through oncoming traffic.',
      meterNormalNote: '27 more cones needed to trigger Monster mode.',
      slowTitle: 'Slow Down Time with Slow-Mo',
      slowDesc:
        'Trigger the hourglass power-up when lanes lock up. Thread narrow bridges and grab every cone while oncoming cars crawl.',
      weaveTitle: 'Weave Combos',
      weaveDesc:
        'Skim past headlights without a scratch. Each close call increments your WEAVE multiplier and awards instant +15 bonus points.',
      chaosTitle: 'WARNING: CHAOS AHEAD',
      chaosDesc:
        'When the black-and-yellow overhead gantry flashes, the pace spikes. Keep your cool as tankers, buses, and trucks close the gap.',
      zonesKicker: '03. 5 Dynamic Zones',
      zonesTitle: 'One highway from daylight to blood moon',
      zonesSubtitle:
        'Every zone shifts lighting, skyline, and traffic pace. Select a stop on the highway route below to preview it.',
      speedLabel: 'Captured speed',
      featKicker: '04. Why Car Hard Crush?',
      featTitle: 'Fast launch, immediate arcade action',
      featSubtitle:
        'Created by Uğur Özdemir with a strict focus on punchy mobile arcade driving.',
      feat1Title: 'One-Thumb Swiping',
      feat1Desc:
        'No cluttered buttons. Flick left or right for crisp lane changes past 190 KM/H.',
      feat2Title: 'Play Offline Anywhere',
      feat2Desc:
        'Jump straight into a run on the commute or a quick break without needing a connection.',
      feat3Title: 'Comic Impact Popups',
      feat3Desc:
        'Punchy CRUNCH! and WEAVE x3! bursts make every near miss and smash pop off the screen.',
      feat4Title: 'Cone → Monster Loop',
      feat4Desc:
        'Chasing 30 cones turns defensive dodging into an offensive smashing spree.',
      feat5Title: 'Escalating Traffic Waves',
      feat5Desc:
        'Cars, school buses, tanker trucks, and Chaos warnings keep every stretch unpredictable.',
      feat6Title: 'Chase Your Best Run',
      feat6Desc:
        'Live speedometer and best-score tracking (like 25,576 in the showcase) keep one more run tempting.',
      galKicker: '05. Screenshots',
      galTitle: 'Real frames from the game',
      galSubtitle: 'Click any screenshot to enlarge and browse with keyboard arrows.',
      filterAll: 'All',
      filterPowerups: 'Power-Ups',
      filterZones: 'Zones',
      filterCovers: 'Covers',
      galCtaTitle: 'Get it on Google Play',
      galCtaDesc: 'Free download, offline play, and endless wrong-way chaos.',
      galCtaLink: 'Open store',
      faqKicker: '06. FAQ',
      faqTitle: 'Quick answers about Car Hard Crush',
      faqSubtitle:
        'Everything you need to know about gameplay, offline play, and Android download.',
      faq1Q: 'What is Car Hard Crush?',
      faq1A:
        'Car Hard Crush is a free one-finger wrong-way arcade driving game for Android developed by Uğur Özdemir. You swipe between highway lanes against oncoming traffic, chain WEAVE close-call combos, collect cones, and smash cars in Monster Mode.',
      faq2Q: 'Can I play Car Hard Crush offline?',
      faq2A:
        'Yes. Car Hard Crush works fully offline on Android, so you can play quick arcade runs anywhere without an internet connection.',
      faq3Q: 'How do you activate Monster Mode in Car Hard Crush?',
      faq3A:
        'Collect 30 orange traffic cones (+10 points each) during a run to fill the cone meter. Once full, your car grows giant Monster tires and lets you smash straight through oncoming vehicles for CRUNCH! (+60) bonuses.',
      faq4Q: 'How many highway zones are in Car Hard Crush?',
      faq4A:
        'Car Hard Crush features 5 continuous day-to-night zones: Suburb, Downtown, Industrial, Pine Forest, and Witch Town, each with its own atmosphere, speed ramp, and traffic intensity.',
      faq5Q: 'Is Car Hard Crush free to download?',
      faq5A: 'Yes, Car Hard Crush is free to download on Google Play for Android devices.',
      ctaTitle: 'Ready to hit the wrong lane?',
      ctaSubtitle:
        'Download Car Hard Crush free on Google Play and see how far your next high-speed run takes you.',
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
      navFeatures: 'Özellikler',
      navGallery: 'Galeri',
      navFaq: 'SSS',
      heroMeta: 'Android · Ücretsiz · Çevrimdışı Oynanır',
      heroHeadline: 'Ters yönde tam gaz, önüne çıkanı ez.',
      heroSubhead:
        'Tek parmakla şerit değiştir, 30 koniyi topla, dev tekerlekli Monster modunu aç ve gündüzden geceye 5 bölgede trafik kaosunu yar.',
      heroPrimaryCta: "Google Play'de İndir",
      heroSecondaryCta: 'Ekran görüntülerini gör',
      statZonesLabel: 'Farklı bölge',
      statZonesNote: 'Gündüzden geceye',
      statConesLabel: 'Koni hedefi',
      statConesNote: 'Monster modunu açar',
      statThumbLabel: 'Parmak kontrol',
      statThumbNote: 'Anlık şerit geçişi',
      videoKicker: '01. Oynanış Videosu',
      videoTitle: '225 KM/H. 57 yakın geçiş. Sıfır kaza.',
      videoSubtitle:
        'Car Hard Crush Android sürümünden 60 FPS gerçek ters şerit slalom oynanışını 27 saniyede izle. Oynat tuşuna basıp doğrudan burada izleyebilirsin.',
      videoStatSpeed: 'KM/H tepe hız',
      videoStatMisses: 'Yakın geçiş',
      videoStatFps: 'FPS kayıt',
      videoYoutubeCta: "YouTube'da İzle",
      videoPlayAria: 'Car Hard Crush oynanış videosunu oynat',
      mechKicker: '02. Oyun Mekaniği',
      mechTitle: 'Hız, yakın geçiş ve saf yıkım',
      mechSubtitle:
        'Her tur kısa sürer ama refleksleri sonuna kadar zorlar. Şeritte kalmak yerine risk al, kombo zincirini büyüt.',
      monsterTitle: '30 Koniyi Topla, Monster Ol',
      monsterDesc:
        'Yoldaki turuncu konileri (+10) toplayarak sayacı 30’a ulaştır. Dev tekerleklerle dönüşünce karşıdan gelen araçları ezerek CRUNCH! (+60) puan kazanırsın.',
      meterLabel: 'Koni Sayacı',
      modeNormalBtn: 'Normal Sürüş',
      modeMonsterBtn: 'Monster Modu',
      meterMonsterNote: 'Monster dönüşümü aktif — araçları ezerek ilerle.',
      meterNormalNote: 'Dönüşüm için 27 koni daha gerekiyor.',
      slowTitle: 'Slow-Mo ile Zamanı Yavaşlat',
      slowDesc:
        'Trafik sıkıştığında kum saati güçlendiricisiyle zamanı yavaşlat. Çelik köprü gibi dar geçişlerden hasarsız sıyrıl ve koni dizilerini kaçırma.',
      weaveTitle: 'Weave Komboları',
      weaveDesc:
        'Araçlara çarpmadan kıl payı yanlarından geç. Her yakın geçiş WEAVE çarpanını yükseltir ve anlık +15 bonus puan ekler.',
      chaosTitle: 'WARNING: CHAOS AHEAD',
      chaosDesc:
        'Üst geçitte sarı-siyah uyarı tabelası belirdiğinde vites büyür. Tankerler, okul otobüsleri ve kamyonlar üst üste gelirken soğukkanlılığını koru.',
      zonesKicker: '03. 5 Dinamik Bölge',
      zonesTitle: 'Gündüzden kanlı aya tek otoyol',
      zonesSubtitle:
        'Her bölge kendi ışık atmosferini, trafik yoğunluğunu ve yol hızını getirir. Rotadaki duraklara tıklayıp geçişleri incele.',
      speedLabel: 'Ekran görüntüsü hızı',
      featKicker: '04. Neden Car Hard Crush?',
      featTitle: 'Sade açılış, anında aksiyon',
      featSubtitle:
        'Geliştirici Uğur Özdemir tarafından doğrudan mobil arcade hissiyatına odaklanarak tasarlandı.',
      feat1Title: 'Tek Parmakla Kaydır',
      feat1Desc:
        'Karmaşık tuşlar yok. Parmağını sağa veya sola kaydırarak 190+ KM/H hızda anında şerit değiştir.',
      feat2Title: 'Çevrimdışı Oynanabilir',
      feat2Desc:
        'İnternet bağlantısı gerekmeden metroda, uçakta ya da kısa molalarda hemen piste çık.',
      feat3Title: 'Çizgi Roman Efektleri',
      feat3Desc:
        'Her yakın geçiş ve ezme anında ekrana vuran CRUNCH! ve WEAVE x3! tepkileriyle yüksek vuruş hissi.',
      feat4Title: 'Koni → Monster Döngüsü',
      feat4Desc:
        '30 koniyi doldurup kısa süreli yenilmezlik ve ezme gücüne ulaşmak risk almayı ödüllendirir.',
      feat5Title: 'Yükselen Trafik Çeşitliliği',
      feat5Desc:
        'Otomobillerden tanker kamyonlara, otobüslerden Chaos dalgalarına kadar her metre farklı tepki ister.',
      feat6Title: 'Kendi Rekorunu Kır',
      feat6Desc:
        'Canlı hız göstergesi ve üst skor takibiyle (örneğin 25.576 puan gibi) her koşuda çıtayı yükselt.',
      galKicker: '05. Ekran Görüntüleri',
      galTitle: 'Oyunun içinden gerçek kareler',
      galSubtitle: 'Büyütmek ve ok tuşlarıyla gezmek için herhangi bir ekran görüntüsüne tıkla.',
      filterAll: 'Tümü',
      filterPowerups: 'Güçlendiriciler',
      filterZones: 'Bölgeler',
      filterCovers: 'Kapaklar',
      galCtaTitle: "Google Play'de İndir",
      galCtaDesc: 'Ücretsiz indir, çevrimdışı oyna ve ters şeritte rekor kır.',
      galCtaLink: 'Mağazayı aç',
      faqKicker: '06. Sık Sorulan Sorular',
      faqTitle: 'Car Hard Crush hakkında merak edilenler',
      faqSubtitle:
        'Oynanış, çevrimdışı mod ve Android indirme hakkında kısa yanıtlar.',
      faq1Q: 'Car Hard Crush nasıl bir oyun?',
      faq1A:
        'Car Hard Crush, Uğur Özdemir tarafından geliştirilen ücretsiz ve tek parmakla oynanan bir Android ters yön arcade sürüş oyunudur. Karşıdan gelen trafiğe karşı şerit değiştirir, WEAVE komboları kurar, koni toplar ve Monster Modu ile araçları ezersin.',
      faq2Q: 'Car Hard Crush internetsiz (çevrimdışı) oynanır mı?',
      faq2A:
        'Evet. Car Hard Crush Android cihazlarda tamamen çevrimdışı oynanabilir; internet bağlantısı olmadan her yerde hızlı turlar atabilirsin.',
      faq3Q: 'Car Hard Crush’ta Monster Modu nasıl açılır?',
      faq3A:
        'Tur sırasında 30 adet turuncu trafik konisi (her biri +10 puan) toplayarak koni sayacını doldur. Sayaç dolduğunda aracın dev Monster lastiklerine geçer ve karşıdan gelen araçları ezerek CRUNCH! (+60) bonusu kazanırsın.',
      faq4Q: 'Car Hard Crush’ta kaç bölge var?',
      faq4A:
        'Oyunda gündüzden geceye kesintisiz ilerleyen 5 farklı otoyol bölgesi bulunur: Suburb, Downtown, Industrial, Pine Forest ve Witch Town.',
      faq5Q: 'Car Hard Crush ücretsiz mi?',
      faq5A: 'Evet, Car Hard Crush’ı Android için Google Play’den ücretsiz indirebilirsin.',
      ctaTitle: 'Piste çıkmaya hazır mısın?',
      ctaSubtitle:
        'Car Hard Crush’ı Google Play’den ücretsiz indir ve ters şeritte kendi rekorunu yazmaya başla.',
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
    document.getElementById('zone-highlights').textContent = zone.highlights[state.locale];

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
