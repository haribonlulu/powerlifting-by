import { useMemo, useRef, useState } from 'react';
import { Download, Search, X } from 'lucide-react';
import {
  ERROR_CARD_COLUMNS,
  ERROR_CARDS,
  TECH_CHAPTERS,
  type TechBlock,
  type TechChapter,
} from '../data/technicalRulesData';
import { TECHNICAL_RULES_2026_DOC } from '../data/documentsData';

function blockText(b: TechBlock): string {
  return b.t === 'cards' ? ERROR_CARD_COLUMNS.join(' ') + ' карточки ошибок' : b.x;
}

function matches(text: string, q: string): boolean {
  return !q || text.toLowerCase().includes(q);
}

function Paragraph({ text }: { text: string }) {
  const m = text.match(/^(\d+\.|[a-zа-я]\.)\s+([\s\S]*)$/);
  if (m) {
    return (
      <p className="leading-7 text-[#1F2937]">
        <span className="font-semibold text-[#111827]">{m[1]}</span> {m[2]}
      </p>
    );
  }
  return <p className="leading-7 text-[#1F2937]">{text}</p>;
}

const TONE_STYLES: Record<string, string> = {
  red: 'bg-red-50 text-red-800 border-red-200',
  blue: 'bg-blue-50 text-blue-800 border-blue-200',
  yellow: 'bg-amber-50 text-amber-800 border-amber-200',
};

