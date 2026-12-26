export type DegreeType = 'SWE' | 'CSE' | 'CIS' | 'ITM';

export type InterestKey =
  | 'math'
  | 'algorithms'
  | 'coding'
  | 'security'
  | 'testing'
  | 'networking'
  | 'hardware'
  | 'management'
  | 'design';

export interface LearningSource {
  name: string;
  type: 'YouTube' | 'Course' | 'Docs' | 'Practice' | 'Book';
  url: string;
  free: boolean;
}

export interface JobRole {
  title: string;
  level: string;
  keySkills: string[];
  entryTip: string;
}

export interface MajorData {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  emoji: string;
  gradient: string;
  suitableDegrees: DegreeType[];
  interestWeights: Record<InterestKey, number>;
  metrics: {
    salaryScore: number;       // 1-10
    versatilityScore: number;  // 1-10
    jobSecurityScore: number;  // 1-10
    codingIntensity: number;   // 1-10
    mathIntensity: number;     // 1-10
    demand5to10Yr: number;     // 1-10
  };
  demandForecast: {
    label: 'Explosive Growth' | 'High Growth' | 'Steady & Strong' | 'Niche & Specialized';
    summary: string;
    yearlyTrend: { year: string; index: number }[];
  };
  salary: {
    bangladesh: { entry: string; mid: string; senior: string };
    worldwide: { entry: string; mid: string; senior: string };
  };
  govtVsPrivate: {
    type: 'Strong Govt + Private' | 'Both Govt & Private' | 'Mostly Private / Global';
    govtOpportunities: string;
    privateOpportunities: string;
  };
  marketReality: string;
  jobRoles: JobRole[];
  coursesToTake: string[];
  tools: string[];
  learningSources: LearningSource[];
}

export const DEGREE_OPTIONS: { id: DegreeType; label: string; full: string }[] = [
  { id: 'SWE', label: 'SWE', full: 'Software Engineering' },
  { id: 'CSE', label: 'CSE / CS', full: 'Computer Science & Engineering' },
  { id: 'CIS', label: 'CIS', full: 'Computer Information Systems' },
  { id: 'ITM', label: 'ITM', full: 'Information Technology Management' },
];

export const INTEREST_OPTIONS: {
  key: InterestKey;
  label: string;
  emoji: string;
  hint: string;
}[] = [
  { key: 'coding', label: 'Coding & Building Apps', emoji: '💻', hint: 'কোড লিখে প্রোডাক্ট বানাতে ভালো লাগে' },
  { key: 'algorithms', label: 'Algorithms & Problem Solving', emoji: '🧩', hint: 'লজিক, DSA ও প্রবলেম সলভিং ভালো লাগে' },
  { key: 'math', label: 'Math & Statistics', emoji: '📐', hint: 'ক্যালকুলাস, লিনিয়ার অ্যালজেব্রা ও প্রোবাবিলিটি ভালো লাগে' },
  { key: 'security', label: 'Cyber Security & Ethical Hacking', emoji: '🛡️', hint: 'সিস্টেম ব্রেক করা ও সিকিউর করায় আগ্রহ' },
  { key: 'testing', label: 'Testing, QA & Bug Hunting', emoji: '🔍', hint: 'ভুল ধরা, কোয়ালিটি ও অটোমেশন টেস্ট ভালো লাগে' },
  { key: 'networking', label: 'Networking & Cloud Infra', emoji: '🌐', hint: 'সার্ভার, ক্লাউড, রাউটিং ও সিস্টেম আর্কিটেকচার' },
  { key: 'hardware', label: 'Hardware, Robotics & IoT', emoji: '🤖', hint: 'সার্কিট, সেন্সর, রোবট ও এমবেডেড সিস্টেম' },
  { key: 'management', label: 'Management, Business & Product', emoji: '📊', hint: 'টিম লিডিং, বিজনেস অ্যানালাইসিস ও প্রোডাক্ট প্ল্যানিং' },
  { key: 'design', label: 'UI/UX Design & Visuals', emoji: '🎨', hint: 'ডিজাইন, ইউজার এক্সপেরিয়েন্স ও ক্রিয়েটিভ কাজ' },
];

