import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { TOURNAMENT_REGISTRATION_URL } from '../data/calendarData';
import { ORGANIZATION, SOCIAL_LINKS } from '../data/siteConfig';

export function ContactsPage() {
  const vkLink = SOCIAL_LINKS.find((item) => item.id === 'vk' && item.url);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E5E7EB] pb-6 space-y-2">
        <p className="text-xs font-medium text-[#C8102E]">
          Официальные реквизиты и связь с секретариатом
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111827]">
          Контакты федерации
        </h1>
        <p className="text-sm sm:text-base text-[#4B5563] max-w-3xl">
          Свяжитесь с секретариатом РОО «Федерация экипировочного и классического
          пауэрлифтинга» по вопросам участия в стартах, вступления в федерацию, судейства
          и партнёрства.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Official Credentials */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-6 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#111827]">
              Реквизиты организации
            </h2>

            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#C8102E] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-[#6B7280]">Юридический адрес</dt>
                  <dd className="font-medium text-[#111827] mt-0.5 leading-6">
                    {ORGANIZATION.legalAddress}
                  </dd>
                </div>
              </div>

              {ORGANIZATION.phone && (
                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#C8102E] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-[#6B7280]">Секретариат федерации</dt>
                    <dd className="font-mono font-medium text-[#111827] mt-0.5 tabular-nums">
                      <a
                        href={`tel:${ORGANIZATION.phone.replace(/[^\d+]/g, '')}`}
                        className="hover:text-[#C8102E] transition-colors"
                      >
                        {ORGANIZATION.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Mail
                  className="w-4 h-4 text-[#C8102E] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-[#6B7280]">Электронная почта</dt>
                  <dd className="font-mono font-medium text-[#111827] mt-0.5">
                    <a
                      href={`mailto:${ORGANIZATION.email}`}
                      className="hover:text-[#C8102E] transition-colors"
                    >
                      {ORGANIZATION.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="w-4 h-4 text-[#C8102E] mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs text-[#6B7280]">Время работы секретариата</dt>
                  <dd className="text-[#374151] mt-0.5">
                    {ORGANIZATION.workingHours}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="pt-4 border-t border-[#E5E7EB] text-xs text-[#4B5563] space-y-1.5">
              <p>
                <strong className="text-[#111827]">Полное наименование:</strong>{' '}
                {ORGANIZATION.fullName}
              </p>
              <p className="font-mono tabular-nums">
                <strong className="font-sans text-[#111827]">УНП:</strong> {ORGANIZATION.unp} ·{' '}
                {ORGANIZATION.registrationNote}
              </p>
              {vkLink?.url && (
                <p>
                  <strong className="text-[#111827]">Группа ВКонтакте:</strong>{' '}
                  <a
                    href={vkLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C8102E] hover:underline font-mono"
                  >
                    {vkLink.url.replace(/^https?:\/\//, '')}
                  </a>
                </p>
              )}
            </div>
          </div>

          <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-5 space-y-2.5">
            <p className="text-sm font-semibold text-[#111827]">
              Областные отделения федерации
            </p>
            <p className="text-xs text-[#4B5563] leading-6">
              Региональные представительства работают во всех областях Республики
              Беларусь: г. Минск, Минская, Брестская, Витебская, Гомельская, Гродненская и
              Могилёвская области. Заявки на республиканские старты подаются через
              ответственных представителей областей.
            </p>
          </div>
        </div>

        {/* Right: Direct Actions Block */}
        <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#C8102E]">
              Онлайн-обращение и регистрация
            </p>
            <h2 className="font-display text-2xl font-bold text-[#111827]">
              Связаться с федерацией
            </h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              По официальным вопросам, сотрудничеству, протоколам и членству направляйте
              письмо на электронную почту секретариата. Для участия в предстоящих
              соревнованиях воспользуйтесь онлайн-формой подачи заявок.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
            <a
              href={`mailto:${ORGANIZATION.email}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md border border-[#111827] bg-white text-[#111827] hover:bg-[#111827] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Написать в секретариат</span>
            </a>

            <a
              href={TOURNAMENT_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-[#C8102E] text-white hover:bg-[#A00C24] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Подать заявку на турнир</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="pt-5 border-t border-[#E5E7EB] space-y-2 text-xs text-[#6B7280] leading-5">
            <p>
              <strong className="text-[#111827]">Почта секретариата:</strong>{' '}
              <span className="font-mono text-[#374151]">{ORGANIZATION.email}</span>
            </p>
            <p>
              Заявки на участие в республиканских и открытых турнирах РОО «ФЭКП»
              принимаются в электронном виде через официальную форму регистрации.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
