import heroCampusImg from '../assets/images/hero_campus_academy_1798555055865.jpg';
import courseRoboticsImg from '../assets/images/course_robotics_1798555055725.jpg';
import courseCodingImg from '../assets/images/course_coding_1798555056604.jpg';
import campusEntranceImg from '../assets/images/campus_zone_entrance_1798555057594.jpg';
import campusClassroomImg from '../assets/images/campus_zone_classroom_1798555056335.jpg';
import videoThumbRoboticsImg from '../assets/images/video_thumb_robotics_1798555057787.jpg';

export type Language = 'uz' | 'ru' | 'en';
export type Gender = 'male' | 'female';
export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';
export type AttendanceStatus = 'present' | 'excused' | 'pending';
export type CourseId = 'robotics' | 'coding';

export interface ContactItem {
  id: string;
  label: string;
  phone: string;
}

export interface VideoItem {
  id: string;
  category: 'robotics' | 'coding';
  duration: string;
  youtubeId: string;
  thumbnail: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  instructor: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  isDirector?: boolean;
  role: Record<Language, string>;
  miniRole: Record<Language, string>;
  bio: Record<Language, string>;
  accent: string;
}

export interface CampusZone {
  id: 'entrance' | 'lab' | 'classroom';
  image: string;
  label: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
  specs: Record<Language, string>;
}

export interface ExtraModule {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  focus: Record<Language, string>;
}

export interface AttendanceRow {
  id: string;
  student: string;
  group: string;
  day: Record<Language, string>;
  topic: Record<Language, string>;
  status: AttendanceStatus;
}

/**
 * Editable default phone numbers for CAMPUS AYTI.
 * Users can also add, edit, delete, save, and reset these directly from the UI (saved in localStorage).
 */
export const DEFAULT_CONTACTS: ContactItem[] = [
  { id: 'main', label: 'Qabul bo‘limi', phone: '+998 90 123 45 67' },
  { id: 'director', label: 'Direktor Nursaid', phone: '+998 91 234 56 78' },
  { id: 'support', label: 'O‘quv bo‘limi', phone: '+998 93 345 67 89' },
];

/**
 * Easy-to-edit YouTube video tutorials config array.
 * Replace `youtubeId` with your real CAMPUS AYTI YouTube video IDs anytime.
 */
export const VIDEOS: VideoItem[] = [
  {
    id: 'vid-ultrasonic',
    category: 'robotics',
    duration: '14:20',
    youtubeId: 'ZejQOX69K5M',
    thumbnail: videoThumbRoboticsImg,
    instructor: 'Javlonbek',
    title: {
      uz: 'Ultrasonik sensor va servo motor bilan radar yasash',
      ru: 'Создание радара на ультразвуковом датчике и сервоприводе',
      en: 'Building a radar with an ultrasonic sensor and servo motor',
    },
    summary: {
      uz: 'HC-SR04 sensori ulanishi, masofani o‘lchash mantiqi va servo burchagini boshqarish bosqichma-bosqich.',
      ru: 'Подключение HC-SR04, логика измерения расстояния и плавное управление углом сервопривода.',
      en: 'Step-by-step wiring of the HC-SR04 sensor, distance logic, and servo sweep control.',
    },
  },
  {
    id: 'vid-arduino-start',
    category: 'robotics',
    duration: '11:05',
    youtubeId: 'nL34zDTPkcs',
    thumbnail: courseRoboticsImg,
    instructor: 'Javlonbek',
    title: {
      uz: 'Arduino va mikrokontrollerlarga ilk qadam',
      ru: 'Первые шаги в Arduino и микроконтроллерах',
      en: 'First steps with Arduino and microcontrollers',
    },
    summary: {
      uz: 'Breadboard, LED diodlar va oddiy sxemalarni xavfsiz yig‘ish asoslari.',
      ru: 'Основы безопасной сборки схем на макетной плате с LED-индикаторами.',
      en: 'Safe prototyping fundamentals with breadboards, resistors, and LED indicators.',
    },
  },
  {
    id: 'vid-coding-logic',
    category: 'coding',
    duration: '16:45',
    youtubeId: 'W6NZfCO5SIk',
    thumbnail: courseCodingImg,
    instructor: 'Ruxshona',
    title: {
      uz: 'Dasturlash mantiqi: o‘zgaruvchilar va interaktiv hisoblagich',
      ru: 'Логика программирования: переменные и счётчик',
      en: 'Coding logic: variables and building an interactive counter',
    },
    summary: {
      uz: 'Boshlang‘ich o‘quvchilar uchun sodda kod yozish va birinchi mini-dasturni ishga tushirish.',
      ru: 'Простой старт для новичков: пишем и запускаем первую интерактивную программу.',
      en: 'A beginner-friendly walkthrough to write and run your first interactive mini-app.',
    },
  },
  {
    id: 'vid-web-card',
    category: 'coding',
    duration: '12:50',
    youtubeId: 'UB1O30fR-EE',
    thumbnail: campusClassroomImg,
    instructor: 'Ruxshona',
    title: {
      uz: 'Birinchi salomlashish kartochkasi va zamonaviy interfeys',
      ru: 'Первая карточка приветствия и современный интерфейс',
      en: 'Designing your first greeting card and modern web layout',
    },
    summary: {
      uz: 'HTML va CSS yordamida ranglar, shriftlar va chiroyli moslashuvchan kartochka yaratish.',
      ru: 'Создание адаптивной карточки с типографикой и цветами на HTML и CSS.',
      en: 'Crafting a crisp responsive card using typography, spacing, and modern CSS.',
    },
  },
];

