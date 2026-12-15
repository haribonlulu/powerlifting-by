/**
 * IPF GL Points.
 * Источник: «The IPF GL Coefficients for Relative Scoring» (IPF, май 2020)
 * https://www.powerlifting.sport/fileadmin/ipf/data/ipf-formula/IPF_GL_Coefficients-2020.pdf
 *
 * Порядок расчёта по документу IPF:
 *   1) коэффициент = 100 / (A − B·e^(−C·вес)), округляется до 6 знаков;
 *   2) очки = коэффициент × результат, округляются до 6 знаков.
 */

export type GlSex = 'men' | 'women';
export type GlEquipment = 'classic' | 'equipped';
export type GlEvent = 'powerlifting' | 'bench';

type Params = { a: number; b: number; c: number };

export const GL_PARAMS: Record<GlSex, Record<GlEquipment, Record<GlEvent, Params>>> = {
  men: {
    classic: {
      powerlifting: { a: 1199.72839, b: 1025.18162, c: 0.00921 },
      bench: { a: 320.98041, b: 281.40258, c: 0.01008 },
    },
    equipped: {
      powerlifting: { a: 1236.25115, b: 1449.21864, c: 0.01644 },
      bench: { a: 381.22073, b: 733.79378, c: 0.02398 },
    },
  },
  women: {
    classic: {
      powerlifting: { a: 610.32796, b: 1045.59282, c: 0.03048 },
      bench: { a: 142.40398, b: 442.52671, c: 0.04724 },
    },
    equipped: {
      powerlifting: { a: 758.63878, b: 949.31382, c: 0.02435 },
      bench: { a: 221.82209, b: 357.00377, c: 0.02937 },
    },
  },
};

/** Защита от опечаток: ниже 35 кг формула даёт неадекватные значения. */
export const BODYWEIGHT_MIN = 35;
export const BODYWEIGHT_MAX = 300;
export const RESULT_MAX = 1500;

/** «82,55» и «82.55» → 82.55. Не более двух знаков после запятой. */
export function parseKg(raw: string): number | null {
  const s = raw.trim().replace(',', '.');
  return /^\d{1,4}(\.\d{0,2})?$/.test(s) ? Number(s) : null;
}

export interface GlScore {
  /** Коэффициент × 10⁶ (целое число). */
  coefficientMicro: number;
  /** Очки × 10⁸ (целое число, точное произведение). */
  pointsE8: number;
}

export function calculateGl(params: Params, bodyweight: number, result: number): GlScore {
  const { a, b, c } = params;
  const coefficientMicro = Math.round((100 / (a - b * Math.exp(-c * bodyweight))) * 1e6);
  // Целочисленное умножение: без погрешностей двоичной дробной арифметики.
  const pointsE8 = coefficientMicro * Math.round(result * 100);
  return { coefficientMicro, pointsE8 };
}

/** Округление очков (×10⁸) до нужного числа знаков, половина — вверх. */
export function formatPoints(pointsE8: number, digits: 2 | 6): string {
  const step = 10 ** (8 - digits);
  const units = Math.floor((pointsE8 + step / 2) / step);
  return (units / 10 ** digits).toFixed(digits).replace('.', ',');
}
