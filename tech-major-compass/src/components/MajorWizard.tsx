import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Share2,
  Check,
  Users,
  Compass,
  ArrowRight,
  GitCompare,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  DEGREE_OPTIONS,
  INTEREST_OPTIONS,
  MAJORS,
  type MajorData,
} from '../data/majors';
import {
  calculateMajorMatches,
  DEFAULT_INTERESTS,
  type WizardPreferences,
} from '../utils/scoring';
import { encodePrefsToQuery } from '../utils/urlState';
import {
  TactileCard,
  BounceButton,
  FloatingBadge,
  AnimatedScore,
} from './ui/MotionPrimitives';

interface MajorWizardProps {
  prefs: WizardPreferences;
  onChangePrefs: (next: WizardPreferences) => void;
  onSelectMajor: (major: MajorData) => void;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
}

const PRIORITY_OPTIONS: {
  id: WizardPreferences['priority'];
  label: string;
  emoji: string;
}[] = [
  { id: 'balanced', label: 'Balanced & Versatile', emoji: '⚖️' },
  { id: 'salary', label: 'Max Salary', emoji: '💰' },
  { id: 'security', label: 'Job Security', emoji: '🛡️' },
  { id: 'govt', label: 'Govt + Private Scope', emoji: '🏛️' },
];

