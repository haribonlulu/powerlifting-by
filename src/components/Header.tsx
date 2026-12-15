import { useMemo, useRef, useState, useEffect } from 'react';
import {
  BookOpen,
  Calendar,
  ExternalLink,
  FileText,
  Menu,
  Search,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  FederationDataStore,
  PageId,
  ProtocolItem,
} from '../types/federation';
import { TOURNAMENT_REGISTRATION_URL } from '../data/calendarData';
import {
  CALENDAR_2027_DOC,
  NORMATIVY_FEKP_2026_DOC,
  NORMATIVY_FEKP_2026_PDF_URL,
  TEAM_2026_ORDER_DOC,
  TEAM_2026_ORDER_PDF_URL,
  TECHNICAL_RULES_2026_DOC,
  TECHNICAL_RULES_2026_PDF_URL,
} from '../data/documentsData';
import { FederationLogo } from './FederationLogo';

export interface NavItem {
  id: PageId | 'doc-normatives' | 'doc-technical-rules' | 'doc-team';
  label: string;
  /** Документные пункты: вместо отдельной страницы-нарисовки открывается PDF. */
  href?: string;
  unavailableNote?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Главная' },
  { id: 'calendar', label: 'Календарь' },
  { id: 'protocols', label: 'Протоколы' },
  { id: 'records', label: 'Рекорды' },
  {
    id: 'doc-normatives',
    label: 'Нормативы ФЭКП',
    href: NORMATIVY_FEKP_2026_PDF_URL,
    unavailableNote: NORMATIVY_FEKP_2026_DOC.statusNote,
  },
  {
    id: 'doc-technical-rules',
    label: 'Технические правила',
    href: TECHNICAL_RULES_2026_PDF_URL,
  },
  { id: 'calculator', label: 'Калькулятор IPF GL' },
  { id: 'contacts', label: 'Контакты' },
  {
    id: 'doc-team',
    label: 'Состав сборной команды',
    href: TEAM_2026_ORDER_PDF_URL,
  },
];

interface HeaderProps {
  activePage: PageId;
  data: FederationDataStore;
  onNavigate: (page: PageId) => void;
  onOpenProtocol: (protocol: ProtocolItem) => void;
  onOpenAdmin?: () => void;
}

function SocialLinks() {
  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <a
        href="https://www.youtube.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="YouTube канал федерации"
        title="YouTube"
        className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E5E7EB] text-[#374151] hover:text-[#C8102E] hover:border-[#C8102E] transition-colors"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      </a>
      <a
        href="https://www.instagram.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram федерации"
        title="Instagram"
        className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E5E7EB] text-[#374151] hover:text-[#C8102E] hover:border-[#C8102E] transition-colors"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href="https://vk.com/roo_fekp"
        target="_blank"
        rel="noreferrer"
        aria-label="Группа ВКонтакте РОО ФЭКП"
        title="ВКонтакте (vk.com/roo_fekp)"
        className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E5E7EB] text-[#374151] hover:text-[#C8102E] hover:border-[#C8102E] transition-colors"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.16 18.94c-6.85 0-10.76-4.7-10.92-12.5h3.43c.11 5.73 2.64 8.15 4.65 8.65V6.44h3.23v4.94c1.98-.21 4.06-2.46 4.76-4.94h3.23c-.54 3.06-2.81 5.31-4.43 6.24 1.62.76 4.21 2.72 5.19 6.26h-3.56c-.76-2.38-2.66-4.22-5.17-4.47v4.47h-.41Z" />
        </svg>
      </a>
    </div>
  );
}

