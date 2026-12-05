export type CategoryId =
  | 'youtube-analytics'
  | 'video-planning'
  | 'thumbnail-design'
  | 'channel-growth'
  | 'creator-utilities';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  description: string;
  iconName: 'BarChart3' | 'CalendarClock' | 'Image' | 'TrendingUp' | 'Wrench';
}

export type ToolIconName =
  | 'DollarSign'
  | 'Clock'
  | 'Award'
  | 'Image'
  | 'Timer'
  | 'CalendarDays'
  | 'HeartHandshake'
  | 'TrendingUp'
  | 'HardDrive'
  | 'Target';

export interface ToolItem {
  id: string;
  slug: string;
  path: string;
  name: string;
  shortName: string;
  category: CategoryId;
  categoryName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  iconName: ToolIconName;
  popular?: boolean;
  keywords: string[];
  tasks: string[];
  relatedIds: string[];
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'youtube-analytics',
    name: 'YouTube Analytics',
    description: 'Estimate revenue, watch time, engagement rates, and view targets with clear formulas.',
    iconName: 'BarChart3',
  },
  {
    id: 'video-planning',
    name: 'Video Planning',
    description: 'Build consistent upload schedules and calculate total series or playlist durations.',
    iconName: 'CalendarClock',
  },
  {
    id: 'thumbnail-design',
    name: 'Thumbnail & Design',
    description: 'Inspect image dimensions, aspect ratios, file formats, and size limits directly in your browser.',
    iconName: 'Image',
  },
  {
    id: 'channel-growth',
    name: 'Channel Growth',
    description: 'Project subscriber milestones and track progress toward monetization eligibility thresholds.',
    iconName: 'TrendingUp',
  },
  {
    id: 'creator-utilities',
    name: 'Creator Utilities',
    description: 'Estimate rendered video file sizes and storage requirements before exporting or uploading.',
    iconName: 'Wrench',
  },
];

