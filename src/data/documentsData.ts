import { assetUrl } from '../utils/assets';

export const CALENDAR_2027_PDF_URL = assetUrl(
  'docs/kalendar-sorevnovaniy-2027.pdf',
);

export const TECHNICAL_RULES_2026_PDF_URL = assetUrl(
  'docs/tekhnicheskie-pravila-2026.pdf',
);

export interface OfficialDocumentInfo {
  id: string;
  title: string;
  shortTitle: string;
  kicker: string;
  meta: string;
  description: string;
  ctaLabel: string;
  url?: string;
  statusNote?: string;
}

export const TECHNICAL_RULES_2026_DOC: OfficialDocumentInfo = {
  id: 'doc-technical-rules-2026',
  title: 'Технические правила ФЭКП (IPF — Беларусь), редакция 2026 года (59 стр., PDF)',
  shortTitle: 'Технические правила ФЭКП 2026',
  kicker: 'Нормативный документ · Редакция от 09.02.2026',
  meta: '59 стр. · PDF · IPF — Беларусь',
  description:
    'Официальный текст Технических правил РОО «Федерация экипировочного и классического пауэрлифтинга»: общие положения, весовые и возрастные категории, требования к оборудованию и экипировке, правила выполнения упражнений, судейство и порядок фиксации рекордов Беларуси.',
  ctaLabel: 'Смотреть / скачать правила (PDF)',
  url: TECHNICAL_RULES_2026_PDF_URL,
};

export const CALENDAR_2027_DOC: OfficialDocumentInfo = {
  id: 'doc-calendar-2027',
  title: 'Проект календаря соревнований на 2027 год (PDF)',
  shortTitle: 'Проект календаря соревнований 2027',
  kicker: 'Календарный план · 8 турниров',
  meta: '2 стр. · PDF · РОО ФЭКП',
  description:
    'Республиканские и международные старты 2027 года по классическому и экипировочному пауэрлифтингу и жиму штанги лёжа с указанием сроков, возрастных категорий и мест проведения.',
  ctaLabel: 'Скачать проект календаря 2027 (PDF)',
  url: CALENDAR_2027_PDF_URL,
};

export const TEAM_2026_ORDER_PDF_URL = assetUrl('docs/spiski-sbornoy-2026.pdf');

export const TEAM_2026_ORDER_DOC: OfficialDocumentInfo = {
  id: 'doc-team-order-2026',
  title: 'Приказ МСиТ РБ от 29.12.2025 № 547 — Состав сборной команды на 2026 год (PDF)',
  shortTitle: 'Состав сборной команды 2026 (Приказ № 547)',
  kicker: 'Официальный приказ · от 29.12.2025 № 547',
  meta: '8 стр. · PDF · МСиТ РБ',
  description:
    'Утверждённые списки основного (27 спортсменов) и стажёрского (6 спортсменов) составов сборной команды Республики Беларусь по пауэрлифтингу на 2026 год.',
  ctaLabel: 'Смотреть / скачать официальный приказ (PDF)',
  url: TEAM_2026_ORDER_PDF_URL,
};

// TODO: уточнить данные — добавить файл нормативов в public/docs/ и вернуть путь (оригинал NORMATIVY_FEKP_s_03_10_2026.pdf отсутствует).
export const NORMATIVY_FEKP_2026_PDF_URL: string | undefined = undefined;

export const NORMATIVY_FEKP_2026_DOC: OfficialDocumentInfo = {
  id: 'doc-normatives-fekp-2026',
  title: 'Нормативы ФЭКП (PDF)',
  shortTitle: 'Нормативы ФЭКП',
  kicker: 'Разрядные нормативы · ФЭКП',
  meta: 'Документ готовится к публикации',
  description:
    'Таблицы разрядных нормативов ФЭКП для женщин и мужчин: классическое и экипировочное троеборье и жим штанги лёжа по весовым категориям, разряды МСМК, МС, КМС, I, II, III.',
  ctaLabel: 'Документ готовится к публикации',
  url: NORMATIVY_FEKP_2026_PDF_URL,
  statusNote: 'Документ готовится к публикации',
};