export function Header({
  activePage,
  data,
  onNavigate,
  onOpenProtocol,
}: HeaderProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return null;

    const pages = NAV_ITEMS.filter((p) => p.label.toLowerCase().includes(q));
    const protocols = data.protocols
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          String(p.year).includes(q) ||
          p.discipline.toLowerCase().includes(q),
      )
      .slice(0, 4);
    const officialDocs = [
      TECHNICAL_RULES_2026_DOC,
      CALENDAR_2027_DOC,
      TEAM_2026_ORDER_DOC,
      NORMATIVY_FEKP_2026_DOC,
    ].filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q) ||
        doc.kicker.toLowerCase().includes(q) ||
        doc.meta.toLowerCase().includes(q),
    );
    const events = data.calendar
      .filter((c) => {
        const discList =
          c.disciplines && c.disciplines.length > 0 ? c.disciplines : [c.discipline];
        return (
          c.title.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          discList.some((d) => d.toLowerCase().includes(q)) ||
          c.ageGroups.toLowerCase().includes(q) ||
          String(c.year).includes(q)
        );
      })
      .slice(0, 4);
    const records = data.records
      .filter(
        (r) =>
          r.athlete.toLowerCase().includes(q) ||
          r.weightClass.toLowerCase().includes(q) ||
          r.discipline.toLowerCase().includes(q) ||
          r.region.toLowerCase().includes(q),
      )
      .slice(0, 3);
    const team = data.team
      .filter(
        (t) =>
          t.fullName.toLowerCase().includes(q) ||
          t.region.toLowerCase().includes(q) ||
          t.coach.toLowerCase().includes(q) ||
          t.discipline.toLowerCase().includes(q),
      )
      .slice(0, 3);

    const total =
      pages.length +
      officialDocs.length +
      protocols.length +
      events.length +
      records.length +
      team.length;

    return { pages, officialDocs, protocols, events, records, team, total };
  }, [query, data]);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setSearchFocused(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB]">
      {/* Upper Brand + Global Search + Socials Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4 lg:gap-8">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] rounded cursor-pointer shrink-0"
        >
          <FederationLogo logoSrc="/images/ipf-belarus-logo.png" />
        </button>

        {/* Desktop Global Search */}
        <div ref={searchBoxRef} className="hidden md:block relative flex-1 max-w-md">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchFocused(true);
              }}
              onFocus={() => setSearchFocused(true)}
              placeholder="Поиск по протоколам, турнирам, рекордам..."
              aria-label="Сквозной поиск по сайту"
              className="w-full h-10 pl-10 pr-9 text-sm bg-[#F9FAFB] border border-[#D1D5DB] rounded-md text-[#111827] placeholder:text-[#6B7280] focus:bg-white focus:outline-none focus:border-[#C8102E] focus:ring-2 focus:ring-[#FEE2E2] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Очистить поиск"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B7280] hover:text-[#111827] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {searchFocused && searchResults && (
            <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#E5E7EB] rounded-lg shadow-xl max-h-[70vh] overflow-y-auto z-50 divide-y divide-[#F3F4F6]">
              {searchResults.total === 0 ? (
                <div className="px-4 py-5 text-sm text-[#6B7280] text-center">
                  По запросу «{query}» ничего не найдено. Попробуйте город (Минск, Гродно), год (2023) или фамилию спортсмена.
                </div>
              ) : (
                <>
                  {searchResults.pages.length > 0 && (
                    <div className="p-2">
                      <p className="px-2.5 py-1 text-xs font-medium text-[#6B7280]">
                        Разделы сайта
                      </p>
                      {searchResults.pages.map((p) =>
                        p.href ? (
                          <a
                            key={p.id}
                            href={p.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                              setSearchFocused(false);
                              setQuery('');
                            }}
                            className="w-full text-left px-2.5 py-2 text-sm text-[#111827] hover:bg-[#F9FAFB] rounded-md block"
                          >
                            {p.label} (PDF)
                          </a>
                        ) : p.unavailableNote ? (
                          <div
                            key={p.id}
                            aria-disabled="true"
                            className="w-full text-left px-2.5 py-2 text-sm text-[#6B7280] rounded-md cursor-not-allowed"
                          >
                            {p.label} — {p.unavailableNote}
                          </div>
                        ) : (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              handleNavClick(p.id as PageId);
                              setQuery('');
                            }}
                            className="w-full text-left px-2.5 py-2 text-sm text-[#111827] hover:bg-[#F9FAFB] rounded-md cursor-pointer"
                          >
                            {p.label}
                          </button>
                        ),
                      )}
                    </div>
                  )}

                  {searchResults.officialDocs.length > 0 && (
                    <div className="p-2">
                      <p className="px-2.5 py-1 text-xs font-medium text-[#6B7280]">
                        Официальные документы (PDF)
                      </p>
                      {searchResults.officialDocs.map((doc) =>
                        doc.url ? (
                          <a
                            key={doc.id}
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setSearchFocused(false)}
                            className="w-full text-left px-2.5 py-2 hover:bg-[#F9FAFB] rounded-md flex items-start gap-2.5"
                          >
                            <BookOpen
                              className="w-4 h-4 text-[#C8102E] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-sm text-[#111827] leading-snug">
                                {doc.title}
                              </p>
                              <p className="text-xs text-[#6B7280] mt-0.5">{doc.meta}</p>
                            </div>
                          </a>
                        ) : (
                          <div
                            key={doc.id}
                            aria-disabled="true"
                            className="w-full text-left px-2.5 py-2 rounded-md flex items-start gap-2.5 opacity-75 cursor-not-allowed"
                          >
                            <BookOpen
                              className="w-4 h-4 text-[#6B7280] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-sm text-[#4B5563] leading-snug">
                                {doc.title}
                              </p>
                              <p className="text-xs text-[#6B7280] mt-0.5">
                                {doc.statusNote ?? doc.meta}
                              </p>
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  )}

                  {searchResults.protocols.length > 0 && (
                    <div className="p-2">
                      <p className="px-2.5 py-1 text-xs font-medium text-[#6B7280]">
                        Протоколы соревнований
                      </p>
                      {searchResults.protocols.map((prot) => (
                        <button
                          key={prot.id}
                          type="button"
                          onClick={() => {
                            onOpenProtocol(prot);
                            setSearchFocused(false);
                          }}
                          className="w-full text-left px-2.5 py-2 hover:bg-[#F9FAFB] rounded-md flex items-start gap-2.5 cursor-pointer"
                        >
                          <FileText
                            className="w-4 h-4 text-[#C8102E] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm text-[#111827] line-clamp-2 leading-snug">
                              {prot.title}
                            </p>
                            <p className="text-xs text-[#6B7280] mt-0.5">
                              {prot.category} · {prot.city} · {prot.dates}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.events.length > 0 && (
                    <div className="p-2">
                      <p className="px-2.5 py-1 text-xs font-medium text-[#6B7280]">
                        Календарь мероприятий
                      </p>
                      {searchResults.events.map((ev) => (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => {
                            handleNavClick('calendar');
                            setQuery('');
                          }}
                          className="w-full text-left px-2.5 py-2 hover:bg-[#F9FAFB] rounded-md flex items-start gap-2.5 cursor-pointer"
                        >
                          <Calendar
                            className="w-4 h-4 text-[#374151] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm text-[#111827] line-clamp-1">
                              {ev.title}
                            </p>
                            <p className="text-xs text-[#6B7280] mt-0.5">
                              {ev.dates} · {ev.city} · {ev.discipline}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.records.length > 0 && (
                    <div className="p-2">
                      <p className="px-2.5 py-1 text-xs font-medium text-[#6B7280]">
                        Рекорды Беларуси
                      </p>
                      {searchResults.records.map((rec) => (
                        <button
                          key={rec.id}
                          type="button"
                          onClick={() => {
                            handleNavClick('records');
                            setQuery('');
                          }}
                          className="w-full text-left px-2.5 py-2 hover:bg-[#F9FAFB] rounded-md flex items-start gap-2.5 cursor-pointer"
                        >
                          <Trophy
                            className="w-4 h-4 text-[#C8102E] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm text-[#111827]">
                              {rec.athlete} — {rec.resultKg} кг ({rec.lift})
                            </p>
                            <p className="text-xs text-[#6B7280]">
                              {rec.discipline} · {rec.weightClass}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.team.length > 0 && (
                    <div className="p-2">
                      <p className="px-2.5 py-1 text-xs font-medium text-[#6B7280]">
                        Состав сборной команды
                      </p>
                      {searchResults.team.map((tm) => (
                        <button
                          key={tm.id}
                          type="button"
                          onClick={() => {
                            handleNavClick('team');
                            setQuery('');
                          }}
                          className="w-full text-left px-2.5 py-2 hover:bg-[#F9FAFB] rounded-md flex items-start gap-2.5 cursor-pointer"
                        >
                          <Users
                            className="w-4 h-4 text-[#374151] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm text-[#111827]">{tm.fullName}</p>
                            <p className="text-xs text-[#6B7280]">
                              {tm.squad} · {tm.region} · {tm.discipline}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Right Controls: Register CTA + Socials + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={TOURNAMENT_REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 text-xs font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Подать заявку</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <div className="hidden sm:flex">
            <SocialLinks />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E5E7EB] text-[#111827] hover:bg-[#F9FAFB] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Horizontal Main Navigation Bar */}
      <div className="hidden lg:block border-t border-[#F3F4F6] bg-[#111827]">
        <nav
          aria-label="Главное меню федерации"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-1 xl:gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {NAV_ITEMS.map((item) => {
            if (item.href) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${item.label} — открыть документ (PDF)`}
                  className="relative py-3.5 px-1 xl:px-1.5 2xl:px-2.5 text-[11px] xl:text-xs 2xl:text-[13px] font-medium 2xl:tracking-wide transition-colors whitespace-nowrap shrink-0 text-[#D1D5DB] hover:text-white inline-flex items-center gap-1"
                >
                  <span>{item.label}</span>
                  <FileText className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </a>
              );
            }
            if (item.unavailableNote) {
              return (
                <span
                  key={item.id}
                  aria-disabled="true"
                  title={`${item.label} — ${item.unavailableNote}`}
                  className="relative py-3.5 px-1 xl:px-1.5 2xl:px-2.5 text-[11px] xl:text-xs 2xl:text-[13px] font-medium 2xl:tracking-wide whitespace-nowrap shrink-0 text-[#9CA3AF] cursor-not-allowed inline-flex items-center gap-1"
                >
                  <span>{item.label}</span>
                  <FileText className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                  <span className="sr-only"> ({item.unavailableNote})</span>
                </span>
              );
            }
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id as PageId)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-3.5 px-1 xl:px-1.5 2xl:px-2.5 text-[11px] xl:text-xs 2xl:text-[13px] font-medium 2xl:tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-[#D1D5DB] hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#C8102E]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5E7EB] bg-white px-4 py-4 space-y-4 shadow-lg">
          {/* Mobile Search */}
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по сайту..."
              className="w-full h-10 pl-10 pr-4 text-sm bg-[#F9FAFB] border border-[#D1D5DB] rounded-md text-[#111827] focus:bg-white focus:outline-none focus:border-[#C8102E]"
            />
          </div>

          {searchResults && searchResults.total > 0 && (
            <div className="border border-[#E5E7EB] rounded-md divide-y divide-[#F3F4F6] max-h-56 overflow-y-auto">
              {searchResults.protocols.map((prot) => (
                <button
                  key={prot.id}
                  type="button"
                  onClick={() => {
                    onOpenProtocol(prot);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-[#111827] hover:bg-[#F9FAFB] cursor-pointer"
                >
                  Протокол: {prot.title}
                </button>
              ))}
              {searchResults.events.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => {
                    handleNavClick('calendar');
                    setQuery('');
                  }}
                  className="w-full text-left px-3 py-2 text-xs text-[#111827] hover:bg-[#F9FAFB] cursor-pointer"
                >
                  Календарь: {ev.title} ({ev.dates})
                </button>
              ))}
            </div>
          )}

          <nav className="grid grid-cols-1 divide-y divide-[#F3F4F6]">
            {NAV_ITEMS.map((item) => {
              if (item.href) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 text-left text-sm font-medium transition-colors text-[#111827] hover:text-[#C8102E] flex items-center gap-2"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-semibold text-[#C8102E]">PDF</span>
                  </a>
                );
              }
              if (item.unavailableNote) {
                return (
                  <div
                    key={item.id}
                    aria-disabled="true"
                    className="py-3 text-left text-sm font-medium text-[#6B7280] flex flex-wrap items-center justify-between gap-2 cursor-not-allowed"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-normal text-[#6B7280]">{item.unavailableNote}</span>
                  </div>
                );
              }
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id as PageId)}
                  className={`py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-[#C8102E]' : 'text-[#111827]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#E5E7EB] space-y-3">
            <a
              href={TOURNAMENT_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 h-10 px-4 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors"
            >
              <span>Подать заявку на турнир</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <div className="flex items-center justify-start">
              <SocialLinks />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
