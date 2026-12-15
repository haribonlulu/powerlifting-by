import { useState } from 'react';
import {
  BODYWEIGHT_MAX,
  BODYWEIGHT_MIN,
  GL_PARAMS,
  GlEquipment,
  GlEvent,
  GlSex,
  RESULT_MAX,
  calculateGl,
  formatPoints,
  parseKg,
} from '../utils/ipfGl';

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: [T, string][];
  onChange: (value: T) => void;
}

function Segmented<T extends string>({ label, value, options, onChange }: SegmentedProps<T>) {
  return (
    <fieldset>
      <legend className="text-xs font-medium text-[#374151] mb-1.5">{label}</legend>
      <div className="grid grid-cols-2 gap-1 p-1 bg-white border border-[#D1D5DB] rounded-md">
        {options.map(([id, text]) => (
          <button
            key={id}
            type="button"
            aria-pressed={value === id}
            onClick={() => onChange(id)}
            className={`py-2 px-2 text-xs sm:text-sm font-semibold rounded transition-colors cursor-pointer ${
              value === id ? 'bg-[#C8102E] text-white' : 'text-[#374151] hover:bg-[#F3F4F6]'
            }`}
          >
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

interface KgInputProps {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  error: string | null;
  onChange: (value: string) => void;
}

function KgInput({ id, label, value, placeholder, error, onChange }: KgInputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-[#374151] mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full h-12 px-3 text-lg font-mono bg-white border rounded-md text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FEE2E2] ${
          error ? 'border-[#C8102E]' : 'border-[#D1D5DB] focus:border-[#C8102E]'
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-[#C8102E]">
          {error}
        </p>
      )}
    </div>
  );
}

function validate(raw: string, min: number, max: number, rangeText: string) {
  if (!raw.trim()) return { value: null, error: null };
  const value = parseKg(raw);
  if (value === null) {
    return { value: null, error: 'Введите число в кг, не более двух знаков после запятой' };
  }
  if (value < min || value > max) return { value: null, error: rangeText };
  return { value, error: null };
}

export function CalculatorPage() {
  const [sex, setSex] = useState<GlSex>('men');
  const [equipment, setEquipment] = useState<GlEquipment>('classic');
  const [event, setEvent] = useState<GlEvent>('powerlifting');
  const [bodyweightRaw, setBodyweightRaw] = useState('');
  const [resultRaw, setResultRaw] = useState('');

  const bodyweight = validate(
    bodyweightRaw,
    BODYWEIGHT_MIN,
    BODYWEIGHT_MAX,
    `Допустимый вес: от ${BODYWEIGHT_MIN} до ${BODYWEIGHT_MAX} кг`,
  );
  const result = validate(
    resultRaw,
    0.5,
    RESULT_MAX,
    `Допустимый результат: от 0,5 до ${RESULT_MAX} кг`,
  );

  const params = GL_PARAMS[sex][equipment][event];
  const score =
    bodyweight.value !== null && result.value !== null
      ? calculateGl(params, bodyweight.value, result.value)
      : null;

  const num = (n: number) => String(n).replace('.', ',');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E5E7EB] pb-6 space-y-2">
        <p className="text-xs font-medium text-[#C8102E]">Официальная формула IPF</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111827]">
          Калькулятор IPF GL Points
        </h1>
        <p className="text-sm sm:text-base text-[#4B5563] max-w-3xl">
          Сравнение результатов спортсменов разного веса: сумма троеборья или жим штанги
          лёжа, классика и экипировка.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Segmented
            label="Пол"
            value={sex}
            onChange={setSex}
            options={[['men', 'Мужчины'], ['women', 'Женщины']]}
          />
          <Segmented
            label="Дивизион"
            value={equipment}
            onChange={setEquipment}
            options={[['classic', 'Классика'], ['equipped', 'Экипировка']]}
          />
          <div className="sm:col-span-2">
            <Segmented
              label="Дисциплина"
              value={event}
              onChange={setEvent}
              options={[['powerlifting', 'Троеборье'], ['bench', 'Жим лёжа (отдельный)']]}
            />
          </div>
          <KgInput
            id="gl-bodyweight"
            label="Собственный вес, кг"
            value={bodyweightRaw}
            placeholder="82,45"
            error={bodyweight.error}
            onChange={setBodyweightRaw}
          />
          <KgInput
            id="gl-result"
            label={event === 'bench' ? 'Результат в жиме, кг' : 'Сумма троеборья, кг'}
            value={resultRaw}
            placeholder={event === 'bench' ? '180' : '700'}
            error={result.error}
            onChange={setResultRaw}
          />
        </div>

        <div className="lg:col-span-5 bg-[#111827] text-white rounded-lg border-t-4 border-[#C8102E] p-6 space-y-5">
          <div aria-live="polite">
            <p className="text-sm text-[#D1D5DB]">IPF GL Points</p>
            <p className="font-display text-6xl sm:text-7xl font-bold tabular-nums mt-1">
              {score ? formatPoints(score.pointsE8, 2) : '—'}
            </p>
            {!score && (
              <p className="text-sm text-[#9CA3AF] mt-2">
                Введите собственный вес и результат.
              </p>
            )}
          </div>

          {score && (
            <dl className="border-t border-[#374151] pt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#9CA3AF]">Точное значение</dt>
                <dd className="font-mono">{formatPoints(score.pointsE8, 6)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#9CA3AF]">Коэффициент IPF GL</dt>
                <dd className="font-mono">
                  {(score.coefficientMicro / 1e6).toFixed(6).replace('.', ',')}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>

      <section className="text-sm text-[#4B5563] space-y-2 max-w-3xl">
        <h2 className="font-display text-xl font-bold text-[#111827]">Как считается</h2>
        <p className="font-mono text-[#111827] overflow-x-auto whitespace-nowrap">
          GL = результат × 100 / (A − B · e^(−C · вес))
        </p>
        <p className="tabular-nums">
          Для выбранной категории: A = {num(params.a)}, B = {num(params.b)}, C = {num(params.c)}.
          Коэффициент округляется до 6 знаков и умножается на результат.
        </p>
        <p>
          Коэффициенты взяты из{' '}
          <a
            href="https://www.powerlifting.sport/fileadmin/ipf/data/ipf-formula/IPF_GL_Coefficients-2020.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C8102E] underline underline-offset-2"
          >
            официального документа IPF
          </a>
          . Для совпадения с протоколом вводите вес с официального взвешивания.
        </p>
      </section>
    </div>
  );
}
