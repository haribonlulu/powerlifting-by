export type PageId =
  | 'home'
  | 'calendar'
  | 'protocols'
  | 'records'
  | 'calculator'
  | 'contacts'
  | 'team'
  | 'normatives'
  | 'technical-rules';

export type Discipline =
  | 'Классический пауэрлифтинг'
  | 'Экипировочный пауэрлифтинг'
  | 'Классический жим штанги лёжа'
  | 'Экипировочный жим штанги лёжа';

export type ProtocolCategory =
  | 'Республиканские соревнования'
  | 'Областные соревнования'
  | 'Международные соревнования';

export type AgeGroup =
  | 'Мужчины, женщины'
  | 'Юниоры, юниорки'
  | 'Юноши, девушки'
  | 'Ветераны';

export type Gender = 'Мужчины' | 'Женщины';

export type LiftType = 'Приседание' | 'Жим лёжа' | 'Становая тяга' | 'Сумма';

export interface HeroSlide {
  id: string;
  kicker: string;
  date: string;
  city: string;
  title: string;
  summary: string;
  image: string;
  imageAlt?: string;
  width?: number;
  height?: number;
  imagePosition?: string;
  ctaLabel: string;
  targetPage: PageId;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  event: string;
  date: string;
  image: string;
  imageAlt?: string;
  width?: number;
  height?: number;
  imagePosition?: string;
}

export interface CalendarEvent {
  id: string;
  orderNumber?: number;
  title: string;
  year: number;
  dates: string;
  duration?: string;
  city: string;
  venue: string;
  discipline: Discipline;
  disciplines?: Discipline[];
  ageGroups: string;
  status: 'Предстоящее' | 'Регистрация открыта' | 'Завершено';
  regulationsNote?: string;
}

export interface ProtocolResultRow {
  place: number;
  athlete: string;
  region: string;
  weightClass: string;
  resultKg: string;
  ipfGl: string;
}

export interface ProtocolItem {
  id: string;
  title: string;
  category: ProtocolCategory;
  year: number;
  dates: string;
  city: string;
  ageGroups: AgeGroup[];
  discipline: Discipline;
  pdfFileName: string;
  pdfUrl?: string;
  fileSize: string;
}

export interface BelarusRecord {
  id: string;
  discipline: Discipline;
  gender: Gender;
  ageGroup: AgeGroup;
  weightClass: string;
  lift: LiftType;
  resultKg: number;
  athlete: string;
  birthYear: number;
  region: string;
  date: string;
  location: string;
}

export type TeamSquad = 'Основной состав' | 'Стажёрский состав';

export interface TeamMember {
  id: string;
  orderNumber: number;
  fullName: string;
  birthYear: number;
  title: 'ЗМС' | 'МСМК' | 'МС' | 'КМС' | '—';
  discipline: Discipline;
  region: string;
  coach: string;
  bestResultText: string;
  bestResultKg: number;
  squad: TeamSquad;
  /** Организация (объединение, клуб), в которой состоит спортсмен, — графа приказа. */
  membershipOrg?: string;
  /** Организация физической культуры и спорта, в которую принят спортсмен. */
  acceptedOrg?: string;
  /** Наименование спортивных соревнований лучшего результата за прошедший год. */
  competition?: string;
  /** Тренеры, обеспечивавшие подготовку до передачи в высшее звено подготовки. */
  preTransferCoaches?: string;
  /** Организации физической культуры и спорта, в которых проходил спортивную подготовку. */
  preparationOrgs?: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  role: string;
  description: string;
  website?: string;
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
  logoTheme?: 'light' | 'dark';
  monogram: string;
  accentColor: string;
}

export interface FederationDataStore {
  calendar: CalendarEvent[];
  protocols: ProtocolItem[];
  records: BelarusRecord[];
  team: TeamMember[];
  partners: PartnerItem[];
}
