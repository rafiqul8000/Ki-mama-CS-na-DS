import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, BarChart3, GitCompare, Sparkles } from 'lucide-react';
import { AmbientBackground, FloatingBadge } from './components/ui/MotionPrimitives';
import { MajorWizard } from './components/MajorWizard';
import { MajorDetail } from './components/MajorDetail';
import { JobMarketHub } from './components/JobMarketHub';
import { CompareMatrix } from './components/CompareMatrix';
import { DEFAULT_INTERESTS, type WizardPreferences } from './utils/scoring';
import { decodePrefsFromQuery } from './utils/urlState';
import type { MajorData } from './data/majors';

type Tab = 'wizard' | 'market' | 'compare';

export function App() {
  const [activeTab, setActiveTab] = useState<Tab>('wizard');
  const [selectedMajor, setSelectedMajor] = useState<MajorData | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([
    'software-dev',
    'data-science',
  ]);
  const [prefs, setPrefs] = useState<WizardPreferences>(() => {
    const fromUrl = decodePrefsFromQuery();
    return (
      fromUrl ?? {
        degree: 'SWE',
        interests: { ...DEFAULT_INTERESTS },
        networkMajorIds: [],
        priority: 'balanced',
      }
    );
  });

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleSelectMajor = (major: MajorData) => {
    setSelectedMajor(major);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-[#14161F]">
      <AmbientBackground />

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#FAF8F4]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div
            onClick={() => {
              setSelectedMajor(null);
              setActiveTab('wizard');
            }}
            className="flex cursor-pointer items-center gap-3 group"
          >
            <motion.div
              whileHover={{ rotate: 18, scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#14161F] text-xl text-white shadow-md"
            >
              🧭
            </motion.div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-extrabold tracking-tight text-[#14161F]">
                  Tech Major Compass
                </span>
                <FloatingBadge className="hidden sm:inline-flex bg-emerald-100 text-emerald-800 border border-emerald-200">
                  <Sparkles className="h-3 w-3" /> Open Access
                </FloatingBadge>
              </div>
              <p className="text-[11px] font-medium text-slate-500">
                SWE · CSE · CIS · ITM — Major Selector & Job Market Research
              </p>
            </div>
          </div>

          {/* Sliding Pill Nav */}
          <nav className="flex items-center gap-1 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
            {[
              { id: 'wizard' as const, label: 'Major Selector', icon: Compass },
              { id: 'market' as const, label: 'Job Market', icon: BarChart3 },
              {
                id: 'compare' as const,
                label: `Compare (${compareIds.length})`,
                icon: GitCompare,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = !selectedMajor && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setSelectedMajor(null);
                    setActiveTab(tab.id);
                  }}
                  className={`relative flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-[#14161F]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#14161F]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <AnimatePresence mode="wait">
          {selectedMajor ? (
            <MajorDetail
              key={`detail-${selectedMajor.id}`}
              major={selectedMajor}
              onBack={() => setSelectedMajor(null)}
            />
          ) : activeTab === 'wizard' ? (
            <motion.div
              key="wizard"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.22 }}
            >
              <MajorWizard
                prefs={prefs}
                onChangePrefs={setPrefs}
                onSelectMajor={handleSelectMajor}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
              />
            </motion.div>
          ) : activeTab === 'market' ? (
            <motion.div
              key="market"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.22 }}
            >
              <JobMarketHub
                onSelectMajor={handleSelectMajor}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
              />
            </motion.div>
          ) : (
            <motion.div
              key="compare"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.22 }}
            >
              <CompareMatrix
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onSelectMajor={handleSelectMajor}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-14 border-t border-slate-200/80 py-7 text-center text-xs font-medium text-slate-500">
        Tech Major Compass — No Login Required · Built for SWE, CSE, CIS & ITM Students
      </footer>
    </div>
  );
}

export default App;