export const MAJORS: MajorData[] = [
  {
    id: 'software-dev',
    name: 'Software Development (Full-Stack / Backend / Mobile)',
    shortName: 'Software Dev',
    tagline: 'সবচেয়ে ভার্সেটাইল ও এভারগ্রিন টেক ক্যারিয়ার।',
    emoji: '🚀',
    gradient: 'from-violet-500 to-fuchsia-500',
    suitableDegrees: ['SWE', 'CSE', 'CIS', 'ITM'],
    interestWeights: {
      coding: 10, algorithms: 8, math: 4, security: 4, testing: 5,
      networking: 5, hardware: 1, management: 4, design: 6,
    },
    metrics: {
      salaryScore: 9, versatilityScore: 10, jobSecurityScore: 8,
      codingIntensity: 10, mathIntensity: 4, demand5to10Yr: 9,
    },
    demandForecast: {
      label: 'Steady & Strong',
      summary: 'AI কোডিং অ্যাসিস্ট্যান্ট আসায় বেসিক কোডিংয়ের চেয়ে সিস্টেম ডিজাইন, আর্কিটেকচার ও প্রোডাক্ট-মাইন্ডেড ইঞ্জিনিয়ারদের ডিমান্ড আগামী ১০ বছরে আরও বাড়বে।',
      yearlyTrend: [
        { year: '2026', index: 82 }, { year: '2028', index: 86 },
        { year: '2030', index: 89 }, { year: '2032', index: 92 }, { year: '2035', index: 95 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳30k – ৳55k /mo', mid: '৳80k – ৳1.6L /mo', senior: '৳2L – ৳4.5L+ /mo' },
      worldwide: { entry: '$65k – $95k /yr', mid: '$110k – $155k /yr', senior: '$165k – $250k+ /yr' },
    },
    govtVsPrivate: {
      type: 'Strong Govt + Private',
      govtOpportunities: 'বাংলাদেশ ব্যাংক ও সরকারি ব্যাংক (Assistant Programmer / IT Officer), BCS (ICT/Technical), BCC, a2i, ও সরকারি মন্ত্রণালয়ের আইটি সেক্টর।',
      privateOpportunities: 'সফটওয়্যার ফার্ম, ফিনটেক, স্টার্টআপ, রিমোট গ্লোবাল কোম্পানি ও ফ্রিল্যান্সিং—সব জায়গায় সবচেয়ে বেশি ভ্যাকেন্সি।',
    },
    marketReality: 'এন্ট্রি লেভেলে প্রতিযোগিতা বেশি, তবে ভালো প্রজেক্ট + DSA + System Design জানা থাকলে চাকরি পাওয়া সবচেয়ে সহজ এবং অন্য যেকোনো মেজরে সুইচ করা যায়।',
    jobRoles: [
      { title: 'Backend Engineer', level: 'Entry–Senior', keySkills: ['Node.js/Go/Java/Python', 'SQL/NoSQL', 'REST/GraphQL', 'System Design'], entryTip: '২–৩টি স্কেলেবল API ও অথেনটিকেশন প্রজেক্ট বানাও।' },
      { title: 'Full-Stack Developer', level: 'Entry–Senior', keySkills: ['React/Next.js', 'TypeScript', 'PostgreSQL', 'Docker'], entryTip: 'এন্ড-টু-এন্ড ডিপ্লয়েড SaaS/ওয়েব অ্যাপ পোর্টফোলিওতে রাখো।' },
      { title: 'Mobile App Developer', level: 'Entry–Mid', keySkills: ['Flutter / React Native', 'Kotlin / Swift', 'State Management'], entryTip: 'Play Store-এ অন্তত ১টি লাইভ অ্যাপ পাবলিশ করো।' },
    ],
    coursesToTake: [
      'Data Structures & Algorithms (DSA)',
      'Object-Oriented Programming & Design Patterns',
      'Database Management Systems (SQL & Indexing)',
      'Operating Systems & Computer Networks',
      'Software Engineering & System Design',
    ],
    tools: ['TypeScript', 'React / Next.js', 'Node.js / Spring Boot / Go', 'PostgreSQL', 'Docker', 'Git'],
    learningSources: [
      { name: 'NeetCode (DSA & Interview)', type: 'Practice', url: 'https://neetcode.io/', free: true },
      { name: 'The Odin Project (Full-Stack)', type: 'Course', url: 'https://www.theodinproject.com/', free: true },
      { name: 'ByteByteGo (System Design)', type: 'YouTube', url: 'https://www.youtube.com/@ByteByteGo', free: true },
      { name: 'Full Stack Open (Univ. of Helsinki)', type: 'Course', url: 'https://fullstackopen.com/en/', free: true },
    ],
  },
  {
    id: 'data-science',
    name: 'Data Science & AI / Machine Learning',
    shortName: 'Data Science & AI',
    tagline: 'ম্যাথ, স্ট্যাটিসটিক্স ও AI মডেল দিয়ে ভবিষ্যৎ প্রেডিক্ট করা।',
    emoji: '🧠',
    gradient: 'from-cyan-500 to-blue-600',
    suitableDegrees: ['CSE', 'SWE', 'CIS'],
    interestWeights: {
      coding: 7, algorithms: 9, math: 10, security: 2, testing: 3,
      networking: 2, hardware: 2, management: 4, design: 2,
    },
    metrics: {
      salaryScore: 10, versatilityScore: 7, jobSecurityScore: 8,
      codingIntensity: 7, mathIntensity: 10, demand5to10Yr: 10,
    },
    demandForecast: {
      label: 'Explosive Growth',
      summary: 'Generative AI, LLMops ও অটোমেশনের কারণে আগামী ৫–১০ বছরে AI/ML ইঞ্জিনিয়ারদের চাহিদা ও স্যালারি শীর্ষে থাকবে।',
      yearlyTrend: [
        { year: '2026', index: 85 }, { year: '2028', index: 91 },
        { year: '2030', index: 95 }, { year: '2032', index: 98 }, { year: '2035', index: 100 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳35k – ৳65k /mo', mid: '৳90k – ৳1.8L /mo', senior: '৳2.2L – ৳5L+ /mo' },
      worldwide: { entry: '$80k – $115k /yr', mid: '$130k – $180k /yr', senior: '$190k – $300k+ /yr' },
    },
    govtVsPrivate: {
      type: 'Mostly Private / Global',
      govtOpportunities: 'সীমিত—মূলত গবেষণা প্রতিষ্ঠান, টেলিকম রেগুলেটরি বা বিশ্ববিদ্যালয় রিসার্চ প্রজেক্ট।',
      privateOpportunities: 'ফিনটেক, ই-কমার্স, টেলিকম (GP, Robi, Banglalink), AI স্টার্টআপ এবং রিমোট গ্লোবাল মার্কেটে বিশাল সুযোগ।',
    },
    marketReality: 'বাংলাদেশে ফ্রেশারদের জন্য পিওর ML রোল কম; তাই Data Analyst বা Python Backend দিয়ে শুরু করে AI/ML-এ যাওয়া সবচেয়ে বাস্তবসম্মত।',
    jobRoles: [
      { title: 'ML / AI Engineer', level: 'Mid–Senior', keySkills: ['Python', 'PyTorch', 'LLMs/RAG', 'MLOps'], entryTip: 'End-to-end ডিপ্লয়েড AI অ্যাপ (FastAPI + HuggingFace) দেখাও।' },
      { title: 'Data Scientist', level: 'Entry–Senior', keySkills: ['Statistics', 'Scikit-learn', 'SQL', 'Pandas'], entryTip: 'Kaggle কমপিটিশন ও রিয়েল বিজনেস কেস স্টাডি করো।' },
      { title: 'Data Analyst', level: 'Entry', keySkills: ['SQL', 'Python/Excel', 'Power BI / Tableau'], entryTip: 'পাবলিক ডেটাসেট নিয়ে ইন্টারঅ্যাক্টিভ ড্যাশবোর্ড বানাও।' },
    ],
    coursesToTake: [
      'Linear Algebra & Multivariable Calculus',
      'Probability & Statistics',
      'Machine Learning & Deep Learning',
      'Natural Language Processing (NLP) & LLMs',
      'Database & Big Data Fundamentals',
    ],
    tools: ['Python', 'PyTorch', 'Scikit-learn', 'SQL', 'Pandas', 'LangChain / HuggingFace'],
    learningSources: [
      { name: 'Andrew Ng — Machine Learning Specialization', type: 'Course', url: 'https://www.coursera.org/specializations/machine-learning-introduction', free: true },
      { name: 'StatQuest with Josh Starmer', type: 'YouTube', url: 'https://www.youtube.com/@statquest', free: true },
      { name: 'Kaggle Learn', type: 'Practice', url: 'https://www.kaggle.com/learn', free: true },
      { name: 'fast.ai (Practical Deep Learning)', type: 'Course', url: 'https://course.fast.ai/', free: true },
    ],
  },
  {
    id: 'data-eng',
    name: 'Data Engineering & Big Data Systems',
    shortName: 'Data Engineering',
    tagline: 'ডেটা সায়েন্সের মেরুদণ্ড—বড় ডেটা পাইপলাইন ও ওয়্যারহাউস তৈরি।',
    emoji: '🏗️',
    gradient: 'from-blue-500 to-indigo-600',
    suitableDegrees: ['CSE', 'SWE', 'CIS'],
    interestWeights: {
      coding: 8, algorithms: 7, math: 5, security: 4, testing: 5,
      networking: 6, hardware: 1, management: 4, design: 1,
    },
    metrics: {
      salaryScore: 9, versatilityScore: 8, jobSecurityScore: 9,
      codingIntensity: 8, mathIntensity: 5, demand5to10Yr: 9,
    },
    demandForecast: {
      label: 'High Growth',
      summary: 'AI যত বাড়বে, ক্লিন ডেটা পাইপলাইনের চাহিদা তত বাড়বে। ডেটা সায়েন্টিস্টের চেয়েও ডেটা ইঞ্জিনিয়ারের জব ওপেনিং অনেক বেশি স্থিতিশীল।',
      yearlyTrend: [
        { year: '2026', index: 80 }, { year: '2028', index: 86 },
        { year: '2030', index: 91 }, { year: '2032', index: 94 }, { year: '2035', index: 96 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳35k – ৳60k /mo', mid: '৳90k – ৳1.7L /mo', senior: '৳2L – ৳4L+ /mo' },
      worldwide: { entry: '$75k – $105k /yr', mid: '$125k – $170k /yr', senior: '$175k – $240k+ /yr' },
    },
    govtVsPrivate: {
      type: 'Both Govt & Private',
      govtOpportunities: 'বড় সরকারি ডেটাবেজ প্রজেক্ট (NID, Tax, Banking Data Warehouse)।',
      privateOpportunities: 'টেলিকম, ব্যাংক, ই-কমার্স ও বিদেশি রিমোট কোম্পানিতে হাই-স্যালারি রোল।',
    },
    marketReality: 'ML-এর চেয়ে তুলনামূলক কম হাইপড, তাই ফ্রেশার বা ব্যাকএন্ড ডেভেলপারদের জন্য এখানে ঢোকা ও টিকে থাকা সহজ।',
    jobRoles: [
      { title: 'Data Engineer', level: 'Entry–Senior', keySkills: ['SQL', 'Python', 'Apache Spark', 'Airflow', 'AWS/GCP'], entryTip: 'একটি Automated ETL পাইপলাইন প্রজেক্ট তৈরি করো।' },
      { title: 'Analytics Engineer', level: 'Entry–Mid', keySkills: ['dbt', 'SQL', 'Snowflake/BigQuery'], entryTip: 'Data modeling ও warehouse optimization শেখো।' },
    ],
    coursesToTake: [
      'Advanced Database Systems & SQL',
      'Distributed Systems',
      'Data Warehousing & ETL Architecture',
      'Cloud Computing Fundamentals',
    ],
    tools: ['Python', 'SQL', 'Apache Spark', 'Apache Airflow', 'dbt', 'Kafka', 'Snowflake'],
    learningSources: [
      { name: 'DataTalksClub — Data Engineering Zoomcamp', type: 'Course', url: 'https://github.com/DataTalksClub/data-engineering-zoomcamp', free: true },
      { name: 'Seattle Data Guy', type: 'YouTube', url: 'https://www.youtube.com/@SeattleDataGuy', free: true },
    ],
  },
  {
    id: 'sqa',
    name: 'Quality Assurance / SQA & Testing (SDET)',
    shortName: 'SQA & Testing',
    tagline: 'সফটওয়্যারের বাগ ধরা, কোয়ালিটি নিশ্চিত করা ও টেস্ট অটোমেশন।',
    emoji: '🔍',
    gradient: 'from-emerald-500 to-teal-500',
    suitableDegrees: ['SWE', 'CSE', 'CIS', 'ITM'],
    interestWeights: {
      coding: 6, algorithms: 4, math: 2, security: 5, testing: 10,
      networking: 3, hardware: 1, management: 6, design: 4,
    },
    metrics: {
      salaryScore: 7, versatilityScore: 7, jobSecurityScore: 8,
      codingIntensity: 5, mathIntensity: 2, demand5to10Yr: 7,
    },
    demandForecast: {
      label: 'Steady & Strong',
      summary: 'শুধু ম্যানুয়াল টেস্টিং কমবে, কিন্তু Test Automation (SDET), API & Security Testing-এর ডিমান্ড আগামী ১০ বছরেও ভালো থাকবে।',
      yearlyTrend: [
        { year: '2026', index: 72 }, { year: '2028', index: 75 },
        { year: '2030', index: 78 }, { year: '2032', index: 80 }, { year: '2035', index: 82 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳25k – ৳45k /mo', mid: '৳65k – ৳1.3L /mo', senior: '৳1.5L – ৳3L /mo' },
      worldwide: { entry: '$55k – $80k /yr', mid: '$90k – $125k /yr', senior: '$130k – $175k /yr' },
    },
    govtVsPrivate: {
      type: 'Both Govt & Private',
      govtOpportunities: 'বড় সরকারি সফটওয়্যার প্রজেক্ট ও ব্যাংকিং সিস্টেম ভ্যালিডেশন।',
      privateOpportunities: 'বাংলাদেশের প্রায় সব মাঝারি ও বড় সফটওয়্যার কোম্পানিতে SQA টিম থাকে—ফ্রেশারদের জন্য দ্রুত জব পাওয়ার অন্যতম সেরা পথ।',
    },
    marketReality: 'সফটওয়্যার ডেভেলপমেন্টের তুলনায় এন্ট্রি ব্যারিয়ার একটু কম, তবে বড় স্যালারি ও গ্রোথের জন্য অবশ্যই অটোমেশন (Playwright/Selenium/Cypress) শিখতে হবে।',
    jobRoles: [
      { title: 'SQA Engineer', level: 'Entry–Mid', keySkills: ['Test Cases', 'Jira', 'Postman', 'SQL'], entryTip: 'যেকোনো লাইভ সাইটের Bug Report ও Test Plan ডকুমেন্টেশন করো।' },
      { title: 'SDET (Automation Engineer)', level: 'Mid–Senior', keySkills: ['Playwright / Selenium', 'Java/JS/Python', 'CI/CD', 'Performance Testing (JMeter)'], entryTip: 'GitHub-এ Automated E2E Test Suite রিপোজিটরি রাখো।' },
    ],
    coursesToTake: [
      'Software Testing & Quality Assurance',
      'Software Engineering & SDLC / Agile',
      'Database Fundamentals (SQL)',
      'Web Technologies & APIs',
    ],
    tools: ['Playwright', 'Selenium', 'Cypress', 'Postman', 'JMeter', 'Jira'],
    learningSources: [
      { name: 'Test Automation University (Applitools)', type: 'Course', url: 'https://testautomationu.applitools.com/', free: true },
      { name: 'Playwright Official Docs', type: 'Docs', url: 'https://playwright.dev/', free: true },
      { name: 'Guru99 Software Testing', type: 'Docs', url: 'https://www.guru99.com/software-testing.html', free: true },
    ],
  },
  {
    id: 'cyber-security',
    name: 'Cyber Security (SOC, Pentesting, AppSec)',
    shortName: 'Cyber Security',
    tagline: 'হ্যাকারদের হাত থেকে সিস্টেম, নেটওয়ার্ক ও ডেটা রক্ষা করা।',
    emoji: '🛡️',
    gradient: 'from-rose-500 to-red-600',
    suitableDegrees: ['CSE', 'SWE', 'CIS'],
    interestWeights: {
      coding: 6, algorithms: 5, math: 4, security: 10, testing: 7,
      networking: 9, hardware: 3, management: 4, design: 1,
    },
    metrics: {
      salaryScore: 9, versatilityScore: 7, jobSecurityScore: 10,
      codingIntensity: 5, mathIntensity: 4, demand5to10Yr: 10,
    },
    demandForecast: {
      label: 'Explosive Growth',
      summary: 'AI-চালিত সাইবার অ্যাটাক বাড়ায় ব্যাংক, টেলিকম, ক্লাউড ও কর্পোরেট সেক্টরে Cyber Security-র জব সিকিউরিটি ও ডিমান্ড সর্বোচ্চ।',
      yearlyTrend: [
        { year: '2026', index: 84 }, { year: '2028', index: 90 },
        { year: '2030', index: 94 }, { year: '2032', index: 97 }, { year: '2035', index: 99 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳30k – ৳55k /mo', mid: '৳85k – ৳1.7L /mo', senior: '৳2L – ৳4.5L+ /mo' },
      worldwide: { entry: '$75k – $105k /yr', mid: '$120k – $165k /yr', senior: '$170k – $250k+ /yr' },
    },
    govtVsPrivate: {
      type: 'Strong Govt + Private',
      govtOpportunities: 'BGD e-GOV CIRT, বাংলাদেশ ব্যাংক ও সরকারি/প্রতিরক্ষা সংস্থার সাইবার ইউনিট, টেলিকম রেগুলেটর।',
      privateOpportunities: 'ব্যাংক, ফিনটেক (bKash, Nagad), মাল্টিন্যাশনাল কোম্পানি ও গ্লোবাল Bug Bounty।',
    },
    marketReality: 'একদম ফ্রেশারদের জন্য সরাসরি Pentester রোল কম; তাই Networking + Linux ভালোভাবে শিখে SOC Analyst দিয়ে শুরু করা সবচেয়ে বুদ্ধিমানের কাজ।',
    jobRoles: [
      { title: 'SOC Analyst (L1/L2)', level: 'Entry–Mid', keySkills: ['SIEM', 'Networking', 'Linux', 'Incident Response'], entryTip: 'TryHackMe / LetsDefend SOC পাথ শেষ করো।' },
      { title: 'Penetration Tester / AppSec', level: 'Mid–Senior', keySkills: ['OWASP Top 10', 'Burp Suite', 'Python/Bash', 'Web/API Security'], entryTip: 'PortSwigger Web Security Academy সলভ করো।' },
    ],
    coursesToTake: [
      'Computer Networks & TCP/IP',
      'Operating Systems & Linux Internals',
      'Cryptography & Network Security',
      'Web Application Security (OWASP)',
      'Ethical Hacking & Digital Forensics',
    ],
    tools: ['Wireshark', 'Burp Suite', 'Nmap', 'Metasploit', 'Splunk / Wazuh', 'Kali Linux'],
    learningSources: [
      { name: 'TryHackMe (Hands-on Labs)', type: 'Practice', url: 'https://tryhackme.com/', free: true },
      { name: 'PortSwigger Web Security Academy', type: 'Course', url: 'https://portswigger.net/web-security', free: true },
      { name: 'Hack The Box', type: 'Practice', url: 'https://www.hackthebox.com/', free: true },
      { name: 'NetworkChuck / John Hammond', type: 'YouTube', url: 'https://www.youtube.com/@_JohnHammond', free: true },
    ],
  },
  {
    id: 'networking',
    name: 'Networking & IT Infrastructure',
    shortName: 'Networking',
    tagline: 'ইন্টারনেট, ডেটা সেন্টার, রাউটিং ও এন্টারপ্রাইজ নেটওয়ার্ক পরিচালনা।',
    emoji: '🌐',
    gradient: 'from-sky-500 to-cyan-600',
    suitableDegrees: ['CSE', 'CIS', 'ITM', 'SWE'],
    interestWeights: {
      coding: 3, algorithms: 3, math: 3, security: 7, testing: 3,
      networking: 10, hardware: 6, management: 5, design: 1,
    },
    metrics: {
      salaryScore: 7, versatilityScore: 6, jobSecurityScore: 9,
      codingIntensity: 3, mathIntensity: 3, demand5to10Yr: 7,
    },
    demandForecast: {
      label: 'Steady & Strong',
      summary: 'ট্রেডিশনাল নেটওয়ার্কিংয়ের সাথে Cloud Networking ও Network Automation (Python/Ansible) যুক্ত করলে ডিমান্ড খুব স্থিতিশীল থাকে।',
      yearlyTrend: [
        { year: '2026', index: 70 }, { year: '2028', index: 73 },
        { year: '2030', index: 76 }, { year: '2032', index: 78 }, { year: '2035', index: 80 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳22k – ৳40k /mo', mid: '৳60k – ৳1.2L /mo', senior: '৳1.4L – ৳2.8L /mo' },
      worldwide: { entry: '$55k – $78k /yr', mid: '$85k – $120k /yr', senior: '$125k – $165k /yr' },
    },
    govtVsPrivate: {
      type: 'Strong Govt + Private',
      govtOpportunities: 'BTCL, বাংলাদেশ ব্যাংক, সরকারি বিশ্ববিদ্যালয় ও সব সরকারি অফিসের Network/System Admin পদ।',
      privateOpportunities: 'ISP, টেলিকম অপারেটর, ব্যাংক, গার্মেন্টস/কর্পোরেট গ্রুপ ও ডেটা সেন্টার।',
    },
    marketReality: 'যাদের ভারী কোডিং ভালো লাগে না তাদের জন্য দারুণ ফিল্ড; তবে CCNA/MikroTik-এর পাশাপাশি Linux ও Cloud শিখলে স্যালারি দ্রুত বাড়ে।',
    jobRoles: [
      { title: 'Network Engineer / NOC', level: 'Entry–Mid', keySkills: ['CCNA', 'Routing & Switching', 'MikroTik', 'BGP/OSPF'], entryTip: 'Cisco Packet Tracer বা GNS3-এ ল্যাব প্র্যাকটিস করো।' },
      { title: 'System Administrator', level: 'Entry–Senior', keySkills: ['Linux Server', 'Windows Active Directory', 'Virtualization'], entryTip: 'নিজের পিসিতে VM দিয়ে Linux সার্ভার সেটআপ শেখো।' },
    ],
    coursesToTake: [
      'Computer Networks & Routing Protocols',
      'Linux System Administration',
      'Network Security & Firewalls',
      'Cloud Infrastructure Basics',
    ],
    tools: ['Cisco IOS', 'MikroTik', 'Wireshark', 'Linux', 'VMware / Proxmox', 'Ansible'],
    learningSources: [
      { name: 'Jeremy’s IT Lab (Free CCNA)', type: 'YouTube', url: 'https://www.youtube.com/@JeremysITLab', free: true },
      { name: 'Cisco Networking Academy', type: 'Course', url: 'https://www.netacad.com/', free: true },
    ],
  },
  {
    id: 'cloud-devops',
    name: 'Cloud Computing, DevOps & SRE',
    shortName: 'Cloud & DevOps',
    tagline: 'কোড থেকে ক্লাউড প্রোডাকশন—অটোমেশন, স্কেলিং ও রিলায়েবিলিটি।',
    emoji: '☁️',
    gradient: 'from-indigo-500 to-purple-600',
    suitableDegrees: ['CSE', 'SWE', 'CIS'],
    interestWeights: {
      coding: 7, algorithms: 5, math: 3, security: 7, testing: 6,
      networking: 9, hardware: 2, management: 5, design: 1,
    },
    metrics: {
      salaryScore: 10, versatilityScore: 9, jobSecurityScore: 9,
      codingIntensity: 6, mathIntensity: 3, demand5to10Yr: 10,
    },
    demandForecast: {
      label: 'Explosive Growth',
      summary: 'সব কোম্পানি ক্লাউড ও মাইক্রোসার্ভিসে যাওয়ায় DevOps ও Platform Engineering-এর ডিমান্ড ও স্যালারি শীর্ষ পর্যায়ে থাকবে।',
      yearlyTrend: [
        { year: '2026', index: 84 }, { year: '2028', index: 89 },
        { year: '2030', index: 93 }, { year: '2032', index: 96 }, { year: '2035', index: 98 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳35k – ৳65k /mo', mid: '৳95k – ৳1.9L /mo', senior: '৳2.2L – ৳4.8L+ /mo' },
      worldwide: { entry: '$80k – $110k /yr', mid: '$130k – $175k /yr', senior: '$180k – $260k+ /yr' },
    },
    govtVsPrivate: {
      type: 'Mostly Private / Global',
      govtOpportunities: 'National Data Center (BCC) ও আধুনিক ক্লাউড-ভিত্তিক সরকারি প্রকল্প।',
      privateOpportunities: 'সফটওয়্যার ফার্ম, ফিনটেক, ই-কমার্স ও রিমোট গ্লোবাল কোম্পানিতে প্রচুর হাই-পেইং রোল।',
    },
    marketReality: 'একদম ফ্রেশার হিসেবে DevOps পাওয়া একটু কঠিন; সাধারণত Backend বা System Admin থেকে অভিজ্ঞতা নিয়ে DevOps-এ যাওয়া সহজ।',
    jobRoles: [
      { title: 'DevOps / Cloud Engineer', level: 'Mid–Senior', keySkills: ['AWS/GCP/Azure', 'Docker & Kubernetes', 'Terraform', 'CI/CD'], entryTip: 'একটি অ্যাপ GitHub Actions + Docker + AWS-এ অটো-ডিপ্লয় করে দেখাও।' },
      { title: 'Site Reliability Engineer (SRE)', level: 'Mid–Senior', keySkills: ['Monitoring (Prometheus/Grafana)', 'Linux', 'Go/Python'], entryTip: 'Logging ও Alerting সেটআপ শিখে প্রজেক্টে যোগ করো।' },
    ],
    coursesToTake: [
      'Operating Systems & Linux',
      'Computer Networks & Security',
      'Cloud Architecture (AWS / GCP)',
      'Containerization & CI/CD Pipelines',
    ],
    tools: ['Docker', 'Kubernetes', 'Terraform', 'AWS / Azure', 'GitHub Actions', 'Prometheus'],
    learningSources: [
      { name: 'TechWorld with Nana', type: 'YouTube', url: 'https://www.youtube.com/@TechWorldwithNana', free: true },
      { name: 'KodeKloud (DevOps Labs)', type: 'Course', url: 'https://kodekloud.com/', free: false },
      { name: 'Roadmap.sh — DevOps', type: 'Docs', url: 'https://roadmap.sh/devops', free: true },
    ],
  },
  {
    id: 'robotics-iot',
    name: 'Robotics, IoT & Embedded Systems',
    shortName: 'Robotics & IoT',
    tagline: 'সফটওয়্যার আর হার্ডওয়্যারের মেলবন্ধন—রোবট, ড্রোন ও স্মার্ট ডিভাইস।',
    emoji: '🤖',
    gradient: 'from-amber-500 to-orange-600',
    suitableDegrees: ['CSE', 'SWE'],
    interestWeights: {
      coding: 7, algorithms: 7, math: 8, security: 3, testing: 4,
      networking: 5, hardware: 10, management: 2, design: 3,
    },
    metrics: {
      salaryScore: 8, versatilityScore: 6, jobSecurityScore: 8,
      codingIntensity: 7, mathIntensity: 8, demand5to10Yr: 9,
    },
    demandForecast: {
      label: 'High Growth',
      summary: 'অটোমেশন, স্মার্ট ম্যানুফ্যাকচারিং, ড্রোন ও অটোনোমাস সিস্টেমের কারণে গ্লোবালি Robotics & Embedded AI-এর ডিমান্ড দ্রুত বাড়ছে।',
      yearlyTrend: [
        { year: '2026', index: 72 }, { year: '2028', index: 79 },
        { year: '2030', index: 85 }, { year: '2032', index: 90 }, { year: '2035', index: 94 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳25k – ৳45k /mo', mid: '৳65k – ৳1.3L /mo', senior: '৳1.5L – ৳3L /mo' },
      worldwide: { entry: '$75k – $105k /yr', mid: '$115k – $160k /yr', senior: '$165k – $230k+ /yr' },
    },
    govtVsPrivate: {
      type: 'Both Govt & Private',
      govtOpportunities: 'ডিফেন্স/রিসার্চ ল্যাব, এগ্রি-টেক ও সরকারি R&D প্রজেক্ট।',
      privateOpportunities: 'বাংলাদেশে ওয়ালটন/IoT স্টার্টআপ/অটোমেশন ফার্ম, আর বিদেশে (জার্মানি, জাপান, USA) উচ্চশিক্ষা ও জবের বিশাল সুযোগ।',
    },
    marketReality: 'বাংলাদেশে লোকাল জব মার্কেট এখনো ছোট, তবে বিদেশে মাস্টার্স/পিএইচডি বা গ্লোবাল হার্ডওয়্যার কোম্পানিতে যাওয়ার জন্য এটি অন্যতম সেরা ট্র্যাক।',
    jobRoles: [
      { title: 'Embedded Software Engineer', level: 'Entry–Senior', keySkills: ['C / C++', 'RTOS', 'ARM / ESP32 / STM32', 'SPI/I2C/UART'], entryTip: 'Arduino/ESP32 দিয়ে সেন্সর + MQTT IoT প্রজেক্ট বানাও।' },
      { title: 'Robotics Engineer (ROS)', level: 'Mid–Senior', keySkills: ['ROS2', 'C++/Python', 'Computer Vision', 'Control Systems'], entryTip: 'Gazebo সিমুলেটরে রোবট নেভিগেশন প্রজেক্ট করো।' },
    ],
    coursesToTake: [
      'Microprocessors & Microcontrollers',
      'Embedded C / C++ & Real-Time OS',
      'Control Systems & Signal Processing',
      'Robotics Kinematics & ROS2',
      'Computer Vision',
    ],
    tools: ['C / C++', 'ROS2', 'ESP32 / STM32', 'Arduino', 'OpenCV', 'Gazebo'],
    learningSources: [
      { name: 'Phil’s Lab (Embedded & PCB)', type: 'YouTube', url: 'https://www.youtube.com/@PhilsLab', free: true },
      { name: 'ROS2 Official Tutorials', type: 'Docs', url: 'https://docs.ros.org/', free: true },
      { name: 'Articulated Robotics', type: 'YouTube', url: 'https://www.youtube.com/@ArticulatedRobotics', free: true },
    ],
  },
  {
    id: 'game-dev',
    name: 'Game Development, Graphics & AR/VR',
    shortName: 'Game Dev & AR/VR',
    tagline: 'গেম ইঞ্জিন, ৩ডি গ্রাফিক্স ও ইন্টারঅ্যাক্টিভ ভার্চুয়াল ওয়ার্ল্ড তৈরি।',
    emoji: '🎮',
    gradient: 'from-pink-500 to-rose-600',
    suitableDegrees: ['CSE', 'SWE'],
    interestWeights: {
      coding: 8, algorithms: 7, math: 8, security: 1, testing: 4,
      networking: 3, hardware: 2, management: 3, design: 8,
    },
    metrics: {
      salaryScore: 7, versatilityScore: 6, jobSecurityScore: 6,
      codingIntensity: 9, mathIntensity: 8, demand5to10Yr: 8,
    },
    demandForecast: {
      label: 'Niche & Specialized',
      summary: 'মোবাইল গেমিং, Spatial Computing (AR/VR) ও Simulation-এর কারণে গ্লোবাল মার্কেটে দক্ষ ইঞ্জিনিয়ারদের চাহিদা ভালো।',
      yearlyTrend: [
        { year: '2026', index: 68 }, { year: '2028', index: 73 },
        { year: '2030', index: 78 }, { year: '2032', index: 82 }, { year: '2035', index: 85 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳25k – ৳45k /mo', mid: '৳65k – ৳1.3L /mo', senior: '৳1.5L – ৳2.8L /mo' },
      worldwide: { entry: '$60k – $88k /yr', mid: '$95k – $140k /yr', senior: '$145k – $210k /yr' },
    },
    govtVsPrivate: {
      type: 'Mostly Private / Global',
      govtOpportunities: 'খুবই কম (কেবল কিছু এডু-টেক বা সিমুলেশন প্রজেক্ট)।',
      privateOpportunities: 'দেশের গেম স্টুডিও (Riseup Labs, Ulka, Brain Station 23 ইত্যাদি) এবং রিমোট/ইন্ডি গেম ডেভেলপমেন্ট।',
    },
    marketReality: 'প্যাশন থাকলে দারুণ ফিল্ড; তবে বাংলাদেশে স্টুডিও সংখ্যা সীমিত হওয়ায় Unity/Unreal-এর পাশাপাশি সাধারণ C#/C++ স্ট্রং রাখা নিরাপদ।',
    jobRoles: [
      { title: 'Unity / Unreal Game Developer', level: 'Entry–Senior', keySkills: ['C# (Unity) / C++ (Unreal)', '3D Math', 'Physics'], entryTip: 'Itch.io বা Play Store-এ ২–৩টি কমপ্লিট গেম পাবলিশ করো।' },
      { title: 'AR/VR / Simulation Engineer', level: 'Mid–Senior', keySkills: ['Unity XR', 'Shaders', 'WebGL / Three.js'], entryTip: 'ইন্টারেক্টিভ ৩ডি ওয়েব বা XR ডেমো দেখাও।' },
    ],
    coursesToTake: [
      'Computer Graphics & Linear Algebra',
      'Object-Oriented Programming (C# / C++)',
      'Game Physics & AI Pathfinding',
      'Shader Programming',
    ],
    tools: ['Unity', 'Unreal Engine', 'C#', 'C++', 'Blender', 'Three.js'],
    learningSources: [
      { name: 'Unity Learn', type: 'Course', url: 'https://learn.unity.com/', free: true },
      { name: 'Brackeys / Code Monkey', type: 'YouTube', url: 'https://www.youtube.com/@CodeMonkeyUnity', free: true },
    ],
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design & Human-Computer Interaction (HCI)',
    shortName: 'UI/UX & HCI',
    tagline: 'মানুষ কীভাবে টেকনোলজি ব্যবহার করবে তা সুন্দর ও সহজভাবে ডিজাইন করা।',
    emoji: '🎨',
    gradient: 'from-fuchsia-500 to-pink-500',
    suitableDegrees: ['SWE', 'CIS', 'ITM', 'CSE'],
    interestWeights: {
      coding: 3, algorithms: 1, math: 1, security: 1, testing: 5,
      networking: 1, hardware: 1, management: 6, design: 10,
    },
    metrics: {
      salaryScore: 7, versatilityScore: 8, jobSecurityScore: 7,
      codingIntensity: 2, mathIntensity: 1, demand5to10Yr: 8,
    },
    demandForecast: {
      label: 'Steady & Strong',
      summary: 'AI প্রোটোটাইপ বানাতে পারলেও হিউম্যান এমপ্যাথি, প্রোডাক্ট থিংকিং ও UX রিসার্চের গুরুত্ব আগামী ১০ বছরেও অটুট থাকবে।',
      yearlyTrend: [
        { year: '2026', index: 74 }, { year: '2028', index: 78 },
        { year: '2030', index: 81 }, { year: '2032', index: 84 }, { year: '2035', index: 86 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳25k – ৳45k /mo', mid: '৳65k – ৳1.4L /mo', senior: '৳1.6L – ৳3.2L /mo' },
      worldwide: { entry: '$60k – $85k /yr', mid: '$95k – $135k /yr', senior: '$140k – $200k /yr' },
    },
    govtVsPrivate: {
      type: 'Mostly Private / Global',
      govtOpportunities: 'সীমিত (a2i বা ডিজিটাল সার্ভিস ডিজাইন প্রজেক্ট)।',
      privateOpportunities: 'সফটওয়্যার কোম্পানি, এজেন্সি, ফিনটেক এবং রিমোট/ফ্রিল্যান্স মার্কেটে বিশাল চাহিদা।',
    },
    marketReality: 'কেবল সুন্দর UI বানানো যথেষ্ট নয়; UX Research, Design Systems এবং বেসিক HTML/CSS/React বুঝতে পারলে মার্কেটে অনেক এগিয়ে থাকা যায়।',
    jobRoles: [
      { title: 'Product Designer (UI/UX)', level: 'Entry–Senior', keySkills: ['Figma', 'User Research', 'Wireframing', 'Design Systems'], entryTip: 'Behance/Dribbble-এ প্রবলেম-সলভিং কেস স্টাডি দাও।' },
      { title: 'Design Engineer', level: 'Mid–Senior', keySkills: ['Figma', 'React', 'Tailwind', 'Framer Motion'], entryTip: 'ডিজাইন + ফ্রন্টএন্ড কোডিং কম্বো দেখাও।' },
    ],
    coursesToTake: [
      'Human-Computer Interaction (HCI)',
      'Design Thinking & User Research',
      'Visual Design & Typography',
      'Frontend Basics (HTML/CSS)',
    ],
    tools: ['Figma', 'Framer', 'Adobe XD', 'Maze', 'Storybook'],
    learningSources: [
      { name: 'Google UX Design Certificate (Audit Free)', type: 'Course', url: 'https://www.coursera.org/professional-certificates/google-ux-design', free: true },
      { name: 'Figma Official YouTube', type: 'YouTube', url: 'https://www.youtube.com/@Figma', free: true },
      { name: 'Laws of UX', type: 'Docs', url: 'https://lawsofux.com/', free: true },
    ],
  },
  {
    id: 'it-management',
    name: 'IT Management, Product & Business Analysis',
    shortName: 'IT & Product Mgmt',
    tagline: 'টেকনোলজি ও বিজনেসের সেতুবন্ধন—প্রোডাক্ট, টিম ও সিস্টেম পরিচালনা।',
    emoji: '📋',
    gradient: 'from-teal-500 to-emerald-600',
    suitableDegrees: ['ITM', 'CIS', 'SWE', 'CSE'],
    interestWeights: {
      coding: 3, algorithms: 2, math: 3, security: 3, testing: 5,
      networking: 3, hardware: 1, management: 10, design: 6,
    },
    metrics: {
      salaryScore: 8, versatilityScore: 9, jobSecurityScore: 8,
      codingIntensity: 2, mathIntensity: 3, demand5to10Yr: 9,
    },
    demandForecast: {
      label: 'High Growth',
      summary: 'AI কোড জেনারেট করতে পারলেও ক্লায়েন্টের চাহিদা বোঝা, প্রোডাক্ট রোডম্যাপ ও টিম ম্যানেজমেন্টের জন্য Product/BA রোলের চাহিদা বাড়ছে।',
      yearlyTrend: [
        { year: '2026', index: 76 }, { year: '2028', index: 81 },
        { year: '2030', index: 85 }, { year: '2032', index: 88 }, { year: '2035', index: 91 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳30k – ৳55k /mo', mid: '৳80k – ৳1.6L /mo', senior: '৳1.8L – ৳4L+ /mo' },
      worldwide: { entry: '$65k – $95k /yr', mid: '$110k – $155k /yr', senior: '$160k – $240k+ /yr' },
    },
    govtVsPrivate: {
      type: 'Strong Govt + Private',
      govtOpportunities: 'ব্যাংক IT ম্যানেজমেন্ট, BCS (Admin/General + Tech প্রজেক্ট কোঅর্ডিনেশন), সরকারি প্রজেক্ট ম্যানেজমেন্ট।',
      privateOpportunities: 'সফটওয়্যার ফার্ম, টেলিকম, কর্পোরেট IT, ও টেক স্টার্টআপে Product Manager / Business Analyst / Scrum Master।',
    },
    marketReality: 'CIS ও ITM স্টুডেন্টদের জন্য সবচেয়ে ন্যাচারাল ফিট। ফ্রেশার হিসেবে Business Analyst বা Junior PM হিসেবে ঢুকে দ্রুত লিডারশিপে যাওয়া যায়।',
    jobRoles: [
      { title: 'Business Analyst (IT)', level: 'Entry–Mid', keySkills: ['BRD/SRS Writing', 'SQL', 'Process Modeling', 'Stakeholder Comm.'], entryTip: 'যেকোনো অ্যাপের সম্পূর্ণ SRS ও User Flow ডকুমেন্ট বানাও।' },
      { title: 'Product Manager / Scrum Master', level: 'Mid–Senior', keySkills: ['Agile/Scrum', 'Product Strategy', 'Analytics', 'Jira'], entryTip: 'ইউনিভার্সিটি প্রজেক্ট বা ক্লাবে লিড রোল নিয়ে কেস স্টাডি তৈরি করো।' },
    ],
    coursesToTake: [
      'Management Information Systems (MIS)',
      'Software Project Management & Agile',
      'Systems Analysis & Design',
      'Business Intelligence & SQL',
    ],
    tools: ['Jira', 'Notion', 'Linear', 'Figma', 'SQL', 'Excel / Power BI'],
    learningSources: [
      { name: 'Product School', type: 'YouTube', url: 'https://www.youtube.com/@ProductSchool', free: true },
      { name: 'Atlassian Agile Coach', type: 'Docs', url: 'https://www.atlassian.com/agile', free: true },
    ],
  },
  {
    id: 'bi-erp',
    name: 'Business Intelligence (BI) & Enterprise Systems / ERP',
    shortName: 'BI & ERP',
    tagline: 'কর্পোরেট ডেটা অ্যানালিটিক্স ও এন্টারপ্রাইজ সফটওয়্যার (SAP/Odoo/CRM)।',
    emoji: '📈',
    gradient: 'from-lime-500 to-emerald-600',
    suitableDegrees: ['CIS', 'ITM', 'CSE', 'SWE'],
    interestWeights: {
      coding: 4, algorithms: 3, math: 6, security: 3, testing: 4,
      networking: 2, hardware: 1, management: 9, design: 4,
    },
    metrics: {
      salaryScore: 8, versatilityScore: 7, jobSecurityScore: 9,
      codingIntensity: 4, mathIntensity: 5, demand5to10Yr: 8,
    },
    demandForecast: {
      label: 'Steady & Strong',
      summary: 'বড় কর্পোরেট, ব্যাংক ও ম্যানুফ্যাকচারিং সেক্টরে ERP ও BI ড্যাশবোর্ডের চাহিদা অত্যন্ত স্থিতিশীল এবং জব সিকিউরিটি খুব ভালো।',
      yearlyTrend: [
        { year: '2026', index: 74 }, { year: '2028', index: 78 },
        { year: '2030', index: 81 }, { year: '2032', index: 83 }, { year: '2035', index: 86 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳30k – ৳50k /mo', mid: '৳75k – ৳1.5L /mo', senior: '৳1.8L – ৳3.8L /mo' },
      worldwide: { entry: '$65k – $90k /yr', mid: '$105k – $145k /yr', senior: '$150k – $210k /yr' },
    },
    govtVsPrivate: {
      type: 'Both Govt & Private',
      govtOpportunities: 'বড় সরকারি কর্পোরেশন, ব্যাংকিং ERP, ও রাজস্ব/অ্যাকাউন্টিং সিস্টেম।',
      privateOpportunities: 'গার্মেন্টস/ম্যানুফ্যাকচারিং গ্রুপ, FMCG, ব্যাংক, ও Odoo/SAP কনসালটিং ফার্ম।',
    },
    marketReality: 'অন্য মেজরের চেয়ে কম আলোচিত হলেও কর্পোরেট সেক্টরে প্রতিযোগিতা তুলনামূলক কম এবং দীর্ঘমেয়াদে খুব নিরাপদ ক্যারিয়ার।',
    jobRoles: [
      { title: 'BI Developer / Analyst', level: 'Entry–Mid', keySkills: ['Power BI / Tableau', 'SQL', 'DAX', 'Data Modeling'], entryTip: 'সেলস বা ফাইন্যান্স ডেটা দিয়ে বিজনেস ড্যাশবোর্ড বানাও।' },
      { title: 'ERP Consultant / Developer (Odoo/SAP)', level: 'Entry–Senior', keySkills: ['Odoo (Python) / SAP ABAP', 'Business Workflows', 'Accounting/Supply Chain'], entryTip: 'Odoo-এর ওপেন সোর্স মডিউল কাস্টমাইজেশন শেখো।' },
    ],
    coursesToTake: [
      'Enterprise Resource Planning (ERP)',
      'Database Management & SQL',
      'Business Analytics & Visualization',
      'Supply Chain & Accounting Basics',
    ],
    tools: ['Power BI', 'Tableau', 'SQL', 'Odoo', 'SAP', 'Excel'],
    learningSources: [
      { name: 'Guy in a Cube (Power BI)', type: 'YouTube', url: 'https://www.youtube.com/@GuyInACube', free: true },
      { name: 'Odoo Official Documentation', type: 'Docs', url: 'https://www.odoo.com/documentation', free: true },
    ],
  },
  {
    id: 'blockchain',
    name: 'Blockchain & Distributed Systems (Web3)',
    shortName: 'Blockchain / Web3',
    tagline: 'ডিসেন্ট্রালাইজড অ্যাপ, স্মার্ট কন্ট্রাক্ট ও ক্রিপ্টোগ্রাফিক সিস্টেম।',
    emoji: '⛓️',
    gradient: 'from-purple-500 to-indigo-600',
    suitableDegrees: ['CSE', 'SWE'],
    interestWeights: {
      coding: 9, algorithms: 8, math: 6, security: 8, testing: 5,
      networking: 6, hardware: 1, management: 2, design: 2,
    },
    metrics: {
      salaryScore: 9, versatilityScore: 5, jobSecurityScore: 5,
      codingIntensity: 9, mathIntensity: 6, demand5to10Yr: 7,
    },
    demandForecast: {
      label: 'Niche & Specialized',
      summary: 'মার্কেট সাইকেলের ওপর নির্ভরশীল হলেও ফিনটেক, রিয়েল-ওয়ার্ল্ড অ্যাসেট টোকেনাইজেশন ও ডিস্ট্রিবিউটেড সিস্টেমে রিমোট স্যালারি অনেক বেশি।',
      yearlyTrend: [
        { year: '2026', index: 62 }, { year: '2028', index: 68 },
        { year: '2030', index: 73 }, { year: '2032', index: 76 }, { year: '2035', index: 80 },
      ],
    },
    salary: {
      bangladesh: { entry: '৳35k – ৳65k /mo', mid: '৳90k – ৳1.8L /mo', senior: '৳2L – ৳4.5L+ /mo' },
      worldwide: { entry: '$80k – $120k /yr', mid: '$130k – $190k /yr', senior: '$190k – $280k+ /yr' },
    },
    govtVsPrivate: {
      type: 'Mostly Private / Global',
      govtOpportunities: 'নেই বললেই চলে।',
      privateOpportunities: 'প্রায় সবই গ্লোবাল রিমোট Web3 স্টার্টআপ ও কিছু ফিনটেক/সিকিউরিটি অডিট ফার্ম।',
    },
    marketReality: 'হাই-রিস্ক হাই-রিওয়ার্ড ফিল্ড। শুধু Web3-এর ওপর নির্ভর না করে সাধারণ Backend (Rust/Go/Node.js) ও Cryptography স্ট্রং রাখা জরুরি।',
    jobRoles: [
      { title: 'Smart Contract Developer', level: 'Entry–Senior', keySkills: ['Solidity / Rust', 'Foundry / Hardhat', 'EVM Security'], entryTip: 'Testnet-এ DeFi বা Voting dApp ডিপ্লয় ও অডিট টেস্ট লেখো।' },
      { title: 'Protocol / Distributed Systems Engineer', level: 'Mid–Senior', keySkills: ['Rust / Go', 'Consensus Algorithms', 'P2P Networking'], entryTip: 'Distributed key-value store বা Raft ইমপ্লিমেন্ট করো।' },
    ],
    coursesToTake: [
      'Distributed Systems',
      'Applied Cryptography',
      'Smart Contract Security',
      'Systems Programming (Rust / Go)',
    ],
    tools: ['Solidity', 'Rust', 'Foundry', 'Ethers.js', 'Go'],
    learningSources: [
      { name: 'Cyfrin Updraft (Smart Contracts)', type: 'Course', url: 'https://updraft.cyfrin.io/', free: true },
      { name: 'Patrick Collins (Web3)', type: 'YouTube', url: 'https://www.youtube.com/@PatrickAlphaC', free: true },
    ],
  },
];
