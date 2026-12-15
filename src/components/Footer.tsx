import { PageId } from '../types/federation';
import { ORGANIZATION, SOCIAL_LINKS } from '../data/siteConfig';
import { getPageHash, handleSameRouteClick } from '../utils/router';
import { FederationLogo } from './FederationLogo';
import { NAV_ITEMS } from './Header';

interface FooterProps {
  activePage: PageId;
  onOpenAdmin?: () => void;
}

export function Footer({ activePage, onOpenAdmin }: FooterProps) {
  const activeSocials = SOCIAL_LINKS.filter((item) => Boolean(item.url));

  return (
    <footer className="bg-[#111827] text-[#E5E7EB] border-t-4 border-[#C8102E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#1F2937]">
          {/* Organization Block */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-block bg-white px-3 py-2 rounded-md">
              <FederationLogo compact />
            </div>
            <p className="text-sm text-[#D1D5DB] leading-6 max-w-md">
              {ORGANIZATION.fullName} ({ORGANIZATION.brandTag}). Официальный
              представитель Международной федерации пауэрлифтинга в Республике Беларусь.
            </p>
            <div className="text-xs text-[#9CA3AF] space-y-1">
              <p>{ORGANIZATION.legalAddress}</p>
              <p>
                УНП {ORGANIZATION.unp} · {ORGANIZATION.registrationNote}
              </p>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-display text-sm font-semibold tracking-wider text-white">
              РАЗДЕЛЫ САЙТА
            </p>
            <nav aria-label="Навигация в подвале" className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4">
              {NAV_ITEMS.map((item) =>
                item.href ? (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-left text-sm text-[#D1D5DB] hover:text-white transition-colors"
                  >
                    {item.label} (PDF)
                  </a>
                ) : item.unavailableNote ? (
                  <span
                    key={item.id}
                    aria-disabled="true"
                    className="text-left text-sm text-[#9CA3AF] cursor-not-allowed"
                  >
                    {item.label}
                    <span className="block text-xs">({item.unavailableNote})</span>
                  </span>
                ) : (
                  <a
                    key={item.id}
                    href={getPageHash(item.id as PageId)}
                    aria-current={activePage === item.id ? 'page' : undefined}
                    onClick={(e) => handleSameRouteClick(e, item.id as PageId)}
                    className={`text-left text-sm transition-colors ${
                      activePage === item.id
                        ? 'text-white font-medium'
                        : 'text-[#D1D5DB] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                ),
              )}
            </nav>
          </div>

          {/* Socials & Admin */}
          <div className="md:col-span-3 space-y-4">
            <p className="font-display text-sm font-semibold tracking-wider text-white">
              ОФИЦИАЛЬНЫЕ КАНАЛЫ
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              {activeSocials.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D1D5DB] hover:text-white transition-colors"
                >
                  {item.footerLabel}
                </a>
              ))}
            </div>
            {import.meta.env.DEV && onOpenAdmin && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-xs text-[#9CA3AF] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Управление контентом (Админ-панель и JSON)
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9CA3AF]">
          <p>
            © {ORGANIZATION.copyrightYear} {ORGANIZATION.shortName}. Все права защищены.
          </p>
          <p className="font-mono text-[#9CA3AF]">
            {ORGANIZATION.domain} · {ORGANIZATION.brandTag}
          </p>
        </div>
      </div>
    </footer>
  );
}