export const TOOLS: ToolItem[] = [
  {
    id: 'earnings',
    slug: 'youtube-earnings-calculator',
    path: '/tools/youtube-earnings-calculator',
    name: 'YouTube Earnings Calculator',
    shortName: 'Earnings Calculator',
    category: 'youtube-analytics',
    categoryName: 'YouTube Analytics',
    description:
      'Estimate daily, weekly, monthly, and yearly YouTube ad revenue from daily views and estimated RPM.',
    seoTitle: 'YouTube Earnings Calculator — Estimate Ad Revenue by RPM',
    seoDescription:
      'Calculate estimated daily, weekly, monthly, and yearly YouTube ad revenue from daily views and RPM in multiple currencies.',
    iconName: 'DollarSign',
    popular: true,
    keywords: ['earnings', 'money', 'rpm', 'cpm', 'adsense', 'income', 'revenue', 'calculator'],
    tasks: ['estimate youtube income', 'calculate ad revenue', 'check earnings per 1000 views'],
    relatedIds: ['revenue-goal', 'monetization', 'watch-time'],
  },
  {
    id: 'watch-time',
    slug: 'youtube-watch-time-calculator',
    path: '/tools/youtube-watch-time-calculator',
    name: 'YouTube Watch Time Calculator',
    shortName: 'Watch Time Calculator',
    category: 'youtube-analytics',
    categoryName: 'YouTube Analytics',
    description:
      'Convert video views and average view duration into total watch hours, minutes, and seconds.',
    seoTitle: 'YouTube Watch Time Calculator — Convert Views to Watch Hours',
    seoDescription:
      'Calculate total YouTube watch hours and minutes from video views and average view duration in seconds, minutes, or hours.',
    iconName: 'Clock',
    popular: true,
    keywords: ['watch time', 'watch hours', 'avd', 'average view duration', '4000 hours', 'retention'],
    tasks: ['calculate watch hours', 'check 4000 watch hours progress', 'convert views to hours'],
    relatedIds: ['monetization', 'video-duration', 'engagement'],
  },
  {
    id: 'monetization',
    slug: 'youtube-monetization-calculator',
    path: '/tools/youtube-monetization-calculator',
    name: 'YouTube Monetization Calculator',
    shortName: 'Monetization Calculator',
    category: 'channel-growth',
    categoryName: 'Channel Growth',
    description:
      'Track your subscribers, public watch hours, and Shorts views against configurable monetization thresholds.',
    seoTitle: 'YouTube Monetization Calculator — Track Partner Eligibility Progress',
    seoDescription:
      'Measure your channel progress for subscribers, valid public watch hours, and Shorts views against configurable monetization targets.',
    iconName: 'Award',
    popular: false,
    keywords: ['monetization', 'ypp', 'partner program', 'eligibility', '1000 subscribers', 'shorts views'],
    tasks: ['check monetization eligibility', 'track ypp requirements', 'calculate remaining watch hours'],
    relatedIds: ['watch-time', 'subscriber-growth', 'earnings'],
  },
  {
    id: 'thumbnail-checker',
    slug: 'youtube-thumbnail-size-checker',
    path: '/tools/youtube-thumbnail-size-checker',
    name: 'YouTube Thumbnail Size Checker',
    shortName: 'Thumbnail Size Checker',
    category: 'thumbnail-design',
    categoryName: 'Thumbnail & Design',
    description:
      'Check thumbnail pixel dimensions, aspect ratio, file format, and file size locally in your browser.',
    seoTitle: 'YouTube Thumbnail Size Checker — Verify 1280×720 & 16:9 Ratio',
    seoDescription:
      'Inspect YouTube thumbnail dimensions, 16:9 aspect ratio, format, and file size locally in your browser without uploading files to a server.',
    iconName: 'Image',
    popular: true,
    keywords: ['thumbnail', '1280x720', 'aspect ratio', '16:9', 'image size', '2mb', 'checker'],
    tasks: ['verify thumbnail dimensions', 'check thumbnail aspect ratio', 'inspect thumbnail file size'],
    relatedIds: ['file-size', 'upload-schedule', 'engagement'],
  },
  {
    id: 'video-duration',
    slug: 'video-duration-calculator',
    path: '/tools/video-duration-calculator',
    name: 'YouTube Video Duration Calculator',
    shortName: 'Video Duration Calculator',
    category: 'video-planning',
    categoryName: 'Video Planning',
    description:
      'Add multiple video lengths together, find average duration, and convert between seconds, minutes, and hours.',
    seoTitle: 'YouTube Video Duration Calculator — Sum & Convert Video Lengths',
    seoDescription:
      'Sum multiple YouTube video or playlist durations, compute average episode length, and convert seamlessly between seconds, minutes, and hours.',
    iconName: 'Timer',
    popular: true,
    keywords: ['duration', 'length', 'playlist length', 'time calculator', 'hours minutes seconds'],
    tasks: ['add video durations', 'calculate playlist total time', 'convert video time units'],
    relatedIds: ['watch-time', 'file-size', 'upload-schedule'],
  },
  {
    id: 'upload-schedule',
    slug: 'youtube-upload-schedule-planner',
    path: '/tools/youtube-upload-schedule-planner',
    name: 'YouTube Upload Schedule Planner',
    shortName: 'Upload Schedule Planner',
    category: 'video-planning',
    categoryName: 'Video Planning',
    description:
      'Generate a structured publishing calendar based on your start date, cadence, and preferred upload days.',
    seoTitle: 'YouTube Upload Schedule Planner — Build a Consistent Content Calendar',
    seoDescription:
      'Plan your YouTube publishing schedule by start date, frequency, and preferred days of the week, then copy your upload calendar instantly.',
    iconName: 'CalendarDays',
    popular: true,
    keywords: ['schedule', 'calendar', 'upload planner', 'content calendar', 'posting frequency', 'batching'],
    tasks: ['plan youtube upload dates', 'create posting calendar', 'organize weekly video schedule'],
    relatedIds: ['video-duration', 'subscriber-growth', 'thumbnail-checker'],
  },
  {
    id: 'engagement',
    slug: 'youtube-engagement-calculator',
    path: '/tools/youtube-engagement-calculator',
    name: 'YouTube Engagement Rate Calculator',
    shortName: 'Engagement Rate Calculator',
    category: 'youtube-analytics',
    categoryName: 'YouTube Analytics',
    description:
      'Calculate video engagement rate from views, likes, comments, and shares with selectable formula methods.',
    seoTitle: 'YouTube Engagement Rate Calculator — Likes, Comments & Shares Ratio',
    seoDescription:
      'Measure YouTube video engagement rate using views, likes, comments, and optional shares with transparent, selectable calculation formulas.',
    iconName: 'HeartHandshake',
    popular: false,
    keywords: ['engagement rate', 'likes', 'comments', 'shares', 'interaction rate', 'analytics'],
    tasks: ['calculate engagement percentage', 'compare video interaction rates', 'measure like to view ratio'],
    relatedIds: ['watch-time', 'earnings', 'subscriber-growth'],
  },
  {
    id: 'subscriber-growth',
    slug: 'subscriber-growth-calculator',
    path: '/tools/subscriber-growth-calculator',
    name: 'YouTube Subscriber Growth Calculator',
    shortName: 'Subscriber Growth Calculator',
    category: 'channel-growth',
    categoryName: 'Channel Growth',
    description:
      'Estimate days and projected dates to reach your target subscriber milestone using linear or percentage growth.',
    seoTitle: 'YouTube Subscriber Growth Calculator — Project Channel Milestones',
    seoDescription:
      'Estimate how many days it will take to hit your next YouTube subscriber goal using daily average additions or compound percentage growth.',
    iconName: 'TrendingUp',
    popular: false,
    keywords: ['subscribers', 'growth projection', 'milestone', '10k subscribers', '100k', 'play button'],
    tasks: ['project subscriber milestone date', 'estimate days to 1000 subscribers', 'model compound channel growth'],
    relatedIds: ['monetization', 'upload-schedule', 'revenue-goal'],
  },
  {
    id: 'file-size',
    slug: 'video-file-size-estimator',
    path: '/tools/video-file-size-estimator',
    name: 'YouTube Video File Size Estimator',
    shortName: 'Video File Size Estimator',
    category: 'creator-utilities',
    categoryName: 'Creator Utilities',
    description:
      'Estimate exported video file sizes in MB and GB from duration, video bitrate, and audio bitrate.',
    seoTitle: 'YouTube Video File Size Estimator — Bitrate to MB & GB Calculator',
    seoDescription:
      'Calculate estimated video export file size accurately from duration, video bitrate, and audio bitrate before rendering or uploading to YouTube.',
    iconName: 'HardDrive',
    popular: false,
    keywords: ['file size', 'bitrate', 'mbps', 'kbps', 'export size', '4k', '1080p', 'storage'],
    tasks: ['estimate video export file size', 'calculate bitrate storage', 'check upload bandwidth size'],
    relatedIds: ['video-duration', 'thumbnail-checker', 'upload-schedule'],
  },
  {
    id: 'revenue-goal',
    slug: 'youtube-revenue-goal-calculator',
    path: '/tools/youtube-revenue-goal-calculator',
    name: 'YouTube Revenue Goal Calculator',
    shortName: 'Revenue Goal Calculator',
    category: 'youtube-analytics',
    categoryName: 'YouTube Analytics',
    description:
      'Find out how many estimated views are required to reach a target revenue goal at a given RPM.',
    seoTitle: 'YouTube Revenue Goal Calculator — Required Views for Target Income',
    seoDescription:
      'Calculate the estimated YouTube views required to hit your monthly, yearly, or campaign revenue target based on estimated RPM.',
    iconName: 'Target',
    popular: false,
    keywords: ['revenue goal', 'target income', 'views needed', 'rpm calculator', 'income goal'],
    tasks: ['calculate views needed for income goal', 'plan revenue targets', 'estimate required monthly views'],
    relatedIds: ['earnings', 'monetization', 'subscriber-growth'],
  },
];