export const MEDIA = {
  heroCampus: heroCampusImg,
  courseRobotics: courseRoboticsImg,
  courseCoding: courseCodingImg,
  campusEntrance: campusEntranceImg,
  campusClassroom: campusClassroomImg,
  videoThumbRobotics: videoThumbRoboticsImg,
};

export const CAMPUS_ZONES: CampusZone[] = [
  {
    id: 'entrance',
    image: campusEntranceImg,
    label: { uz: 'Kirish', ru: 'Вход', en: 'Entrance' },
    title: {
      uz: 'Qabul va kutish zonasi',
      ru: 'Ресепшн и зона встречи',
      en: 'Reception & Welcome Lobby',
    },
    description: {
      uz: 'Oltinko‘l markaziy pochtasi yaqinidagi zamonaviy kirish qismi: ota-onalar bilan maslahat va ro‘yxatdan o‘tish shu yerda olib boriladi.',
      ru: 'Современный вход рядом с центральной почтой Олтинкуля: здесь проходят консультации и запись на курсы.',
      en: 'Our modern lobby near the Oltinko‘l central post office where families consult with staff and enroll.',
    },
    specs: {
      uz: 'Oltinko‘l · Markaziy pochta yaqinida',
      ru: 'Олтинкуль · Возле центральной почты',
      en: 'Oltinko‘l · Near Central Post Office',
    },
  },
  {
    id: 'lab',
    image: heroCampusImg,
    label: { uz: 'Lab', ru: 'Лаб', en: 'Lab' },
    title: {
      uz: 'Robototexnika va sensorlar laboratoriyasi',
      ru: 'Лаборатория робототехники и сенсоров',
      en: 'Robotics & Hardware Lab',
    },
    description: {
      uz: 'Har bir o‘quvchi uchun alohida sensor to‘plami, servo motorlar, breadboard va sinov stendlari bilan jihozlangan amaliyot xonasi.',
      ru: 'Практическая зона с наборами сенсоров, сервоприводами, макетными платами и тестовыми стендами.',
      en: 'Hands-on workbench room equipped with sensor kits, servos, microcontrollers, and testing rigs.',
    },
    specs: {
      uz: 'Amaliy stendlar · Arduino & Sensorlar',
      ru: 'Практические стенды · Arduino и датчики',
      en: 'Hands-on rigs · Arduino & Sensors',
    },
  },
  {
    id: 'classroom',
    image: campusClassroomImg,
    label: { uz: 'Auditoriya', ru: 'Аудитория', en: 'Auditorium' },
    title: {
      uz: 'Dasturlash va yakshanba taqdimot zali',
      ru: 'Аудитория программирования и презентаций',
      en: 'Coding Studio & Sunday Demo Hall',
    },
    description: {
      uz: 'Haftalik darslar, kod yozish mashg‘ulotlari, oylik AI imtihonlari va yakshanba qo‘shimcha darslari o‘tkaziladigan yorug‘ auditoriya.',
      ru: 'Просторная аудитория для уроков кода, ежемесячных AI-экзаменов и дополнительных воскресных занятий.',
      en: 'Spacious studio for coding classes, monthly skill checks, and extra Sunday project demos.',
    },
    specs: {
      uz: '3 kun asosiy + Yakshanba qo‘shimcha',
      ru: '3 основных дня + воскресенье',
      en: '3 core days + Sunday bonus',
    },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'nursaid',
    name: 'Nursaid',
    initials: 'NS',
    isDirector: true,
    role: { uz: 'Direktor', ru: 'Директор', en: 'Director' },
    miniRole: {
      uz: 'Strategiya & Yo‘nalish',
      ru: 'Стратегия и направление',
      en: 'Strategy & Direction',
    },
    bio: {
      uz: 'Akademiyaning o‘quv dasturlari, rivojlanish strategiyasi va ota-onalar takliflarini shaxsan nazorat qiladi.',
      ru: 'Лично курирует учебные программы, развитие академии и предложения от учеников и родителей.',
      en: 'Leads curriculum quality, academy direction, and reviews every student and parent suggestion directly.',
    },
    accent: 'from-cyan-500 to-indigo-500',
  },
  {
    id: 'ruxshona',
    name: 'Ruxshona',
    initials: 'RX',
    role: { uz: 'Xodim / Ustoz', ru: 'Сотрудник / Наставник', en: 'Staff / Instructor' },
    miniRole: {
      uz: 'Amaliyot & Qo‘llab-quvvatlash',
      ru: 'Практика и поддержка',
      en: 'Practice & Student Support',
    },
    bio: {
      uz: 'Boshlang‘ich dasturlash mashg‘ulotlarida o‘quvchilar bilan yaqindan ishlaydi va har bir savolga ko‘mak beradi.',
      ru: 'Помогает ученикам на практических занятиях по программированию и сопровождает каждый проект.',
      en: 'Guides beginners through coding exercises and ensures every student gets individual attention.',
    },
    accent: 'from-indigo-500 to-cyan-400',
  },
  {
    id: 'javlonbek',
    name: 'Javlonbek',
    initials: 'JB',
    role: { uz: 'Xodim / Ustoz', ru: 'Сотрудник / Наставник', en: 'Staff / Instructor' },
    miniRole: {
      uz: 'Texnik mentorlik',
      ru: 'Техническое наставничество',
      en: 'Technical Mentoring',
    },
    bio: {
      uz: 'Robototexnika sxemalari, sensorlar va amaliy loyihalarni sinovdan o‘tkazishda texnik yo‘l-yo‘riq ko‘rsatadi.',
      ru: 'Курирует сборку схем, работу с датчиками и тестирование практических робототехнических проектов.',
      en: 'Mentors students on wiring, ultrasonic sensors, servos, and hardware troubleshooting.',
    },
    accent: 'from-sky-500 to-blue-600',
  },
];