function ErrorCardsTable() {
  return (
    <figure className="my-6 overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
      <table className="w-full min-w-[720px] text-sm">
        <thead>
          <tr className="bg-[#111827] text-white">
            <th scope="col" className="px-4 py-3 text-left font-semibold whitespace-nowrap">
              Карточки ошибок
            </th>
            {ERROR_CARD_COLUMNS.map((col) => (
              <th key={col} scope="col" className="px-4 py-3 text-left font-semibold">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ERROR_CARDS.map((row) => (
            <tr key={row.num} className="border-t border-[#E5E7EB] align-top">
              <th scope="row" className="px-4 py-3 text-left whitespace-nowrap">
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${TONE_STYLES[row.tone]}`}
                >
                  {row.label}
                </span>
              </th>
              {row.cells.map((cell, ci) => (
                <td key={ci} className="px-4 py-3 text-[#374151]">
                  <ul className="list-disc space-y-1.5 pl-4 marker:text-[#6B7280]">
                    {cell.map((item, ii) => (
                      <li key={ii} className="leading-6">
                        {item}
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="border-t border-[#F3F4F6] px-4 py-2.5 text-xs text-[#6B7280]">
        Таблица «Карточки (таблички) ошибок» из раздела «Оборудование и характеристики»,
        стр. 15–16 документа.
      </figcaption>
    </figure>
  );
}

function renderBlock(b: TechBlock, key: number, anchorId?: string) {
  if (b.t === 'cards') return <ErrorCardsTable key={key} />;
  if (b.t === 'h') {
    return (
      <h3
        key={key}
        id={anchorId}
        className="mt-8 scroll-mt-44 font-display text-lg font-bold text-[#111827] first:mt-0"
      >
        {b.x}
      </h3>
    );
  }
  if (b.t === 'li') {
    return (
      <p key={key} className="flex gap-2.5 leading-7 text-[#1F2937]">
        <span aria-hidden="true" className="mt-3.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]" />
        <span>{b.x}</span>
      </p>
    );
  }
  return <Paragraph key={key} text={b.x} />;
}

function formatChaptersCount(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} раздел`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} раздела`;
  }
  return `${count} разделов`;
}

export default function TechnicalRulesPage() {
  const [query, setQuery] = useState('');
  const mobileTocRef = useRef<HTMLDetailsElement>(null);
  const q = query.trim().toLowerCase();

  const scrollToSection = (id: string, closeMobileToc = false) => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
    if (closeMobileToc && mobileTocRef.current) {
      mobileTocRef.current.open = false;
    }
  };

  const chapters = useMemo<TechChapter[]>(() => {
    if (!q) return TECH_CHAPTERS;
    return TECH_CHAPTERS.map((c) => ({
      ...c,
      blocks: c.blocks.filter((b) => matches(blockText(b), q)),
    })).filter((c) => c.blocks.length > 0);
  }, [q]);

  const matchCount = useMemo(
    () => chapters.reduce((sum, c) => sum + c.blocks.length, 0),
    [chapters],
  );

  return (
    <div id="tech-top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-5 border-b border-[#E5E7EB] pb-6">
        <div className="min-w-0 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C8102E]">
            Республиканское общественное объединение «Федерация экипировочного
            и классического пауэрлифтинга» — IPF Беларусь
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#111827]">
            Технические правила
          </h1>
          <p className="mt-3 leading-7 text-[#4B5563]">
            Официальный текст детализирован на этой странице целиком: все главы документа,
            от общих правил до рекордов Республики Беларусь. Используйте оглавление слева
            или поиск по тексту правил.
          </p>
        </div>
        <a
          href={TECHNICAL_RULES_2026_DOC.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-11 py-2.5 px-5 rounded-md bg-[#C8102E] text-white text-sm font-semibold hover:bg-[#A00C24] transition-colors w-full sm:w-auto text-center shrink-0"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Открыть PDF документа
        </a>
      </div>

      {/* Document facts from the cover */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-[#E5E7EB] bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">Документ</div>
          <div className="mt-1 font-display text-lg font-bold text-[#111827]">59 листов</div>
        </div>
        <div className="rounded-lg border border-[#E5E7EB] bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">Редакция</div>
          <div className="mt-1 font-display text-lg font-bold text-[#111827]">09 февраля 2026 года</div>
        </div>
        <div className="rounded-lg border border-[#E5E7EB] bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">Главы</div>
          <div className="mt-1 font-display text-lg font-bold text-[#111827]">{formatChaptersCount(TECH_CHAPTERS.length)}</div>
        </div>
      </div>

      <blockquote className="mt-6 border-l-4 border-[#C8102E] bg-[#F9FAFB] px-5 py-4 text-[15px] leading-7 text-[#374151]">
        Официальный текст Технических Правил в редакции 09 февраля 2026 года. В случае любого
        конфликта с действующей редакцией Технических Правил IPF следует руководствоваться
        Правилами IPF на английском языке, если они не противоречат действующему
        законодательству Республики Беларусь.
      </blockquote>

      {/* Search */}
      <div className="mt-8">
        <label htmlFor="tech-search" className="block text-sm font-semibold text-[#111827]">
          Поиск по тексту правил
        </label>
        <div className="relative mt-2 max-w-2xl">
          <Search
            className="w-5 h-5 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="tech-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Например: сигнальные карточки, взвешивание, страхующие…"
            className="w-full h-12 rounded-md border border-[#D1D5DB] bg-white pl-11 pr-11 text-[15px] text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#C8102E] [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Очистить поиск"
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
        {q && (
          <p className="mt-2 text-sm text-[#6B7280]" role="status">
            Найдено фрагментов: {matchCount}
          </p>
        )}
      </div>

      {/* Mobile TOC */}
      <details
        ref={mobileTocRef}
        className="mt-8 rounded-lg border border-[#E5E7EB] bg-white lg:hidden"
      >
        <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-[#111827]">
          Оглавление правил
        </summary>
        <nav aria-label="Оглавление" className="border-t border-[#F3F4F6] px-4 py-3 space-y-1.5">
          {TECH_CHAPTERS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => scrollToSection(`tech-${c.id}`, true)}
              className="block w-full text-left py-1 text-sm font-medium text-[#374151] hover:text-[#C8102E] cursor-pointer"
            >
              {c.title}{' '}
              <span className="text-xs text-[#6B7280]">
                стр. {c.pageFrom}–{c.pageTo}
              </span>
            </button>
          ))}
        </nav>
      </details>

      <div className="mt-8 grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] items-start">
        {/* TOC sidebar */}
        <aside className="hidden lg:block sticky top-44 max-h-[calc(100dvh-12rem)] overflow-y-auto pr-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#6B7280]">Оглавление</p>
          <nav aria-label="Оглавление правил" className="mt-3 space-y-4">
            {TECH_CHAPTERS.map((c) => (
              <div key={c.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(`tech-${c.id}`)}
                  className="block w-full text-left text-sm font-semibold leading-6 text-[#111827] hover:text-[#C8102E] cursor-pointer"
                >
                  {c.title}
                </button>
                <p className="text-xs text-[#6B7280]">стр. {c.pageFrom}–{c.pageTo}</p>
                {!q && (
                  <ul className="mt-1 space-y-1 border-l border-[#E5E7EB] pl-3">
                    {c.blocks.map((b, i) =>
                      b.t === 'h' ? (
                        <li key={i}>
                          <button
                            type="button"
                            onClick={() => scrollToSection(`tech-${c.id}-${i}`)}
                            className="block w-full text-left py-0.5 text-[13px] leading-5 text-[#4B5563] hover:text-[#C8102E] cursor-pointer"
                          >
                            {b.x}
                          </button>
                        </li>
                      ) : null,
                    )}
                  </ul>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* Chapters */}
        <div className="min-w-0 space-y-14">
          {chapters.length === 0 && (
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 text-center">
              <p className="text-[15px] leading-7 text-[#374151]">
                По запросу «{query.trim()}» в тексте правил ничего не найдено.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 inline-flex h-10 items-center rounded-md border border-[#111827] px-4 text-sm font-semibold text-[#111827] hover:bg-[#111827] hover:text-white transition-colors cursor-pointer"
              >
                Очистить поиск
              </button>
            </div>
          )}

          {chapters.map((c) => (
            <section key={c.id} id={`tech-${c.id}`} aria-label={c.title} className="scroll-mt-44">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#111827] pb-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827]">{c.title}</h2>
                <span className="text-sm text-[#6B7280]">
                  стр. {c.pageFrom}–{c.pageTo} документа
                </span>
              </div>
              <div className="mt-5 space-y-4">
                {c.blocks.map((b, i) =>
                  renderBlock(b, i, b.t === 'h' ? `tech-${c.id}-${i}` : undefined),
                )}
              </div>
            </section>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-6">
            <button
              type="button"
              onClick={() => scrollToSection('tech-top')}
              className="text-sm font-semibold text-[#C8102E] hover:text-[#A00C24] cursor-pointer"
            >
              ↑ Наверх страницы
            </button>
            <a
              href={TECHNICAL_RULES_2026_DOC.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-11 py-2.5 px-5 rounded-md bg-[#111827] text-white text-sm font-semibold hover:bg-[#1F2937] transition-colors w-full sm:w-auto text-center"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Открыть PDF документа
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
