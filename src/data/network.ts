import { SITE_CONFIG } from '../config/site';

export type NetworkIconName =
  | 'Code2'
  | 'FileText'
  | 'Users'
  | 'BookOpen'
  | 'Briefcase'
  | 'Building2'
  | 'Activity'
  | 'Gauge'
  | 'Truck'
  | 'Share2'
  | 'Video'
  | 'Music'
  | 'PlaySquare'
  | 'Sun'
  | 'Plane'
  | 'CloudSun'
  | 'Sprout'
  | 'TrendingUp'
  | 'Cpu'
  | 'Shirt'
  | 'Home'
  | 'PawPrint'
  | 'Printer'
  | 'Languages'
  | 'Calculator'
  | 'Heart';

export interface NetworkSite {
  id: number;
  name: string;
  url: string;
  category: string;
  description: string;
  icon: NetworkIconName;
  accent: string;
  isCurrent?: boolean;
}

export const RAJTOOLBOX_NETWORK_INFO = {
  heading: 'Explore the RajToolBox Network',
  subtitle: 'One Connected Digital Ecosystem. 26 Specialized Platforms. Endless Possibilities.',
  intro:
    'RajToolBox Network is a growing digital ecosystem of specialized websites designed to make everyday tasks, professional work, learning, creativity, and technology more accessible through useful online tools and resources.',
  parentUrl: SITE_CONFIG.parentNetworkUrl,
} as const;

/**
 * Complete directory of all 26 unique RajToolBox Network platforms.
 * Note: RajSpeedBox keeps https://www.rajspeedbox.online/ while RajYouTubeBox
 * uses its verified deployment URL from SITE_CONFIG (https://rajyoutubebox.online/),
 * ensuring all 26 platforms resolve to unique domains with zero duplicates.
 */
