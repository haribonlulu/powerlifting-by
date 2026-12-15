import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  AgeGroup,
  BelarusRecord,
  CalendarEvent,
  Discipline,
  FederationDataStore,
  Gender,
  LiftType,
  ProtocolCategory,
  ProtocolItem,
} from '../types/federation';
import { MEN_WEIGHT_CLASSES, WOMEN_WEIGHT_CLASSES } from '../data/recordsData';
import {
  AGE_GROUPS,
  DISCIPLINES,
  PROTOCOL_CATEGORIES,
} from '../data/siteConfig';

type AdminTab = 'protocol' | 'calendar' | 'record' | 'export';

interface AdminPanelModalProps {
  isOpen: boolean;
  data: FederationDataStore;
  onClose: () => void;
  onAddProtocol: (item: ProtocolItem) => void;
  onAddEvent: (item: CalendarEvent) => void;
  onAddRecord: (item: BelarusRecord) => void;
  onResetDefaults: () => void;
}

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function AdminPanelModal({
  isOpen,
  data,
  onClose,
  onAddProtocol,
  onAddEvent,
  onAddRecord,
  onResetDefaults,
}: AdminPanelModalProps) {
  const [tab, setTab] = useState<AdminTab>('protocol');
  const [toast, setToast] = useState<string | null>(null);

  // Protocol form state
  const [pTitle, setPTitle] = useState('');
  const [pCategory, setPCategory] = useState<ProtocolCategory>(
    'Республиканские соревнования',
  );
  const [pCity, setPCity] = useState('Минск');
  const [pDates, setPDates] = useState('18-20.04.2026');
  const [pYear, setPYear] = useState('2026');
  const [pAgeGroup, setPAgeGroup] = useState<AgeGroup>('Мужчины, женщины');
  const [pDiscipline, setPDiscipline] = useState<Discipline>(
    'Классический пауэрлифтинг',
  );
  const [pFileName, setPFileName] = useState('protocol_2026.pdf');
  const [pUrl, setPUrl] = useState('');
  const [pUrlError, setPUrlError] = useState<string | null>(null);

  // Calendar form state
  const [cTitle, setCTitle] = useState('');
  const [cCity, setCCity] = useState('Минск');
  const [cVenue, setCVenue] = useState('РЦОП «Стайки»');
  const [cDates, setCDates] = useState('10–12.10.2026');
  const [cYear, setCYear] = useState('2026');
  const [cDiscipline, setCDiscipline] = useState<Discipline>(
    'Классический пауэрлифтинг',
  );
  const [cAgeGroups, setCAgeGroups] = useState('Мужчины, женщины, юниоры');
  const [cStatus, setCStatus] =
    useState<CalendarEvent['status']>('Предстоящее');

  // Record form state
  const [rDiscipline, setRDiscipline] = useState<Discipline>(
    'Классический пауэрлифтинг',
  );
  const [rGender, setRGender] = useState<Gender>('Мужчины');
  const [rAgeGroup, setRAgeGroup] = useState<AgeGroup>('Мужчины, женщины');
  const [rWeightClass, setRWeightClass] = useState('93 кг');
  const [rLift, setRLift] = useState<LiftType>('Сумма');
  const [rResultKg, setRResultKg] = useState('825.0');
  const [rAthlete, setRAthlete] = useState('');
  const [rBirthYear, setRBirthYear] = useState('1996');
  const [rRegion, setRRegion] = useState('г. Минск');
  const [rDate, setRDate] = useState('19.04.2026');
  const [rLocation, setRLocation] = useState('Минск');

  // Export tab state
  const [exportSlice, setExportSlice] = useState<
    'all' | 'protocols' | 'calendar' | 'records' | 'team' | 'partners'
  >('all');
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const handleProtocolSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle.trim()) return;
    const trimmedUrl = pUrl.trim();
    if (trimmedUrl && !isSafeHttpUrl(trimmedUrl)) {
      setPUrlError('Ссылка должна начинаться с http:// или https://');
      return;
    }
    setPUrlError(null);
    onAddProtocol({
      id: `prot-custom-${Date.now()}`,
      title: pTitle.trim(),
      category: pCategory,
      year: Number(pYear) || 2026,
      dates: pDates.trim() || '2026',
      city: pCity.trim() || 'Минск',
      ageGroups: [pAgeGroup],
      discipline: pDiscipline,
      pdfFileName: pFileName.trim() || 'protocol.pdf',
      pdfUrl: trimmedUrl || undefined,
      fileSize: 'PDF',
    });
    setPTitle('');
    setPUrl('');
    showToast('Протокол добавлен в черновик и доступен в поиске.');
  };

  const handleCalendarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim()) return;
    onAddEvent({
      id: `cal-custom-${Date.now()}`,
      title: cTitle.trim(),
      year: Number(cYear) || 2026,
      dates: cDates.trim() || '2026',
      city: cCity.trim() || 'Минск',
      venue: cVenue.trim() || 'По назначению',
      discipline: cDiscipline,
      ageGroups: cAgeGroups.trim() || 'Мужчины, женщины',
      status: cStatus,
    });
    setCTitle('');
    showToast('Соревнование добавлено в календарь и на главную страницу.');
  };

  const handleRecordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = parseFloat(rResultKg.replace(',', '.'));
    if (!rAthlete.trim() || Number.isNaN(numeric) || numeric <= 0) return;
    onAddRecord({
      id: `rec-custom-${Date.now()}`,
      discipline: rDiscipline,
      gender: rGender,
      ageGroup: rAgeGroup,
      weightClass: rWeightClass,
      lift: rLift,
      resultKg: numeric,
      athlete: rAthlete.trim(),
      birthYear: Number(rBirthYear) || 1995,
      region: rRegion.trim() || 'Беларусь',
      date: rDate.trim() || '2026',
      location: rLocation.trim() || 'Минск',
    });
    setRAthlete('');
    showToast('Рекорд добавлен в таблицу рекордов Республики Беларусь.');
  };

  const exportPayload =
    exportSlice === 'all' ? data : data[exportSlice];
  const formattedJson = JSON.stringify(exportPayload, null, 2);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(formattedJson);
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      showToast('Не удалось скопировать — воспользуйтесь кнопкой «Скачать JSON».');
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([formattedJson], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      exportSlice === 'all'
        ? 'powerlifting_by_data_2026.json'
        : `powerlifting_by_${exportSlice}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Файл JSON сохранён на компьютер.');
  };

  const weightOptions =
    rGender === 'Мужчины' ? MEN_WEIGHT_CLASSES : WOMEN_WEIGHT_CLASSES;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl bg-white rounded-lg border border-[#E5E7EB] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#111827] text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 id="admin-modal-title" className="font-display text-xl font-bold tracking-wide">
              Админ-панель федерации
            </h2>
            <p className="text-xs text-[#9CA3AF] mt-0.5">
              Быстрое добавление протоколов, турниров и рекордов с экспортом в JSON
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть админ-панель"
            className="p-1.5 rounded text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 pb-3 border-b border-[#E5E7EB] bg-[#F9FAFB] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#E5E7EB]/70 rounded-lg">
            {(
              [
                ['protocol', 'Добавить протокол'],
                ['calendar', 'Добавить турнир'],
                ['record', 'Добавить рекорд'],
                ['export', 'Экспорт JSON'],
              ] as [AdminTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === id
                    ? 'bg-white text-[#111827] shadow-xs'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              if (
                !window.confirm(
                  'Сбросить все локальные правки и вернуть исходные данные?',
                )
              ) {
                return;
              }
              onResetDefaults();
              showToast('Данные возвращены к исходному набору федерации.');
            }}
            className="inline-flex items-center gap-1.5 text-xs text-[#6B7280] hover:text-[#C8102E] cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Сбросить правки</span>
          </button>
        </div>

        {/* Toast Feedback */}
        {toast && (
          <div className="px-6 py-2.5 bg-[#F0FDF4] border-b border-[#BBF7D0] text-xs font-medium text-[#166534] flex items-center gap-2 shrink-0">
            <Check className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
            <span>{toast}</span>
          </div>
        )}

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {tab === 'protocol' && (
            <form onSubmit={handleProtocolSubmit} className="space-y-4">
              <div>
                <label htmlFor="admin-p-title" className="block text-xs font-medium text-[#374151] mb-1">
                  Полное название протокола (как в архиве powerlifting.by) *
                </label>
                <input
                  id="admin-p-title"
                  type="text"
                  required
                  value={pTitle}
                  onChange={(e) => setPTitle(e.target.value)}
                  placeholder="Открытый чемпионат Беларуси по классическому пауэрлифтингу (мужчины, женщины), Минск, 14-19.04.2026"
                  className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#C8102E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="admin-p-category" className="block text-xs font-medium text-[#374151] mb-1">
                    Подраздел
                  </label>
                  <select
                    id="admin-p-category"
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value as ProtocolCategory)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md bg-white"
                  >
                    {PROTOCOL_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="admin-p-discipline" className="block text-xs font-medium text-[#374151] mb-1">
                    Дисциплина
                  </label>
                  <select
                    id="admin-p-discipline"
                    value={pDiscipline}
                    onChange={(e) => setPDiscipline(e.target.value as Discipline)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md bg-white"
                  >
                    {DISCIPLINES.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="admin-p-city" className="block text-xs font-medium text-[#374151] mb-1">
                    Город
                  </label>
                  <input
                    id="admin-p-city"
                    type="text"
                    value={pCity}
                    onChange={(e) => setPCity(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="admin-p-dates" className="block text-xs font-medium text-[#374151] mb-1">
                    Даты проведения
                  </label>
                  <input
                    id="admin-p-dates"
                    type="text"
                    value={pDates}
                    onChange={(e) => setPDates(e.target.value)}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#D1D5DB] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="admin-p-year" className="block text-xs font-medium text-[#374151] mb-1">
                    Год
                  </label>
                  <input
                    id="admin-p-year"
                    type="number"
                    value={pYear}
                    onChange={(e) => setPYear(e.target.value)}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#D1D5DB] rounded-md"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="admin-p-age-group" className="block text-xs font-medium text-[#374151] mb-1">
                    Возрастная категория
                  </label>
                  <select
                    id="admin-p-age-group"
                    value={pAgeGroup}
                    onChange={(e) => setPAgeGroup(e.target.value as AgeGroup)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md bg-white"
                  >
                    {AGE_GROUPS.map((ag) => (
                      <option key={ag} value={ag}>
                        {ag}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="admin-p-file-name" className="block text-xs font-medium text-[#374151] mb-1">
                    Имя файла PDF (или прямая HTTPS-ссылка)
                  </label>
                  <input
                    id="admin-p-file-name"
                    type="text"
                    value={pFileName}
                    onChange={(e) => setPFileName(e.target.value)}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#D1D5DB] rounded-md"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="admin-p-url" className="block text-xs font-medium text-[#374151] mb-1">
                  Прямой URL на PDF (необязательно, например https://www.powerlifting.by/protocols/file.pdf)
                </label>
                <input
                  id="admin-p-url"
                  type="url"
                  value={pUrl}
                  onChange={(e) => {
                    setPUrl(e.target.value);
                    if (pUrlError) setPUrlError(null);
                  }}
                  aria-describedby={pUrlError ? 'admin-p-url-error' : undefined}
                  placeholder="https://www.powerlifting.by/protocols/..."
                  className="w-full h-10 px-3 text-sm font-mono border border-[#D1D5DB] rounded-md"
                />
                {pUrlError && (
                  <p id="admin-p-url-error" className="mt-1 text-xs text-[#C8102E]">
                    {pUrlError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Добавить протокол на сайт</span>
              </button>
            </form>
          )}

          {tab === 'calendar' && (
            <form onSubmit={handleCalendarSubmit} className="space-y-4">
              <div>
                <label htmlFor="admin-c-title" className="block text-xs font-medium text-[#374151] mb-1">
                  Название соревнования *
                </label>
                <input
                  id="admin-c-title"
                  type="text"
                  required
                  value={cTitle}
                  onChange={(e) => setCTitle(e.target.value)}
                  placeholder="Открытый турнир по классическому пауэрлифтингу..."
                  className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md focus:outline-none focus:border-[#C8102E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="admin-c-dates" className="block text-xs font-medium text-[#374151] mb-1">
                    Даты
                  </label>
                  <input
                    id="admin-c-dates"
                    type="text"
                    value={cDates}
                    onChange={(e) => setCDates(e.target.value)}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#D1D5DB] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="admin-c-year" className="block text-xs font-medium text-[#374151] mb-1">
                    Год
                  </label>
                  <input
                    id="admin-c-year"
                    type="number"
                    value={cYear}
                    onChange={(e) => setCYear(e.target.value)}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#D1D5DB] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="admin-c-city" className="block text-xs font-medium text-[#374151] mb-1">
                    Город
                  </label>
                  <input
                    id="admin-c-city"
                    type="text"
                    value={cCity}
                    onChange={(e) => setCCity(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="admin-c-venue" className="block text-xs font-medium text-[#374151] mb-1">
                    Место проведения (зал / комплекс)
                  </label>
                  <input
                    id="admin-c-venue"
                    type="text"
                    value={cVenue}
                    onChange={(e) => setCVenue(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="admin-c-discipline" className="block text-xs font-medium text-[#374151] mb-1">
                    Дисциплина
                  </label>
                  <select
                    id="admin-c-discipline"
                    value={cDiscipline}
                    onChange={(e) => setCDiscipline(e.target.value as Discipline)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md bg-white"
                  >
                    {DISCIPLINES.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="admin-c-age-groups" className="block text-xs font-medium text-[#374151] mb-1">
                    Возрастные группы
                  </label>
                  <input
                    id="admin-c-age-groups"
                    type="text"
                    value={cAgeGroups}
                    onChange={(e) => setCAgeGroups(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="admin-c-status" className="block text-xs font-medium text-[#374151] mb-1">
                    Статус
                  </label>
                  <select
                    id="admin-c-status"
                    value={cStatus}
                    onChange={(e) =>
                      setCStatus(e.target.value as CalendarEvent['status'])
                    }
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md bg-white"
                  >
                    <option value="Предстоящее">Предстоящее</option>
                    <option value="Регистрация открыта">Регистрация открыта</option>
                    <option value="Завершено">Завершено</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Добавить в календарь</span>
              </button>
            </form>
          )}

          {tab === 'record' && (
            <form onSubmit={handleRecordSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="admin-r-discipline" className="block text-xs font-medium text-[#374151] mb-1">
                    Дисциплина
                  </label>
                  <select
                    id="admin-r-discipline"
                    value={rDiscipline}
                    onChange={(e) => setRDiscipline(e.target.value as Discipline)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md bg-white"
                  >
                    {DISCIPLINES.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="admin-r-age-group" className="block text-xs font-medium text-[#374151] mb-1">
                    Возрастная группа
                  </label>
                  <select
                    id="admin-r-age-group"
                    value={rAgeGroup}
                    onChange={(e) => setRAgeGroup(e.target.value as AgeGroup)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md bg-white"
                  >
                    {AGE_GROUPS.map((ag) => (
                      <option key={ag} value={ag}>
                        {ag}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label htmlFor="admin-r-gender" className="block text-xs font-medium text-[#374151] mb-1">
                    Пол
                  </label>
                  <select
                    id="admin-r-gender"
                    value={rGender}
                    onChange={(e) => {
                      const next = e.target.value as Gender;
                      setRGender(next);
                      setRWeightClass(next === 'Мужчины' ? '93 кг' : '63 кг');
                    }}
                    className="w-full h-10 px-2.5 text-sm border border-[#D1D5DB] rounded-md bg-white"
                  >
                    <option value="Мужчины">Мужчины</option>
                    <option value="Женщины">Женщины</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="admin-r-weight" className="block text-xs font-medium text-[#374151] mb-1">
                    Категория
                  </label>
                  <select
                    id="admin-r-weight"
                    value={rWeightClass}
                    onChange={(e) => setRWeightClass(e.target.value)}
                    className="w-full h-10 px-2.5 text-sm font-mono border border-[#D1D5DB] rounded-md bg-white"
                  >
                    {weightOptions.map((wc) => (
                      <option key={wc} value={wc}>
                        {wc}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="admin-r-lift" className="block text-xs font-medium text-[#374151] mb-1">
                    Упражнение
                  </label>
                  <select
                    id="admin-r-lift"
                    value={rLift}
                    onChange={(e) => setRLift(e.target.value as LiftType)}
                    className="w-full h-10 px-2.5 text-sm border border-[#D1D5DB] rounded-md bg-white"
                  >
                    <option value="Приседание">Приседание</option>
                    <option value="Жим лёжа">Жим лёжа</option>
                    <option value="Становая тяга">Становая тяга</option>
                    <option value="Сумма">Сумма</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="admin-r-result" className="block text-xs font-medium text-[#374151] mb-1">
                    Вес (кг) *
                  </label>
                  <input
                    id="admin-r-result"
                    type="text"
                    required
                    value={rResultKg}
                    onChange={(e) => setRResultKg(e.target.value)}
                    className="w-full h-10 px-2.5 text-sm font-mono border border-[#D1D5DB] rounded-md"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="admin-r-athlete" className="block text-xs font-medium text-[#374151] mb-1">
                    Фамилия и имя спортсмена *
                  </label>
                  <input
                    id="admin-r-athlete"
                    type="text"
                    required
                    value={rAthlete}
                    onChange={(e) => setRAthlete(e.target.value)}
                    placeholder="Иванов Сергей"
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="admin-r-birth-year" className="block text-xs font-medium text-[#374151] mb-1">
                    Год рождения
                  </label>
                  <input
                    id="admin-r-birth-year"
                    type="number"
                    value={rBirthYear}
                    onChange={(e) => setRBirthYear(e.target.value)}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#D1D5DB] rounded-md"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="admin-r-region" className="block text-xs font-medium text-[#374151] mb-1">
                    Область / город
                  </label>
                  <input
                    id="admin-r-region"
                    type="text"
                    value={rRegion}
                    onChange={(e) => setRRegion(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="admin-r-date" className="block text-xs font-medium text-[#374151] mb-1">
                    Дата установления
                  </label>
                  <input
                    id="admin-r-date"
                    type="text"
                    value={rDate}
                    onChange={(e) => setRDate(e.target.value)}
                    className="w-full h-10 px-3 text-sm font-mono border border-[#D1D5DB] rounded-md"
                  />
                </div>
                <div>
                  <label htmlFor="admin-r-location" className="block text-xs font-medium text-[#374151] mb-1">
                    Место (город)
                  </label>
                  <input
                    id="admin-r-location"
                    type="text"
                    value={rLocation}
                    onChange={(e) => setRLocation(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#D1D5DB] rounded-md"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Добавить рекорд Беларуси</span>
              </button>
            </form>
          )}

          {tab === 'export' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor="export-slice" className="text-xs font-medium text-[#374151]">
                    Раздел данных:
                  </label>
                  <select
                    id="export-slice"
                    value={exportSlice}
                    onChange={(e) =>
                      setExportSlice(e.target.value as typeof exportSlice)
                    }
                    className="h-9 px-3 text-xs font-medium border border-[#D1D5DB] rounded-md bg-white"
                  >
                    <option value="all">Все данные сайта (полный JSON)</option>
                    <option value="protocols">
                      Протоколы ({data.protocols.length})
                    </option>
                    <option value="calendar">
                      Календарь ({data.calendar.length})
                    </option>
                    <option value="records">
                      Рекорды ({data.records.length})
                    </option>
                    <option value="team">
                      Сборная ({data.team.length})
                    </option>
                    <option value="partners">
                      Партнёры ({data.partners.length})
                    </option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-semibold rounded-md border border-[#D1D5DB] bg-white text-[#111827] hover:bg-[#F9FAFB] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedJson ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Копировать JSON</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Скачать .json</span>
                  </button>
                </div>
              </div>

              <p className="text-xs text-[#6B7280] leading-5">
                Все изменения автоматически сохраняются в вашем браузере. Чтобы
                опубликовать обновлённые списки на боевом сайте, скачайте JSON и
                замените данные в соответствующем файле папки{' '}
                <code className="font-mono bg-[#F3F4F6] px-1 py-0.5 rounded">src/data/</code>.
              </p>

              <pre className="p-4 rounded-lg bg-[#111827] text-[#E5E7EB] font-mono text-xs leading-5 overflow-auto max-h-72">
                <code>{formattedJson}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
