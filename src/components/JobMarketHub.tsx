import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  TrendingUp,
  ShieldCheck,
  DollarSign,
  Layers,
  Building2,
  ArrowRight,
  GitCompare,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import {
  MAJORS,
  DEGREE_OPTIONS,
  type DegreeType,
  type MajorData,
} from '../data/majors';
import { TactileCard, BounceButton } from './ui/MotionPrimitives';

interface JobMarketHubProps {
  onSelectMajor: (major: MajorData) => void;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
}

type FocusFilter = 'all' | 'salary' | 'security' | 'demand' | 'versatile' | 'govt';

export const JobMarketHub: React.FC<JobMarketHubProps> = ({
  onSelectMajor,
  compareIds,
  onToggleCompare,
}) => {
  const [query, setQuery] = useState('');
  const [degreeFilter, setDegreeFilter] = useState<DegreeType | 'ALL'>('ALL');
  const [focusFilter, setFocusFilter] = useState<FocusFilter>('all');
  const [salaryRegion, setSalaryRegion] = useState<'bangladesh' | 'worldwide'>('bangladesh');

  const filteredMajors = useMemo(() => {
    return MAJORS.filter((m) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.tagline.toLowerCase().includes(q) ||
        m.jobRoles.some((r) => r.title.toLowerCase().includes(q)) ||
        m.tools.some((t) => t.toLowerCase().includes(q));

      const matchesDeg =
        degreeFilter === 'ALL' || m.suitableDegrees.includes(degreeFilter);

      let matchesFocus = true;
      if (focusFilter === 'salary') matchesFocus = m.metrics.salaryScore >= 9;
      else if (focusFilter === 'security') matchesFocus = m.metrics.jobSecurityScore >= 9;
      else if (focusFilter === 'demand') matchesFocus = m.metrics.demand5to10Yr >= 9;
      else if (focusFilter === 'versatile') matchesFocus = m.metrics.versatilityScore >= 8;
      else if (focusFilter === 'govt')
        matchesFocus = m.govtVsPrivate.type !== 'Mostly Private / Global';

      return matchesQuery && matchesDeg && matchesFocus;
    });
  }, [query, degreeFilter, focusFilter]);

  const chartData = useMemo(
    () =>
      filteredMajors.map((m) => ({
        name: m.shortName,
        Salary: m.metrics.salaryScore,
        Security: m.metrics.jobSecurityScore,
        Versatility: m.metrics.versatilityScore,
        '5-10Yr Demand': m.metrics.demand5to10Yr,
      })),
    [filteredMajors]
  );

  return (
    <div className="space-y-9">
      {/* Top Insights Banner */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: <DollarSign className="h-5 w-5 text-emerald-600" />,
            bg: 'bg-emerald-50 border-emerald-200/70',
            title: 'সর্বোচ্চ স্যালারি',
            desc: 'Data Science/AI, Cloud/DevOps, Cyber Security & Blockchain',
          },
          {
            icon: <Layers className="h-5 w-5 text-blue-600" />,
            bg: 'bg-blue-50 border-blue-200/70',
            title: 'সবচেয়ে ভার্সেটাইল',
            desc: 'Software Dev & Cloud/DevOps (যে কোনো দিকে সুইচ সহজ)',
          },
          {
            icon: <ShieldCheck className="h-5 w-5 text-amber-600" />,
            bg: 'bg-amber-50 border-amber-200/70',
            title: 'সর্বোচ্চ জব সিকিউরিটি',
            desc: 'Cyber Security, Data Engineering, BI/ERP & Networking',
          },
          {
            icon: <Building2 className="h-5 w-5 text-orange-600" />,
            bg: 'bg-orange-50 border-orange-200/70',
            title: 'সরকারি + ব্যাংক জব',
            desc: 'Software Dev, Networking, Cyber Security & IT Management',
          },
        ].map((card) => (
          <TactileCard key={card.title} className={`p-5 ${card.bg}`}>
            <div className="flex items-center gap-2.5 mb-2">
              {card.icon}
              <h3 className="font-display text-sm font-bold text-[#14161F]">{card.title}</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{card.desc}</p>
          </TactileCard>
        ))}
      </div>

      {/* Filters Bar */}
      <TactileCard className="p-6" whileHover={{}}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="জব রোল, মেজর বা টুলস খুঁজুন (যেমন: SDET, DevOps, Python)..."
              className="w-full rounded-2xl border border-slate-200 bg-[#FAF8F4] py-2.5 pl-10 pr-4 text-xs text-[#14161F] placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs font-semibold text-slate-500">স্যালারি ভিউ:</span>
            <div className="flex rounded-xl bg-slate-100 p-1">
              {(['bangladesh', 'worldwide'] as const).map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSalaryRegion(reg)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    salaryRegion === reg
                      ? 'bg-white text-[#14161F] shadow-sm'
                      : 'text-slate-500 hover:text-[#14161F]'
                  }`}
                >
                  {reg === 'bangladesh' ? '🇧🇩 Bangladesh' : '🌍 Worldwide'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 mr-1">Degree:</span>
          <button
            onClick={() => setDegreeFilter('ALL')}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              degreeFilter === 'ALL'
                ? 'bg-[#14161F] text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All
          </button>
          {DEGREE_OPTIONS.map((d) => (
            <button
              key={d.id}
              onClick={() => setDegreeFilter(d.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                degreeFilter === d.id
                  ? 'bg-[#14161F] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {d.label}
            </button>
          ))}

          <span className="mx-2 text-slate-300">|</span>

          <span className="text-xs font-bold text-slate-500 mr-1">Focus:</span>
          {[
            { id: 'all', label: 'All Majors' },
            { id: 'salary', label: '💰 High Salary' },
            { id: 'security', label: '🛡️ High Security' },
            { id: 'demand', label: '📈 5-10Yr Boom' },
            { id: 'versatile', label: '⚖️ Versatile' },
            { id: 'govt', label: '🏛️ Govt Scope' },
          ].map((f) => (
            <motion.button
              key={f.id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setFocusFilter(f.id as FocusFilter)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                focusFilter === f.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {f.label}
            </motion.button>
          ))}
        </div>
      </TactileCard>

      {/* Visual Market Comparison Chart */}
      {chartData.length > 0 && (
        <TactileCard className="p-6" whileHover={{}}>
          <h2 className="mb-4 font-display text-lg font-bold text-[#14161F] flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            মেজর অনুযায়ী মার্কেট স্কোর তুলনা (১–১০ স্কেল)
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis
                  dataKey="name"
                  stroke="#64748B"
                  fontSize={11}
                  angle={-20}
                  textAnchor="end"
                  height={50}
                />
                <YAxis domain={[0, 10]} stroke="#64748B" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#14161F',
                    color: '#FFFFFF',
                    borderColor: '#14161F',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="Salary" fill="#10B981" radius={[5, 5, 0, 0]} />
                <Bar dataKey="Security" fill="#F59E0B" radius={[5, 5, 0, 0]} />
                <Bar dataKey="Versatility" fill="#FF5A36" radius={[5, 5, 0, 0]} />
                <Bar dataKey="5-10Yr Demand" fill="#2563EB" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </TactileCard>
      )}

      {/* Major Market Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredMajors.map((m) => {
          const sal = m.salary[salaryRegion];
          const isCompared = compareIds.includes(m.id);
          return (
            <TactileCard key={m.id} className="flex flex-col justify-between p-6">
              <div>
                <div className="mb-4 flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
                      {m.emoji}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#14161F]">
                        {m.shortName}
                      </h3>
                      <span className="text-[11px] font-bold text-blue-600">
                        {m.demandForecast.label}
                      </span>
                    </div>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
                    {m.govtVsPrivate.type}
                  </span>
                </div>

                {/* Salary Grid */}
                <div className="mb-4 grid grid-cols-3 gap-2 rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-3 text-center">
                  <div>
                    <div className="text-[10px] text-slate-500">Entry</div>
                    <div className="text-[11px] font-bold text-emerald-800">{sal.entry}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500">Mid</div>
                    <div className="text-[11px] font-bold text-emerald-800">{sal.mid}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500">Senior</div>
                    <div className="text-[11px] font-bold text-emerald-800">{sal.senior}</div>
                  </div>
                </div>

                {/* Job Roles Preview */}
                <div className="mb-4">
                  <div className="text-[11px] font-bold text-slate-500 mb-1.5">
                    প্রধান জব রোল:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {m.jobRoles.map((r) => (
                      <span
                        key={r.title}
                        className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                      >
                        {r.title}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mb-5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {m.marketReality}
                </p>
              </div>

              <div className="flex items-center gap-2.5 pt-4 border-t border-slate-100">
                <BounceButton
                  onClick={() => onSelectMajor(m)}
                  className="flex-1 py-2.5 text-xs"
                >
                  পূর্ণ রিসার্চ ও সোর্স <ArrowRight className="h-3.5 w-3.5" />
                </BounceButton>
                <BounceButton
                  variant={isCompared ? 'primary' : 'secondary'}
                  onClick={() => onToggleCompare(m.id)}
                  className="px-3.5 py-2.5 text-xs"
                >
                  <GitCompare className="h-4 w-4" />
                </BounceButton>
              </div>
            </TactileCard>
          );
        })}
      </div>
    </div>
  );
};
