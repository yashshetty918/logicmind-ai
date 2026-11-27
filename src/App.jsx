import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ReasoningWorkspace from './pages/ReasoningWorkspace.jsx';
import InferenceRules from './pages/InferenceRules.jsx';
import History from './pages/History.jsx';
import TestCases from './pages/TestCases.jsx';
import About from './pages/About.jsx';
import { runInference } from './engine/inferenceEngine.js';
import {
  appendHistoryEntry,
  clearHistoryStorage,
  loadHistory,
  saveHistory,
} from './utils/storage.js';

const VALID_ROUTES = new Set([
  'dashboard',
  'workspace',
  'rules',
  'history',
  'tests',
  'about',
]);

function getInitialRoute() {
  if (typeof window === 'undefined') return 'dashboard';
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  return VALID_ROUTES.has(hash) ? hash : 'dashboard';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState(getInitialRoute);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);

  const [premises, setPremises] = useState(['P -> Q', 'Q -> R', 'P']);
  const [result, setResult] = useState(() => runInference(['P -> Q', 'Q -> R', 'P']));
  const [history, setHistory] = useState(() => loadHistory());

  // Sync URL hash for GitHub Pages SPA navigation without 404s on refresh
  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace(/^#\/?/, '').trim();
      if (VALID_ROUTES.has(next)) {
        setActiveRoute(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (route) => {
    const target = VALID_ROUTES.has(route) ? route : 'dashboard';
    setActiveRoute(target);
    if (typeof window !== 'undefined') {
      window.location.hash = `/${target}`;
    }
  };

  const executeAndRecord = (premiseList) => {
    const output = runInference(premiseList);
    setResult(output);
    const updatedHistory = appendHistoryEntry(premiseList, output);
    setHistory(updatedHistory);
    return output;
  };

  const handleAddPremise = (normalizedPremise) => {
    setPremises((prev) => [...prev, normalizedPremise]);
  };

  const handleRemovePremise = (idx) => {
    setPremises((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleBulkReplace = (newList) => {
    setPremises(newList);
    executeAndRecord(newList);
  };

  const handleLoadSample = (sample) => {
    setPremises(sample.premises);
    executeAndRecord(sample.premises);
  };

  const handleLoadAndRunAndOpenWorkspace = (premiseList) => {
    setPremises(premiseList);
    executeAndRecord(premiseList);
    navigate('workspace');
  };

  const handleClearAll = () => {
    setPremises([]);
    setResult(null);
  };

  const handleDeleteSession = (id) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    saveHistory(updated);
  };

  const handleClearHistory = () => {
    setHistory(clearHistoryStorage());
  };

  return (
    <div
      className={`flex min-h-screen bg-[#060913] text-slate-100 ${
        presentationMode ? 'presentation-mode' : ''
      }`}
    >
      <Sidebar
        activeRoute={activeRoute}
        onNavigate={navigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        presentationMode={presentationMode}
        historyCount={history.length}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          activeRoute={activeRoute}
          onOpenMobile={() => setMobileOpen(true)}
          presentationMode={presentationMode}
          onTogglePresentation={() => setPresentationMode((v) => !v)}
          onNavigate={navigate}
          status={result?.status || 'idle'}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeRoute === 'dashboard' && (
            <Dashboard
              premises={premises}
              result={result}
              history={history}
              onNavigate={navigate}
              onLoadAndRunSample={(sample) =>
                handleLoadAndRunAndOpenWorkspace(sample.premises)
              }
            />
          )}

          {activeRoute === 'workspace' && (
            <ReasoningWorkspace
              premises={premises}
              result={result}
              onAddPremise={handleAddPremise}
              onRemovePremise={handleRemovePremise}
              onBulkReplace={handleBulkReplace}
              onLoadSample={handleLoadSample}
              onRunReasoning={() => executeAndRecord(premises)}
              onClearAll={handleClearAll}
            />
          )}

          {activeRoute === 'rules' && (
            <InferenceRules
              onTryExample={(examplePremises) =>
                handleLoadAndRunAndOpenWorkspace(examplePremises)
              }
            />
          )}

          {activeRoute === 'history' && (
            <History
              history={history}
              onReopenSession={(sessionPremises) =>
                handleLoadAndRunAndOpenWorkspace(sessionPremises)
              }
              onDeleteSession={handleDeleteSession}
              onClearHistory={handleClearHistory}
            />
          )}

          {activeRoute === 'tests' && (
            <TestCases
              onLoadInWorkspace={(testPremises) =>
                handleLoadAndRunAndOpenWorkspace(testPremises)
              }
            />
          )}

          {activeRoute === 'about' && <About />}
        </main>
      </div>
    </div>
  );
}
