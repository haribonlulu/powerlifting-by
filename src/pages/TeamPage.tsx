import { useMemo, useState } from 'react';
import { ExternalLink, RotateCcw, Search } from 'lucide-react';
import { TeamMember, TeamSquad } from '../types/federation';
import { TEAM_2026_ORDER_PDF_URL } from '../data/documentsData';
import { DISCIPLINES } from '../data/siteConfig';

type SquadTab = 'Все' | TeamSquad;

interface TeamPageProps {
  team: TeamMember[];
}

export function TeamPage({ team }: TeamPageProps) {
  const [squadTab, setSquadTab] = useState<SquadTab>('Все');
  const [discipline, setDiscipline] = useState<string>('all');
  const [search, setSearch] = useState('');

  const mainCount = useMemo(
    () => team.filter((m) => m.squad === 'Основной состав').length,
    [team],
  );
  const traineeCount = useMemo(
    () => team.filter((m) => m.squad === 'Стажёрский состав').length,
    [team],
  );

  const squadTabs: { id: SquadTab; label: string; count: number }[] = [
    { id: 'Все', label: 'Все', count: team.length },
    { id: 'Основной состав', label: 'Основной состав', count: mainCount },
    { id: 'Стажёрский состав', label: 'Стажёрский состав', count: traineeCount },
  ];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return team.filter((m) => {
      if (squadTab !== 'Все' && m.squad !== squadTab) return false;
      if (discipline !== 'all' && m.discipline !== discipline) return false;
      if (
        q &&
        !m.fullName.toLowerCase().includes(q) &&
        !m.region.toLowerCase().includes(q) &&
        !m.coach.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [team, squadTab, discipline, search]);

  const hasFilters =
    squadTab !== 'Все' || discipline !== 'all' || search.trim() !== '';

  const resetFilters = () => {
    setSquadTab('Все');
    setDiscipline('all');
    setSearch('');
  };

  const orgValue = (v?: string) => (v && v.trim() !== '' ? v : '-----');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header + Official Order PDF Button */}
      <div className="border-b border-[#E5E7EB] pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#C8102E]">
            Министерство спорта и туризма Республики Беларусь · Приказ № 547
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] leading-tight">
            Состав сборной команды Республики Беларусь по пауэрлифтингу на 2026 год
          </h1>
          <p className="text-sm sm:text-base text-[#4B5563] max-w-3xl">
            Утверждён приказом Министерства спорта и туризма Республики Беларусь от 29.12.2025 № 547
          </p>
        </div>

        <a
          href={TEAM_2026_ORDER_PDF_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors w-full sm:w-auto max-w-full text-center sm:whitespace-nowrap shrink-0 self-start lg:self-end"
        >
          <span>Смотреть / скачать официальный приказ (PDF)</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      {/* Order text (official order preamble) */}
      <section
        aria-label="Приказ Министерства спорта и туризма № 547"
        className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5 sm:p-6 space-y-4"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C8102E]">
            Министерство спорта и туризма Республики Беларусь
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-[#111827]">
            Приказ от 29.12.2025 № 547
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-[#4B5563]">
            Об утверждении составов сборных команд Республики Беларусь по видам спорта
          </p>
        </div>
        <p className="leading-7 text-[#374151]">
          В соответствии с постановлением Министерства спорта и туризма Республики Беларусь
          от 30 ноября 2022 г. № 53 «О национальных и сборных командах по видам спорта»,
          решением комиссии по формированию национальных и сборных команд Республики
          Беларусь по видам спорта (протокол № 11 от 19 декабря 2025 г.) и документами,
          представленными федерациями (союзами, ассоциациями) по видам спорта, приказываю:
        </p>
        <ol className="list-decimal space-y-3 pl-5 leading-7 text-[#374151] marker:font-semibold marker:text-[#111827]">
          <li>
            Утвердить на период с 1 января по 31 декабря 2026 г. прилагаемые составы
            сборных команд Республики Беларусь по видам спорта, по которым не созданы
            национальные команды.
          </li>
          <li>
            Установить, что повышение к ставкам заработной платы руководителям,
            инструкторам-методистам, тренерам-преподавателям, согласно приложениям, за
            подготовку членов сборных команд, по которым не созданы национальные команды не
            производится.
          </li>
          <li>
            Контроль за исполнением настоящего приказа возложить на начальника управления
            национальных команд Прокопенко М.В.
          </li>
        </ol>
        <p className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[#E5E7EB] pt-3 text-sm text-[#4B5563]">
          <span>Заместитель Министра</span>
          <span className="font-semibold text-[#111827]">А.И. Барауля</span>
        </p>
      </section>

      {/* Squad Tabs */}
      <div
        role="tablist"
        aria-label="Фильтр по составу сборной команды"
        className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F4F6] rounded-lg w-fit max-w-full overflow-x-auto"
      >
        {squadTabs.map((tab) => {
          const active = squadTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSquadTab(tab.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                active
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          );
        })}
      </div>

      {/* Search + Discipline Filter */}
      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          <div className="md:col-span-7">
            <label
              htmlFor="team-search"
              className="block text-xs font-medium text-[#374151] mb-1.5"
            >
              Поиск по фамилии, городу или тренеру
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="team-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Например: Гродно, Брест, Калугин, Кравцевич..."
                className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#C8102E]"
              />
            </div>
          </div>

          <div className="md:col-span-5">
            <label
              htmlFor="team-disc"
              className="block text-xs font-medium text-[#374151] mb-1.5"
            >
              Дисциплина
            </label>
            <select
              id="team-disc"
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
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E7EB] text-xs text-[#6B7280] tabular-nums">
          <span>
            Показано спортсменов:{' '}
            <strong className="text-[#111827]">{filtered.length}</strong> из{' '}
            {team.length}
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

      {/* Athletes List */}
      {filtered.length === 0 ? (
        <div className="border border-dashed border-[#D1D5DB] rounded-lg py-12 px-6 text-center space-y-2">
          <p className="text-base font-medium text-[#111827]">
            Спортсмены по заданным параметрам не найдены
          </p>
          <p className="text-sm text-[#6B7280]">
            Попробуйте изменить запрос, дисциплину или вкладку состава.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-4 py-2 text-sm font-medium rounded-md bg-[#111827] text-white hover:bg-[#1F2937] cursor-pointer"
          >
            Показать весь состав ({team.length})
          </button>
        </div>
      ) : (
        <>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111827]">
              Состав спортсменов на 2026 год
            </h2>
            <p className="mt-2 max-w-4xl leading-7 text-[#4B5563]">
              Спортсмены, предлагаемые к включению в составы сборных команд Республики
              Беларусь по видам спорта, по которым не созданы национальные команды
              Республики Беларусь по пауэрлифтингу. Лучший результат за прошедший год
              указан вместе с наименованием соревнований и спортивной дисциплиной;
              остальные графы приказа приведены таблицей «Организации и подготовка
              спортсменов» ниже.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto border border-[#E5E7EB] rounded-lg bg-white">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#111827] text-white text-xs font-medium">
                  <th scope="col" className="py-3 px-3.5 w-12 text-center whitespace-nowrap">№</th>
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Спортсмен</th>
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Город / регион</th>
                  <th scope="col" className="py-3 px-3.5 text-center whitespace-nowrap">Звание</th>
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Дисциплина</th>
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Лучший результат</th>
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Личный тренер</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] tabular-nums">
                {filtered.map((m, idx) => {
                  const displayNumber = squadTab === 'Все' ? idx + 1 : m.orderNumber;
                  return (
                    <tr key={m.id} className="hover:bg-[#F9FAFB] transition-colors align-top">
                      <td className="py-3.5 px-3.5 text-center font-mono text-xs text-[#6B7280] whitespace-nowrap">
                        {displayNumber}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-[#111827] leading-snug">
                          {m.fullName}
                        </p>
                        <p className="text-xs text-[#6B7280] mt-0.5">
                          <span className="font-mono">{m.birthYear} г. р.</span>
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span
                            className={
                              m.squad === 'Основной состав'
                                ? 'text-[#374151] font-medium'
                                : 'text-[#C8102E] font-medium'
                            }
                          >
                            {m.squad}
                          </span>
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-[#374151] leading-snug">
                        {m.region}
                      </td>
                      <td className="py-3.5 px-3.5 text-center font-mono text-xs font-semibold whitespace-nowrap">
                        <span
                          className={
                            m.title === '—' ? 'text-[#6B7280]' : 'text-[#C8102E]'
                          }
                        >
                          {m.title}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#111827] leading-snug">
                        {m.discipline}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#111827] leading-snug">
                        {m.bestResultText}
                      </td>
                      <td className="py-3.5 px-4 text-[#374151] leading-snug">
                        {m.coach}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Organisations and preparation columns of the order (desktop) */}
          <section
            aria-label="Организации и подготовка спортсменов"
            className="hidden md:block space-y-3"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-[#111827]">
                Организации и подготовка спортсменов
              </h3>
              <p className="mt-1.5 max-w-4xl text-sm leading-6 text-[#4B5563]">
                Остальные графы приказа: организация, в которой состоит спортсмен; организация,
                в которую он принят; тренеры, обеспечивавшие подготовку до передачи в высшее
                звено подготовки; организации, в которых проходил спортивную подготовку.
                Прочерк «-----» означает, что графа в приказе не заполнена.
              </p>
            </div>
            <div className="overflow-x-auto border border-[#E5E7EB] rounded-lg bg-white">
              <table className="w-full min-w-[1080px] text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-[#111827] text-white text-xs font-medium">
                    <th scope="col" className="py-3 px-3.5 w-12 text-center whitespace-nowrap">№</th>
                    <th scope="col" className="py-3 px-4">Спортсмен</th>
                    <th scope="col" className="py-3 px-4">
                      Министерство спорта и туризма Республики Беларусь, государственная организация,
                      республиканское государственно-общественное объединение, клуб по виду (видам)
                      спорта, в котором состоит спортсмен
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Организация физической культуры и спорта, в которую принят спортсмен
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Тренеры, обеспечивавшие подготовку спортсмена до передачи в высшее звено подготовки
                    </th>
                    <th scope="col" className="py-3 px-4">
                      Организации физической культуры и спорта, в которых проходил спортивную подготовку спортсмен
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {filtered.map((m, idx) => {
                    const displayNumber = squadTab === 'Все' ? idx + 1 : m.orderNumber;
                    return (
                      <tr key={m.id} className="hover:bg-[#F9FAFB] transition-colors align-top">
                        <td className="py-3.5 px-3.5 text-center font-mono text-xs text-[#6B7280] whitespace-nowrap">
                          {displayNumber}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#111827] leading-snug">
                          {m.fullName}
                        </td>
                        <td className="py-3.5 px-4 text-[#374151] leading-snug">
                          {orgValue(m.membershipOrg)}
                        </td>
                        <td className="py-3.5 px-4 text-[#374151] leading-snug">
                          {orgValue(m.acceptedOrg)}
                        </td>
                        <td className="py-3.5 px-4 text-[#374151] leading-snug">
                          {orgValue(m.preTransferCoaches)}
                        </td>
                        <td className="py-3.5 px-4 text-[#374151] leading-snug">
                          {orgValue(m.preparationOrgs)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Mobile Cards */}
          <div className="md:hidden border border-[#E5E7EB] rounded-lg bg-white divide-y divide-[#E5E7EB] overflow-hidden">
            {filtered.map((m, idx) => {
              const displayNumber = squadTab === 'Все' ? idx + 1 : m.orderNumber;
              return (
                <article key={m.id} className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280] font-mono tabular-nums">
                        № {displayNumber} · {m.birthYear} г. р. ·{' '}
                        <span
                          className={
                            m.squad === 'Основной состав'
                              ? 'text-[#374151] font-sans font-medium'
                              : 'text-[#C8102E] font-sans font-medium'
                          }
                        >
                          {m.squad}
                        </span>
                      </p>
                      <h3 className="text-base font-semibold text-[#111827] leading-snug mt-0.5">
                        {m.fullName}
                      </h3>
                    </div>
                    <span
                      className={`font-mono text-xs font-semibold shrink-0 ${
                        m.title === '—' ? 'text-[#6B7280]' : 'text-[#C8102E]'
                      }`}
                    >
                      {m.title}
                    </span>
                  </div>

                <dl className="grid grid-cols-1 gap-1.5 text-xs pt-1 border-t border-[#F3F4F6]">
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-[#6B7280]">Регион:</dt>
                    <dd className="text-[#111827]">{m.region}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-[#6B7280]">Дисциплина:</dt>
                    <dd className="text-[#111827] font-medium">{m.discipline}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-[#6B7280]">Результат:</dt>
                    <dd className="text-[#111827] font-mono font-semibold tabular-nums">
                      {m.bestResultText}
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-[#6B7280]">Тренер:</dt>
                    <dd className="text-[#374151]">{m.coach}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-[#6B7280]">Организация:</dt>
                    <dd className="text-[#374151] min-w-0 break-words">{orgValue(m.membershipOrg)}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-[#6B7280]">Куда принят спортсмен:</dt>
                    <dd className="text-[#374151] min-w-0 break-words">{orgValue(m.acceptedOrg)}</dd>
                  </div>
                  {m.competition && (
                    <div className="flex flex-wrap gap-x-1.5">
                      <dt className="text-[#6B7280]">Соревнование лучшего результата:</dt>
                      <dd className="text-[#374151] min-w-0 break-words">{m.competition}</dd>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-[#6B7280]">Подготовка до высшего звена:</dt>
                    <dd className="text-[#374151] min-w-0 break-words">{orgValue(m.preTransferCoaches)}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-1.5">
                    <dt className="text-[#6B7280]">Организации подготовки:</dt>
                    <dd className="text-[#374151] min-w-0 break-words">{orgValue(m.preparationOrgs)}</dd>
                  </div>
                </dl>
                </article>
              );
            })}
          </div>
        </>
      )}

      <section
        aria-label="Подпись под составом сборной"
        className="border-t border-[#E5E7EB] pt-6 flex flex-wrap items-start justify-between gap-3 text-sm leading-6 text-[#4B5563]"
      >
        <p className="max-w-3xl">
          Первый заместитель председателя РОО «Федерация экипировочного и классического
          пауэрлифтинга», включенного в реестр федераций (союзов, ассоциаций) по
          пауэрлифтингу, — 26.09.2025
        </p>
        <p className="font-semibold text-[#111827]">О.П. Игнатенко</p>
      </section>
    </div>
  );
}