export const MajorWizard: React.FC<MajorWizardProps> = ({
  prefs,
  onChangePrefs,
  onSelectMajor,
  compareIds,
  onToggleCompare,
}) => {
  const [copied, setCopied] = useState(false);
  const [showAllOthers, setShowAllOthers] = useState(false);

  const rankedMajors = useMemo(() => calculateMajorMatches(prefs), [prefs]);
  const topThree = rankedMajors.slice(0, 3);
  const restMajors = rankedMajors.slice(3);

  const handleShare = async () => {
    const url = encodePrefsToQuery(prefs);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.history.replaceState(null, '', url);
    }
  };

  const handleReset = () => {
    onChangePrefs({
      degree: 'SWE',
      interests: { ...DEFAULT_INTERESTS },
      networkMajorIds: [],
      priority: 'balanced',
    });
  };

  const toggleNetwork = (id: string) => {
    const exists = prefs.networkMajorIds.includes(id);
    const next = exists
      ? prefs.networkMajorIds.filter((x) => x !== id)
      : [...prefs.networkMajorIds, id];
    onChangePrefs({ ...prefs, networkMajorIds: next });
  };

  return (
    <div className="space-y-12">
      {/* Control Panel */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left: Degree, Priority, Interests */}
        <TactileCard className="p-6 sm:p-8 lg:col-span-7" whileHover={{}}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#14161F] flex items-center gap-2.5">
                <Compass className="h-6 w-6 text-blue-600" />
                তোমার প্রোফাইল সেট করো
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                স্লাইডার নাড়ালেই রিয়েল-টাইমে সেরা মেজর আপডেট হবে
              </p>
            </div>
            <BounceButton variant="ghost" onClick={handleReset} className="text-xs px-3 py-1.5">
              <RotateCcw className="h-3.5 w-3.5" /> রিসেট
            </BounceButton>
          </div>

          {/* Degree Selector */}
          <div className="mb-7">
            <label className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
              ১. তোমার ডিগ্রি কোনটি?
            </label>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {DEGREE_OPTIONS.map((deg) => {
                const active = prefs.degree === deg.id;
                return (
                  <motion.button
                    key={deg.id}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onChangePrefs({ ...prefs, degree: deg.id })}
                    className={`cursor-pointer rounded-2xl border px-3.5 py-3 text-left transition-all ${
                      active
                        ? 'border-blue-600 bg-blue-50 text-blue-950 shadow-[0_6px_18px_-6px_rgba(37,99,235,0.3)]'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <div className="text-sm font-bold">{deg.label}</div>
                    <div className="truncate text-[11px] text-slate-500">{deg.full}</div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Priority Selector */}
          <div className="mb-8">
            <label className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
              ২. ক্যারিয়ারে মূল প্রায়োরিটি কী?
            </label>
            <div className="flex flex-wrap gap-2.5">
              {PRIORITY_OPTIONS.map((opt) => {
                const active = prefs.priority === opt.id;
                return (
                  <motion.button
                    key={opt.id}
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => onChangePrefs({ ...prefs, priority: opt.id })}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'border-[#14161F] bg-[#14161F] text-white shadow-md'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#14161F]'
                    }`}
                  >
                    {opt.emoji} {opt.label}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Interest Sliders */}
          <div>
            <label className="mb-3 block text-xs font-bold uppercase tracking-wider text-slate-500">
              ৩. কোন বিষয়ে আগ্রহ কেমন? (০–১০)
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              {INTEREST_OPTIONS.map((item) => {
                const val = prefs.interests[item.key] ?? 0;
                return (
                  <motion.div
                    key={item.key}
                    whileHover={{ y: -2 }}
                    className="rounded-2xl border border-slate-200/80 bg-[#FAF8F4]/70 p-4 transition-colors hover:border-blue-300 hover:bg-white"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#14161F]">
                        {item.emoji} {item.label}
                      </span>
                      <span className="rounded-lg bg-blue-100 px-2 py-0.5 text-xs font-extrabold text-blue-700">
                        {val}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      value={val}
                      onChange={(e) =>
                        onChangePrefs({
                          ...prefs,
                          interests: {
                            ...prefs.interests,
                            [item.key]: Number(e.target.value),
                          },
                        })
                      }
                      className="w-full"
                    />
                    <p className="mt-1.5 text-[11px] text-slate-500">{item.hint}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </TactileCard>

        {/* Right: Senior/Network Boost + Share */}
        <div className="space-y-6 lg:col-span-5">
          <TactileCard className="p-6 sm:p-7" whileHover={{}}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#14161F] flex items-center gap-2">
                <Users className="h-5 w-5 text-orange-500" />
                ৪. সিনিয়র / নেটওয়ার্ক সাপোর্ট
              </h3>
              <FloatingBadge className="bg-orange-100 text-orange-700 border border-orange-200">
                +12% Boost
              </FloatingBadge>
            </div>
            <p className="mb-4 text-xs text-slate-500 leading-relaxed">
              যদি কোনো ফিল্ডে পরিচিত সিনিয়র, মেন্টর বা ইন্টার্নশিপ/জব ম্যানেজ করার নেটওয়ার্ক থাকে, সেগুলো সিলেক্ট করো:
            </p>
            <div className="flex flex-wrap gap-2">
              {MAJORS.map((m) => {
                const selected = prefs.networkMajorIds.includes(m.id);
                return (
                  <motion.button
                    key={m.id}
                    whileHover={{ scale: 1.05, y: -1 }}
                    whileTap={{ scale: 0.93 }}
                    onClick={() => toggleNetwork(m.id)}
                    className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                      selected
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm'
                        : 'border-slate-200 bg-slate-50/70 text-slate-600 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    {m.emoji} {m.shortName}
                  </motion.button>
                );
              })}
            </div>
          </TactileCard>

          <TactileCard className="p-6 bg-gradient-to-br from-blue-50/90 to-indigo-50/70 border-blue-200/70" whileHover={{}}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  রেজাল্ট সেভ বা শেয়ার করো
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  লগইন ছাড়াই লিংক কপি করে বন্ধু বা সিনিয়রকে দেখাতে পারবে।
                </p>
              </div>
              <BounceButton onClick={handleShare} variant="primary" className="shrink-0">
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-300" /> Copied
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" /> Share
                  </>
                )}
              </BounceButton>
            </div>
          </TactileCard>
        </div>
      </div>

      {/* Top 3 Recommendations */}
      <div>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14161F] flex items-center gap-2.5">
              <Sparkles className="h-6 w-6 text-amber-500" />
              তোমার জন্য সেরা ৩টি মেজর
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              যেকোনো কার্ডে ক্লিক করে কোর্স, শেখার সোর্স ও জব মার্কেট দেখো
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {topThree.map((item, idx) => {
              const isCompared = compareIds.includes(item.major.id);
              return (
                <TactileCard
                  key={item.major.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="flex flex-col justify-between p-6"
                  active={idx === 0}
                >
                  <div>
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <motion.span
                          whileHover={{ rotate: [0, -10, 10, 0] }}
                          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-2xl"
                        >
                          {item.major.emoji}
                        </motion.span>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                            #{idx + 1} Best Match
                          </span>
                          <h3 className="font-display text-lg font-bold text-[#14161F] leading-tight">
                            {item.major.shortName}
                          </h3>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#14161F] px-3 py-1.5 text-sm font-extrabold text-white shadow-sm">
                        <AnimatedScore value={item.score} />
                      </div>
                    </div>

                    <p className="mb-4 text-sm text-slate-600 leading-relaxed">
                      {item.major.tagline}
                    </p>

                    <div className="mb-5 space-y-2">
                      {item.reasons.slice(0, 2).map((r, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs text-slate-700"
                        >
                          <span className="mt-0.5 font-bold text-emerald-600">✓</span>
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mb-5 flex flex-wrap gap-2">
                      <span className="rounded-lg bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                        BD: {item.major.salary.bangladesh.entry}
                      </span>
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                        {item.major.govtVsPrivate.type}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pt-4 border-t border-slate-100">
                    <BounceButton
                      onClick={() => onSelectMajor(item.major)}
                      className="flex-1 py-2.5 text-xs"
                    >
                      Roadmap & Jobs <ArrowRight className="h-3.5 w-3.5" />
                    </BounceButton>
                    <BounceButton
                      variant={isCompared ? 'primary' : 'secondary'}
                      onClick={() => onToggleCompare(item.major.id)}
                      className="px-3.5 py-2.5 text-xs"
                      title="Compare"
                    >
                      <GitCompare className="h-4 w-4" />
                    </BounceButton>
                  </div>
                </TactileCard>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Collapsible Remaining Majors */}
      <div>
        <div className="flex items-center justify-between border-t border-slate-200/80 pt-6">
          <div>
            <h3 className="font-display text-lg font-bold text-[#14161F]">
              বাকি {restMajors.length}টি মেজরের স্কোর
            </h3>
            <p className="text-xs text-slate-500">
              সবগুলো মেজরের র‍্যাংকিং দেখতে চাইলে নিচে ক্লিক করো
            </p>
          </div>
          <BounceButton
            variant="secondary"
            onClick={() => setShowAllOthers((v) => !v)}
            className="text-xs"
          >
            {showAllOthers ? (
              <>
                লুকাও <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                সব দেখো <ChevronDown className="h-4 w-4" />
              </>
            )}
          </BounceButton>
        </div>

        <AnimatePresence>
          {showAllOthers && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 overflow-hidden"
            >
              {restMajors.map((item) => {
                const isCompared = compareIds.includes(item.major.id);
                return (
                  <TactileCard
                    key={item.major.id}
                    className="p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xl">
                        {item.major.emoji}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-[#14161F]">
                          {item.major.shortName}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {item.major.demandForecast.label}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-[#14161F]">
                        {item.score}%
                      </span>
                      <button
                        onClick={() => onSelectMajor(item.major)}
                        className="cursor-pointer rounded-xl bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition-colors"
                      >
                        দেখো
                      </button>
                      <button
                        onClick={() => onToggleCompare(item.major.id)}
                        className={`cursor-pointer rounded-xl p-1.5 transition-colors ${
                          isCompared
                            ? 'bg-[#14161F] text-white'
                            : 'bg-slate-100 text-slate-500 hover:text-[#14161F]'
                        }`}
                        title="Compare"
                      >
                        <GitCompare className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </TactileCard>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
