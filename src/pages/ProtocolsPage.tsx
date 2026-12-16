import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  AgeGroup,
  ProtocolCategory,
  ProtocolItem,
} from '../types/federation';
import { TechnicalRulesCard } from '../components/TechnicalRulesCard';
import { AGE_GROUPS, PROTOCOL_CATEGORIES } from '../data/siteConfig';

const CATEGORIES: ('Все' | ProtocolCategory)[] = [
  'Все',
  ...PROTOCOL_CATEGORIES,
];

const PAGE_SIZE = 8;

interface ProtocolsPageProps {
  protocols: ProtocolItem[];
  onOpenProtocol: (protocol: ProtocolItem) => void;
}

export function ProtocolsPage({
  protocols,
  onOpenProtocol,
}: ProtocolsPageProps) {
  const [category, setCategory] = useState<'Все' | ProtocolCategory>('Все');
  const [year, setYear] = useState<string>('all');
  const [ageGroup, setAgeGroup] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const years = useMemo(
    () =>
      Array.from(new Set(protocols.map((p) => p.year))).sort((a, b) => b - a),
    [protocols],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return protocols.filter((p) => {
      if (category !== 'Все' && p.category !== category) return false;
      if (year !== 'all' && String(p.year) !== year) return false;
      if (ageGroup !== 'all' && !p.ageGroups.includes(ageGroup as AgeGroup)) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.city.toLowerCase().includes(q) &&
        !p.discipline.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [protocols, category, year, ageGroup, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const handleCategoryChange = (next: 'Все' | ProtocolCategory) => {
    setCategory(next);
    setPage(1);
  };

  const resetFilters = () => {
    setCategory('Все');
    setYear('all');
    setAgeGroup('all');
    setSearch('');
    setPage(1);
  };

  const hasFilters =
    category !== 'Все' ||
    year !== 'all' ||
    ageGroup !== 'all' ||
    search.trim() !== '';

  if (protocols.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#111827] text-center max-w-3xl">
          Протоколы будут добавлены позже
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E5E7EB] pb-6 space-y-2">
        <p className="text-xs font-medium text-[#C8102E]">
          Официальный архив PDF · Судейская коллегия
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111827]">
          Протоколы соревнований
        </h1>
        <p className="text-sm sm:text-base text-[#4B5563] max-w-3xl">
          Итоговые протоколы республиканских, областных и международных соревнований по
          пауэрлифтингу и жиму штанги лёжа (IPF Беларусь).
        </p>
      </div>

      {/* Official Technical Rules 2026 Document Block */}
      <TechnicalRulesCard compact headingLevel="h2" />

      {/* Category Subsections */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F4F6] rounded-lg w-fit max-w-full overflow-x-auto">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          const count =
            cat === 'Все'
              ? protocols.length
              : protocols.filter((p) => p.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Search + Filters */}
      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          <div className="md:col-span-6">
            <label
              htmlFor="prot-search"
              className="block text-xs font-medium text-[#374151] mb-1.5"
            >
              Поиск по названию турнира или городу
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="prot-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Например: классическому жиму, Минск, 2023..."
                className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="prot-year"
              className="block text-xs font-medium text-[#374151] mb-1.5"
            >
              Год
            </label>
            <select
              id="prot-year"
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                setPage(1);
              }}
              className="w-full h-10 px-3 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#C8102E]"
            >
              <option value="all">Все годы</option>
              {years.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="prot-age"
              className="block text-xs font-medium text-[#374151] mb-1.5"
            >
              Возрастная категория
            </label>
            <select
              id="prot-age"
              value={ageGroup}
              onChange={(e) => {
                setAgeGroup(e.target.value);
                setPage(1);
              }}
              className="w-full h-10 px-3 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#C8102E]"
            >
              <option value="all">Все категории</option>
              {AGE_GROUPS.map((ag) => (
                <option key={ag} value={ag}>
                  {ag}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E7EB] text-xs text-[#6B7280] tabular-nums">
          <span>
            Показано{' '}
            <strong className="text-[#111827]">{paginated.length}</strong> из{' '}
            <strong className="text-[#111827]">{filtered.length}</strong> протоколов ·
            Страница {safePage} из {totalPages}
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-[#C8102E] hover:underline font-medium cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Сбросить фильтры</span>
            </button>
          )}
        </div>
      </div>

      {/* Protocols List */}
      {paginated.length === 0 ? (
        <div className="border border-dashed border-[#D1D5DB] rounded-lg py-12 px-6 text-center space-y-3">
          <p className="text-base font-medium text-[#111827]">
            Протоколы по указанным параметрам не найдены
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 text-sm font-medium rounded-md bg-[#111827] text-white hover:bg-[#1F2937] cursor-pointer"
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="border border-[#E5E7EB] rounded-lg bg-white divide-y divide-[#E5E7EB] overflow-hidden">
          {paginated.map((prot) => (
            <div
              key={prot.id}
              className="p-4 sm:px-6 sm:py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F9FAFB] transition-colors"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <FileText
                  className="w-5 h-5 text-[#C8102E] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0 space-y-1">
                  <h2 className="text-sm sm:text-[15px] font-medium text-[#111827] leading-snug">
                    {prot.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] tabular-nums">
                    <span>{prot.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{prot.city}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{prot.dates}</span>
                    <span aria-hidden="true">·</span>
                    <span>{prot.ageGroups.join(' · ')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">PDF ({prot.fileSize})</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenProtocol(prot)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md border border-[#C8102E] text-[#C8102E] bg-white hover:bg-[#C8102E] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Смотреть / скачать</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Навигация по страницам протоколов"
          className="flex items-center justify-center gap-1.5 pt-2"
        >
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="h-9 px-3 inline-flex items-center gap-1 text-xs font-medium rounded-md border border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#F9FAFB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Назад</span>
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pNum) => (
            <button
              key={pNum}
              type="button"
              onClick={() => setPage(pNum)}
              aria-current={pNum === safePage ? 'page' : undefined}
              className={`w-9 h-9 text-xs font-mono font-semibold rounded-md border transition-colors cursor-pointer tabular-nums ${
                pNum === safePage
                  ? 'border-[#C8102E] bg-[#C8102E] text-white'
                  : 'border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#F9FAFB]'
              }`}
            >
              {pNum}
            </button>
          ))}

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="h-9 px-3 inline-flex items-center gap-1 text-xs font-medium rounded-md border border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#F9FAFB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Вперёд</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}
