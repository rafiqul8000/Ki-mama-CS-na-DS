import React from 'react';
import { motion } from 'framer-motion';
import { GitCompare, Plus, X, ArrowRight } from 'lucide-react';
import { MAJORS, type MajorData } from '../data/majors';
import { TactileCard, BounceButton } from './ui/MotionPrimitives';

interface CompareMatrixProps {
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onSelectMajor: (major: MajorData) => void;
}

export const CompareMatrix: React.FC<CompareMatrixProps> = ({
  compareIds,
  onToggleCompare,
  onSelectMajor,
}) => {
  const selectedMajors = MAJORS.filter((m) => compareIds.includes(m.id));
  const availableMajors = MAJORS.filter((m) => !compareIds.includes(m.id));

  return (
    <div className="space-y-8">
      <TactileCard className="p-6" whileHover={{}}>
        <div className="mb-4">
          <h2 className="font-display text-xl font-bold text-[#14161F] flex items-center gap-2">
            <GitCompare className="h-5 w-5 text-blue-600" />
            Side-by-Side Major Comparison (সর্বোচ্চ ৩টি)
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            নিচের তালিকা থেকে যেকোনো ২–৩টি মেজর সিলেক্ট করে পাশাপাশি তুলনা করো
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {selectedMajors.map((m) => (
            <motion.button
              key={m.id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => onToggleCompare(m.id)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#14161F] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm"
            >
              {m.emoji} {m.shortName}
              <X className="h-3.5 w-3.5 text-slate-300" />
            </motion.button>
          ))}

          {compareIds.length < 3 &&
            availableMajors.map((m) => (
              <motion.button
                key={m.id}
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onToggleCompare(m.id)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-[#FAF8F4] px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-white"
              >
                <Plus className="h-3 w-3" /> {m.emoji} {m.shortName}
              </motion.button>
            ))}
        </div>
      </TactileCard>

      {selectedMajors.length === 0 ? (
        <TactileCard className="p-12 text-center" whileHover={{}}>
          <p className="text-sm text-slate-500">
            তুলনা করার জন্য ওপর থেকে অন্তত ২টি মেজর সিলেক্ট করো।
          </p>
        </TactileCard>
      ) : (
        <TactileCard className="overflow-x-auto p-5 sm:p-7" whileHover={{}}>
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3.5 pr-4 font-display text-sm font-bold text-slate-500 w-48">
                  Metric
                </th>
                {selectedMajors.map((m) => (
                  <th key={m.id} className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-xl">
                        {m.emoji}
                      </span>
                      <div>
                        <div className="font-display text-base font-bold text-[#14161F]">
                          {m.shortName}
                        </div>
                        <button
                          onClick={() => onSelectMajor(m)}
                          className="mt-0.5 inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold text-blue-600 hover:underline"
                        >
                          Roadmap <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                {
                  label: 'Suitable Degrees',
                  render: (m: MajorData) => m.suitableDegrees.join(', '),
                },
                {
                  label: '🇧🇩 BD Salary (Entry → Senior)',
                  render: (m: MajorData) => (
                    <span className="font-bold text-emerald-700">
                      {m.salary.bangladesh.entry} → {m.salary.bangladesh.senior}
                    </span>
                  ),
                },
                {
                  label: '🌍 Global Salary (Entry → Senior)',
                  render: (m: MajorData) => (
                    <span className="font-bold text-blue-700">
                      {m.salary.worldwide.entry} → {m.salary.worldwide.senior}
                    </span>
                  ),
                },
                {
                  label: '🏛️ Govt vs Private',
                  render: (m: MajorData) => m.govtVsPrivate.type,
                },
                {
                  label: '📈 5–10 Yr Demand',
                  render: (m: MajorData) =>
                    `${m.metrics.demand5to10Yr}/10 (${m.demandForecast.label})`,
                },
                {
                  label: '⚖️ Career Versatility',
                  render: (m: MajorData) => `${m.metrics.versatilityScore}/10`,
                },
                {
                  label: '🛡️ Job Security',
                  render: (m: MajorData) => `${m.metrics.jobSecurityScore}/10`,
                },
                {
                  label: '💻 Coding Intensity',
                  render: (m: MajorData) => `${m.metrics.codingIntensity}/10`,
                },
                {
                  label: '📐 Math Intensity',
                  render: (m: MajorData) => `${m.metrics.mathIntensity}/10`,
                },
                {
                  label: '💼 Key Job Roles',
                  render: (m: MajorData) =>
                    m.jobRoles.map((r) => r.title).join(', '),
                },
              ].map((row) => (
                <tr key={row.label} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 pr-4 font-bold text-slate-600">{row.label}</td>
                  {selectedMajors.map((m) => (
                    <td key={m.id} className="px-4 py-4 text-[#14161F]">
                      {row.render(m)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-5 flex justify-end">
            <BounceButton
              variant="ghost"
              onClick={() => selectedMajors.forEach((m) => onToggleCompare(m.id))}
              className="text-xs"
            >
              Clear All
            </BounceButton>
          </div>
        </TactileCard>
      )}
    </div>
  );
};