export function getToolById(id: string): ToolItem | undefined {
  return TOOLS.find((t) => t.id === id);
}

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(tool: ToolItem): ToolItem[] {
  return tool.relatedIds
    .map((id) => getToolById(id))
    .filter((item): item is ToolItem => Boolean(item));
}

export function searchTools(query: string, categoryFilter: CategoryId | 'all' = 'all'): ToolItem[] {
  const normalized = query.trim().toLowerCase();
  return TOOLS.filter((tool) => {
    if (categoryFilter !== 'all' && tool.category !== categoryFilter) {
      return false;
    }
    if (!normalized) return true;
    const haystack = [
      tool.name,
      tool.shortName,
      tool.categoryName,
      tool.description,
      ...tool.keywords,
      ...tool.tasks,
    ]
      .join(' ')
      .toLowerCase();
    return normalized.split(/\s+/).every((word) => haystack.includes(word));
  });
}

export const HOMEPAGE_FAQS = [
  {
    question: 'Are YouTube earnings and revenue goal calculators exact?',
    answer:
      'No. Earnings calculations are mathematical estimates based on the views and RPM you enter. Actual YouTube creator revenue fluctuates by audience geography, niche, seasonality, watch time, ad formats, YouTube Premium share, and viewer ad-blocking.',
  },
  {
    question: 'How is YouTube watch time calculated from views?',
    answer:
      'Total watch time equals the number of views multiplied by the average view duration. For example, 10,000 views with an average view duration of 4 minutes produces 40,000 watch minutes, which equals 666.67 watch hours.',
  },
  {
    question: 'Does the Thumbnail Size Checker upload my image to a server?',
    answer:
      'No. Your thumbnail file is inspected entirely inside your browser using local JavaScript APIs. The image never leaves your device, keeping your unreleased designs private.',
  },
  {
    question: 'Why are monetization eligibility thresholds configurable?',
    answer:
      'YouTube Partner Program eligibility rules vary by region, program tier (such as fan funding versus ad revenue sharing), and can be updated by YouTube over time. Making thresholds configurable ensures the calculator stays accurate whenever you check official YouTube documentation.',
  },
  {
    question: 'Are all tools on RajYouTubeBox free to use?',
    answer:
      'Yes. Every calculator and planning utility on RajYouTubeBox is free to use directly in your web browser with no account signup or software installation required.',
  },
  {
    question: 'Is RajYouTubeBox officially affiliated with YouTube or Google?',
    answer:
      'No. RajYouTubeBox is an independent creator tools platform built as part of the RajToolBox Network and is not affiliated with, endorsed by, or operated by YouTube or Google.',
  },
];
