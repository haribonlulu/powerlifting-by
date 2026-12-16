import { useEffect } from 'react';
import { Download, FileText, Printer, X } from 'lucide-react';
import { ProtocolItem } from '../types/federation';

interface ProtocolViewerModalProps {
  protocol: ProtocolItem | null;
  onClose: () => void;
}

function getSafePdfUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
      ? parsed.toString()
      : null;
  } catch {
    return null;
  }
}

export function ProtocolViewerModal({
  protocol,
  onClose,
}: ProtocolViewerModalProps) {
  useEffect(() => {
    if (!protocol) return;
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
  }, [protocol, onClose]);

  if (!protocol) return null;

  const safePdfUrl = getSafePdfUrl(protocol.pdfUrl);

  return (
    <div
      data-printable="protocol-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#111827]/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="protocol-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-printable="protocol-modal"
        className="w-full max-w-2xl max-h-[90dvh] flex flex-col bg-white rounded-lg border border-[#E5E7EB] shadow-2xl overflow-hidden"
      >
        <div
          data-printable="protocol-modal-header"
          className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 bg-[#111827] text-white shrink-0"
        >
          <div className="flex items-start gap-3 min-w-0">
            <FileText
              className="w-5 h-5 text-[#EF4444] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs text-[#9CA3AF] font-mono">
                {safePdfUrl
                  ? `${protocol.pdfFileName} · ${protocol.fileSize}`
                  : 'PDF готовится к публикации'}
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
            data-print-hidden="true"
            onClick={onClose}
            aria-label="Закрыть протокол"
            className="p-1.5 rounded text-[#9CA3AF] hover:text-white hover:bg-[#1F2937] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          data-printable="protocol-modal-body"
          className="p-5 sm:p-6 space-y-5 flex-1 min-h-0 overflow-y-auto"
        >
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
              <dd className="font-medium text-[#111827] mt-0.5">
                {protocol.ageGroups.join(' · ')}
              </dd>
            </div>
          </dl>

          <div className="rounded-md bg-[#F9FAFB] border border-[#E5E7EB] p-4 text-sm text-[#4B5563] leading-6">
            {safePdfUrl
              ? 'Официальный итоговый протокол утверждён Главной судейской коллегией РОО «Федерация экипировочного и классического пауэрлифтинга». Полный текст протокола доступен в оригинальном PDF-документе.'
              : 'Оригинальный PDF протокола готовится к публикации.'}
          </div>
        </div>

        <div
          data-print-hidden="true"
          className="px-5 sm:px-6 py-4 bg-[#F9FAFB] border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3 shrink-0"
        >
          <button
            type="button"
            onClick={() => window.print()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-3.5 py-2 text-sm font-medium rounded-md border border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#F3F4F6] transition-colors sm:whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Печать / Сохранить PDF</span>
          </button>

          <div className="w-full sm:w-auto flex items-center gap-2.5">
            {safePdfUrl ? (
              <a
                href={safePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors sm:whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Открыть PDF</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md bg-[#9CA3AF] text-white opacity-60 cursor-not-allowed sm:whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Скачать PDF</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
