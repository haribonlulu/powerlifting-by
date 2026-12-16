import { useMemo, useState } from 'react';
import {
  AgeGroup,
  BelarusRecord,
  Discipline,
  Gender,
} from '../types/federation';
import {
  MEN_WEIGHT_CLASSES,
  WOMEN_WEIGHT_CLASSES,
} from '../data/recordsData';
import { AGE_GROUPS, DISCIPLINES } from '../data/siteConfig';

interface RecordsPageProps {
  records: BelarusRecord[];
}

export function RecordsPage({ records }: RecordsPageProps) {
  const [discipline, setDiscipline] = useState<Discipline>(
    'Классический пауэрлифтинг',
  );
  const [gender, setGender] = useState<Gender>('Мужчины');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('Мужчины, женщины');
  const [weightClass, setWeightClass] = useState<string>('all');

  const weightClasses =
    gender === 'Мужчины' ? MEN_WEIGHT_CLASSES : WOMEN_WEIGHT_CLASSES;

  const filtered = useMemo(() => {
    return records
      .filter((r) => {
        if (r.discipline !== discipline) return false;
        if (r.gender !== gender) return false;
        if (r.ageGroup !== ageGroup) return false;
        if (weightClass !== 'all' && r.weightClass !== weightClass) return false;
        return true;
      })
      .sort((a, b) => {
        const idxA = weightClasses.indexOf(a.weightClass);
        const idxB = weightClasses.indexOf(b.weightClass);
        if (idxA !== idxB) return idxA - idxB;
        const liftOrder = ['Приседание', 'Жим лёжа', 'Становая тяга', 'Сумма'];
        return liftOrder.indexOf(a.lift) - liftOrder.indexOf(b.lift);
      });
  }, [records, discipline, gender, ageGroup, weightClass, weightClasses]);

  const handleGenderChange = (nextGender: Gender) => {
    setGender(nextGender);
    setWeightClass('all');
  };

  if (records.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#111827] text-center max-w-3xl">
          Рекорды будут обновлены позже
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E5E7EB] pb-6 space-y-2">
        <p className="text-xs font-medium text-[#C8102E]">
          Официальный реестр достижений · IPF Беларусь
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111827]">
          Рекорды Республики Беларусь
        </h1>
        <p className="text-sm sm:text-base text-[#4B5563] max-w-3xl">
          Утверждённые рекорды в классическом и экипировочном дивизионах по троеборью и
          жиму штанги лёжа. Все веса приведены в килограммах.
        </p>
      </div>

      {/* Discipline Switcher */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F4F6] rounded-lg w-fit max-w-full overflow-x-auto">
          {DISCIPLINES.map((disc) => (
            <button
              key={disc}
              type="button"
              onClick={() => setDiscipline(disc)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                discipline === disc
                  ? 'bg-[#111827] text-white'
                  : 'text-[#374151] hover:text-[#111827]'
              }`}
            >
              {disc}
            </button>
          ))}
        </div>

        {/* Secondary Controls: Gender, Age Group, Weight Class */}
        <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#374151] mb-1.5">Пол</p>
            <div className="grid grid-cols-2 gap-1 p-1 bg-white border border-[#D1D5DB] rounded-md">
              {(['Мужчины', 'Женщины'] as Gender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleGenderChange(g)}
                  className={`py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                    gender === g
                      ? 'bg-[#C8102E] text-white'
                      : 'text-[#374151] hover:bg-[#F3F4F6]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="rec-age"
              className="block text-xs font-medium text-[#374151] mb-1.5"
            >
              Возрастная группа
            </label>
            <select
              id="rec-age"
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value as AgeGroup)}
              className="w-full h-10 px-3 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#C8102E]"
            >
              {AGE_GROUPS.map((ag) => (
                <option key={ag} value={ag}>
                  {ag}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-5">
            <label
              htmlFor="rec-weight"
              className="block text-xs font-medium text-[#374151] mb-1.5"
            >
              Весовая категория (IPF)
            </label>
            <select
              id="rec-weight"
              value={weightClass}
              onChange={(e) => setWeightClass(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#C8102E]"
            >
              <option value="all">Все весовые категории</option>
              {weightClasses.map((wc) => (
                <option key={wc} value={wc}>
                  {wc.includes('+') ? `Свыше ${wc.replace('+', '')}` : `До ${wc}`}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Records Table */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B7280] tabular-nums">
          <span>
            {discipline} · {gender} · {ageGroup}
          </span>
          <span>Записей в выборке: {filtered.length}</span>
        </div>

        {records.length === 0 ? (
          <div className="border border-dashed border-[#D1D5DB] rounded-lg py-12 px-6 text-center space-y-2">
            <p className="text-base font-medium text-[#111827]">
              Официальный реестр рекордов обновляется
            </p>
            <p className="text-sm text-[#6B7280]">
              Актуальные утверждённые рекорды Республики Беларусь будут опубликованы
              после сверки с протоколами федерации.
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="border border-dashed border-[#D1D5DB] rounded-lg py-12 px-6 text-center space-y-2">
            <p className="text-base font-medium text-[#111827]">
              В данной выборке рекорды ещё не внесены
            </p>
            <p className="text-sm text-[#6B7280]">
              Попробуйте выбрать другую дисциплину, пол, возрастную или весовую
              категорию.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#E5E7EB] rounded-lg bg-white">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-[#111827] text-white text-xs font-medium">
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Категория</th>
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Упражнение</th>
                  <th scope="col" className="py-3 px-4 text-right whitespace-nowrap">Результат</th>
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Спортсмен</th>
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Г. р. / Область</th>
                  <th scope="col" className="py-3 px-4 whitespace-nowrap">Дата и место</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] tabular-nums">
                {filtered.map((rec) => {
                  const isTotal = rec.lift === 'Сумма';
                  return (
                    <tr
                      key={rec.id}
                      className={`hover:bg-[#F9FAFB] transition-colors ${
                        isTotal ? 'bg-[#FEF2F2]/50' : ''
                      }`}
                    >
                      <td className="py-3 px-4 font-mono font-semibold text-[#111827] whitespace-nowrap">
                        {rec.weightClass}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={
                            isTotal
                              ? 'font-semibold text-[#C8102E]'
                              : 'text-[#374151]'
                          }
                        >
                          {rec.lift}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-[#111827] whitespace-nowrap">
                        {rec.resultKg.toFixed(1)} кг
                      </td>
                      <td className="py-3 px-4 font-medium text-[#111827]">
                        {rec.athlete}
                      </td>
                      <td className="py-3 px-4 text-[#4B5563] whitespace-nowrap">
                        <span className="font-mono text-xs">{rec.birthYear}</span> ·{' '}
                        {rec.region}
                      </td>
                      <td className="py-3 px-4 text-[#4B5563] whitespace-nowrap">
                        <span className="font-mono text-xs">{rec.date}</span> ·{' '}
                        {rec.location}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
