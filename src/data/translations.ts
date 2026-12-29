import { Language } from './config';

export interface Translations {
  nav: {
    courses: string;
    lab: string;
    videos: string;
    team: string;
    advice: string;
    login: string;
    greeting: string;
    editProfile: string;
    menu: string;
    close: string;
  };
  splash: {
    loading: string;
  };
  hero: {
    location: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaEnroll: string;
    ctaVideos: string;
    ctaAdvice: string;
    statTuitionLabel: string;
    statTuitionValue: string;
    statScheduleLabel: string;
    statScheduleValue: string;
    statTracksLabel: string;
    statTracksValue: string;
    welcomeHint: string;
  };
  courses: {
    kicker: string;
    title: string;
    subtitle: string;
    roboticsTitle: string;
    roboticsSubtitle: string;
    roboticsDesc: string;
    roboticsMeta: string;
    codingTitle: string;
    codingSubtitle: string;
    codingDesc: string;
    codingMeta: string;
    enrollBtn: string;
    extraTitle: string;
    extraToggleShow: string;
    extraToggleHide: string;
    extraNote: string;
    tuitionSuffix: string;
    scheduleShort: string;
  };
  matcher: {
    kicker: string;
    title: string;
    step1Q: string;
    step1OptA: string;
    step1OptB: string;
    step2Q: string;
    step2OptA: string;
    step2OptB: string;
    resultLabel: string;
    roboticsReason: string;
    codingReason: string;
    enrollRecommended: string;
    restart: string;
    stepPrefix: string;
  };
  lab: {
    kicker: string;
    title: string;
    subtitle: string;
    roboticsTab: string;
    codingTab: string;
    radarToggle: string;
    servoToggle: string;
    ledToggle: string;
    distanceLabel: string;
    angleLabel: string;
    statusActive: string;
    statusStandby: string;
    ledSafe: string;
    ledWarning: string;
    presetGreeting: string;
    presetCounter: string;
    greetingPreviewTitle: string;
    greetingPreviewSub: string;
    greetingInputLabel: string;
    counterLabel: string;
    reset: string;
  };
  videos: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterRobotics: string;
    filterCoding: string;
    watchBtn: string;
    openYoutube: string;
    instructorLabel: string;
    closeModal: string;
  };
  showcase: {
    kicker: string;
    title: string;
    subtitle: string;
    tiltHint: string;
  };
  attendance: {
    kicker: string;
    title: string;
    subtitle: string;
    present: string;
    excused: string;
    pending: string;
    colStudent: string;
    colDay: string;
    colTopic: string;
    colStatus: string;
    resetDemo: string;
    helper: string;
  };
  exam: {
    kicker: string;
    title: string;
    subtitle: string;
    point1Title: string;
    point1Desc: string;
    point2Title: string;
    point2Desc: string;
    certTitle: string;
    certIssuedTo: string;
    certDefaultName: string;
    certCourse: string;
    certIdLabel: string;
    certSignedBy: string;
  };
  team: {
    kicker: string;
    title: string;
    subtitle: string;
    leadershipTag: string;
    mentorTag: string;
  };
  advice: {
    kicker: string;
    title: string;
    subtitle: string;
    recipientBadge: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    copyBtn: string;
    copied: string;
    telegramBtn: string;
    errorRequired: string;
    successTitle: string;
    successDesc: string;
    newAdvice: string;
    envelopeTo: string;
    envelopeFrom: string;
    envelopeTeamNote: string;
    envelopeEmptyMsg: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    editBtn: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
    copyBtn: string;
    copied: string;
    callBtn: string;
    mapTitle: string;
    editModalTitle: string;
    editModalSubtitle: string;
    labelPlaceholder: string;
    phonePlaceholder: string;
    addNumber: string;
    saveBtn: string;
    resetBtn: string;
    cancelBtn: string;
    deleteBtn: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    teamCredit: string;
    editPhones: string;
    rights: string;
  };
  profileModal: {
    title: string;
    subtitle: string;
    firstName: string;
    firstNamePlaceholder: string;
    lastName: string;
    lastNamePlaceholder: string;
    gender: string;
    male: string;
    female: string;
    saveBtn: string;
    skipBtn: string;
    removeBtn: string;
    errorName: string;
  };
  enrollModal: {
    title: string;
    subtitle: string;
    courseLabel: string;
    levelLabel: string;
    beginner: string;
    intermediate: string;
    advanced: string;
    firstName: string;
    lastName: string;
    gender: string;
    phone: string;
    phonePlaceholder: string;
    summaryTitle: string;
    summaryCourse: string;
    summaryLevel: string;
    summaryTuition: string;
    summarySchedule: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
    copySummary: string;
    sendTelegram: string;
    errorRequired: string;
  };
}

