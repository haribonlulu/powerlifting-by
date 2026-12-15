import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  MapPin,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  CalendarEvent,
  GalleryPhoto,
  PartnerItem,
  ProtocolItem,
} from '../types/federation';
import { GALLERY_PHOTOS, HERO_SLIDES } from '../data/newsAndGallery';
import { TOURNAMENT_REGISTRATION_URL } from '../data/calendarData';
import { CALENDAR_2027_DOC } from '../data/documentsData';
import { getPageHash, handleSameRouteClick } from '../utils/router';
import { TechnicalRulesCard } from '../components/TechnicalRulesCard';

interface HomePageProps {
  calendar: CalendarEvent[];
  protocols: ProtocolItem[];
  partners: PartnerItem[];
  onOpenProtocol: (protocol: ProtocolItem) => void;
}

export function HomePage({
  calendar,
  protocols,
  partners,
  onOpenProtocol,
}: HomePageProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [partnerOffset, setPartnerOffset] = useState(0);

  const upcomingEvents = calendar
    .filter((ev) => ev.status !== 'Завершено')
    .slice(0, 4);
  const latestProtocols = protocols.slice(0, 5);
  const activeSlide = HERO_SLIDES[slideIdx];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIdx]);

  const visiblePartnerCount = Math.min(4, partners.length);
  const visiblePartners: PartnerItem[] = [];
  for (let i = 0; i < visiblePartnerCount; i += 1) {
    visiblePartners.push(partners[(partnerOffset + i) % partners.length]);
  }

  const activePhoto: GalleryPhoto | null =
    lightboxIdx !== null ? GALLERY_PHOTOS[lightboxIdx] : null;

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Hero Banner / Slider */}
      <section className="relative bg-[#111827] overflow-hidden">
        <div className="relative max-w-7xl mx-auto">
          <div className="relative min-h-[460px] sm:min-h-[520px] lg:min-h-[560px] flex items-end">
            <img
              src={activeSlide.image}
              alt={activeSlide.title}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover ${
                activeSlide.imagePosition ?? 'object-center'
              }`}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#111827]/95 via-[#111827]/65 to-[#111827]/25"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#E5E7EB]">
                  <span className="font-semibold text-[#FCA5A5]">
                    {activeSlide.kicker}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeSlide.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeSlide.city}</span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
                  {activeSlide.title}
                </h1>

                <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed max-w-xl">
                  {activeSlide.summary}
                </p>

                <div className="pt-2">
                  <a
                    href={getPageHash(activeSlide.targetPage)}
                    onClick={(e) => handleSameRouteClick(e, activeSlide.targetPage)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{activeSlide.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Slider Navigation Controls */}
              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-0">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Показать слайд ${idx + 1}: ${s.title}`}
                      aria-current={idx === slideIdx ? 'true' : undefined}
                      className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer group"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 rounded-full transition-all ${
                          idx === slideIdx
                            ? 'w-8 bg-[#C8102E]'
                            : 'w-3 bg-white/40 group-hover:bg-white/70'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx(
                        (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
                      )
                    }
                    aria-label="Предыдущий слайд"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-white/25 bg-[#111827]/60 text-white hover:bg-[#111827] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)
                    }
                    aria-label="Следующий слайд"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-white/25 bg-[#111827]/60 text-white hover:bg-[#111827] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Upcoming Competitions from Calendar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EB] pb-4">
          <div>
            <p className="text-xs font-medium text-[#C8102E]">
              Проект календаря на 2027 год · IPF Беларусь
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mt-1">
              Ближайшие соревнования
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={TOURNAMENT_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Подать заявку на турнир</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={CALENDAR_2027_DOC.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#374151] hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Проект календаря 2027 (PDF)</span>
            </a>
            <a
              href={getPageHash('calendar')}
              onClick={(e) => handleSameRouteClick(e, 'calendar')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111827] hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Весь календарь мероприятий</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {upcomingEvents.map((ev) => {
            const disciplinesLabel =
              ev.disciplines && ev.disciplines.length > 0
                ? ev.disciplines.join(', ')
                : ev.discipline;
            const showVenue =
              ev.venue &&
              ev.venue !== ev.city &&
              ev.venue !== 'Место проведения уточняется';

            return (
              <article
                key={ev.id}
                className="flex flex-col justify-between bg-white border border-[#E5E7EB] rounded-lg p-5 hover:border-[#9CA3AF] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] font-mono tabular-nums">
                    <span className="font-semibold text-[#C8102E]">{ev.dates}</span>
                    {ev.duration && <span>{ev.duration}</span>}
                  </div>

                  <h3 className="text-base font-semibold text-[#111827] leading-snug">
                    {ev.title}
                  </h3>

                  <div className="space-y-1.5 text-xs text-[#4B5563]">
                    <p className="flex items-start gap-1.5">
                      <MapPin
                        className="w-3.5 h-3.5 text-[#6B7280] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{showVenue ? `${ev.city} · ${ev.venue}` : ev.city}</span>
                    </p>
                    <p className="flex items-start gap-1.5">
                      <Calendar
                        className="w-3.5 h-3.5 text-[#6B7280] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{disciplinesLabel}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F3F4F6] text-xs text-[#6B7280]">
                  {ev.ageGroups}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2b. Official Federation Documents (Technical Rules 2026) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EB] pb-4">
          <div>
            <p className="text-xs font-medium text-[#C8102E]">
              Нормативная база · IPF — Беларусь
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mt-1">
              Официальные документы
            </h2>
          </div>
          <span className="text-xs text-[#6B7280]">
            Действующие правила соревнований и регламент федерации
          </span>
        </div>

        <TechnicalRulesCard />
      </section>

      {/* 3. Latest Protocols */}
      <section className="bg-[#F9FAFB] border-y border-[#E5E7EB] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EB] pb-4">
            <div>
              <p className="text-xs font-medium text-[#C8102E]">Судейская коллегия</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mt-1">
                Последние добавленные протоколы
              </h2>
            </div>
            <a
              href={getPageHash('protocols')}
              onClick={(e) => handleSameRouteClick(e, 'protocols')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111827] hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Архив всех протоколов ({protocols.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-lg divide-y divide-[#E5E7EB] overflow-hidden">
            {latestProtocols.map((prot) => (
              <div
                key={prot.id}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F9FAFB] transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <p className="text-sm sm:text-[15px] font-medium text-[#111827] leading-snug">
                    {prot.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] tabular-nums">
                    <span>{prot.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{prot.city}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{prot.dates}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">PDF {prot.fileSize}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProtocol(prot)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md border border-[#C8102E] text-[#C8102E] bg-white hover:bg-[#C8102E] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Смотреть / скачать</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Photo Gallery with Lightbox */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EB] pb-4">
          <div>
            <p className="text-xs font-medium text-[#C8102E]">Медиаархив федерации</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mt-1">
              Фотогалерея соревнований
            </h2>
          </div>
          <span className="text-xs text-[#6B7280]">
            Нажмите на фотографию для просмотра в полноразмерном режиме
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group text-left bg-white border border-[#E5E7EB] rounded-lg overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E] cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-[#111827] overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    photo.imagePosition ?? 'object-center'
                  } group-hover:scale-105 transition-transform duration-300`}
                />
                <div className="absolute inset-0 bg-[#111827]/0 group-hover:bg-[#111827]/30 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/95 text-[#111827] text-xs font-medium">
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Увеличить</span>
                  </span>
                </div>
              </div>
              <div className="p-4 space-y-1">
                <p className="text-sm font-semibold text-[#111827] group-hover:text-[#C8102E] transition-colors">
                  {photo.title}
                </p>
                <p className="text-xs text-[#6B7280]">
                  {photo.event} · {photo.date}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Partners Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7EB] pb-4">
          <div>
            <p className="text-xs font-medium text-[#C8102E]">Официальная поддержка</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mt-1">
              Партнёры федерации
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={getPageHash('partners')}
              onClick={(e) => handleSameRouteClick(e, 'partners')}
              className="text-sm font-medium text-[#374151] hover:text-[#C8102E] transition-colors whitespace-nowrap shrink-0"
            >
              Все партнёры
            </a>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={partners.length <= 1}
                onClick={() => {
                  if (partners.length === 0) return;
                  setPartnerOffset(
                    (prev) => (prev - 1 + partners.length) % partners.length,
                  );
                }}
                aria-label="Предыдущие партнёры"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#D1D5DB] text-[#111827] hover:border-[#111827] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={partners.length <= 1}
                onClick={() => {
                  if (partners.length === 0) return;
                  setPartnerOffset((prev) => (prev + 1) % partners.length);
                }}
                aria-label="Следующие партнёры"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#D1D5DB] text-[#111827] hover:border-[#111827] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visiblePartners.map((partner) => {
            const cardContent = (
              <>
                <div className="space-y-3.5">
                  <div className="h-20 w-full rounded-md bg-white border border-[#F3F4F6] px-4 py-2.5 flex items-center justify-center">
                    {partner.logoSrc ? (
                      <img
                        src={partner.logoSrc}
                        alt={`Логотип ${partner.name}`}
                        referrerPolicy="no-referrer"
                        className="max-h-14 max-w-full w-auto h-auto object-contain"
                      />
                    ) : (
                      <div
                        className="h-12 px-4 rounded-md flex items-center justify-center font-display text-lg font-bold text-white"
                        style={{ backgroundColor: partner.accentColor }}
                        aria-hidden="true"
                      >
                        {partner.monogram}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-bold text-[#111827] group-hover:text-[#C8102E] transition-colors truncate">
                      {partner.name}
                    </p>
                    <p className="text-xs text-[#6B7280] line-clamp-1 mt-0.5">{partner.role}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#4B5563] pt-3 border-t border-[#F3F4F6]">
                  <span className="truncate font-mono">
                    {partner.website
                      ? partner.website.replace(/^https?:\/\//, '')
                      : 'Сайт уточняется'}
                  </span>
                  {partner.website && (
                    <ExternalLink
                      className="w-3.5 h-3.5 shrink-0 text-[#9CA3AF] group-hover:text-[#C8102E]"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </>
            );

            return partner.website ? (
              <a
                key={partner.id}
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-[#E5E7EB] rounded-lg p-5 flex flex-col justify-between gap-4 hover:border-[#111827] transition-colors"
              >
                {cardContent}
              </a>
            ) : (
              <div
                key={partner.id}
                className="bg-white border border-[#E5E7EB] rounded-lg p-5 flex flex-col justify-between gap-4"
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#111827]/92 flex flex-col justify-between p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div
            className="flex items-center justify-between gap-4 max-w-5xl w-full mx-auto shrink-0"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIdx(null);
            }}
          >
            <span className="font-mono text-xs text-[#D1D5DB] tabular-nums">
              {lightboxIdx + 1} / {GALLERY_PHOTOS.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Закрыть просмотр фото"
              className="w-10 h-10 inline-flex items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="flex items-center justify-center gap-4 max-w-5xl w-full mx-auto my-auto py-3 min-h-0"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIdx(null);
            }}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
                )
              }
              aria-label="Предыдущая фотография"
              className="hidden sm:inline-flex shrink-0 w-11 h-11 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <figure className="flex-1 min-w-0 max-w-4xl space-y-3">
              <div className="rounded-lg overflow-hidden bg-black border border-white/15">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[55dvh] sm:max-h-[70dvh] object-contain mx-auto"
                />
              </div>
              <figcaption className="space-y-1 text-white px-1">
                <p className="text-base font-semibold">{activePhoto.title}</p>
                <p className="text-sm text-[#D1D5DB]">{activePhoto.caption}</p>
                <p className="text-xs text-[#9CA3AF]">
                  {activePhoto.event} · {activePhoto.date}
                </p>
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={() =>
                setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)
              }
              aria-label="Следующая фотография"
              className="hidden sm:inline-flex shrink-0 w-11 h-11 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex sm:hidden items-center justify-center gap-3 pt-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
                )
              }
              aria-label="Предыдущая фотография"
              className="h-11 px-4 inline-flex items-center justify-center gap-1.5 rounded-md bg-white/10 text-white text-xs font-medium hover:bg-white/20 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Предыдущее</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)
              }
              aria-label="Следующая фотография"
              className="h-11 px-4 inline-flex items-center justify-center gap-1.5 rounded-md bg-white/10 text-white text-xs font-medium hover:bg-white/20 cursor-pointer"
            >
              <span>Следующее</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
