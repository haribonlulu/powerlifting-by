import type { MouseEvent } from 'react';
import { PageId } from '../types/federation';

export const PAGE_ROUTES: Record<PageId, string> = {
  home: '#/',
  calendar: '#/calendar',
  protocols: '#/protocols',
  records: '#/records',
  calculator: '#/calculator',
  team: '#/team',
  contacts: '#/contacts',
  normatives: '#/normatives',
  'technical-rules': '#/technical-rules',
};

const ROUTE_TO_PAGE: Record<string, PageId> = {
  '/': 'home',
  '/calendar': 'calendar',
  '/protocols': 'protocols',
  '/records': 'records',
  '/calculator': 'calculator',
  '/team': 'team',
  '/contacts': 'contacts',
  '/normatives': 'normatives',
  '/technical-rules': 'technical-rules',
};

export const PAGE_TITLES: Record<PageId, string> = {
  home: 'РОО «Федерация экипировочного и классического пауэрлифтинга» — IPF Беларусь',
  calendar: 'Календарь мероприятий — РОО «ФЭКП» — IPF Беларусь',
  protocols: 'Протоколы соревнований — РОО «ФЭКП» — IPF Беларусь',
  records: 'Рекорды Республики Беларусь — РОО «ФЭКП» — IPF Беларусь',
  calculator: 'Калькулятор IPF GL — РОО «ФЭКП» — IPF Беларусь',
  team: 'Состав сборной команды — РОО «ФЭКП» — IPF Беларусь',
  contacts: 'Контакты — РОО «ФЭКП» — IPF Беларусь',
  normatives: 'Нормативы ФЭКП — РОО «ФЭКП» — IPF Беларусь',
  'technical-rules': 'Технические правила — РОО «ФЭКП» — IPF Беларусь',
};

function normalizeHashPath(hash: string): string {
  const withoutHash = hash.startsWith('#') ? hash.slice(1) : hash;
  const withoutQuery = withoutHash.split('?')[0].trim();
  if (!withoutQuery || withoutQuery === '/') return '/';
  const withLeadingSlash = withoutQuery.startsWith('/')
    ? withoutQuery
    : `/${withoutQuery}`;
  const trimmed = withLeadingSlash.replace(/\/+$/, '');
  return trimmed || '/';
}

export function getPageHash(page: PageId): string {
  return PAGE_ROUTES[page];
}

export function isKnownHash(hash: string): boolean {
  if (!hash || hash === '#' || hash === '#/') return true;
  const path = normalizeHashPath(hash);
  return path in ROUTE_TO_PAGE;
}

export function parseHashToPage(hash: string): PageId {
  const path = normalizeHashPath(hash);
  return ROUTE_TO_PAGE[path] ?? 'home';
}

export function scrollToTopInstant(): void {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

export function handleSameRouteClick(
  e: MouseEvent<HTMLAnchorElement>,
  page: PageId,
): void {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
    return;
  }
  const targetHash = getPageHash(page);
  const currentHash = window.location.hash || '#/';
  if (currentHash === targetHash) {
    scrollToTopInstant();
  }
}
