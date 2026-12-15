import { AgeGroup, Discipline, ProtocolCategory } from '../types/federation';

export const DISCIPLINES: Discipline[] = [
  'Классический пауэрлифтинг',
  'Экипировочный пауэрлифтинг',
  'Классический жим штанги лёжа',
  'Экипировочный жим штанги лёжа',
];

export const AGE_GROUPS: AgeGroup[] = [
  'Мужчины, женщины',
  'Юниоры, юниорки',
  'Юноши, девушки',
  'Ветераны',
];

export const PROTOCOL_CATEGORIES: ProtocolCategory[] = [
  'Республиканские соревнования',
  'Областные соревнования',
  'Международные соревнования',
];

export interface SocialLinkItem {
  id: 'youtube' | 'instagram' | 'vk';
  name: string;
  url?: string;
  ariaLabel: string;
  title: string;
  footerLabel: string;
}

export const ORGANIZATION = {
  fullName:
    'Республиканское общественное объединение «Федерация экипировочного и классического пауэрлифтинга»',
  shortName: 'РОО «Федерация экипировочного и классического пауэрлифтинга»',
  brandTag: 'IPF Беларусь',
  domain: 'powerlifting.by',
  copyrightYear: 2026,
  // TODO: уточнить данные — подтвердить актуальность юридического адреса
  legalAddress:
    '220073, Республика Беларусь, г. Минск, ул. Гусовского, д. 2, пом. 35',
  // TODO: уточнить данные — подтвердить УНП и дату регистрации в Минюсте РБ
  unp: '805003737',
  registrationNote: 'Зарегистрировано Минюстом РБ 08.06.2017',
  // TODO: уточнить данные — подтвердить актуальность контактного email секретариата
  email: 'info@powerlifting.by',
  // TODO: уточнить данные — указать реальный контактный телефон секретариата
  phone: undefined as string | undefined,
  // TODO: уточнить данные — подтвердить график работы секретариата
  workingHours: 'Пн–Пт: 09:00 – 18:00 · Сб–Вс: по графику соревнований',
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    // TODO: уточнить данные — указать официальный URL YouTube-канала федерации
    url: undefined,
    ariaLabel: 'YouTube канал федерации',
    title: 'YouTube',
    footerLabel: 'YouTube — трансляции соревнований',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    // TODO: уточнить данные — указать подтверждённый URL профиля Instagram федерации
    url: undefined,
    ariaLabel: 'Instagram федерации',
    title: 'Instagram',
    footerLabel: 'Instagram — @powerlifting.by',
  },
  {
    id: 'vk',
    name: 'ВКонтакте',
    url: 'https://vk.com/roo_fekp',
    ariaLabel: 'Группа ВКонтакте РОО ФЭКП',
    title: 'ВКонтакте (vk.com/roo_fekp)',
    footerLabel: 'ВКонтакте — vk.com/roo_fekp',
  },
];