export const RAJTOOLBOX_SITES: NetworkSite[] = [
  {
    id: 1,
    name: 'RajDevBox',
    url: 'https://www.rajdevbox.online/',
    category: 'Developer Tools',
    description: 'Developer Tools & Web Development Resources.',
    icon: 'Code2',
    accent: 'from-[#00C8FF]/25 to-[#2563EB]/20 border-[#00C8FF]/40 text-[#0284C7] dark:text-[#00F5FF]',
  },
  {
    id: 2,
    name: 'RajResumeBox',
    url: 'https://www.rajresumebox.online/',
    category: 'Career & Resumes',
    description: 'Resume Building, CV Creation & Career Tools.',
    icon: 'FileText',
    accent: 'from-[#A020F0]/25 to-[#EC4899]/20 border-[#A020F0]/40 text-[#9333EA] dark:text-[#E879F9]',
  },
  {
    id: 3,
    name: 'RajHRBox',
    url: 'https://www.rajhrbox.online/',
    category: 'Human Resources',
    description: 'Human Resources, HR Calculators & Workplace Tools.',
    icon: 'Users',
    accent: 'from-[#3B82F6]/25 to-[#06B6D4]/20 border-[#3B82F6]/40 text-[#2563EB] dark:text-[#60A5FA]',
  },
  {
    id: 4,
    name: 'RajStudyBox',
    url: 'https://www.rajstudybox.online/',
    category: 'Education',
    description: 'Education, Learning & Study Tools.',
    icon: 'BookOpen',
    accent: 'from-[#10B981]/25 to-[#06B6D4]/20 border-[#10B981]/40 text-[#059669] dark:text-[#34D399]',
  },
  {
    id: 5,
    name: 'RajJobBox',
    url: 'https://www.rajjobbox.online/',
    category: 'Employment',
    description: 'Job Information, Career Resources & Employment Tools.',
    icon: 'Briefcase',
    accent: 'from-[#F59E0B]/25 to-[#EF4444]/20 border-[#F59E0B]/40 text-[#D97706] dark:text-[#FBBF24]',
  },
  {
    id: 6,
    name: 'RajBusinessBox',
    url: 'https://www.rajbusinessbox.online/',
    category: 'Business',
    description: 'Business Management, Planning & Business Tools.',
    icon: 'Building2',
    accent: 'from-[#6366F1]/25 to-[#A020F0]/20 border-[#6366F1]/40 text-[#4F46E5] dark:text-[#A5B4FC]',
  },
  {
    id: 7,
    name: 'RajFitBox',
    url: 'https://www.rajfitbox.online/',
    category: 'Health & Fitness',
    description: 'Fitness, Health & Wellness Tools.',
    icon: 'Activity',
    accent: 'from-[#10B981]/25 to-[#84CC16]/20 border-[#10B981]/40 text-[#059669] dark:text-[#4ADE80]',
  },
  {
    id: 8,
    name: 'RajSpeedBox',
    url: 'https://www.rajspeedbox.online/',
    category: 'Network & Speed',
    description: 'Internet Speed, Performance & Network Tools.',
    icon: 'Gauge',
    accent: 'from-[#00F5FF]/25 to-[#0EA5E9]/20 border-[#00C8FF]/40 text-[#0284C7] dark:text-[#38BDF8]',
  },
  {
    id: 9,
    name: 'RajShippingBox',
    url: 'https://www.rajshippingbox.online/',
    category: 'Logistics',
    description: 'Shipping, Logistics & Delivery Tools.',
    icon: 'Truck',
    accent: 'from-[#F97316]/25 to-[#F59E0B]/20 border-[#F97316]/40 text-[#EA580C] dark:text-[#FB923C]',
  },
  {
    id: 10,
    name: 'RajSocialBox',
    url: 'https://www.rajsocialbox.online/',
    category: 'Social Media',
    description: 'Social Media Tools & Digital Productivity.',
    icon: 'Share2',
    accent: 'from-[#EC4899]/25 to-[#A020F0]/20 border-[#EC4899]/40 text-[#DB2777] dark:text-[#F472B6]',
  },
  {
    id: 11,
    name: 'RajVideoBox',
    url: 'https://www.rajvideobox.online/',
    category: 'Video Utilities',
    description: 'Video Editing, Conversion & Video Utilities.',
    icon: 'Video',
    accent: 'from-[#FF1744]/25 to-[#F97316]/20 border-[#FF1744]/40 text-[#E11D48] dark:text-[#FB7185]',
  },
  {
    id: 12,
    name: 'RajMusicBox',
    url: 'https://www.rajmusicbox.online/',
    category: 'Audio & Music',
    description: 'Audio Editing, Conversion & Music Utilities.',
    icon: 'Music',
    accent: 'from-[#8B5CF6]/25 to-[#EC4899]/20 border-[#8B5CF6]/40 text-[#7C3AED] dark:text-[#C4B5FD]',
  },
  {
    id: 13,
    name: 'RajYouTubeBox',
    url: `${SITE_CONFIG.url.replace(/\/+$/, '')}/`,
    category: 'YouTube Creator Tools',
    description: 'YouTube Creator Tools & Channel Resources.',
    icon: 'PlaySquare',
    accent: 'from-[#FF0033]/30 to-[#FF1744]/20 border-[#FF0033]/65 text-[#FF0033] dark:text-[#FF5E7E]',
    isCurrent: true,
  },
  {
    id: 14,
    name: 'RajSolarBox',
    url: 'https://www.rajsolarbox.online/',
    category: 'Renewable Energy',
    description: 'Solar Energy Calculators & Renewable Energy Tools.',
    icon: 'Sun',
    accent: 'from-[#FFB703]/25 to-[#F97316]/20 border-[#FFB703]/45 text-[#D97706] dark:text-[#FFD166]',
  },
  {
    id: 15,
    name: 'RajTravelBox',
    url: 'https://www.rajtravelbox.online/',
    category: 'Travel Planning',
    description: 'Travel Planning, Calculators & Travel Resources.',
    icon: 'Plane',
    accent: 'from-[#0EA5E9]/25 to-[#06B6D4]/20 border-[#0EA5E9]/40 text-[#0284C7] dark:text-[#38BDF8]',
  },
  {
    id: 16,
    name: 'RajClimateBox',
    url: 'https://www.rajclimatebox.online/',
    category: 'Climate & Environment',
    description: 'Climate, Environment & Sustainability Tools.',
    icon: 'CloudSun',
    accent: 'from-[#14B8A6]/25 to-[#10B981]/20 border-[#14B8A6]/40 text-[#0D9488] dark:text-[#5EEAD4]',
  },
  {
    id: 17,
    name: 'RajAgriBox',
    url: 'http://rajagribox.online/',
    category: 'Agriculture',
    description: 'Agriculture, Farming & Agricultural Calculators.',
    icon: 'Sprout',
    accent: 'from-[#22C55E]/25 to-[#84CC16]/20 border-[#22C55E]/40 text-[#16A34A] dark:text-[#86EFAC]',
  },
  {
    id: 18,
    name: 'RajInvestBox',
    url: 'http://rajinvestbox.online/',
    category: 'Finance & Investing',
    description: 'Investment Calculators & Financial Planning Tools.',
    icon: 'TrendingUp',
    accent: 'from-[#10B981]/25 to-[#0EA5E9]/20 border-[#10B981]/40 text-[#059669] dark:text-[#34D399]',
  },
  {
    id: 19,
    name: 'RajTechBox',
    url: 'https://www.rajtechbox.online/',
    category: 'Technology',
    description: 'Technology Resources & Digital Tools.',
    icon: 'Cpu',
    accent: 'from-[#00C8FF]/25 to-[#6366F1]/20 border-[#00C8FF]/40 text-[#2563EB] dark:text-[#7DD3FC]',
  },
  {
    id: 20,
    name: 'RajFashionBox',
    url: 'https://rajfashionbox.online/',
    category: 'Fashion & Lifestyle',
    description: 'Fashion, Style & Lifestyle Resources.',
    icon: 'Shirt',
    accent: 'from-[#F43F5E]/25 to-[#EC4899]/20 border-[#F43F5E]/40 text-[#E11D48] dark:text-[#FDA4AF]',
  },
  {
    id: 21,
    name: 'RajPropertyBox',
    url: 'https://www.rajpropertybox.online/',
    category: 'Real Estate',
    description: 'Real Estate, Property Calculators & Property Resources.',
    icon: 'Home',
    accent: 'from-[#F59E0B]/25 to-[#0EA5E9]/20 border-[#F59E0B]/40 text-[#B45309] dark:text-[#FCD34D]',
  },
  {
    id: 22,
    name: 'RajPetBox',
    url: 'https://rajpetbox.online/',
    category: 'Pet Care',
    description: 'Pet Care, Pet Resources & Pet Tools.',
    icon: 'PawPrint',
    accent: 'from-[#FB923C]/25 to-[#EC4899]/20 border-[#FB923C]/40 text-[#EA580C] dark:text-[#FDBA74]',
  },
  {
    id: 23,
    name: 'RajPrintBox',
    url: 'http://rajprintbox.online/',
    category: 'Printing & Docs',
    description: 'Printing, Document & Print Utilities.',
    icon: 'Printer',
    accent: 'from-[#64748B]/25 to-[#0EA5E9]/20 border-[#64748B]/40 text-[#475569] dark:text-[#CBD5E1]',
  },
  {
    id: 24,
    name: 'RajLanguageBox',
    url: 'https://www.rajlanguagebox.online/',
    category: 'Language Learning',
    description: 'Language Learning, Translation & Language Tools.',
    icon: 'Languages',
    accent: 'from-[#06B6D4]/25 to-[#8B5CF6]/20 border-[#06B6D4]/40 text-[#0891B2] dark:text-[#67E8F9]',
  },
  {
    id: 25,
    name: 'RajMathBox',
    url: 'https://www.rajmathbox.online/',
    category: 'Mathematics',
    description: 'Mathematics Calculators & Educational Math Tools.',
    icon: 'Calculator',
    accent: 'from-[#6366F1]/25 to-[#00C8FF]/20 border-[#6366F1]/40 text-[#4F46E5] dark:text-[#818CF8]',
  },
  {
    id: 26,
    name: 'RajParentBox',
    url: 'https://rajparentbox.online/',
    category: 'Parenting & Family',
    description: 'Parenting Resources, Family & Parenting Tools.',
    icon: 'Heart',
    accent: 'from-[#EC4899]/25 to-[#FF1744]/20 border-[#EC4899]/40 text-[#DB2777] dark:text-[#F9A8D4]',
  },
];
