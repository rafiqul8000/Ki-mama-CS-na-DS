import { MAJORS, type DegreeType, type InterestKey, type MajorData } from '../data/majors';

export interface WizardPreferences {
  degree: DegreeType;
  interests: Record<InterestKey, number>; // 0 to 10
  networkMajorIds: string[]; // Majors where user has a senior/mentor/job network
  priority: 'balanced' | 'salary' | 'security' | 'govt';
}

export interface ScoredMajor {
  major: MajorData;
  score: number; // 0 to 100
  reasons: string[];
  hasNetworkBoost: boolean;
}

export const DEFAULT_INTERESTS: Record<InterestKey, number> = {
  coding: 7,
  algorithms: 6,
  math: 5,
  security: 4,
  testing: 4,
  networking: 4,
  hardware: 2,
  management: 4,
  design: 4,
};

export function calculateMajorMatches(prefs: WizardPreferences): ScoredMajor[] {
  const interestKeys = Object.keys(prefs.interests) as InterestKey[];

  const scored = MAJORS.map((major) => {
    // 1. Interest alignment (weighted dot product normalized)
    let weightedSum = 0;
    let maxPossible = 0;
    const topMatches: { key: InterestKey; contribution: number }[] = [];

    for (const key of interestKeys) {
      const userVal = prefs.interests[key] ?? 0;
      const majorWeight = major.interestWeights[key] ?? 0;
      const contrib = userVal * majorWeight;
      weightedSum += contrib;
      maxPossible += 10 * majorWeight;
      if (userVal >= 6 && majorWeight >= 7) {
        topMatches.push({ key, contribution: contrib });
      }
    }

    const interestScore = maxPossible > 0 ? (weightedSum / maxPossible) * 70 : 35;

    // 2. Degree suitability boost (up to 12 pts)
    const degreeIndex = major.suitableDegrees.indexOf(prefs.degree);
    const degreeScore = degreeIndex === 0 ? 12 : degreeIndex > 0 ? 9 : 3;

    // 3. Priority alignment (up to 10 pts)
    let priorityScore = 6;
    if (prefs.priority === 'salary') {
      priorityScore = major.metrics.salaryScore;
    } else if (prefs.priority === 'security') {
      priorityScore = major.metrics.jobSecurityScore;
    } else if (prefs.priority === 'govt') {
      priorityScore =
        major.govtVsPrivate.type === 'Strong Govt + Private'
          ? 10
          : major.govtVsPrivate.type === 'Both Govt & Private'
            ? 7
            : 2;
    } else {
      priorityScore = Math.round(
        (major.metrics.versatilityScore + major.metrics.demand5to10Yr) / 2
      );
    }

    // 4. Senior / Network Boost (+12 pts)
    const hasNetworkBoost = prefs.networkMajorIds.includes(major.id);
    const networkScore = hasNetworkBoost ? 12 : 0;

    const rawTotal = interestScore + degreeScore + priorityScore + networkScore;
    const finalScore = Math.min(99, Math.max(25, Math.round(rawTotal)));

    // Build human-readable reasons
    const reasons: string[] = [];
    if (hasNetworkBoost) {
      reasons.push('এই ফিল্ডে তোমার সিনিয়র/নেটওয়ার্ক সাপোর্ট আছে (+Boost)');
    }
    if (degreeIndex === 0) {
      reasons.push(`${prefs.degree} ডিগ্রির জন্য টপ-রিকমেন্ডেড`);
    } else if (degreeIndex > 0) {
      reasons.push(`${prefs.degree} ব্যাকগ্রাউন্ডের সাথে সামঞ্জস্যপূর্ণ`);
    }

    topMatches
      .sort((a, b) => b.contribution - a.contribution)
      .slice(0, 2)
      .forEach((m) => {
        const labelMap: Record<InterestKey, string> = {
          coding: 'কোডিংয়ে আগ্রহ',
          algorithms: 'অ্যালগরিদম ও লজিকে আগ্রহ',
          math: 'ম্যাথ ও স্ট্যাটিসটিক্সে আগ্রহ',
          security: 'সাইবার সিকিউরিটিতে আগ্রহ',
          testing: 'টেস্টিং ও QA-তে আগ্রহ',
          networking: 'নেটওয়ার্কিং ও ক্লাউডে আগ্রহ',
          hardware: 'হার্ডওয়্যার ও রোবোটিক্সে আগ্রহ',
          management: 'ম্যানেজমেন্ট ও প্রোডাক্টে আগ্রহ',
          design: 'UI/UX ডিজাইনে আগ্রহ',
        };
        reasons.push(`তোমার ${labelMap[m.key]} ম্যাচ করেছে`);
      });

    if (prefs.priority === 'govt' && major.govtVsPrivate.type === 'Strong Govt + Private') {
      reasons.push('সরকারি ও ব্যাংক আইটি জবের ভালো সুযোগ আছে');
    } else if (prefs.priority === 'salary' && major.metrics.salaryScore >= 9) {
      reasons.push('সর্বোচ্চ স্যালারি পটেনশিয়াল');
    }

    return {
      major,
      score: finalScore,
      reasons,
      hasNetworkBoost,
    };
  });

  return scored.sort((a, b) => b.score - a.score);
}
