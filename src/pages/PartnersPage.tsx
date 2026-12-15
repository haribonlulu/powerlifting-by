import { ArrowRight, ExternalLink } from 'lucide-react';
import { PartnerItem } from '../types/federation';
import { getPageHash, handleSameRouteClick } from '../utils/router';

interface PartnersPageProps {
  partners: PartnerItem[];
}

export function PartnersPage({ partners }: PartnersPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E5E7EB] pb-6 space-y-2">
        <p className="text-xs font-medium text-[#C8102E]">
          Официальное сотрудничество
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111827]">
          Партнёры федерации
        </h1>
        <p className="text-sm sm:text-base text-[#4B5563] max-w-3xl">
          Компании, предприятия и спортивные комплексы, поддерживающие развитие
          классического и экипировочного пауэрлифтинга (IPF) в Республике Беларусь.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {partners.map((partner) => (
          <article
            key={partner.id}
            className="bg-white border border-[#E5E7EB] rounded-lg p-6 flex flex-col justify-between gap-6 hover:border-[#9CA3AF] transition-colors"
          >
            <div className="space-y-4">
              <div className="h-24 w-full rounded-md bg-white border border-[#F3F4F6] px-6 py-3 flex items-center justify-center">
                {partner.logoSrc ? (
                  <img
                    src={partner.logoSrc}
                    alt={`Логотип ${partner.name}`}
                    referrerPolicy="no-referrer"
                    className="max-h-16 max-w-full w-auto h-auto object-contain"
                  />
                ) : (
                  <div
                    className="h-14 px-5 rounded-md flex items-center justify-center font-display text-xl font-bold text-white"
                    style={{ backgroundColor: partner.accentColor }}
                    aria-hidden="true"
                  >
                    {partner.monogram}
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <h2 className="text-lg font-bold text-[#111827] leading-snug">
                  {partner.name}
                </h2>
                <p className="text-xs font-medium text-[#C8102E] mt-0.5">
                  {partner.role}
                </p>
              </div>

              <p className="text-sm text-[#4B5563] leading-6">
                {partner.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#F3F4F6] flex items-center justify-between gap-3">
              {partner.website ? (
                <>
                  <span className="font-mono text-xs text-[#6B7280] truncate">
                    {partner.website.replace(/^https?:\/\//, '')}
                  </span>
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111827] hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Перейти на сайт</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </>
              ) : (
                <span className="text-xs text-[#6B7280]">Сайт уточняется</span>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Partnership Callout */}
      <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-[#111827]">
            Стать партнёром РОО «ФЭКП»
          </h2>
          <p className="text-sm text-[#4B5563] leading-6">
            Приглашаем к сотрудничеству производителей спортивного оборудования,
            региональные предприятия и спонсоров республиканских чемпионатов Беларуси.
          </p>
        </div>
        <a
          href={getPageHash('contacts')}
          onClick={(e) => handleSameRouteClick(e, 'contacts')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Связаться с федерацией</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
