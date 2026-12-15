import { BookOpen, Download, ExternalLink } from 'lucide-react';
import { TECHNICAL_RULES_2026_DOC } from '../data/documentsData';
import type { PageId } from '../types/federation';

interface TechnicalRulesCardProps {
  compact?: boolean;
  onNavigate?: (page: PageId) => void;
}

export function TechnicalRulesCard({ compact = false, onNavigate }: TechnicalRulesCardProps) {
  return (
    <div
      className={`bg-white border border-[#E5E7EB] rounded-lg flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-7'
      }`}
    >
      <div className="flex items-start gap-4 min-w-0">
        <div className="w-11 h-11 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-[#C8102E] flex items-center justify-center shrink-0">
          <BookOpen className="w-5 h-5" aria-hidden="true" />
        </div>

        <div className="min-w-0 space-y-1.5">
          <p className="text-xs font-medium text-[#C8102E]">
            {TECHNICAL_RULES_2026_DOC.kicker}
            <span className="text-[#9CA3AF] mx-1.5" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-[#6B7280] tabular-nums">
              {TECHNICAL_RULES_2026_DOC.meta}
            </span>
          </p>
          <h3 className="text-base sm:text-lg font-semibold text-[#111827] leading-snug">
            {TECHNICAL_RULES_2026_DOC.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed max-w-3xl">
            {TECHNICAL_RULES_2026_DOC.description}
          </p>
        </div>
      </div>

      <div className="shrink-0 flex flex-col items-stretch gap-2">
        {onNavigate ? (
          <>
            <button
              type="button"
              onClick={() => onNavigate('technical-rules')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{TECHNICAL_RULES_2026_DOC.ctaLabel}</span>
            </button>
            <a
              href={TECHNICAL_RULES_2026_DOC.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#6B7280] hover:text-[#C8102E] transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Скачать PDF документа
            </a>
          </>
        ) : (
          <a
            href={TECHNICAL_RULES_2026_DOC.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{TECHNICAL_RULES_2026_DOC.ctaLabel}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
