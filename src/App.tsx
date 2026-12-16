import { Suspense, lazy, useEffect, useState } from 'react';
import {
  BelarusRecord,
  CalendarEvent,
  FederationDataStore,
  PageId,
  ProtocolItem,
} from './types/federation';
import {
  PAGE_TITLES,
  isKnownHash,
  parseHashToPage,
  scrollToTopInstant,
} from './utils/router';
import { INITIAL_CALENDAR } from './data/calendarData';
import { INITIAL_PROTOCOLS } from './data/protocolsData';
import { INITIAL_RECORDS } from './data/recordsData';
import { INITIAL_TEAM } from './data/teamData';
import { INITIAL_PARTNERS } from './data/partnersData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProtocolViewerModal } from './components/ProtocolViewerModal';
import { AdminPanelModal } from './components/AdminPanelModal';
import { HomePage } from './pages/HomePage';
import { CalendarPage } from './pages/CalendarPage';
import { ProtocolsPage } from './pages/ProtocolsPage';
import { RecordsPage } from './pages/RecordsPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { TeamPage } from './pages/TeamPage';
import { ContactsPage } from './pages/ContactsPage';

const NormativesPage = lazy(() => import('./pages/NormativesPage'));
const TechnicalRulesPage = lazy(() => import('./pages/TechnicalRulesPage'));

const IS_DEV = import.meta.env.DEV;
const STORAGE_KEY = 'ipf_belarus_federation_data_v5';

const DEFAULT_DATA: FederationDataStore = {
  calendar: INITIAL_CALENDAR,
  protocols: INITIAL_PROTOCOLS,
  records: INITIAL_RECORDS,
  team: INITIAL_TEAM,
  partners: INITIAL_PARTNERS,
};

function loadInitialData(): FederationDataStore {
  if (!IS_DEV) return DEFAULT_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    const parsed = JSON.parse(raw) as Partial<FederationDataStore>;
    const hasValidProtocols =
      Array.isArray(parsed.protocols) &&
      parsed.protocols.every((p) => p && Array.isArray(p.ageGroups));
    return {
      calendar: Array.isArray(parsed.calendar) ? parsed.calendar : INITIAL_CALENDAR,
      protocols: hasValidProtocols ? parsed.protocols! : INITIAL_PROTOCOLS,
      records: Array.isArray(parsed.records) ? parsed.records : INITIAL_RECORDS,
      team: Array.isArray(parsed.team) ? parsed.team : INITIAL_TEAM,
      partners: Array.isArray(parsed.partners) ? parsed.partners : INITIAL_PARTNERS,
    };
  } catch {
    return DEFAULT_DATA;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    parseHashToPage(window.location.hash),
  );
  const [data, setData] = useState<FederationDataStore>(loadInitialData);
  const [selectedProtocol, setSelectedProtocol] = useState<ProtocolItem | null>(
    null,
  );
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    if (window.location.hash && !isKnownHash(window.location.hash)) {
      window.history.replaceState(null, '', '#/');
    }

    const handleHashChange = () => {
      if (window.location.hash && !isKnownHash(window.location.hash)) {
        window.history.replaceState(null, '', '#/');
      }
      setActivePage(parseHashToPage(window.location.hash));
      setSelectedProtocol(null);
      scrollToTopInstant();
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const persistDraft = (next: FederationDataStore) => {
    if (!IS_DEV) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleAddProtocol = (item: ProtocolItem) => {
    setData((prev) => {
      const next = { ...prev, protocols: [item, ...prev.protocols] };
      persistDraft(next);
      return next;
    });
  };

  const handleAddEvent = (item: CalendarEvent) => {
    setData((prev) => {
      const next = { ...prev, calendar: [item, ...prev.calendar] };
      persistDraft(next);
      return next;
    });
  };

  const handleAddRecord = (item: BelarusRecord) => {
    setData((prev) => {
      const next = { ...prev, records: [item, ...prev.records] };
      persistDraft(next);
      return next;
    });
  };

  const handleResetDefaults = () => {
    setData(DEFAULT_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <Header
        activePage={activePage}
        data={data}
        onOpenProtocol={setSelectedProtocol}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            calendar={data.calendar}
            protocols={data.protocols}
            onOpenProtocol={setSelectedProtocol}
          />
        )}
        {activePage === 'calendar' && <CalendarPage events={data.calendar} />}
        {activePage === 'protocols' && (
          <ProtocolsPage
            protocols={data.protocols}
            onOpenProtocol={setSelectedProtocol}
          />
        )}
        {activePage === 'records' && <RecordsPage records={data.records} />}
        {activePage === 'calculator' && <CalculatorPage />}
        {activePage === 'contacts' && <ContactsPage />}
        {activePage === 'team' && <TeamPage team={data.team} />}
        {(activePage === 'normatives' || activePage === 'technical-rules') && (
          <Suspense
            fallback={
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-sm text-[#6B7280]">
                Загрузка раздела…
              </div>
            }
          >
            {activePage === 'normatives' && <NormativesPage />}
            {activePage === 'technical-rules' && <TechnicalRulesPage />}
          </Suspense>
        )}
      </main>

      <Footer
        activePage={activePage}
        onOpenAdmin={IS_DEV ? () => setAdminOpen(true) : undefined}
      />

      <ProtocolViewerModal
        protocol={selectedProtocol}
        onClose={() => setSelectedProtocol(null)}
      />

      {IS_DEV && (
        <AdminPanelModal
          isOpen={adminOpen}
          data={data}
          onClose={() => setAdminOpen(false)}
          onAddProtocol={handleAddProtocol}
          onAddEvent={handleAddEvent}
          onAddRecord={handleAddRecord}
          onResetDefaults={handleResetDefaults}
        />
      )}
    </div>
  );
}
