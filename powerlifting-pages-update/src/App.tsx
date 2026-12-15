import { useEffect, useState } from 'react';
import {
  BelarusRecord,
  CalendarEvent,
  FederationDataStore,
  PageId,
  ProtocolItem,
} from './types/federation';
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
import NormativesPage from './pages/NormativesPage';
import TechnicalRulesPage from './pages/TechnicalRulesPage';
import { PartnersPage } from './pages/PartnersPage';
import { ContactsPage } from './pages/ContactsPage';

const STORAGE_KEY = 'ipf_belarus_federation_data_v5';

const DEFAULT_DATA: FederationDataStore = {
  calendar: INITIAL_CALENDAR,
  protocols: INITIAL_PROTOCOLS,
  records: INITIAL_RECORDS,
  team: INITIAL_TEAM,
  partners: INITIAL_PARTNERS,
};

function loadInitialData(): FederationDataStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    const parsed = JSON.parse(raw) as Partial<FederationDataStore>;
    return {
      calendar: Array.isArray(parsed.calendar) ? parsed.calendar : INITIAL_CALENDAR,
      protocols: Array.isArray(parsed.protocols)
        ? parsed.protocols
        : INITIAL_PROTOCOLS,
      records: Array.isArray(parsed.records) ? parsed.records : INITIAL_RECORDS,
      team: Array.isArray(parsed.team) ? parsed.team : INITIAL_TEAM,
      partners: Array.isArray(parsed.partners) ? parsed.partners : INITIAL_PARTNERS,
    };
  } catch {
    return DEFAULT_DATA;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [data, setData] = useState<FederationDataStore>(loadInitialData);
  const [selectedProtocol, setSelectedProtocol] = useState<ProtocolItem | null>(
    null,
  );
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const handleAddProtocol = (item: ProtocolItem) => {
    setData((prev) => ({
      ...prev,
      protocols: [item, ...prev.protocols],
    }));
  };

  const handleAddEvent = (item: CalendarEvent) => {
    setData((prev) => ({
      ...prev,
      calendar: [item, ...prev.calendar],
    }));
  };

  const handleAddRecord = (item: BelarusRecord) => {
    setData((prev) => ({
      ...prev,
      records: [item, ...prev.records],
    }));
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
        onNavigate={setActivePage}
        onOpenProtocol={setSelectedProtocol}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            calendar={data.calendar}
            protocols={data.protocols}
            partners={data.partners}
            onNavigate={setActivePage}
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
        {activePage === 'partners' && (
          <PartnersPage partners={data.partners} onNavigate={setActivePage} />
        )}
        {activePage === 'contacts' && <ContactsPage />}
        {activePage === 'normatives' && <NormativesPage />}
      {activePage === 'technical-rules' && <TechnicalRulesPage />}
      {activePage === 'team' && <TeamPage team={data.team} />}
      </main>

      <Footer
        onNavigate={setActivePage}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <ProtocolViewerModal
        protocol={selectedProtocol}
        onClose={() => setSelectedProtocol(null)}
      />

      <AdminPanelModal
        isOpen={adminOpen}
        data={data}
        onClose={() => setAdminOpen(false)}
        onAddProtocol={handleAddProtocol}
        onAddEvent={handleAddEvent}
        onAddRecord={handleAddRecord}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
