import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { NORMATIVE_RANKS, NORMATIVE_TABLES } from '../data/normativyData';
import { NORMATIVY_FEKP_2026_DOC } from '../data/documentsData';

type Sex = 'Женщины' | 'Мужчины';
type Division = 'Классика' | 'Экипировка';
type Exercise = 'Троеборье' | 'Жим лёжа';

const SEXES: Sex[] = ['Женщины', 'Мужчины'];
const DIVISIONS: Division[] = ['Классика', 'Экипировка'];
const EXERCISES: Exercise[] = ['Троеборье', 'Жим лёжа'];

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <span className="block text-xs font-semibold uppercase tracking-wide text-[#6B7280]">{label}</span>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            aria-pressed={value === opt}
            className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
              value === opt
                ? 'border-[#111827] bg-[#111827] text-white'
                : 'border-[#D1D5DB] bg-white text-[#111827] hover:border-[#111827]'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function NormativesPage() {
  const [sex, setSex] = useState<Sex>('Женщины');
  const [division, setDivision] = useState<Division>('Классика');
  const [exercise, setExercise] = useState<Exercise>('Троеборье');
  const [weight, setWeight] = useState('43');

  const table = useMemo(
    () =>
      NORMATIVE_TABLES.find(
        (t) => t.sex === sex && t.division === division && t.exercise === exercise,
      ) ?? NORMATIVE_TABLES[0],
    [sex, division, exercise],
  );

  const selectedWeight = table.rows.some((r) => r.weight === weight)
    ? weight
    : table.rows[0].weight;
  const selectedRow = table.rows.find((r) => r.weight === selectedWeight) ?? table.rows[0];
  const unitLabel = exercise === 'Троеборье' ? 'Сумма троеборья, кг' : 'Жим лёжа, кг';

  const pickTable = (s: Sex, d: Division, e: Exercise) => {
    setSex(s);
    setDivision(d);
    setExercise(e);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-5 border-b border-[#E5E7EB] pb-6">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C8102E]">
            РОО «ФЭКП» — IPF Беларусь
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#111827]">
            Нормативы ФЭКП
          </h1>
          <p className="mt-3 max-w-3xl leading-7 text-[#4B5563]">
            Разрядные нормативы по классическому и экипировочному пауэрлифтингу и жиму лёжа.
            Выберите пол, дивизион, упражнение и весовую категорию — ниже появятся значения
            для каждого разряда и полная таблица документа.
          </p>
        </div>
        <a
          href={NORMATIVY_FEKP_2026_DOC.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-11 py-2.5 px-5 rounded-md bg-[#C8102E] text-white text-sm font-semibold hover:bg-[#A00C24] transition-colors w-full sm:w-auto text-center shrink-0"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Открыть PDF документа
        </a>
      </div>

      {/* All tables of the document */}
      <section aria-label="Все таблицы документа" className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[#6B7280]">
          Таблицы документа — 8
        </h2>
        <div className="flex flex-wrap gap-2">
          {NORMATIVE_TABLES.map((t) => {
            const isActive = t.id === table.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => pickTable(t.sex, t.division, t.exercise)}
                aria-pressed={isActive}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium capitalize transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#C8102E] bg-[#C8102E] text-white'
                    : 'border-[#D1D5DB] bg-white text-[#111827] hover:border-[#C8102E] hover:text-[#C8102E]'
                }`}
              >
                {t.title}
              </button>
            );
          })}
        </div>
      </section>

      {/* Lookup */}
      <section aria-label="Подбор норматива" className="rounded-xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-sm space-y-6">
        <div className="grid gap-5 sm:grid-cols-3">
          <Segmented label="Пол" options={SEXES} value={sex} onChange={setSex} />
          <Segmented label="Дивизион" options={DIVISIONS} value={division} onChange={setDivision} />
          <Segmented label="Упражнение" options={EXERCISES} value={exercise} onChange={setExercise} />
        </div>

        <div>
          <span className="block text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
            Весовая категория, кг
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {table.rows.map((r) => (
              <button
                key={r.weight}
                type="button"
                onClick={() => setWeight(r.weight)}
                aria-pressed={selectedWeight === r.weight}
                className={`min-h-11 min-w-14 rounded-md border px-3 py-2 font-mono text-sm font-semibold transition-colors cursor-pointer ${
                  selectedWeight === r.weight
                    ? 'border-[#C8102E] bg-[#C8102E] text-white'
                    : 'border-[#D1D5DB] bg-white text-[#111827] hover:border-[#C8102E] hover:text-[#C8102E]'
                }`}
              >
                {r.weight}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm text-[#4B5563]">
            <span className="capitalize font-semibold text-[#111827]">{table.title}</span>
            {' · '}весовая категория <span className="font-mono font-semibold text-[#111827]">{selectedWeight} кг</span>
            {' · '}{unitLabel}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {NORMATIVE_RANKS.map((rank, i) => (
              <div
                key={rank}
                className={`rounded-lg border p-4 text-center ${
                  i === 0
                    ? 'border-[#111827] bg-[#111827] text-white'
                    : 'border-[#E5E7EB] bg-[#F9FAFB]'
                }`}
              >
                <div className={`text-xs font-bold tracking-widest ${i === 0 ? 'text-[#FCA5A5]' : 'text-[#C8102E]'}`}>
                  {rank}
                </div>
                <div className="mt-1 font-display text-2xl font-bold tabular-nums">
                  {selectedRow.values[i]}
                </div>
                <div className={`mt-0.5 text-[11px] ${i === 0 ? 'text-[#D1D5DB]' : 'text-[#6B7280]'}`}>кг</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full table */}
      <section aria-label="Полная таблица нормативов" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111827] capitalize">
            {table.title}
          </h2>
          <p className="text-sm text-[#6B7280]">
            Столбцы: {NORMATIVE_RANKS.join(', ')} · значения в килограммах
          </p>
        </div>
        <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
          <table className="w-full min-w-[680px] text-sm">
            <thead>
              <tr className="bg-[#111827] text-white">
                <th scope="col" className="px-4 py-3 text-left font-semibold whitespace-nowrap">
                  Весовая категория, кг
                </th>
                {NORMATIVE_RANKS.map((rank) => (
                  <th key={rank} scope="col" className="px-4 py-3 text-right font-semibold">
                    {rank}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((r, i) => (
                <tr
                  key={r.weight}
                  className={`border-t border-[#F3F4F6] ${
                    r.weight === selectedWeight ? 'bg-[#FEF2F2]' : i % 2 === 1 ? 'bg-[#F9FAFB]' : 'bg-white'
                  }`}
                >
                  <th scope="row" className="px-4 py-2.5 text-left font-mono font-semibold text-[#111827] whitespace-nowrap">
                    {r.weight} кг{r.weight === selectedWeight ? ' · выбранная' : ''}
                  </th>
                  {r.values.map((v, vi) => (
                    <td
                      key={vi}
                      className={`px-4 py-2.5 text-right font-mono tabular-nums ${
                        r.weight === selectedWeight ? 'font-semibold text-[#111827]' : 'text-[#374151]'
                      }`}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs leading-5 text-[#6B7280]">
          Таблица полностью повторяет документ «Нормативы ФЭКП»: 9 весовых категорий, разряды
          МСМК, МС, КМС, I, II, III. Оригинал документа можно открыть по кнопке «Открыть PDF
          документа» вверху страницы.
        </p>
      </section>
    </div>
  );
}
