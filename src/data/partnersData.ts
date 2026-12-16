import { PartnerItem } from '../types/federation';
import { assetUrl } from '../utils/assets';

// TODO: уточнить данные — подтвердить статус партнёрства для Eleiko, SBD Apparel Belarus и РЦОП «Стайки»
export const INITIAL_PARTNERS: PartnerItem[] = [
  {
    id: 'partner-legendgym',
    name: 'LegendGym',
    role: 'Официальный партнёр по силовому оборудованию',
    description:
      'Белорусский производитель профессиональных силовых тренажёров, стоек и соревновательных помостов для залов пауэрлифтинга и фитнес-клубов.',
    website: 'https://legendgym.by',
    logoSrc: assetUrl('images/legend-gym.png'),
    logoWidth: 500,
    logoHeight: 500,
    logoTheme: 'dark',
    monogram: 'LG',
    accentColor: '#C8102E',
  },
  {
    id: 'partner-grodnoenergo',
    name: 'РУП «Гродноэнерго»',
    role: 'Генеральный региональный партнёр',
    description:
      'Поддержка спортивной инфраструктуры, юношеского спорта и проведения республиканских и областных чемпионатов в Гродненской области.',
    website: 'https://energo.grodno.by',
    logoSrc: assetUrl('images/grodnoenergo.png'),
    logoWidth: 378,
    logoHeight: 388,
    monogram: 'ГЭ',
    accentColor: '#1E3A8A',
  },
  {
    id: 'partner-ayax',
    name: 'Ayax',
    role: 'Официальный партнёр федерации',
    description:
      'Партнёр соревнований по классическому и экипировочному пауэрлифтингу и силовому спорту в Республике Беларусь.',
    // TODO: уточнить данные — указать официальный сайт партнёра Ayax
    website: undefined,
    logoSrc: assetUrl('images/ayax.png'),
    logoWidth: 384,
    logoHeight: 209,
    monogram: 'AX',
    accentColor: '#111827',
  },
  {
    id: 'partner-eleiko',
    name: 'Eleiko IPF Approved',
    role: 'Стандарт соревновательного инвентаря',
    description:
      'Сертифицированные Международной федерацией пауэрлифтинга (IPF) грифы, калиброванные диски и комбинированные стойки для официальных стартов.',
    website: 'https://eleiko.com',
    monogram: 'EL',
    accentColor: '#111827',
  },
  {
    id: 'partner-sbd',
    name: 'SBD Apparel Belarus',
    role: 'Партнёр по экипировке спортсменов',
    description:
      'Одобренная IPF экипировка для классического пауэрлифтинга: наколенники, трико, пояса и кистевые бинты для сборной команды Беларуси.',
    website: 'https://sbdapparel.com',
    monogram: 'SBD',
    accentColor: '#991B1B',
  },
  {
    id: 'partner-stayki',
    name: 'РЦОП «Стайки»',
    role: 'Главная тренировочная и соревновательная база',
    description:
      'Республиканский центр олимпийской подготовки — площадка проведения учебно-тренировочных сборов и чемпионатов Республики Беларусь.',
    website: 'https://stayki.com',
    monogram: 'РЦ',
    accentColor: '#1F2937',
  },
];