export const EXTRA_MODULES: ExtraModule[] = [
  {
    id: 'graphic-design',
    title: { uz: 'Grafik Dizayn', ru: 'Графический дизайн', en: 'Graphic Design' },
    description: {
      uz: 'Kompozitsiya, ranglar uyg‘unligi va brend vizual asoslari.',
      ru: 'Композиция, цветовая гармония и основы визуального брендинга.',
      en: 'Composition, color harmony, and visual branding fundamentals.',
    },
    focus: { uz: 'Qo‘shimcha / Maxsus modul', ru: 'Доп. / Спецмодуль', en: 'Bonus / Special module' },
  },
  {
    id: 'canva',
    title: { uz: 'Canva', ru: 'Canva', en: 'Canva' },
    description: {
      uz: 'Taqdimotlar, posterlar va ijtimoiy tarmoq dizaynlarini tezkor yaratish.',
      ru: 'Быстрое создание презентаций, постеров и графики для соцсетей.',
      en: 'Rapidly create presentations, posters, and social media visuals.',
    },
    focus: { uz: 'Qo‘shimcha / Maxsus modul', ru: 'Доп. / Спецмодуль', en: 'Bonus / Special module' },
  },
  {
    id: 'web-dev',
    title: { uz: 'Veb Dasturlash', ru: 'Веб-разработка', en: 'Web Development' },
    description: {
      uz: 'Zamonaviy saytlar sahifalari, moslashuvchan tartib va interaktiv elementlar.',
      ru: 'Современные страницы, адаптивная вёрстка и интерактивные элементы.',
      en: 'Responsive page layouts, modern styling, and interactive interfaces.',
    },
    focus: { uz: 'Qo‘shimcha / Maxsus modul', ru: 'Доп. / Спецмодуль', en: 'Bonus / Special module' },
  },
  {
    id: 'python',
    title: { uz: 'Python', ru: 'Python', en: 'Python' },
    description: {
      uz: 'Algoritmlar, oddiy botlar va avtomatlashtirish skriptlariga kirish.',
      ru: 'Алгоритмы, простые боты и первые скрипты автоматизации.',
      en: 'Algorithms, simple automation scripts, and beginner bot logic.',
    },
    focus: { uz: 'Qo‘shimcha / Maxsus modul', ru: 'Доп. / Спецмодуль', en: 'Bonus / Special module' },
  },
  {
    id: 'ai',
    title: { uz: 'Sun‘iy Intellekt', ru: 'Искусственный интеллект', en: 'Artificial Intelligence' },
    description: {
      uz: 'AI vositalaridan o‘qishda va mini-loyihalarda to‘g‘ri foydalanish ko‘nikmalari.',
      ru: 'Грамотное использование AI-инструментов в учёбе и мини-проектах.',
      en: 'Practical AI literacy for study workflows and creative mini-projects.',
    },
    focus: { uz: 'Qo‘shimcha / Maxsus modul', ru: 'Доп. / Спецмодуль', en: 'Bonus / Special module' },
  },
];

