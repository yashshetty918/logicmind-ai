import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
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

const VALID_ROUTES = new Set(['workspace', 'rules', 'tests', 'history', 'about']);

function getInitialRoute() {
  if (typeof window === 'undefined') return 'workspace';
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  return VALID_ROUTES.has(hash) ? hash : 'workspace';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState(getInitialRoute);
  const [presentationMode, setPresentationMode] = useState(false);

  const [premises, setPremises] = useState(['P -> Q', 'Q -> R', 'P']);
  const [result, setResult] = useState(() => runInference(['P -> Q', 'Q -> R', 'P']));
  const [history, setHistory] = useState(() => loadHistory());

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
    const target = VALID_ROUTES.has(route) ? route : 'workspace';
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

  const handleLoadSample = (sample) => {
    setPremises(sample.premises);
    executeAndRecord(sample.premises);
  };

  const handleLoadAndRunInWorkspace = (premiseList) => {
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
      className={`min-h-screen bg-[#060913] text-slate-100 ${
        presentationMode ? 'presentation-mode' : ''
      }`}
    >
      <Navbar
        activeRoute={activeRoute}
        onNavigate={navigate}
        presentationMode={presentationMode}
        onTogglePresentation={() => setPresentationMode((v) => !v)}
        historyCount={history.length}
      />

      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
        {activeRoute === 'workspace' && (
          <ReasoningWorkspace
            premises={premises}
            result={result}
            onAddPremise={handleAddPremise}
            onRemovePremise={handleRemovePremise}
            onLoadSample={handleLoadSample}
            onRunReasoning={() => executeAndRecord(premises)}
            onClearAll={handleClearAll}
          />
        )}

        {activeRoute === 'rules' && (
          <InferenceRules
            onTryExample={(examplePremises) =>
              handleLoadAndRunInWorkspace(examplePremises)
            }
          />
        )}

        {activeRoute === 'tests' && (
          <TestCases
            onLoadInWorkspace={(testPremises) =>
              handleLoadAndRunInWorkspace(testPremises)
            }
          />
        )}

        {activeRoute === 'history' && (
          <History
            history={history}
            onReopenSession={(sessionPremises) =>
              handleLoadAndRunInWorkspace(sessionPremises)
            }
            onDeleteSession={handleDeleteSession}
            onClearHistory={handleClearHistory}
          />
        )}

        {activeRoute === 'about' && <About />}
      </main>
    </div>
  );
}
