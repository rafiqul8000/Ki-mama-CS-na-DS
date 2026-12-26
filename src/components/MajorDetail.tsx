import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  Briefcase,
  TrendingUp,
  Building2,
  CheckCircle2,
  Circle,
  Wrench,
  DollarSign,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import type { MajorData } from '../data/majors';
import { TactileCard, BounceButton, FloatingBadge } from './ui/MotionPrimitives';

interface MajorDetailProps {
  major: MajorData;
  onBack: () => void;
}

export const MajorDetail: React.FC<MajorDetailProps> = ({ major, onBack }) => {
  const [checkedCourses, setCheckedCourses] = useState<string[]>([]);
  const [salaryRegion, setSalaryRegion] = useState<'bangladesh' | 'worldwide'>('bangladesh');

  const toggleCourse = (course: string) => {
    setCheckedCourses((prev) =>
      prev.includes(course) ? prev.filter((c) => c !== course) : [...prev, course]
    );
  };

  const progress = Math.round(
    (checkedCourses.length / major.coursesToTake.length) * 100
  );

  const activeSalary = major.salary[salaryRegion];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <BounceButton variant="secondary" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" /> ফিরে যাও
        </BounceButton>
        <div className="flex flex-wrap gap-2">
          {major.suitableDegrees.map((deg) => (
            <FloatingBadge
              key={deg}
              className="border border-blue-200 bg-blue-50 text-blue-700"
            >
              {deg} Friendly
            </FloatingBadge>
          ))}
        </div>
      </div>

      {/* Hero Header */}
      <TactileCard className="p-6 sm:p-8" whileHover={{}}>
        <div className="flex items-start gap-5">
          <motion.div
            whileHover={{ rotate: [0, -8, 8, 0] }}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-4xl"
          >
            {major.emoji}
          </motion.div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#14161F] sm:text-3xl">
              {major.name}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">{major.tagline}</p>
            <p className="mt-3 rounded-xl bg-amber-50/90 border border-amber-200/70 px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed max-w-3xl">
              <strong className="text-amber-700">Market Reality:</strong> {major.marketReality}
            </p>
          </div>
        </div>

        {/* Score Pills */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {[
            { label: 'Salary', val: `${major.metrics.salaryScore}/10` },
            { label: 'Versatility', val: `${major.metrics.versatilityScore}/10` },
            { label: 'Job Security', val: `${major.metrics.jobSecurityScore}/10` },
            { label: '5-10Yr Demand', val: `${major.metrics.demand5to10Yr}/10` },
            { label: 'Coding', val: `${major.metrics.codingIntensity}/10` },
            { label: 'Math', val: `${major.metrics.mathIntensity}/10` },
          ].map((m) => (
            <motion.div
              key={m.label}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-slate-200 bg-[#FAF8F4] p-3.5 text-center"
            >
              <div className="text-[11px] font-medium text-slate-500">{m.label}</div>
              <div className="mt-1 font-display text-lg font-bold text-blue-600">
                {m.val}
              </div>
            </motion.div>
          ))}
        </div>
      </TactileCard>

      {/* Grid: Salary + Govt vs Private + 5-10Yr Forecast */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <TactileCard className="p-6" whileHover={{}}>
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#14161F] flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-emerald-600" />
                স্যালারি রেঞ্জ
              </h2>
              <div className="flex rounded-xl bg-slate-100 p-1">
                {(['bangladesh', 'worldwide'] as const).map((reg) => (
                  <button
                    key={reg}
                    onClick={() => setSalaryRegion(reg)}
                    className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-all ${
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

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Entry Level', val: activeSalary.entry },
                { label: 'Mid Level', val: activeSalary.mid },
                { label: 'Senior Level', val: activeSalary.senior },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-3.5"
                >
                  <div className="text-[11px] font-medium text-slate-500">{s.label}</div>
                  <div className="mt-1 text-xs font-bold text-emerald-800 sm:text-sm">
                    {s.val}
                  </div>
                </div>
              ))}
            </div>
          </TactileCard>

          <TactileCard className="p-6" whileHover={{}}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#14161F] flex items-center gap-2">
                <Building2 className="h-5 w-5 text-orange-500" />
                সরকারি বনাম প্রাইভেট সেক্টর
              </h2>
              <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                {major.govtVsPrivate.type}
              </span>
            </div>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="rounded-2xl border border-slate-200 bg-[#FAF8F4] p-3.5">
                <span className="font-bold text-blue-700">🏛️ সরকারি সুযোগ: </span>
                {major.govtVsPrivate.govtOpportunities}
              </div>
              <div className="rounded-2xl border border-slate-200 bg-[#FAF8F4] p-3.5">
                <span className="font-bold text-orange-700">🏢 প্রাইভেট ও গ্লোবাল: </span>
                {major.govtVsPrivate.privateOpportunities}
              </div>
            </div>
          </TactileCard>
        </div>

        {/* 5-10 Year Demand Chart */}
        <TactileCard className="p-6 lg:col-span-6 flex flex-col justify-between" whileHover={{}}>
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#14161F] flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                ৫–১০ বছরের ডিমান্ড (২০২৬–২০৩৫)
              </h2>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                {major.demandForecast.label}
              </span>
            </div>
            <p className="mb-4 text-xs text-slate-600 leading-relaxed">
              {major.demandForecast.summary}
            </p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={major.demandForecast.yearlyTrend}>
                <defs>
                  <linearGradient id={`grad-${major.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="year" stroke="#64748B" fontSize={12} />
                <YAxis domain={[40, 100]} stroke="#64748B" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#14161F',
                    color: '#FFFFFF',
                    borderColor: '#14161F',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="index"
                  stroke="#2563EB"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill={`url(#grad-${major.id})`}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </TactileCard>
      </div>

      {/* Courses Checklist + Learning Sources */}
      <div className="grid gap-6 lg:grid-cols-12">
        <TactileCard className="p-6 lg:col-span-6" whileHover={{}}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#14161F] flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-amber-500" />
              কী কী কোর্স ও টপিক পড়তে হবে
            </h2>
            <span className="text-xs font-extrabold text-emerald-700">{progress}% Done</span>
          </div>

          <div className="mb-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500"
            />
          </div>

          <div className="space-y-2.5">
            {major.coursesToTake.map((course) => {
              const checked = checkedCourses.includes(course);
              return (
                <motion.button
                  key={course}
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleCourse(course)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-left text-xs font-semibold transition-all ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 line-through'
                      : 'border-slate-200 bg-[#FAF8F4] text-slate-700 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                  {course}
                </motion.button>
              );
            })}
          </div>

          <div className="mt-6">
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5" /> কোর টুলস ও টেকনোলজি
            </h3>
            <div className="flex flex-wrap gap-2">
              {major.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-[#14161F]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </TactileCard>

        <TactileCard className="p-6 lg:col-span-6" whileHover={{}}>
          <h2 className="mb-4 font-display text-lg font-bold text-[#14161F] flex items-center gap-2">
            <ExternalLink className="h-5 w-5 text-blue-600" />
            শেখার সেরা সোর্সসমূহ
          </h2>
          <div className="space-y-3">
            {major.learningSources.map((src) => (
              <motion.a
                key={src.name}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-[#FAF8F4] p-4 transition-colors hover:border-blue-400 hover:bg-white"
              >
                <div>
                  <div className="text-sm font-bold text-[#14161F]">{src.name}</div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                      {src.type}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        src.free
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {src.free ? 'Free' : 'Paid / Freemium'}
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
              </motion.a>
            ))}
          </div>
        </TactileCard>
      </div>

      {/* Job Roles Breakdown */}
      <TactileCard className="p-6" whileHover={{}}>
        <h2 className="mb-4 font-display text-lg font-bold text-[#14161F] flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-orange-500" />
          প্রধান জব রোল ও এন্ট্রি টিপস
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {major.jobRoles.map((role) => (
            <div
              key={role.title}
              className="rounded-2xl border border-slate-200 bg-[#FAF8F4] p-4"
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h3 className="text-sm font-bold text-[#14161F]">{role.title}</h3>
                <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                  {role.level}
                </span>
              </div>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {role.keySkills.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-lg bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700"
                  >
                    {sk}
                  </span>
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-emerald-700">Entry Tip:</strong> {role.entryTip}
              </p>
            </div>
          ))}
        </div>
      </TactileCard>
    </motion.div>
  );
};
