import { Download, FileText, Printer, X } from 'lucide-react';
import { ProtocolItem } from '../types/federation';

interface ProtocolViewerModalProps {
  protocol: ProtocolItem | null;
  onClose: () => void;
}

export function ProtocolViewerModal({
  protocol,
  onClose,
}: ProtocolViewerModalProps) {
  if (!protocol) return null;

  const handleDownloadProtocol = () => {
    const lines = [
      'РОО «ФЕДЕРАЦИЯ ЭКИПИРОВОЧНОГО И КЛАССИЧЕСКОГО ПАУЭРЛИФТИНГА» (IPF БЕЛАРУСЬ)',
      'ОФИЦИАЛЬНЫЙ ИТОГОВЫЙ ПРОТОКОЛ СОРЕВНОВАНИЙ',
      '========================================================================',
      `Турнир:      ${protocol.title}`,
      `Раздел:      ${protocol.category}`,
      `Дисциплина:  ${protocol.discipline}`,
      `Возраст:     ${protocol.ageGroup}`,
      `Город:       ${protocol.city}`,
      `Даты:        ${protocol.dates}`,
      `Файл:        ${protocol.pdfFileName}`,
      '========================================================================',
      '',
    ];

    if (protocol.sampleResults && protocol.sampleResults.length > 0) {
      lines.push('ПРИЗЁРЫ АБСОЛЮТНОГО ЗАЧЁТА (IPF GL):');
      protocol.sampleResults.forEach((r) => {
        lines.push(
          `${r.place}. ${r.athlete} (${r.region}) | ${r.weightClass} | ${r.resultKg} кг | IPF GL: ${r.ipfGl}`,
        );
      });
    } else {
      lines.push(
        'Полная таблица результатов и судейских оценок утверждена Главной судейской коллегией РОО «ФЭКП».',
      );
    }

    lines.push(
      '',
      'Примечание: замените поле pdfUrl в src/data/protocolsData.ts на прямую ссылку',
      'к оригинальному PDF-файлу в папке /protocols/ вашего хостинга.',
    );

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = protocol.pdfFileName.replace(/\.pdf$/i, '.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="protocol-modal-title"
    >
      <div className="w-full max-w-2xl bg-white rounded-lg border border-[#E5E7EB] shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-6 py-4 bg-[#111827] text-white">
          <div className="flex items-start gap-3 min-w-0">
            <FileText
              className="w-5 h-5 text-[#EF4444] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs text-[#9CA3AF] font-mono">
                {protocol.pdfFileName} · {protocol.fileSize}
              </p>
              <h2
                id="protocol-modal-title"
                className="text-base font-semibold leading-snug mt-0.5"
              >
                {protocol.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть протокол"
            className="p-1.5 rounded text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-b border-[#E5E7EB] pb-5">
            <div>
              <dt className="text-xs text-[#6B7280]">Подраздел</dt>
              <dd className="font-medium text-[#111827] mt-0.5">{protocol.category}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#6B7280]">Дисциплина</dt>
              <dd className="font-medium text-[#111827] mt-0.5">{protocol.discipline}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#6B7280]">Город и даты</dt>
              <dd className="font-medium text-[#111827] mt-0.5 font-mono tabular-nums">
                {protocol.city}, {protocol.dates}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#6B7280]">Возрастная категория</dt>
              <dd className="font-medium text-[#111827] mt-0.5">{protocol.ageGroup}</dd>
            </div>
          </dl>

          {protocol.sampleResults && protocol.sampleResults.length > 0 ? (
            <div className="space-y-2.5">
              <p className="text-sm font-semibold text-[#111827]">
                Выписка из итогового протокола (абсолютное первенство)
              </p>
              <div className="overflow-x-auto border border-[#E5E7EB] rounded-md">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-xs font-medium text-[#4B5563]">
                      <th className="py-2.5 px-3">Место</th>
                      <th className="py-2.5 px-3">Спортсмен</th>
                      <th className="py-2.5 px-3">Регион</th>
                      <th className="py-2.5 px-3">Категория</th>
                      <th className="py-2.5 px-3 text-right">Результат</th>
                      <th className="py-2.5 px-3 text-right">IPF GL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] tabular-nums">
                    {protocol.sampleResults.map((row) => (
                      <tr key={row.place} className="hover:bg-[#F9FAFB]">
                        <td className="py-2.5 px-3 font-mono font-semibold text-[#C8102E]">
                          {row.place}
                        </td>
                        <td className="py-2.5 px-3 font-medium text-[#111827]">
                          {row.athlete}
                        </td>
                        <td className="py-2.5 px-3 text-[#4B5563]">{row.region}</td>
                        <td className="py-2.5 px-3 font-mono text-xs">{row.weightClass}</td>
                        <td className="py-2.5 px-3 text-right font-mono font-semibold">
                          {row.resultKg} кг
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-[#374151]">
                          {row.ipfGl}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="rounded-md bg-[#F9FAFB] border border-[#E5E7EB] p-4 text-sm text-[#4B5563] leading-6">
              Официальный итоговый протокол утверждён Главной судейской коллегией РОО
              «Федерация экипировочного и классического пауэрлифтинга». Вы можете скачать
              файл протокола или привязать прямой путь к PDF-документу в файле данных{' '}
              <code className="text-xs font-mono bg-white border border-[#E5E7EB] px-1.5 py-0.5 rounded">
                protocolsData.ts
              </code>
              .
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-[#F9FAFB] border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-md border border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#F3F4F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Печать / Сохранить PDF</span>
          </button>

          <div className="flex items-center gap-2.5">
            {protocol.pdfUrl ? (
              <a
                href={protocol.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Открыть PDF</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleDownloadProtocol}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Скачать протокол</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