export const DEFAULT_ATTENDANCE: AttendanceRow[] = [
  {
    id: 'att-1',
    student: 'Azizbek Q.',
    group: 'R-01',
    day: { uz: 'Dushanba', ru: 'Понедельник', en: 'Monday' },
    topic: { uz: 'Ultrasonik sensor', ru: 'Ультразвуковой датчик', en: 'Ultrasonic sensor' },
    status: 'present',
  },
  {
    id: 'att-2',
    student: 'Madina S.',
    group: 'D-02',
    day: { uz: 'Seshanba', ru: 'Вторник', en: 'Tuesday' },
    topic: { uz: 'Salomlashish kartasi', ru: 'Карточка приветствия', en: 'Greeting card layout' },
    status: 'present',
  },
  {
    id: 'att-3',
    student: 'Sardorbek M.',
    group: 'R-01',
    day: { uz: 'Chorshanba', ru: 'Среда', en: 'Wednesday' },
    topic: { uz: 'Servo burchak nazorati', ru: 'Управление сервоприводом', en: 'Servo sweep angle' },
    status: 'excused',
  },
  {
    id: 'att-4',
    student: 'Dilnoza T.',
    group: 'D-02',
    day: { uz: 'Yakshanba', ru: 'Воскресенье', en: 'Sunday' },
    topic: { uz: 'Qo‘shimcha amaliyot', ru: 'Доп. практика', en: 'Bonus workshop' },
    status: 'pending',
  },
];

export const TUITION_AMOUNT = '350 000';
export const TELEGRAM_USERNAME = 'campus_ayti';
export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Oltinko%27l+tumani,+Andijon+viloyati,+Uzbekistan&output=embed';
