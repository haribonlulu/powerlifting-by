import { useMemo, useState } from 'react';
import { Calendar, Download, ExternalLink, MapPin, RotateCcw, Search } from 'lucide-react';
import { CalendarEvent, Discipline } from '../types/federation';
import { TOURNAMENT_REGISTRATION_URL } from '../data/calendarData';
import { CALENDAR_2027_PDF_URL } from '../data/documentsData';

const DISCIPLINES: Discipline[] = [
  'Классический пауэрлифтинг',
  'Экипировочный пауэрлифтинг',
  'Классический жим штанги лёжа',
  'Экипировочный жим штанги лёжа',
];

interface CalendarPageProps {
  events: CalendarEvent[];
}

export function CalendarPage({ events }: CalendarPageProps) {
  const [year, setYear] = useState<string>('all');
  const [city, setCity] = useState<string>('all');
  const [discipline, setDiscipline] = useState<string>('all');
  const [search, setSearch] = useState('');

  const years = useMemo(
    () => Array.from(new Set(events.map((e) => e.year))).sort((a, b) => b - a),
    [events],
  );

  const cities = useMemo(
    () => Array.from(new Set(events.map((e) => e.city))).sort((a, b) => a.localeCompare(b, 'ru')),
    [events],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((ev) => {
      const evDisciplines = ev.disciplines && ev.disciplines.length > 0 ? ev.disciplines : [ev.discipline];
      if (year !== 'all' && String(ev.year) !== year) return false;
      if (city !== 'all' && ev.city !== city) return false;
      if (discipline !== 'all' && !evDisciplines.includes(discipline as Discipline)) return false;
      if (
        q &&
        !ev.title.toLowerCase().includes(q) &&
        !ev.venue.toLowerCase().includes(q) &&
        !ev.city.toLowerCase().includes(q) &&
        !ev.ageGroups.toLowerCase().includes(q) &&
        !evDisciplines.some((d) => d.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [events, year, city, discipline, search]);

  const hasFilters =
    year !== 'all' || city !== 'all' || discipline !== 'all' || search.trim() !== '';

  const resetFilters = () => {
    setYear('all');
    setCity('all');
    setDiscipline('all');
    setSearch('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E5E7EB] pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#C8102E]">
            Проект календаря на 2027 год · РОО ФЭКП (IPF Беларусь)
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111827]">
            Календарь мероприятий
          </h1>
          <p className="text-sm sm:text-base text-[#4B5563] max-w-3xl">
            Проект календаря республиканских и международных соревнований на 2027 год по
            классическому и экипировочному пауэрлифтингу и жиму штанги лёжа.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end shrink-0">
          <a
            href={TOURNAMENT_REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Подать заявку на турнир</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={CALENDAR_2027_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-md border border-[#D1D5DB] bg-white text-[#111827] hover:border-[#111827] hover:bg-[#F9FAFB] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
            <span>Скачать проект календаря 2027 (PDF)</span>
          </a>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div>
            <label htmlFor="cal-year" className="block text-xs font-medium text-[#374151] mb-1.5">
              Год проведения
            </label>
            <select
              id="cal-year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#C8102E]"
            >
              <option value="all">Все годы</option>
              {years.map((y) => (
                <option key={y} value={String(y)}>
                  {y} год
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cal-city" className="block text-xs font-medium text-[#374151] mb-1.5">
              Город
            </label>
            <select
              id="cal-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#C8102E]"
            >
              <option value="all">Все города</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cal-disc" className="block text-xs font-medium text-[#374151] mb-1.5">
              Дисциплина
            </label>
            <select
              id="cal-disc"
              value={discipline}
              onChange={(e) => setDiscipline(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#C8102E]"
            >
              <option value="all">Все дисциплины</option>
              {DISCIPLINES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cal-search" className="block text-xs font-medium text-[#374151] mb-1.5">
              Поиск по названию
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="cal-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Чемпионат, Кубок..."
                className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E7EB] text-xs text-[#6B7280]">
          <span className="tabular-nums">
            Найдено мероприятий: <strong className="text-[#111827]">{filtered.length}</strong> из{' '}
            {events.length}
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

      {/* Events List */}
      {filtered.length === 0 ? (
        <div className="border border-dashed border-[#D1D5DB] rounded-lg py-12 px-6 text-center space-y-3">
          <p className="text-base font-medium text-[#111827]">
            По выбранным фильтрам соревнований не найдено
          </p>
          <p className="text-sm text-[#6B7280]">
            Попробуйте выбрать другой год, город или сбросить параметры фильтрации.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 text-sm font-medium rounded-md bg-[#111827] text-white hover:bg-[#1F2937] cursor-pointer"
          >
            Показать весь календарь
          </button>
        </div>
      ) : (
        <div className="border border-[#E5E7EB] rounded-lg bg-white divide-y divide-[#E5E7EB] overflow-hidden">
          {filtered.map((ev) => {
            const isOpenReg = ev.status === 'Регистрация открыта';
            const isDone = ev.status === 'Завершено';
            const evDisciplines =
              ev.disciplines && ev.disciplines.length > 0 ? ev.disciplines : [ev.discipline];
            const showVenue =
              ev.venue &&
              ev.venue !== ev.city &&
              ev.venue !== 'Место проведения уточняется';

            return (
              <article
                key={ev.id}
                className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start hover:bg-[#F9FAFB] transition-colors"
              >
                <div className="lg:col-span-3 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-sm font-semibold text-[#C8102E] tabular-nums">
                      {ev.dates}
                    </p>
                    {ev.duration && (
                      <span className="font-mono text-xs text-[#6B7280] tabular-nums">
                        ({ev.duration})
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#4B5563] flex items-start gap-1.5">
                    <MapPin
                      className="w-3.5 h-3.5 text-[#6B7280] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{ev.city}</span>
                  </p>
                  {showVenue && <p className="text-xs text-[#6B7280]">{ev.venue}</p>}
                </div>

                <div className="lg:col-span-7 space-y-2">
                  <h2 className="text-base sm:text-lg font-semibold text-[#111827] leading-snug">
                    {ev.orderNumber ? (
                      <span className="font-mono text-sm text-[#9CA3AF] mr-2 tabular-nums">
                        {String(ev.orderNumber).padStart(2, '0')}
                      </span>
                    ) : null}
                    {ev.title}
                  </h2>
                  <p className="flex items-start gap-1.5 text-xs sm:text-[13px] font-medium text-[#111827]">
                    <Calendar
                      className="w-3.5 h-3.5 text-[#C8102E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{evDisciplines.join(' · ')}</span>
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    <span className="text-[#6B7280]">Категории: </span>
                    {ev.ageGroups}
                  </p>
                </div>

                <div className="lg:col-span-2 lg:text-right flex lg:flex-col items-center lg:items-end justify-between gap-2">
                  <div className="flex lg:flex-col items-center lg:items-end gap-1.5">
                    <span
                      className={`text-xs font-semibold ${
                        isOpenReg
                          ? 'text-[#15803D]'
                          : isDone
                            ? 'text-[#6B7280]'
                            : 'text-[#C8102E]'
                      }`}
                    >
                      {ev.status}
                    </span>
                    <span className="font-mono text-xs text-[#9CA3AF] tabular-nums">
                      Проект {ev.year}
                    </span>
                  </div>
                  {!isDone && (
                    <a
                      href={TOURNAMENT_REGISTRATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#C8102E] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Подать заявку</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