export const translations: Record<Language, Translations> = {
  uz: {
    nav: {
      courses: 'Kurslar',
      lab: 'Mini Lab',
      videos: 'Darsliklar',
      team: 'Jamoa',
      advice: 'Maslahat',
      login: 'Kirish',
      greeting: 'Salom',
      editProfile: 'Profilni tahrirlash',
      menu: 'Menyu',
      close: 'Yopish',
    },
    splash: {
      loading: 'Oltinko‘l · Robototexnika va Dasturlash Akademiyasi',
    },
    hero: {
      location: 'Andijon viloyati · Oltinko‘l tumani · Markaziy pochta yaqinida',
      titleLine1: 'Kelajak kasblarini',
      titleLine2: 'amaliyotda o‘rganing',
      subtitle:
        'CAMPUS AYTI — robototexnika va boshlang‘ich dasturlashni sodda, tizimli va haqiqiy mini-loyihalar orqali o‘rgatadigan zamonaviy akademiya.',
      ctaEnroll: 'Kursga yozilish',
      ctaVideos: 'YouTube darslarni ko‘rish',
      ctaAdvice: 'Maslahat berish',
      statTuitionLabel: 'Oylik to‘lov',
      statTuitionValue: '350 000 so‘m / oy',
      statScheduleLabel: 'Dars jadvali',
      statScheduleValue: 'Haftada 3 kun + Yakshanba qo‘shimcha dars',
      statTracksLabel: 'Asosiy yo‘nalishlar',
      statTracksValue: 'Robototexnika & Dasturlash',
      welcomeHint: 'Profilingizni kiritsangiz, ro‘yxatdan o‘tish va sertifikat avtomatik to‘ldiriladi.',
    },
    courses: {
      kicker: 'Ta‘lim dasturlari',
      title: 'Ikki asosiy yo‘nalish va qo‘shimcha modullar',
      subtitle: 'Har bir dars amaliy loyiha bilan mustahkamlanadi. Nazariya emas, qo‘l bilan yig‘ish va kod yozish.',
      roboticsTitle: 'Robototexnika',
      roboticsSubtitle: 'Arduino · Sensorlar · Servo tizimlar',
      roboticsDesc:
        'Ultrasonik masofa o‘lchagich, servo motorlar, LED signal sxemalari va oddiy aqlli qurilmalarni noldan yig‘ish.',
      roboticsMeta: '350 000 so‘m / oy · Amaliy laboratoriya',
      codingTitle: 'Boshlang‘ich dasturlash',
      codingSubtitle: 'Algoritm · Veb asoslari · Mini-ilova',
      codingDesc:
        'Mantiqiy fikrlash, dasturlash asoslari, birinchi salomlashish sahifasi va interaktiv hisoblagich kabi loyihalar.',
      codingMeta: '350 000 so‘m / oy · Mentor ko‘magi',
      enrollBtn: 'Shu kursga yozilish',
      extraTitle: 'Qo‘shimcha / Maxsus modullar katalogi',
      extraToggleShow: 'Modullarni ko‘rish',
      extraToggleHide: 'Ro‘yxatni yopish',
      extraNote: 'Asosiy dastur doirasida yoki alohida maxsus modul sifatida o‘qitiladi.',
      tuitionSuffix: 'so‘m / oy',
      scheduleShort: 'Haftada 3 kun + Yakshanba qo‘shimcha',
    },
    matcher: {
      kicker: 'Yo‘nalish tanlash',
      title: '2 qadamda mos kursni toping',
      step1Q: 'Sizni ko‘proq qaysi mashg‘ulot qiziqtiradi?',
      step1OptA: 'Sensorlar, simlar va aqlli qurilmalar yig‘ish',
      step1OptB: 'Ekran, kod, sayt va interaktiv ilovalar yaratish',
      step2Q: 'Qaysi natija sizga yaqinroq?',
      step2OptA: 'O‘z qo‘lim bilan ishlaydigan robot yoki radar yasash',
      step2OptB: 'O‘z birinchi veb-sahifam yoki dasturimni chiqarish',
      resultLabel: 'Sizga tavsiya etilgan yo‘nalish',
      roboticsReason: 'Amaliy qurilmalar va muhandislik fikrlash sizga juda mos keladi.',
      codingReason: 'Algoritmlar va vizual dasturlar yaratishda tez natijaga erishasiz.',
      enrollRecommended: 'Tavsiya bo‘yicha yozilish',
      restart: 'Qaytadan boshlash',
      stepPrefix: 'Qadam',
    },
    lab: {
      kicker: 'Interaktiv Mini Lab',
      title: 'Dars jarayonini hoziroq sinab ko‘ring',
      subtitle: 'Sensorlarni yoqib ko‘ring yoki tayyor kod namunalarini jonli boshqaring.',
      roboticsTab: 'Robototexnika simulyatori',
      codingTab: 'Dasturlash jonli namuna',
      radarToggle: 'Ultrasonik Radar',
      servoToggle: 'Servo Sweep',
      ledToggle: 'LED Alert',
      distanceLabel: 'Aniqlangan masofa',
      angleLabel: 'Servo burchagi',
      statusActive: 'Faol',
      statusStandby: 'Kutish holati',
      ledSafe: 'Normal signal',
      ledWarning: 'Ogohlantirish signali',
      presetGreeting: 'Greeting Card',
      presetCounter: 'Counter',
      greetingPreviewTitle: 'Salom, kelajak muhandisi!',
      greetingPreviewSub: 'CAMPUS AYTI — birinchi dasturingiz muvaffaqiyatli ishga tushdi.',
      greetingInputLabel: 'Ismingizni yozing',
      counterLabel: 'Bosishlar soni',
      reset: 'Qayta tiklash',
    },
    videos: {
      kicker: 'YouTube Darsliklar',
      title: 'Ochiq video darslar va amaliy sharhlar',
      subtitle: 'Ustozlarimiz tayyorlagan darslarni filtrlang va modal oynada tomosha qiling.',
      filterAll: 'Barchasi',
      filterRobotics: 'Robototexnika',
      filterCoding: 'Dasturlash',
      watchBtn: 'Darsni ko‘rish',
      openYoutube: 'YouTube’da ochish',
      instructorLabel: 'Ustoz',
      closeModal: 'Yopish',
    },
    showcase: {
      kicker: 'Akademiya makoni',
      title: 'Zonalar bo‘yicha virtual ko‘rish',
      subtitle: 'Sichqonchani karta ustida harakatlantirib 3D burilishni sinang va zonalarni almashtiring.',
      tiltHint: '3D ko‘rinish · Zona tanlang',
    },
    attendance: {
      kicker: 'Davomat nazorati',
      title: 'Haftalik darslar va davomat namunasi',
      subtitle: 'Holat tugmasini bosib sinab ko‘ring. O‘zgarishlar brauzeringiz xotirasida saqlanadi.',
      present: 'Keldi',
      excused: 'Sababli',
      pending: 'Kutilmoqda',
      colStudent: 'O‘quvchi',
      colDay: 'Dars kuni',
      colTopic: 'Mavzu',
      colStatus: 'Holat',
      resetDemo: 'Namunani tiklash',
      helper: 'Izoh: Holatni o‘zgartirish uchun qator oxiridagi tugmani bosing.',
    },
    exam: {
      kicker: '1-Oylik AI Imtihon & Sertifikat',
      title: 'Bilimingizni har oyda amalda tekshiring',
      subtitle:
        'Birinchi oy yakunida qisqa ko‘nikma tekshiruvi va amaliy mini-loyiha himoyasi o‘tkaziladi.',
      point1Title: 'Oylik ko‘nikma tekshiruvi',
      point1Desc: 'O‘tilgan mavzular bo‘yicha aniq savollar va amaliy vazifalar orqali o‘sish ko‘rsatkichi.',
      point2Title: 'Amaliy mini-loyiha va sertifikat',
      point2Desc: 'Tayyor ishlaydigan kichik loyiha himoyasi va tekshiruv kodiga ega sertifikat namunasi.',
      certTitle: 'Muvaffaqiyat Sertifikati',
      certIssuedTo: 'Taqdim etiladi',
      certDefaultName: 'Sizning Ism Familiyangiz',
      certCourse: 'Robototexnika & Boshlang‘ich dasturlash (1-oy)',
      certIdLabel: 'Namuna kodi',
      certSignedBy: 'Direktor Nursaid',
    },
    team: {
      kicker: 'Bizning jamoa',
      title: 'Akademiya ustozlari va rahbariyati',
      subtitle: 'Har bir o‘quvchining natijasi uchun mas‘ul tajribali jamoa.',
      leadershipTag: 'Rahbariyat',
      mentorTag: 'Mentorlik',
    },
    advice: {
      kicker: 'Maslahat & Takliflar',
      title: 'Direktor Nursaidga to‘g‘ridan-to‘g‘ri murojaat',
      subtitle: 'Fikringiz, savolingiz yoki taklifingizni yozing — o‘ng tomonda maktub ko‘rinishi jonli yangilanadi.',
      recipientBadge: 'Direktor Nursaidga yuboriladi',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan: Sardorbek',
      contactLabel: 'Telefon yoki Telegram',
      contactPlaceholder: '+998 90 000 00 00 / @username',
      subjectLabel: 'Mavzu',
      subjectPlaceholder: 'Masalan: Dars jadvali yoki yangi kurs taklifi',
      messageLabel: 'Taklif matni',
      messagePlaceholder: 'Fikr va takliflaringizni batafsil yozing...',
      submitBtn: 'Taklifni tayyorlash',
      copyBtn: 'Matnni nusxalash',
      copied: 'Nusxalandi',
      telegramBtn: 'Telegram orqali yuborish',
      errorRequired: 'Iltimos, ism, aloqa ma‘lumoti va taklif matnini kiriting.',
      successTitle: 'Murojaatingiz tayyorlandi',
      successDesc: 'Quyidagi tugmalar orqali matnni nusxalab yoki Telegram’da direktor Nursaidga yuborishingiz mumkin.',
      newAdvice: 'Yangi taklif yozish',
      envelopeTo: 'Qabul qiluvchi: Direktor Nursaid',
      envelopeFrom: 'Yuboruvchi',
      envelopeTeamNote: 'Jamoa nazorati: Ruxshona, Javlonbek',
      envelopeEmptyMsg: 'Taklif matningiz shu yerda ko‘rinadi...',
    },
    contact: {
      kicker: 'Aloqa va manzil',
      title: 'Oltinko‘l markazida kutib olamiz',
      subtitle: 'Telefon raqamlarni tahrirlashingiz, nusxalashingiz yoki to‘g‘ridan-to‘g‘ri qo‘ng‘iroq qilishingiz mumkin.',
      editBtn: 'Aloqa raqamlarini tahrirlash',
      addressLabel: 'Manzil',
      addressValue: 'Andijon viloyati, Oltinko‘l tumani, Markaziy pochta yaqinida',
      hoursLabel: 'Ish vaqti',
      hoursValue: 'Dushanba – Shanba: 09:00 – 19:00 · Yakshanba: qo‘shimcha darslar',
      copyBtn: 'Nusxalash',
      copied: 'Nusxalandi',
      callBtn: 'Qo‘ng‘iroq',
      mapTitle: 'CAMPUS AYTI — Oltinko‘l tumani xaritasi',
      editModalTitle: 'Aloqa raqamlarini tahrirlash',
      editModalSubtitle: 'O‘zgarishlar sayt bo‘ylab barcha havola va tugmalarda darhol yangilanadi.',
      labelPlaceholder: 'Nomi (masalan: Qabul bo‘limi)',
      phonePlaceholder: '+998 90 123 45 67',
      addNumber: 'Yangi raqam qo‘shish',
      saveBtn: 'Saqlash',
      resetBtn: 'Asl holatiga qaytarish',
      cancelBtn: 'Bekor qilish',
      deleteBtn: 'O‘chirish',
    },
    footer: {
      tagline: 'Oltinko‘l tumanidagi robototexnika va dasturlash akademiyasi.',
      quickLinks: 'Tezkor havolalar',
      teamCredit: 'Jamoa: Nursaid (Direktor), Ruxshona, Javlonbek',
      editPhones: 'Aloqa raqamlarini tahrirlash',
      rights: 'Barcha huquqlar himoyalangan.',
    },
    profileModal: {
      title: 'Kirish va shaxsiy profil',
      subtitle: 'Ma‘lumotlaringiz faqat qurilmangizda saqlanadi va kursga yozilishni tezlashtiradi.',
      firstName: 'Ism',
      firstNamePlaceholder: 'Ismingiz',
      lastName: 'Familiya',
      lastNamePlaceholder: 'Familiyangiz',
      gender: 'Jinsi',
      male: 'Erkak',
      female: 'Ayol',
      saveBtn: 'Profilni saqlash',
      skipBtn: 'Keyinroq',
      removeBtn: 'Profilni o‘chirish',
      errorName: 'Iltimos, ism va familiyangizni kiriting.',
    },
    enrollModal: {
      title: 'Kursga yozilish',
      subtitle: 'Ma‘lumotlarni tekshiring va ro‘yxatdan o‘tish so‘rovini tayyorlang.',
      courseLabel: 'Yo‘nalish',
      levelLabel: 'Bilim darajasi',
      beginner: 'Boshlang‘ich',
      intermediate: 'O‘rta',
      advanced: 'Tajribali',
      firstName: 'Ism',
      lastName: 'Familiya',
      gender: 'Jinsi',
      phone: 'Telefon raqam',
      phonePlaceholder: '+998 90 123 45 67',
      summaryTitle: 'Ariza xulosasi',
      summaryCourse: 'Tanlangan kurs',
      summaryLevel: 'Daraja',
      summaryTuition: 'Oylik to‘lov',
      summarySchedule: 'Jadval',
      submitBtn: 'Arizani tasdiqlash',
      successTitle: 'Ariza tayyorlandi',
      successDesc: 'Quyidagi tugma orqali xulosani nusxalab yoki Telegram’da bizga yuboring.',
      copySummary: 'Xulosani nusxalash',
      sendTelegram: 'Telegram’ga yuborish',
      errorRequired: 'Iltimos, ism, familiya va telefon raqamni kiriting.',
    },
  },
  ru: {
    nav: {
      courses: 'Курсы',
      lab: 'Мини-лаб',
      videos: 'Уроки',
      team: 'Команда',
      advice: 'Совет',
      login: 'Войти',
      greeting: 'Привет',
      editProfile: 'Редактировать профиль',
      menu: 'Меню',
      close: 'Закрыть',
    },
    splash: {
      loading: 'Олтинкуль · Академия робототехники и программирования',
    },
    hero: {
      location: 'Андижанская область · Олтинкульский район · Возле центральной почты',
      titleLine1: 'Освойте профессии будущего',
      titleLine2: 'на реальной практике',
      subtitle:
        'CAMPUS AYTI — современная академия, где робототехнику и программирование изучают системно и через собственные мини-проекты.',
      ctaEnroll: 'Записаться на курс',
      ctaVideos: 'Смотреть YouTube-уроки',
      ctaAdvice: 'Дать совет',
      statTuitionLabel: 'Стоимость',
      statTuitionValue: '350 000 сум / мес',
      statScheduleLabel: 'Расписание',
      statScheduleValue: '3 дня в неделю + воскресенье доп. занятие',
      statTracksLabel: 'Основные направления',
      statTracksValue: 'Робототехника и программирование',
      welcomeHint: 'Сохраните профиль, чтобы автоматически заполнять запись на курс и сертификат.',
    },
    courses: {
      kicker: 'Учебные программы',
      title: 'Два ключевых направления и доп. модули',
      subtitle: 'Каждое занятие закрепляется практическим результатом: сборка схем и написание кода.',
      roboticsTitle: 'Робототехника',
      roboticsSubtitle: 'Arduino · Датчики · Сервоприводы',
      roboticsDesc:
        'Сборка ультразвукового дальномера, управление сервоприводами, LED-сигналы и первые умные устройства с нуля.',
      roboticsMeta: '350 000 сум / мес · Практическая лаборатория',
      codingTitle: 'Начальное программирование',
      codingSubtitle: 'Алгоритмы · Основы веба · Мини-приложения',
      codingDesc:
        'Логическое мышление, основы кода, создание первой страницы-приветствия и интерактивного счётчика.',
      codingMeta: '350 000 сум / мес · Поддержка наставника',
      enrollBtn: 'Записаться на курс',
      extraTitle: 'Каталог дополнительных / спецмодулей',
      extraToggleShow: 'Показать модули',
      extraToggleHide: 'Скрыть список',
      extraNote: 'Преподаются в рамках программы или как отдельный специальный модуль.',
      tuitionSuffix: 'сум / мес',
      scheduleShort: '3 дня в неделю + воскресенье',
    },
    matcher: {
      kicker: 'Подбор курса',
      title: 'Найдите своё направление за 2 шага',
      step1Q: 'Что вам интереснее прямо сейчас?',
      step1OptA: 'Собирать схемы, датчики и умные устройства',
      step1OptB: 'Создавать код, сайты и интерактивные приложения',
      step2Q: 'Какой первый результат вас вдохновляет?',
      step2OptA: 'Собрать рабочий радар или мини-робот',
      step2OptB: 'Запустить первую веб-страницу или программу',
      resultLabel: 'Рекомендованное направление',
      roboticsReason: 'Вам отлично подойдут инженерная логика и работа с реальным оборудованием.',
      codingReason: 'Вы быстро увидите результат в алгоритмах и визуальных интерфейсах.',
      enrollRecommended: 'Записаться по рекомендации',
      restart: 'Пройти заново',
      stepPrefix: 'Шаг',
    },
    lab: {
      kicker: 'Интерактивный мини-лаб',
      title: 'Попробуйте учебный процесс прямо сейчас',
      subtitle: 'Переключайте модули робототехники или тестируйте примеры кода в реальном времени.',
      roboticsTab: 'Симулятор робототехники',
      codingTab: 'Превью кода',
      radarToggle: 'Ultrasonic Radar',
      servoToggle: 'Servo Sweep',
      ledToggle: 'LED Alert',
      distanceLabel: 'Дистанция',
      angleLabel: 'Угол серво',
      statusActive: 'Активен',
      statusStandby: 'Ожидание',
      ledSafe: 'Нормальный сигнал',
      ledWarning: 'Предупреждение',
      presetGreeting: 'Greeting Card',
      presetCounter: 'Counter',
      greetingPreviewTitle: 'Привет, будущий инженер!',
      greetingPreviewSub: 'CAMPUS AYTI — ваша первая программа успешно запущена.',
      greetingInputLabel: 'Введите имя',
      counterLabel: 'Количество нажатий',
      reset: 'Сбросить',
    },
    videos: {
      kicker: 'YouTube-уроки',
      title: 'Открытые видеоуроки и разборы',
      subtitle: 'Фильтруйте уроки по направлениям и смотрите прямо в окне плеера.',
      filterAll: 'Все',
      filterRobotics: 'Робототехника',
      filterCoding: 'Программирование',
      watchBtn: 'Смотреть урок',
      openYoutube: 'Открыть на YouTube',
      instructorLabel: 'Наставник',
      closeModal: 'Закрыть',
    },
    showcase: {
      kicker: 'Пространство академии',
      title: 'Виртуальный обзор зон кампуса',
      subtitle: 'Наведите курсор на карточку для 3D-наклона и переключайте учебные зоны.',
      tiltHint: '3D-обзор · Выберите зону',
    },
    attendance: {
      kicker: 'Контроль посещаемости',
      title: 'Пример расписания и статусов посещения',
      subtitle: 'Нажимайте на статус, чтобы переключить его. Демо-данные сохраняются в браузере.',
      present: 'Пришёл',
      excused: 'По причине',
      pending: 'Ожидается',
      colStudent: 'Ученик',
      colDay: 'День',
      colTopic: 'Тема',
      colStatus: 'Статус',
      resetDemo: 'Сбросить демо',
      helper: 'Подсказка: нажмите на кнопку статуса в строке, чтобы изменить отметку.',
    },
    exam: {
      kicker: 'Ежемесячный AI-экзамен и сертификат',
      title: 'Проверка знаний каждый месяц',
      subtitle: 'По итогам первого месяца ученики проходят проверку навыков и защищают мини-проект.',
      point1Title: 'Ежемесячная проверка навыков',
      point1Desc: 'Чёткие вопросы по пройденным темам и практические задания для оценки прогресса.',
      point2Title: 'Мини-проект и сертификат',
      point2Desc: 'Защита работающего проекта и превью сертификата с проверочным кодом.',
      certTitle: 'Сертификат достижения',
      certIssuedTo: 'Выдаётся',
      certDefaultName: 'Ваше Имя и Фамилия',
      certCourse: 'Робототехника и программирование (1 месяц)',
      certIdLabel: 'Код образца',
      certSignedBy: 'Директор Nursaid',
    },
    team: {
      kicker: 'Наша команда',
      title: 'Руководство и наставники академии',
      subtitle: 'Команда, которая сопровождает каждого ученика к уверенному результату.',
      leadershipTag: 'Руководство',
      mentorTag: 'Наставничество',
    },
    advice: {
      kicker: 'Советы и предложения',
      title: 'Прямое обращение директору Nursaid',
      subtitle: 'Напишите идею или вопрос — справа обновится превью конверта.',
      recipientBadge: 'Отправляется директору Nursaid',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например: Сардор',
      contactLabel: 'Телефон или Telegram',
      contactPlaceholder: '+998 90 000 00 00 / @username',
      subjectLabel: 'Тема',
      subjectPlaceholder: 'Например: Расписание или новый курс',
      messageLabel: 'Текст предложения',
      messagePlaceholder: 'Опишите вашу идею или вопрос...',
      submitBtn: 'Подготовить письмо',
      copyBtn: 'Скопировать текст',
      copied: 'Скопировано',
      telegramBtn: 'Отправить в Telegram',
      errorRequired: 'Пожалуйста, заполните имя, контакт и текст предложения.',
      successTitle: 'Обращение подготовлено',
      successDesc: 'Скопируйте текст или отправьте его директору Nursaid в Telegram.',
      newAdvice: 'Новое обращение',
      envelopeTo: 'Кому: Директор Nursaid',
      envelopeFrom: 'От кого',
      envelopeTeamNote: 'Команда: Ruxshona, Javlonbek',
      envelopeEmptyMsg: 'Текст вашего обращения появится здесь...',
    },
    contact: {
      kicker: 'Контакты и адрес',
      title: 'Ждём вас в центре Олтинкуля',
      subtitle: 'Вы можете звонить, копировать или редактировать номера прямо на сайте.',
      editBtn: 'Редактировать номера',
      addressLabel: 'Адрес',
      addressValue: 'Андижанская область, Олтинкульский район, возле центральной почты',
      hoursLabel: 'Часы работы',
      hoursValue: 'Пн – Сб: 09:00 – 19:00 · Воскресенье: доп. занятия',
      copyBtn: 'Копировать',
      copied: 'Скопировано',
      callBtn: 'Позвонить',
      mapTitle: 'CAMPUS AYTI — карта Олтинкульского района',
      editModalTitle: 'Редактировать номера телефонов',
      editModalSubtitle: 'Изменения мгновенно обновляют все ссылки и кнопки на сайте.',
      labelPlaceholder: 'Название (напр. Приёмная)',
      phonePlaceholder: '+998 90 123 45 67',
      addNumber: 'Добавить номер',
      saveBtn: 'Сохранить',
      resetBtn: 'Сбросить по умолчанию',
      cancelBtn: 'Отмена',
      deleteBtn: 'Удалить',
    },
    footer: {
      tagline: 'Академия робототехники и программирования в Олтинкульском районе.',
      quickLinks: 'Навигация',
      teamCredit: 'Команда: Nursaid (Директор), Ruxshona, Javlonbek',
      editPhones: 'Редактировать номера',
      rights: 'Все права защищены.',
    },
    profileModal: {
      title: 'Вход и личный профиль',
      subtitle: 'Данные сохраняются только в вашем браузере для быстрого заполнения форм.',
      firstName: 'Имя',
      firstNamePlaceholder: 'Ваше имя',
      lastName: 'Фамилия',
      lastNamePlaceholder: 'Ваша фамилия',
      gender: 'Пол',
      male: 'Мужской',
      female: 'Женский',
      saveBtn: 'Сохранить профиль',
      skipBtn: 'Позже',
      removeBtn: 'Удалить профиль',
      errorName: 'Пожалуйста, введите имя и фамилию.',
    },
    enrollModal: {
      title: 'Запись на курс',
      subtitle: 'Проверьте данные и подготовьте заявку на обучение.',
      courseLabel: 'Направление',
      levelLabel: 'Уровень подготовки',
      beginner: 'Начальный',
      intermediate: 'Средний',
      advanced: 'Опытный',
      firstName: 'Имя',
      lastName: 'Фамилия',
      gender: 'Пол',
      phone: 'Телефон',
      phonePlaceholder: '+998 90 123 45 67',
      summaryTitle: 'Сводка заявки',
      summaryCourse: 'Выбранный курс',
      summaryLevel: 'Уровень',
      summaryTuition: 'Оплата',
      summarySchedule: 'Расписание',
      submitBtn: 'Подтвердить заявку',
      successTitle: 'Заявка готова',
      successDesc: 'Скопируйте сводку или отправьте её нам через Telegram.',
      copySummary: 'Копировать сводку',
      sendTelegram: 'Отправить в Telegram',
      errorRequired: 'Пожалуйста, укажите имя, фамилию и номер телефона.',
    },
  },
  en: {
    nav: {
      courses: 'Courses',
      lab: 'Mini Lab',
      videos: 'Lessons',
      team: 'Team',
      advice: 'Advice',
      login: 'Sign in',
      greeting: 'Hi',
      editProfile: 'Edit profile',
      menu: 'Menu',
      close: 'Close',
    },
    splash: {
      loading: 'Oltinko‘l · Robotics & Coding Academy',
    },
    hero: {
      location: 'Andijon Region · Oltinko‘l District · Near Central Post Office',
      titleLine1: 'Learn future skills',
      titleLine2: 'by building for real',
      subtitle:
        'CAMPUS AYTI is a modern academy teaching robotics and beginner coding through structured lessons and hands-on mini-projects.',
      ctaEnroll: 'Enroll Now',
      ctaVideos: 'Watch YouTube Lessons',
      ctaAdvice: 'Send Suggestion',
      statTuitionLabel: 'Monthly Tuition',
      statTuitionValue: '350 000 UZS / month',
      statScheduleLabel: 'Weekly Schedule',
      statScheduleValue: '3 days/week + Sunday bonus class',
      statTracksLabel: 'Core Programs',
      statTracksValue: 'Robotics & Coding',
      welcomeHint: 'Save your profile once to auto-fill enrollment and certificate previews.',
    },
    courses: {
      kicker: 'Programs',
      title: 'Two core tracks and special modules',
      subtitle: 'Every class finishes with practical output — wiring circuits or shipping interactive code.',
      roboticsTitle: 'Robotics',
      roboticsSubtitle: 'Arduino · Sensors · Servo Systems',
      roboticsDesc:
        'Build ultrasonic rangefinders, servo sweep arms, LED alert circuits, and practical smart prototypes from scratch.',
      roboticsMeta: '350 000 UZS / mo · Hands-on Lab',
      codingTitle: 'Beginner Coding',
      codingSubtitle: 'Logic · Web Basics · Mini-Apps',
      codingDesc:
        'Master algorithmic thinking, foundational code syntax, greeting cards, and interactive counter applications.',
      codingMeta: '350 000 UZS / mo · Guided Mentoring',
      enrollBtn: 'Enroll in this track',
      extraTitle: 'Bonus / Special module catalog',
      extraToggleShow: 'View modules',
      extraToggleHide: 'Hide modules',
      extraNote: 'Offered as bonus sessions or dedicated special modules alongside the core tracks.',
      tuitionSuffix: 'UZS / month',
      scheduleShort: '3 days/week + Sunday bonus',
    },
    matcher: {
      kicker: 'Course Matcher',
      title: 'Find your best track in 2 steps',
      step1Q: 'Which activity excites you more?',
      step1OptA: 'Wiring sensors, servos, and smart hardware',
      step1OptB: 'Writing code, web layouts, and interactive apps',
      step2Q: 'Which first project would you build?',
      step2OptA: 'A working ultrasonic radar or robot arm',
      step2OptB: 'My first web page or interactive counter app',
      resultLabel: 'Recommended Track',
      roboticsReason: 'Hands-on hardware assembly and engineering logic fit you best.',
      codingReason: 'Visual coding and problem-solving will get you shipping fast.',
      enrollRecommended: 'Enroll with recommendation',
      restart: 'Start over',
      stepPrefix: 'Step',
    },
    lab: {
      kicker: 'Interactive Mini Lab',
      title: 'Preview the classroom experience',
      subtitle: 'Toggle robotics hardware modules or test live beginner coding presets.',
      roboticsTab: 'Robotics Simulator',
      codingTab: 'Coding Live Preview',
      radarToggle: 'Ultrasonic Radar',
      servoToggle: 'Servo Sweep',
      ledToggle: 'LED Alert',
      distanceLabel: 'Detected Distance',
      angleLabel: 'Servo Angle',
      statusActive: 'Active',
      statusStandby: 'Standby',
      ledSafe: 'Normal signal',
      ledWarning: 'Alert signal',
      presetGreeting: 'Greeting Card',
      presetCounter: 'Counter',
      greetingPreviewTitle: 'Hello, future engineer!',
      greetingPreviewSub: 'CAMPUS AYTI — your first mini-app is live.',
      greetingInputLabel: 'Type your name',
      counterLabel: 'Click count',
      reset: 'Reset',
    },
    videos: {
      kicker: 'YouTube Lessons',
      title: 'Open video tutorials & workshops',
      subtitle: 'Filter tutorials by track and watch them in the modal video player.',
      filterAll: 'All',
      filterRobotics: 'Robotics',
      filterCoding: 'Coding',
      watchBtn: 'Watch lesson',
      openYoutube: 'Open on YouTube',
      instructorLabel: 'Instructor',
      closeModal: 'Close',
    },
    showcase: {
      kicker: 'Campus Spaces',
      title: 'Interactive 3D zone preview',
      subtitle: 'Move your pointer over the showcase card for 3D tilt and explore each campus zone.',
      tiltHint: '3D preview · Pick a zone',
    },
    attendance: {
      kicker: 'Attendance Preview',
      title: 'Sample weekly group tracker',
      subtitle: 'Click any status pill to cycle states. Demo records persist in localStorage.',
      present: 'Present',
      excused: 'Excused',
      pending: 'Pending',
      colStudent: 'Student',
      colDay: 'Class Day',
      colTopic: 'Topic',
      colStatus: 'Status',
      resetDemo: 'Reset demo',
      helper: 'Tip: click the status button in any row to update attendance.',
    },
    exam: {
      kicker: '1-Month AI Check & Certificate',
      title: 'Monthly skill check and certificate preview',
      subtitle: 'At the end of month one, students complete a short skill check and demo a working mini-project.',
      point1Title: 'Monthly skill check',
      point1Desc: 'Targeted questions and practical tasks to measure real progress after 4 weeks.',
      point2Title: 'Practical project & certificate',
      point2Desc: 'Present a working mini-project and receive a verifiable-style certificate.',
      certTitle: 'Certificate of Achievement',
      certIssuedTo: 'Awarded to',
      certDefaultName: 'Your Full Name',
      certCourse: 'Robotics & Beginner Coding (Month 1)',
      certIdLabel: 'Sample Code',
      certSignedBy: 'Director Nursaid',
    },
    team: {
      kicker: 'Our Team',
      title: 'Leadership & instructors',
      subtitle: 'Dedicated educators committed to every student’s progress.',
      leadershipTag: 'Leadership',
      mentorTag: 'Mentoring',
    },
    advice: {
      kicker: 'Advice & Suggestions',
      title: 'Direct message to Director Nursaid',
      subtitle: 'Share your thoughts, questions, or ideas — watch the envelope preview update live.',
      recipientBadge: 'Sent to Director Nursaid',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g., Sardorbek',
      contactLabel: 'Phone or Telegram',
      contactPlaceholder: '+998 90 000 00 00 / @username',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'e.g., Schedule or new course idea',
      messageLabel: 'Suggestion Message',
      messagePlaceholder: 'Write your suggestion or question...',
      submitBtn: 'Prepare Message',
      copyBtn: 'Copy Text',
      copied: 'Copied',
      telegramBtn: 'Share on Telegram',
      errorRequired: 'Please enter your name, contact info, and message.',
      successTitle: 'Message ready',
      successDesc: 'Copy your message or share it directly with Director Nursaid on Telegram.',
      newAdvice: 'Write another',
      envelopeTo: 'To: Director Nursaid',
      envelopeFrom: 'From',
      envelopeTeamNote: 'Team context: Ruxshona, Javlonbek',
      envelopeEmptyMsg: 'Your message preview will appear here...',
    },
    contact: {
      kicker: 'Contact & Location',
      title: 'Visit us in Oltinko‘l center',
      subtitle: 'Edit phone numbers site-wide, copy with one click, or call directly.',
      editBtn: 'Edit phone numbers',
      addressLabel: 'Address',
      addressValue: 'Andijon Region, Oltinko‘l District, near Central Post Office',
      hoursLabel: 'Hours',
      hoursValue: 'Mon – Sat: 09:00 – 19:00 · Sunday: bonus workshops',
      copyBtn: 'Copy',
      copied: 'Copied',
      callBtn: 'Call',
      mapTitle: 'CAMPUS AYTI — Oltinko‘l District Map',
      editModalTitle: 'Edit Phone Numbers',
      editModalSubtitle: 'Changes instantly update all tel: links, copy buttons, and contact displays.',
      labelPlaceholder: 'Label (e.g., Admissions)',
      phonePlaceholder: '+998 90 123 45 67',
      addNumber: 'Add number',
      saveBtn: 'Save',
      resetBtn: 'Reset to default',
      cancelBtn: 'Cancel',
      deleteBtn: 'Delete',
    },
    footer: {
      tagline: 'Robotics and coding academy in Oltinko‘l district, Andijon.',
      quickLinks: 'Quick Links',
      teamCredit: 'Team: Nursaid (Director), Ruxshona, Javlonbek',
      editPhones: 'Edit phone numbers',
      rights: 'All rights reserved.',
    },
    profileModal: {
      title: 'Sign in & profile',
      subtitle: 'Stored locally in your browser to speed up enrollment and personalize previews.',
      firstName: 'First Name',
      firstNamePlaceholder: 'First name',
      lastName: 'Last Name',
      lastNamePlaceholder: 'Last name',
      gender: 'Gender',
      male: 'Male',
      female: 'Female',
      saveBtn: 'Save Profile',
      skipBtn: 'Skip for now',
      removeBtn: 'Remove Profile',
      errorName: 'Please enter both first and last name.',
    },
    enrollModal: {
      title: 'Course Enrollment',
      subtitle: 'Review your details and prepare your enrollment request.',
      courseLabel: 'Program',
      levelLabel: 'Skill Level',
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Experienced',
      firstName: 'First Name',
      lastName: 'Last Name',
      gender: 'Gender',
      phone: 'Phone Number',
      phonePlaceholder: '+998 90 123 45 67',
      summaryTitle: 'Enrollment Summary',
      summaryCourse: 'Selected Course',
      summaryLevel: 'Skill Level',
      summaryTuition: 'Tuition',
      summarySchedule: 'Schedule',
      submitBtn: 'Confirm Request',
      successTitle: 'Request prepared',
      successDesc: 'Copy the summary below or send it to our team on Telegram.',
      copySummary: 'Copy Summary',
      sendTelegram: 'Send via Telegram',
      errorRequired: 'Please enter your name and phone number.',
    },
  },
};
