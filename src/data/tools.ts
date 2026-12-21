import { COUNTRIES } from './countries';
import type { NeonAccent } from '../components/CircularOrb';

export type CategoryId =
  | 'channel-growth'
  | 'video-seo'
  | 'video-editing'
  | 'thumbnail-design'
  | 'monetization'
  | 'analytics-performance'
  | 'youtube-shorts'
  | 'content-planning'
  | 'audio-subtitles'
  | 'channel-management'
  | 'youtube-research'
  | 'creator-productivity'
  | 'video-optimization'
  | 'youtube-engagement'
  | 'channel-branding';

export type FilterCategory =
  | 'all'
  | 'youtube-seo'
  | 'title-description'
  | 'hashtag-tag'
  | 'thumbnail-tools'
  | 'video-planning'
  | 'channel-growth'
  | 'analytics-calculators'
  | 'revenue-calculators'
  | 'content-productivity'
  | 'video-utilities'
  | 'shorts-tools'
  | 'creator-tools';

export type ToolType =
  | 'calculator'
  | 'generator'
  | 'analyzer'
  | 'planner'
  | 'converter'
  | 'checker'
  | 'tracker';

export type ContentType =
  | 'shorts'
  | 'long-form'
  | 'live-streams'
  | 'channels'
  | 'thumbnails'
  | 'playlists';

export type SortOption = 'relevant' | 'recent' | 'alphabetical';

export type ToolStatus = 'published' | 'draft';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortDesc: string;
  description: string;
  accent: NeonAccent;
  iconName:
    | 'TrendingUp'
    | 'Search'
    | 'Film'
    | 'Image'
    | 'DollarSign'
    | 'BarChart3'
    | 'Smartphone'
    | 'CalendarClock'
    | 'Headphones'
    | 'Briefcase'
    | 'Compass'
    | 'Zap'
    | 'Settings'
    | 'HeartHandshake'
    | 'Palette';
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
  | 'Target'
  | 'Type'
  | 'AlignLeft'
  | 'Tag'
  | 'Hash'
  | 'ListOrdered'
  | 'Eye'
  | 'Maximize2'
  | 'UploadCloud'
  | 'Percent'
  | 'Smartphone'
  | 'GitCompare'
  | 'Lightbulb'
  | 'Activity'
  | 'MousePointerClick'
  | 'Gauge'
  | 'Users'
  | 'Sliders'
  | 'ShieldCheck'
  | 'Subtitles'
  | 'Headphones'
  | 'Sparkles'
  | 'FileText'
  | 'CheckSquare'
  | 'Compass'
  | 'UserCheck'
  | 'Film';

export interface ToolItem {
  id: string;
  slug: string;
  path: string;
  name: string;
  shortName: string;
  category: CategoryId;
  categoryName: string;
  filterCategories: Exclude<FilterCategory, 'all'>[];
  toolType: ToolType;
  contentTypes: ContentType[];
  countries: 'all' | string[];
  inputFormats: string[];
  outputFormats: string[];
  description: string;
  seoTitle: string;
  seoDescription: string;
  iconName: ToolIconName;
  accent?: NeonAccent;
  popular?: boolean;
  featured?: boolean;
  status: ToolStatus;
  addedDate: string; // ISO YYYY-MM-DD
  keywords: string[];
  tasks: string[];
  relatedIds: string[];
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'channel-growth',
    name: 'Channel Growth Tools',
    shortDesc: 'Milestones & sub conversion',
    description:
      'Project subscriber milestones and measure how effectively video views convert into new channel subscribers.',
    accent: 'pink',
    iconName: 'TrendingUp',
  },
  {
    id: 'video-seo',
    name: 'Video SEO Tools',
    shortDesc: 'Titles, tags & hashtags',
    description:
      'Build search-friendly titles, descriptions, 500-character tag lists, and clean YouTube hashtags.',
    accent: 'blue',
    iconName: 'Search',
  },
  {
    id: 'video-editing',
    name: 'Video Editing Tools',
    shortDesc: 'Bitrate, size & durations',
    description:
      'Calculate export video bitrates, estimated file sizes, and total playlist or video editing durations.',
    accent: 'amber',
    iconName: 'Film',
  },
  {
    id: 'thumbnail-design',
    name: 'Thumbnail & Design Tools',
    shortDesc: 'Previews, ratios & safe zones',
    description:
      'Inspect thumbnail dimensions, preview mobile/desktop feeds, scale aspect ratios, and check safe zones.',
    accent: 'purple',
    iconName: 'Image',
  },
  {
    id: 'monetization',
    name: 'Monetization Tools',
    shortDesc: 'Earnings, RPM, CPM & YPP',
    description:
      'Estimate ad revenue, compare RPM vs CPM, set view goals, and track Partner Program eligibility.',
    accent: 'emerald',
    iconName: 'DollarSign',
  },
  {
    id: 'analytics-performance',
    name: 'Analytics & Performance Tools',
    shortDesc: 'Views, CTR & watch retention',
    description:
      'Analyze projected views, click-through rate, audience retention (AVD), and total watch hours clearly.',
    accent: 'cyan',
    iconName: 'BarChart3',
  },
  {
    id: 'youtube-shorts',
    name: 'YouTube Shorts Tools',
    shortDesc: 'Pacing & 9:16 aspect checks',
    description:
      'Plan Shorts script word counts, beat timing, and verify vertical 9:16 specs up to 180 seconds.',
    accent: 'red',
    iconName: 'Smartphone',
  },
  {
    id: 'content-planning',
    name: 'Content Planning Tools',
    shortDesc: 'Schedules & script outlines',
    description:
      'Generate publishing calendars and timed long-form video script outlines tailored to your speaking pace.',
    accent: 'blue',
    iconName: 'CalendarClock',
  },
  {
    id: 'audio-subtitles',
    name: 'Audio & Subtitle Tools',
    shortDesc: 'SRT validator & audio size',
    description:
      'Validate and clean SRT subtitle files locally and calculate compressed vs WAV audio track file sizes.',
    accent: 'purple',
    iconName: 'Headphones',
  },
  {
    id: 'channel-management',
    name: 'Channel Management Tools',
    shortDesc: 'Chapters & upload planning',
    description:
      'Validate YouTube video chapters (00:00 rules) and estimate upload durations for large exports.',
    accent: 'emerald',
    iconName: 'Briefcase',
  },
  {
    id: 'youtube-research',
    name: 'YouTube Research Tools',
    shortDesc: 'Keyword matrix & video ideas',
    description:
      'Expand topic keywords with modifier matrices and brainstorm practical video ideas locally.',
    accent: 'cyan',
    iconName: 'Compass',
  },
  {
    id: 'creator-productivity',
    name: 'Creator Productivity Tools',
    shortDesc: 'Pre-publish SEO checklists',
    description:
      'Streamline uploads with interactive pre-publish checklists covering metadata, visuals, and accessibility.',
    accent: 'amber',
    iconName: 'Zap',
  },
  {
    id: 'video-optimization',
    name: 'Video Optimization Tools',
    shortDesc: 'A/B title truncation tests',
    description:
      'Compare title drafts side by side for mobile/desktop truncation, readability, and structural clarity.',
    accent: 'red',
    iconName: 'Settings',
  },
  {
    id: 'youtube-engagement',
    name: 'YouTube Engagement Tools',
    shortDesc: 'Likes, comments & shares',
    description:
      'Calculate transparent video engagement percentages from views, likes, comments, and shares.',
    accent: 'pink',
    iconName: 'HeartHandshake',
  },
  {
    id: 'channel-branding',
    name: 'YouTube Channel Branding Tools',
    shortDesc: 'Names, About & banner specs',
    description:
      'Generate channel name and handle ideas, write About descriptions, and check banner/profile crop specs.',
    accent: 'purple',
    iconName: 'Palette',
  },
];

const CATEGORY_ALIASES: Record<string, CategoryId> = {
  'youtube-analytics': 'analytics-performance',
  'video-planning': 'content-planning',
  'creator-utilities': 'video-optimization',
};

export function resolveCategoryAlias(slug: string): CategoryId | undefined {
  if (CATEGORIES.some((c) => c.id === slug)) {
    return slug as CategoryId;
  }
  return CATEGORY_ALIASES[slug];
}

export function getCategoryById(idOrSlug: string): CategoryInfo | undefined {
  const resolved = resolveCategoryAlias(idOrSlug);
  return resolved ? CATEGORIES.find((c) => c.id === resolved) : undefined;
}

export const FEATURED_TOOL_IDS = [
  'earnings',
  'views-calculator',
  'tag-generator',
  'hashtag-generator',
  'thumbnail-preview',
] as const;

export const FILTER_CATEGORIES: Array<{ id: Exclude<FilterCategory, 'all'>; label: string }> = [
  { id: 'youtube-seo', label: 'YouTube SEO' },
  { id: 'title-description', label: 'Title and Description Tools' },
  { id: 'hashtag-tag', label: 'Hashtag and Tag Tools' },
  { id: 'thumbnail-tools', label: 'Thumbnail Tools' },
  { id: 'video-planning', label: 'Video Planning' },
  { id: 'channel-growth', label: 'Channel Growth' },
  { id: 'analytics-calculators', label: 'Analytics Calculators' },
  { id: 'revenue-calculators', label: 'Revenue Calculators' },
  { id: 'content-productivity', label: 'Content Productivity' },
  { id: 'video-utilities', label: 'Video Utilities' },
  { id: 'shorts-tools', label: 'Shorts Tools' },
  { id: 'creator-tools', label: 'Creator Tools' },
];

export const TOOL_TYPES: Array<{ id: ToolType; label: string }> = [
  { id: 'calculator', label: 'Calculators' },
  { id: 'generator', label: 'Generators' },
  { id: 'analyzer', label: 'Analyzers' },
  { id: 'planner', label: 'Planners' },
  { id: 'converter', label: 'Converters' },
  { id: 'checker', label: 'Checkers' },
  { id: 'tracker', label: 'Trackers' },
];

export const CONTENT_TYPES: Array<{ id: ContentType; label: string }> = [
  { id: 'shorts', label: 'YouTube Shorts' },
  { id: 'long-form', label: 'Long-form Videos' },
  { id: 'live-streams', label: 'Live Streams' },
  { id: 'channels', label: 'YouTube Channels' },
  { id: 'thumbnails', label: 'Thumbnails' },
  { id: 'playlists', label: 'Playlists' },
];

const ALL_TOOLS_CATALOG: ToolItem[] = [
  /* ===================== EXISTING 10 CORE TOOLS (IDs/SLUGS/PATHS PRESERVED) ===================== */
  {
    id: 'earnings',
    slug: 'youtube-earnings-calculator',
    path: '/tools/youtube-earnings-calculator',
    name: 'YouTube Earnings Calculator',
    shortName: 'Earnings Calculator',
    category: 'monetization',
    categoryName: 'Monetization Tools',
    filterCategories: ['revenue-calculators', 'analytics-calculators', 'creator-tools'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'shorts', 'channels'],
    countries: 'all',
    inputFormats: ['Number', 'Currency'],
    outputFormats: ['Currency', 'Text'],
    description:
      'Estimate daily, weekly, monthly, and yearly YouTube ad revenue from daily views and estimated RPM.',
    seoTitle: 'YouTube Earnings Calculator — Estimate Ad Revenue by RPM',
    seoDescription:
      'Calculate estimated daily, weekly, monthly, and yearly YouTube ad revenue from daily views and RPM in multiple currencies.',
    iconName: 'DollarSign',
    accent: 'red',
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['earnings', 'money', 'rpm', 'cpm', 'adsense', 'income', 'revenue', 'calculator', 'inr', 'usd', 'gbp'],
    tasks: ['estimate youtube income', 'calculate ad revenue', 'check earnings per 1000 views'],
    relatedIds: ['rpm-cpm', 'revenue-goal', 'monetization'],
  },
  {
    id: 'watch-time',
    slug: 'youtube-watch-time-calculator',
    path: '/tools/youtube-watch-time-calculator',
    name: 'YouTube Watch Time Calculator',
    shortName: 'Watch Time Calculator',
    category: 'analytics-performance',
    categoryName: 'Analytics & Performance Tools',
    filterCategories: ['analytics-calculators', 'channel-growth', 'creator-tools'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'live-streams', 'channels', 'playlists'],
    countries: 'all',
    inputFormats: ['Number', 'Time'],
    outputFormats: ['Hours', 'Minutes', 'Text'],
    description:
      'Convert video views and average view duration into total watch hours, minutes, and seconds.',
    seoTitle: 'YouTube Watch Time Calculator — Convert Views to Watch Hours',
    seoDescription:
      'Calculate total YouTube watch hours and minutes from video views and average view duration in seconds, minutes, or hours.',
    iconName: 'Clock',
    accent: 'cyan',
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['watch time', 'watch hours', 'avd', 'average view duration', '4000 hours', 'retention'],
    tasks: ['calculate watch hours', 'check 4000 watch hours progress', 'convert views to hours'],
    relatedIds: ['monetization', 'avd-retention-calculator', 'video-duration'],
  },
  {
    id: 'monetization',
    slug: 'youtube-monetization-calculator',
    path: '/tools/youtube-monetization-calculator',
    name: 'YouTube Monetization Calculator',
    shortName: 'Monetization Calculator',
    category: 'monetization',
    categoryName: 'Monetization Tools',
    filterCategories: ['channel-growth', 'revenue-calculators', 'analytics-calculators'],
    toolType: 'tracker',
    contentTypes: ['channels', 'long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['Number'],
    outputFormats: ['Percentage', 'Text'],
    description:
      'Track your subscribers, public watch hours, and Shorts views against configurable monetization thresholds.',
    seoTitle: 'YouTube Monetization Calculator — Track Partner Eligibility Progress',
    seoDescription:
      'Measure your channel progress for subscribers, valid public watch hours, and Shorts views against configurable monetization targets.',
    iconName: 'Award',
    accent: 'emerald',
    popular: false,
    featured: true,
    status: 'published',
    addedDate: '2026-12-05',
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
    categoryName: 'Thumbnail & Design Tools',
    filterCategories: ['thumbnail-tools', 'creator-tools', 'video-utilities'],
    toolType: 'checker',
    contentTypes: ['thumbnails', 'long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['JPG', 'PNG', 'WebP', 'GIF'],
    outputFormats: ['Dimensions', 'Ratio', 'Text Report'],
    description:
      'Check thumbnail pixel dimensions, aspect ratio, file format, and file size locally in your browser.',
    seoTitle: 'YouTube Thumbnail Size Checker — Verify 1280×720 & 16:9 Ratio',
    seoDescription:
      'Inspect YouTube thumbnail dimensions, 16:9 aspect ratio, format, and file size locally in your browser without uploading files to a server.',
    iconName: 'Image',
    accent: 'purple',
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['thumbnail', '1280x720', 'aspect ratio', '16:9', 'image size', '2mb', 'checker'],
    tasks: ['verify thumbnail dimensions', 'check thumbnail aspect ratio', 'inspect thumbnail file size'],
    relatedIds: ['thumbnail-preview', 'thumbnail-safe-area', 'aspect-ratio'],
  },
  {
    id: 'video-duration',
    slug: 'video-duration-calculator',
    path: '/tools/video-duration-calculator',
    name: 'YouTube Video Duration Calculator',
    shortName: 'Video Duration Calculator',
    category: 'video-editing',
    categoryName: 'Video Editing Tools',
    filterCategories: ['video-planning', 'video-utilities', 'content-productivity'],
    toolType: 'converter',
    contentTypes: ['long-form', 'playlists', 'shorts'],
    countries: 'all',
    inputFormats: ['Hours', 'Minutes', 'Seconds'],
    outputFormats: ['Time', 'Text'],
    description:
      'Add multiple video lengths together, find average duration, and convert between seconds, minutes, and hours.',
    seoTitle: 'YouTube Video Duration Calculator — Sum & Convert Video Lengths',
    seoDescription:
      'Sum multiple YouTube video or playlist durations, compute average episode length, and convert seamlessly between seconds, minutes, and hours.',
    iconName: 'Timer',
    accent: 'amber',
    popular: true,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['duration', 'length', 'playlist length', 'time calculator', 'hours minutes seconds'],
    tasks: ['add video durations', 'calculate playlist total time', 'convert video time units'],
    relatedIds: ['watch-time', 'bitrate-calculator', 'file-size'],
  },
  {
    id: 'upload-schedule',
    slug: 'youtube-upload-schedule-planner',
    path: '/tools/youtube-upload-schedule-planner',
    name: 'YouTube Upload Schedule Planner',
    shortName: 'Upload Schedule Planner',
    category: 'content-planning',
    categoryName: 'Content Planning Tools',
    filterCategories: ['video-planning', 'content-productivity', 'creator-tools'],
    toolType: 'planner',
    contentTypes: ['long-form', 'shorts', 'live-streams', 'channels'],
    countries: 'all',
    inputFormats: ['Date', 'Time', 'Text'],
    outputFormats: ['Schedule Table', 'CSV', 'Text'],
    description:
      'Generate a structured publishing calendar based on your start date, cadence, and preferred upload days.',
    seoTitle: 'YouTube Upload Schedule Planner — Build a Consistent Content Calendar',
    seoDescription:
      'Plan your YouTube publishing schedule by start date, frequency, and preferred days of the week, then copy your upload calendar instantly.',
    iconName: 'CalendarDays',
    accent: 'blue',
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['schedule', 'calendar', 'upload planner', 'content calendar', 'posting frequency', 'batching'],
    tasks: ['plan youtube upload dates', 'create posting calendar', 'organize weekly video schedule'],
    relatedIds: ['video-idea-generator', 'video-script-outline', 'shorts-planner'],
  },
  {
    id: 'engagement',
    slug: 'youtube-engagement-calculator',
    path: '/tools/youtube-engagement-calculator',
    name: 'YouTube Engagement Rate Calculator',
    shortName: 'Engagement Rate Calculator',
    category: 'youtube-engagement',
    categoryName: 'YouTube Engagement Tools',
    filterCategories: ['analytics-calculators', 'channel-growth'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'shorts', 'live-streams'],
    countries: 'all',
    inputFormats: ['Number'],
    outputFormats: ['Percentage', 'Text'],
    description:
      'Calculate video engagement rate from views, likes, comments, and shares with selectable formula methods.',
    seoTitle: 'YouTube Engagement Rate Calculator — Likes, Comments & Shares Ratio',
    seoDescription:
      'Measure YouTube video engagement rate using views, likes, comments, and optional shares with transparent, selectable calculation formulas.',
    iconName: 'HeartHandshake',
    accent: 'pink',
    popular: false,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['engagement rate', 'likes', 'comments', 'shares', 'interaction rate', 'analytics'],
    tasks: ['calculate engagement percentage', 'compare video interaction rates', 'measure like to view ratio'],
    relatedIds: ['ctr-calculator', 'avd-retention-calculator', 'views-to-subscribers'],
  },
  {
    id: 'subscriber-growth',
    slug: 'subscriber-growth-calculator',
    path: '/tools/subscriber-growth-calculator',
    name: 'YouTube Subscriber Growth Calculator',
    shortName: 'Subscriber Growth Calculator',
    category: 'channel-growth',
    categoryName: 'Channel Growth Tools',
    filterCategories: ['channel-growth', 'analytics-calculators'],
    toolType: 'calculator',
    contentTypes: ['channels'],
    countries: 'all',
    inputFormats: ['Number', 'Percentage'],
    outputFormats: ['Timeline', 'Date', 'Text'],
    description:
      'Estimate days and projected dates to reach your target subscriber milestone using linear or percentage growth.',
    seoTitle: 'YouTube Subscriber Growth Calculator — Project Channel Milestones',
    seoDescription:
      'Estimate how many days it will take to hit your next YouTube subscriber goal using daily average additions or compound percentage growth.',
    iconName: 'TrendingUp',
    accent: 'pink',
    popular: false,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['subscribers', 'growth projection', 'milestone', '10k subscribers', '100k', 'play button'],
    tasks: ['project subscriber milestone date', 'estimate days to 1000 subscribers', 'model compound channel growth'],
    relatedIds: ['views-to-subscribers', 'monetization', 'views-calculator'],
  },
  {
    id: 'file-size',
    slug: 'video-file-size-estimator',
    path: '/tools/video-file-size-estimator',
    name: 'YouTube Video File Size Estimator',
    shortName: 'Video File Size Estimator',
    category: 'video-editing',
    categoryName: 'Video Editing Tools',
    filterCategories: ['video-utilities', 'creator-tools'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['Duration', 'Mbps', 'kbps'],
    outputFormats: ['MB', 'GB', 'GiB'],
    description:
      'Estimate exported video file sizes in MB and GB from duration, video bitrate, and audio bitrate.',
    seoTitle: 'YouTube Video File Size Estimator — Bitrate to MB & GB Calculator',
    seoDescription:
      'Calculate estimated video export file size accurately from duration, video bitrate, and audio bitrate before rendering or uploading to YouTube.',
    iconName: 'HardDrive',
    accent: 'amber',
    popular: false,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['file size', 'bitrate', 'mbps', 'kbps', 'export size', '4k', '1080p', 'storage'],
    tasks: ['estimate video export file size', 'calculate bitrate storage', 'check upload bandwidth size'],
    relatedIds: ['bitrate-calculator', 'upload-time', 'video-duration'],
  },
  {
    id: 'revenue-goal',
    slug: 'youtube-revenue-goal-calculator',
    path: '/tools/youtube-revenue-goal-calculator',
    name: 'YouTube Revenue Goal Calculator',
    shortName: 'Revenue Goal Calculator',
    category: 'monetization',
    categoryName: 'Monetization Tools',
    filterCategories: ['revenue-calculators', 'analytics-calculators'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'shorts', 'channels'],
    countries: 'all',
    inputFormats: ['Currency', 'Number'],
    outputFormats: ['Views', 'Text'],
    description:
      'Find out how many estimated views are required to reach a target revenue goal at a given RPM.',
    seoTitle: 'YouTube Revenue Goal Calculator — Required Views for Target Income',
    seoDescription:
      'Calculate the estimated YouTube views required to hit your monthly, yearly, or campaign revenue target based on estimated RPM.',
    iconName: 'Target',
    accent: 'emerald',
    popular: false,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['revenue goal', 'target income', 'views needed', 'rpm calculator', 'income goal'],
    tasks: ['calculate views needed for income goal', 'plan revenue targets', 'estimate required monthly views'],
    relatedIds: ['earnings', 'rpm-cpm', 'views-calculator'],
  },

  /* ===================== 12 PREVIOUS CREATOR TOOLS (IDs/SLUGS/PATHS PRESERVED) ===================== */
  {
    id: 'title-generator',
    slug: 'youtube-title-generator',
    path: '/tools/youtube-title-generator',
    name: 'YouTube Title Generator',
    shortName: 'Title Generator',
    category: 'video-seo',
    categoryName: 'Video SEO Tools',
    filterCategories: ['youtube-seo', 'title-description', 'content-productivity', 'shorts-tools'],
    toolType: 'generator',
    contentTypes: ['long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['Text', 'Keyword'],
    outputFormats: ['Text', 'TXT Download'],
    description:
      'Generate clear, searchable YouTube video title templates with character length indicators for desktop and mobile.',
    seoTitle: 'YouTube Title Generator — Free SEO Title Templates & Length Check',
    seoDescription:
      'Generate structured YouTube video titles from your topic and style (How-To, Listicle, Comparison, Beginner, Shorts) with character count checks.',
    iconName: 'Type',
    accent: 'blue',
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['title generator', 'video title', 'seo titles', 'headline', 'ctr', 'youtube seo'],
    tasks: ['generate youtube titles', 'write catchy video headlines', 'check title character count'],
    relatedIds: ['ab-title-comparison', 'description-generator', 'tag-generator'],
  },
  {
    id: 'description-generator',
    slug: 'youtube-description-generator',
    path: '/tools/youtube-description-generator',
    name: 'YouTube Description Generator',
    shortName: 'Description Generator',
    category: 'video-seo',
    categoryName: 'Video SEO Tools',
    filterCategories: ['youtube-seo', 'title-description', 'content-productivity'],
    toolType: 'generator',
    contentTypes: ['long-form', 'live-streams', 'channels'],
    countries: 'all',
    inputFormats: ['Text'],
    outputFormats: ['Formatted Text', 'TXT Download'],
    description:
      'Build clean, SEO-structured YouTube video descriptions with key points, timestamps, CTAs, links, and hashtags.',
    seoTitle: 'YouTube Description Generator — Structured Template Builder',
    seoDescription:
      'Create organized YouTube video descriptions complete with intro summary, bullet takeaways, timestamps, links, disclaimer, and hashtags.',
    iconName: 'AlignLeft',
    accent: 'blue',
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['description generator', 'video description', 'youtube seo', 'template', '5000 characters'],
    tasks: ['write youtube description', 'build video description template', 'format links and timestamps'],
    relatedIds: ['title-generator', 'chapter-generator', 'hashtag-generator'],
  },
  {
    id: 'tag-generator',
    slug: 'youtube-tag-generator',
    path: '/tools/youtube-tag-generator',
    name: 'YouTube Tag Generator',
    shortName: 'Tag Generator',
    category: 'video-seo',
    categoryName: 'Video SEO Tools',
    filterCategories: ['youtube-seo', 'hashtag-tag', 'content-productivity'],
    toolType: 'generator',
    contentTypes: ['long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['Keyword', 'Text'],
    outputFormats: ['CSV Tags', 'TXT Download'],
    description:
      'Build organized video tags from your core topic and modifiers while tracking YouTube’s 500-character tag limit.',
    seoTitle: 'YouTube Tag Generator — 500-Character Limit Tag Builder',
    seoDescription:
      'Generate relevant comma-separated YouTube tags from your topic locally in your browser with live character counting and one-click copy.',
    iconName: 'Tag',
    accent: 'amber',
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['tag generator', 'youtube tags', 'video tags', 'seo tags', 'keywords', '500 characters'],
    tasks: ['generate youtube tags', 'check 500 char tag limit', 'export comma separated video tags'],
    relatedIds: ['hashtag-generator', 'keyword-planner', 'title-generator'],
  },
  {
    id: 'hashtag-generator',
    slug: 'youtube-hashtag-generator',
    path: '/tools/youtube-hashtag-generator',
    name: 'YouTube Hashtag Generator',
    shortName: 'Hashtag Generator',
    category: 'video-seo',
    categoryName: 'Video SEO Tools',
    filterCategories: ['youtube-seo', 'hashtag-tag', 'shorts-tools'],
    toolType: 'generator',
    contentTypes: ['shorts', 'long-form', 'live-streams'],
    countries: 'all',
    inputFormats: ['Topic', 'Niche'],
    outputFormats: ['Hashtags', 'TXT Download'],
    description:
      'Create clean, camel-case hashtags tailored for YouTube Shorts, long-form videos, and live streams.',
    seoTitle: 'YouTube Hashtag Generator — Shorts & Long-Form Hashtags',
    seoDescription:
      'Generate clean hashtags for YouTube Shorts, tutorials, and live streams. Select up to 15 hashtags and copy instantly.',
    iconName: 'Hash',
    accent: 'blue',
    popular: false,
    featured: true,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['hashtag generator', 'youtube hashtags', '#shorts', 'seo hashtags', 'reels'],
    tasks: ['generate youtube hashtags', 'pick shorts hashtags', 'format camelcase hashtags'],
    relatedIds: ['tag-generator', 'description-generator', 'shorts-planner'],
  },
  {
    id: 'chapter-generator',
    slug: 'youtube-chapter-timestamp-generator',
    path: '/tools/youtube-chapter-timestamp-generator',
    name: 'YouTube Chapter & Timestamp Generator',
    shortName: 'Chapter Generator',
    category: 'channel-management',
    categoryName: 'Channel Management Tools',
    filterCategories: ['youtube-seo', 'video-planning', 'content-productivity', 'title-description'],
    toolType: 'generator',
    contentTypes: ['long-form', 'live-streams', 'playlists'],
    countries: 'all',
    inputFormats: ['MM:SS', 'HH:MM:SS', 'Text'],
    outputFormats: ['Chapter Block', 'TXT Download'],
    description:
      'Create, sort, and validate YouTube video chapters against official timestamp rules (00:00 start, 3+ chapters, 10s gap).',
    seoTitle: 'YouTube Chapter & Timestamp Generator — Format & Validate Chapters',
    seoDescription:
      'Build sorted YouTube video timestamps and automatically check YouTube chapter eligibility rules before pasting into your description.',
    iconName: 'ListOrdered',
    accent: 'emerald',
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['chapters', 'timestamps', '00:00', 'chapter generator', 'video chapters', 'description'],
    tasks: ['generate youtube chapters', 'validate video timestamps', 'sort timestamps ascending'],
    relatedIds: ['description-generator', 'video-seo-checklist', 'video-duration'],
  },
  {
    id: 'thumbnail-preview',
    slug: 'youtube-thumbnail-preview-tool',
    path: '/tools/youtube-thumbnail-preview-tool',
    name: 'YouTube Thumbnail Preview Tool',
    shortName: 'Thumbnail Preview',
    category: 'thumbnail-design',
    categoryName: 'Thumbnail & Design Tools',
    filterCategories: ['thumbnail-tools', 'creator-tools'],
    toolType: 'analyzer',
    contentTypes: ['thumbnails', 'long-form'],
    countries: 'all',
    inputFormats: ['JPG', 'PNG', 'WebP', 'GIF'],
    outputFormats: ['Visual Preview'],
    description:
      'Preview how your local thumbnail and title appear across Home Feed, Suggested Sidebar, and Mobile layouts in light or dark mode.',
    seoTitle: 'YouTube Thumbnail Preview Tool — Test Feed, Sidebar & Mobile Views',
    seoDescription:
      'Upload a thumbnail locally in your browser to preview legibility, cropping, and title wrapping across YouTube desktop and mobile feeds.',
    iconName: 'Eye',
    accent: 'red',
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['thumbnail preview', 'feed preview', 'youtube mockup', 'mobile thumbnail test', 'dark mode preview'],
    tasks: ['preview youtube thumbnail', 'test thumbnail readability', 'check title wrapping on mobile'],
    relatedIds: ['thumbnail-checker', 'thumbnail-safe-area', 'ab-title-comparison'],
  },
  {
    id: 'aspect-ratio',
    slug: 'youtube-aspect-ratio-calculator',
    path: '/tools/youtube-aspect-ratio-calculator',
    name: 'YouTube Aspect Ratio Calculator',
    shortName: 'Aspect Ratio Calculator',
    category: 'thumbnail-design',
    categoryName: 'Thumbnail & Design Tools',
    filterCategories: ['thumbnail-tools', 'video-utilities', 'shorts-tools'],
    toolType: 'converter',
    contentTypes: ['thumbnails', 'shorts', 'long-form'],
    countries: 'all',
    inputFormats: ['Pixels'],
    outputFormats: ['Ratio', 'Scaled Dimensions'],
    description:
      'Calculate exact aspect ratios and proportionally scale resolutions for 16:9 videos, 9:16 Shorts, thumbnails, and banners.',
    seoTitle: 'YouTube Aspect Ratio Calculator — 16:9, 9:16 Shorts & Scaling',
    seoDescription:
      'Check exact pixel ratios and scale width or height proportionally for YouTube long-form videos, Shorts, and custom thumbnails.',
    iconName: 'Maximize2',
    accent: 'purple',
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['aspect ratio', '16:9', '9:16', 'resolution scaler', '1920x1080', '1080x1920'],
    tasks: ['calculate aspect ratio', 'scale video dimensions', 'convert 16:9 to 9:16 resolution'],
    relatedIds: ['thumbnail-checker', 'shorts-aspect-checker', 'banner-pfp-checker'],
  },
  {
    id: 'upload-time',
    slug: 'video-upload-time-calculator',
    path: '/tools/video-upload-time-calculator',
    name: 'Video Upload Time Calculator',
    shortName: 'Upload Time Calculator',
    category: 'channel-management',
    categoryName: 'Channel Management Tools',
    filterCategories: ['video-utilities', 'video-planning', 'creator-tools'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['MB / GB', 'Mbps / MB/s'],
    outputFormats: ['Hours', 'Minutes', 'Seconds'],
    description:
      'Estimate how long a video file will take to upload based on file size, internet upload speed, and network overhead.',
    seoTitle: 'Video Upload Time Calculator — Estimate YouTube Upload Duration',
    seoDescription:
      'Calculate estimated upload time from video file size (MB or GB) and connection upload speed (Mbps or MB/s) with realistic overhead.',
    iconName: 'UploadCloud',
    accent: 'emerald',
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['upload time', 'bandwidth', 'mbps', 'gb upload', 'youtube upload speed'],
    tasks: ['estimate video upload time', 'calculate 4k upload duration', 'plan publish lead time'],
    relatedIds: ['file-size', 'upload-schedule', 'bitrate-calculator'],
  },
  {
    id: 'rpm-cpm',
    slug: 'youtube-rpm-cpm-calculator',
    path: '/tools/youtube-rpm-cpm-calculator',
    name: 'YouTube RPM & CPM Calculator',
    shortName: 'RPM & CPM Calculator',
    category: 'monetization',
    categoryName: 'Monetization Tools',
    filterCategories: ['revenue-calculators', 'analytics-calculators'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'shorts', 'channels'],
    countries: 'all',
    inputFormats: ['Number', 'Currency', 'Percentage'],
    outputFormats: ['RPM', 'CPM', 'Currency'],
    description:
      'Compare CPM vs RPM from total views, monetized playbacks, gross ad revenue, and creator revenue share percentage.',
    seoTitle: 'YouTube RPM & CPM Calculator — Compare Ad Rates & Net Share',
    seoDescription:
      'Calculate YouTube CPM and net creator RPM from monetized playbacks, total views, gross ad spend, and configurable revenue share.',
    iconName: 'Percent',
    accent: 'emerald',
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['rpm calculator', 'cpm calculator', 'rpm vs cpm', 'monetized playbacks', 'ad share'],
    tasks: ['calculate youtube rpm', 'calculate youtube cpm', 'compare gross vs net revenue'],
    relatedIds: ['earnings', 'revenue-goal', 'monetization'],
  },
  {
    id: 'shorts-planner',
    slug: 'youtube-shorts-duration-planner',
    path: '/tools/youtube-shorts-duration-planner',
    name: 'YouTube Shorts Duration Planner',
    shortName: 'Shorts Duration Planner',
    category: 'youtube-shorts',
    categoryName: 'YouTube Shorts Tools',
    filterCategories: ['shorts-tools', 'video-planning', 'content-productivity'],
    toolType: 'planner',
    contentTypes: ['shorts'],
    countries: 'all',
    inputFormats: ['Seconds', 'WPM'],
    outputFormats: ['Script Pacing Plan', 'TXT Download'],
    description:
      'Plan speaking word counts and Hook / Body / CTA timing beats for 15s, 30s, 60s, or up to 180s YouTube Shorts.',
    seoTitle: 'YouTube Shorts Duration Planner — Script Word Count & Beat Timer',
    seoDescription:
      'Estimate speaking word count and segment timing for YouTube Shorts based on target length and words-per-minute pace.',
    iconName: 'Smartphone',
    accent: 'red',
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['shorts planner', 'word count', 'script timing', 'wpm', '60 second short', '180s shorts'],
    tasks: ['plan youtube shorts script', 'estimate speaking words per minute', 'time hook and cta'],
    relatedIds: ['shorts-aspect-checker', 'hashtag-generator', 'video-script-outline'],
  },
  {
    id: 'ab-title-comparison',
    slug: 'youtube-ab-title-comparison-tool',
    path: '/tools/youtube-ab-title-comparison-tool',
    name: 'YouTube A/B Title Comparison Tool',
    shortName: 'A/B Title Compare',
    category: 'video-optimization',
    categoryName: 'Video Optimization Tools',
    filterCategories: ['title-description', 'youtube-seo', 'content-productivity'],
    toolType: 'analyzer',
    contentTypes: ['long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['Text'],
    outputFormats: ['Comparison Table', 'Text Report'],
    description:
      'Compare up to 4 title drafts side by side for character length, mobile truncation, numbers, brackets, and clarity.',
    seoTitle: 'YouTube A/B Title Comparison Tool — Truncation & Readability Check',
    seoDescription:
      'Test and compare up to four YouTube video titles side by side with desktop and mobile truncation previews and structural checks.',
    iconName: 'GitCompare',
    accent: 'red',
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['ab title test', 'compare titles', 'title truncation', 'mobile preview', 'title checker'],
    tasks: ['compare youtube titles', 'check mobile title cutoff', 'pick clearer headline'],
    relatedIds: ['title-generator', 'thumbnail-preview', 'ctr-calculator'],
  },
  {
    id: 'video-idea-generator',
    slug: 'youtube-video-idea-generator',
    path: '/tools/youtube-video-idea-generator',
    name: 'YouTube Video Idea Generator',
    shortName: 'Video Idea Generator',
    category: 'youtube-research',
    categoryName: 'YouTube Research Tools',
    filterCategories: ['content-productivity', 'video-planning', 'shorts-tools'],
    toolType: 'generator',
    contentTypes: ['long-form', 'shorts', 'live-streams'],
    countries: 'all',
    inputFormats: ['Niche', 'Format', 'Goal'],
    outputFormats: ['Idea List', 'TXT Download'],
    description:
      'Generate structured video topic ideas locally by niche, format (Shorts, Long-form, Live), and creator objective.',
    seoTitle: 'YouTube Video Idea Generator — Local Brainstorming Templates',
    seoDescription:
      'Brainstorm practical YouTube video ideas tailored to your niche, format, and goal—ready to copy or download for your upload calendar.',
    iconName: 'Lightbulb',
    accent: 'cyan',
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['video ideas', 'content ideas', 'topic generator', 'youtube brainstorming', 'shorts ideas'],
    tasks: ['brainstorm youtube video ideas', 'plan weekly video topics', 'find tutorial or review ideas'],
    relatedIds: ['keyword-planner', 'upload-schedule', 'video-script-outline'],
  },

  /* ===================== 15 NEW PREMIUM STUDIO TOOLS ===================== */
  {
    id: 'views-calculator',
    slug: 'youtube-views-calculator',
    path: '/tools/youtube-views-calculator',
    name: 'YouTube Views Calculator',
    shortName: 'Views Calculator',
    category: 'analytics-performance',
    categoryName: 'Analytics & Performance Tools',
    filterCategories: ['analytics-calculators', 'channel-growth', 'creator-tools'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'shorts', 'channels'],
    countries: 'all',
    inputFormats: ['Number', 'Percentage'],
    outputFormats: ['Views Projection', 'Timeline'],
    description:
      'Project weekly, monthly, quarterly, and yearly YouTube views from daily average views and optional growth rate.',
    seoTitle: 'YouTube Views Calculator — Daily, Monthly & Yearly View Projections',
    seoDescription:
      'Forecast total YouTube channel views over 7, 30, 90, and 365 days and calculate how long it takes to reach your view milestone.',
    iconName: 'Activity',
    accent: 'purple',
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['views calculator', 'view projection', 'monthly views', 'yearly views', 'channel views goal'],
    tasks: ['project monthly youtube views', 'estimate days to 1 million views', 'forecast view growth'],
    relatedIds: ['earnings', 'watch-time', 'subscriber-growth'],
  },
  {
    id: 'ctr-calculator',
    slug: 'click-through-rate-calculator',
    path: '/tools/click-through-rate-calculator',
    name: 'YouTube CTR Calculator',
    shortName: 'CTR Calculator',
    category: 'analytics-performance',
    categoryName: 'Analytics & Performance Tools',
    filterCategories: ['analytics-calculators', 'thumbnail-tools'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'thumbnails', 'channels'],
    countries: 'all',
    inputFormats: ['Number', 'Percentage'],
    outputFormats: ['Percentage', 'Impressions Needed'],
    description:
      'Calculate YouTube impressions click-through rate (CTR), clicks per 1,000 impressions, and impressions needed for a target.',
    seoTitle: 'YouTube CTR Calculator — Impressions Click-Through Rate Formula',
    seoDescription:
      'Compute exact YouTube click-through rate from impressions and clicks, plus estimate how many impressions you need to hit a click goal.',
    iconName: 'MousePointerClick',
    accent: 'cyan',
    popular: true,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['ctr', 'click through rate', 'impressions', 'clicks', 'thumbnail ctr'],
    tasks: ['calculate youtube ctr', 'find clicks per 1000 impressions', 'plan impressions for target clicks'],
    relatedIds: ['thumbnail-preview', 'ab-title-comparison', 'avd-retention-calculator'],
  },
  {
    id: 'avd-retention-calculator',
    slug: 'audience-retention-calculator',
    path: '/tools/audience-retention-calculator',
    name: 'YouTube Audience Retention Calculator',
    shortName: 'Retention Calculator',
    category: 'analytics-performance',
    categoryName: 'Analytics & Performance Tools',
    filterCategories: ['analytics-calculators', 'creator-tools'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['Duration', 'Number'],
    outputFormats: ['Percentage', 'AVD'],
    description:
      'Calculate average view duration (AVD), average percentage viewed, and estimated drop-off percentage from watch minutes.',
    seoTitle: 'YouTube Audience Retention Calculator — AVD & Percentage Viewed',
    seoDescription:
      'Convert total views, watch minutes, and video length into average view duration (AVD) and percentage viewed accurately.',
    iconName: 'Gauge',
    accent: 'cyan',
    popular: false,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['retention', 'avd', 'average percentage viewed', 'watch minutes', 'drop off'],
    tasks: ['calculate audience retention', 'find average view duration', 'check video watch percentage'],
    relatedIds: ['watch-time', 'ctr-calculator', 'engagement'],
  },
  {
    id: 'views-to-subscribers',
    slug: 'views-to-subscribers-calculator',
    path: '/tools/views-to-subscribers-calculator',
    name: 'Views to Subscribers Calculator',
    shortName: 'Views to Subscribers',
    category: 'channel-growth',
    categoryName: 'Channel Growth Tools',
    filterCategories: ['channel-growth', 'analytics-calculators'],
    toolType: 'calculator',
    contentTypes: ['channels', 'long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['Number'],
    outputFormats: ['Conversion Rate', 'Views Needed'],
    description:
      'Measure your view-to-subscriber conversion rate, views required per subscriber, and views needed for your next goal.',
    seoTitle: 'Views to Subscribers Calculator — Channel Conversion Rate',
    seoDescription:
      'Calculate how many YouTube views convert into one new subscriber and project total views required to hit your subscriber target.',
    iconName: 'Users',
    accent: 'pink',
    popular: false,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['views to subscribers', 'conversion rate', 'subs per 1000 views', 'subscriber growth'],
    tasks: ['calculate sub conversion rate', 'find views needed per subscriber', 'project views for 1000 subs'],
    relatedIds: ['subscriber-growth', 'views-calculator', 'monetization'],
  },
  {
    id: 'bitrate-calculator',
    slug: 'video-bitrate-calculator',
    path: '/tools/video-bitrate-calculator',
    name: 'YouTube Video Bitrate Calculator',
    shortName: 'Bitrate Calculator',
    category: 'video-editing',
    categoryName: 'Video Editing Tools',
    filterCategories: ['video-utilities', 'creator-tools'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['MB', 'Duration', 'kbps'],
    outputFormats: ['Mbps', 'kbps'],
    description:
      'Find the exact video export bitrate (Mbps/kbps) required to hit a target file size for a given duration and audio bitrate.',
    seoTitle: 'YouTube Video Bitrate Calculator — Target File Size to Mbps',
    seoDescription:
      'Calculate optimal video export bitrate from target file size, duration, and audio bitrate with resolution suitability notes.',
    iconName: 'Sliders',
    accent: 'amber',
    popular: false,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['bitrate calculator', 'mbps', 'video export', 'h264 bitrate', '1080p', '4k bitrate'],
    tasks: ['calculate video export bitrate', 'fit video under file size limit', 'compare 1080p vs 4k bitrate'],
    relatedIds: ['file-size', 'audio-bitrate-calculator', 'upload-time'],
  },
  {
    id: 'banner-pfp-checker',
    slug: 'youtube-banner-profile-checker',
    path: '/tools/youtube-banner-profile-checker',
    name: 'YouTube Banner & Profile Safe Zone Checker',
    shortName: 'Banner & PFP Checker',
    category: 'channel-branding',
    categoryName: 'YouTube Channel Branding Tools',
    filterCategories: ['thumbnail-tools', 'creator-tools'],
    toolType: 'checker',
    contentTypes: ['channels', 'thumbnails'],
    countries: 'all',
    inputFormats: ['JPG', 'PNG', 'WebP'],
    outputFormats: ['Safe-Zone Preview'],
    description:
      'Preview your YouTube channel banner across TV (2560×1440), Desktop, and Mobile safe areas plus circular profile picture crop locally.',
    seoTitle: 'YouTube Banner & Profile Picture Safe Zone Checker',
    seoDescription:
      'Verify YouTube channel art across TV, desktop, and mobile safe zones (1546×423) and preview circular avatar cropping locally in your browser.',
    iconName: 'ShieldCheck',
    accent: 'purple',
    popular: true,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['channel banner', '2560x1440', 'safe area', 'profile picture', 'pfp crop', 'channel art'],
    tasks: ['check youtube banner safe area', 'preview mobile banner crop', 'test circular profile picture'],
    relatedIds: ['thumbnail-safe-area', 'channel-name-generator', 'channel-description-generator'],
  },
  {
    id: 'thumbnail-safe-area',
    slug: 'thumbnail-safe-area-checker',
    path: '/tools/thumbnail-safe-area-checker',
    name: 'Thumbnail Safe Area & Timestamp Overlay Checker',
    shortName: 'Thumbnail Safe Area',
    category: 'thumbnail-design',
    categoryName: 'Thumbnail & Design Tools',
    filterCategories: ['thumbnail-tools', 'creator-tools'],
    toolType: 'checker',
    contentTypes: ['thumbnails', 'long-form'],
    countries: 'all',
    inputFormats: ['JPG', 'PNG', 'WebP'],
    outputFormats: ['Overlay Preview'],
    description:
      'Overlay YouTube’s bottom-right duration timestamp badge, Watch Later icons, and rule-of-thirds guides on your thumbnail locally.',
    seoTitle: 'YouTube Thumbnail Safe Area Checker — Timestamp Overlap Test',
    seoDescription:
      'Check if YouTube’s video duration badge or hover controls cover important text on your thumbnail using local browser overlays.',
    iconName: 'Eye',
    accent: 'purple',
    popular: false,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['thumbnail safe area', 'timestamp overlap', 'duration badge', 'rule of thirds', 'thumbnail overlay'],
    tasks: ['check bottom right timestamp cover', 'overlay rule of thirds grid', 'inspect thumbnail text clearance'],
    relatedIds: ['thumbnail-checker', 'thumbnail-preview', 'banner-pfp-checker'],
  },
  {
    id: 'srt-validator',
    slug: 'srt-subtitle-validator',
    path: '/tools/srt-subtitle-validator',
    name: 'SRT Subtitle Validator & Cleaner',
    shortName: 'SRT Validator',
    category: 'audio-subtitles',
    categoryName: 'Audio & Subtitle Tools',
    filterCategories: ['video-utilities', 'content-productivity', 'creator-tools'],
    toolType: 'checker',
    contentTypes: ['long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['SRT Text'],
    outputFormats: ['Clean SRT', 'Plain Transcript'],
    description:
      'Validate SRT cue timestamps, detect overlapping captions, renumber blocks cleanly, and extract plain transcripts locally.',
    seoTitle: 'SRT Subtitle Validator & Formatter — Fix Overlaps & Extract Text',
    seoDescription:
      'Validate YouTube SRT subtitle timestamps, catch overlapping captions, auto-renumber cues, and export clean SRT or plain transcript text.',
    iconName: 'Subtitles',
    accent: 'purple',
    popular: false,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['srt validator', 'subtitle checker', 'captions', 'srt to text', 'youtube subtitles'],
    tasks: ['validate srt file', 'fix overlapping subtitle cues', 'convert srt to plain transcript'],
    relatedIds: ['audio-bitrate-calculator', 'chapter-generator', 'description-generator'],
  },
  {
    id: 'audio-bitrate-calculator',
    slug: 'audio-bitrate-calculator',
    path: '/tools/audio-bitrate-calculator',
    name: 'Audio Bitrate & File Size Calculator',
    shortName: 'Audio Bitrate Calc',
    category: 'audio-subtitles',
    categoryName: 'Audio & Subtitle Tools',
    filterCategories: ['video-utilities', 'creator-tools'],
    toolType: 'calculator',
    contentTypes: ['long-form', 'live-streams'],
    countries: 'all',
    inputFormats: ['Duration', 'kbps', 'Sample Rate'],
    outputFormats: ['MB', 'GB', 'WAV Comparison'],
    description:
      'Estimate compressed AAC/MP3 audio sizes alongside uncompressed 16-bit and 24-bit WAV podcast/voiceover track sizes.',
    seoTitle: 'Audio Bitrate & File Size Calculator — MP3, AAC & WAV Estimator',
    seoDescription:
      'Compare compressed audio bitrate sizes against uncompressed 16-bit and 24-bit WAV recordings for YouTube voiceovers and podcasts.',
    iconName: 'Headphones',
    accent: 'purple',
    popular: false,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['audio bitrate', 'wav size', 'mp3 size', 'aac', 'podcast file size', 'voiceover'],
    tasks: ['calculate audio file size', 'compare wav vs mp3 storage', 'plan podcast storage'],
    relatedIds: ['srt-validator', 'bitrate-calculator', 'file-size'],
  },
  {
    id: 'channel-name-generator',
    slug: 'channel-name-generator',
    path: '/tools/channel-name-generator',
    name: 'YouTube Channel Name & Handle Generator',
    shortName: 'Channel Name Generator',
    category: 'channel-branding',
    categoryName: 'YouTube Channel Branding Tools',
    filterCategories: ['channel-growth', 'content-productivity'],
    toolType: 'generator',
    contentTypes: ['channels'],
    countries: 'all',
    inputFormats: ['Niche', 'Style'],
    outputFormats: ['Names', '@Handles'],
    description:
      'Generate memorable YouTube channel name concepts and formatted @handle suggestions by style (Modern, Creator, Studio, Short).',
    seoTitle: 'YouTube Channel Name & @Handle Generator — Branding Ideas',
    seoDescription:
      'Create clean YouTube channel name ideas and valid @handle suggestions tailored to your niche and brand style locally.',
    iconName: 'Sparkles',
    accent: 'purple',
    popular: true,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['channel name generator', 'youtube handle', 'branding', 'creator name ideas'],
    tasks: ['generate youtube channel names', 'format valid youtube handles', 'brainstorm niche brand names'],
    relatedIds: ['channel-description-generator', 'banner-pfp-checker', 'video-idea-generator'],
  },
  {
    id: 'channel-description-generator',
    slug: 'channel-description-generator',
    path: '/tools/channel-description-generator',
    name: 'YouTube Channel About Description Generator',
    shortName: 'Channel About Builder',
    category: 'channel-branding',
    categoryName: 'YouTube Channel Branding Tools',
    filterCategories: ['title-description', 'youtube-seo'],
    toolType: 'generator',
    contentTypes: ['channels'],
    countries: 'all',
    inputFormats: ['Text'],
    outputFormats: ['Formatted About Bio', 'TXT Download'],
    description:
      'Build a polished YouTube Channel About section with audience value points, upload schedule, business email, and links.',
    seoTitle: 'YouTube Channel About Description Generator — Clean Bio Builder',
    seoDescription:
      'Generate a structured YouTube About page description with character limit tracking (1,000 chars), upload schedule, and contact info.',
    iconName: 'FileText',
    accent: 'purple',
    popular: false,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['channel description', 'youtube about', 'channel bio', '1000 character bio'],
    tasks: ['write youtube channel about page', 'structure channel bio', 'check 1000 char limit'],
    relatedIds: ['channel-name-generator', 'banner-pfp-checker', 'description-generator'],
  },
  {
    id: 'video-seo-checklist',
    slug: 'video-seo-checklist',
    path: '/tools/video-seo-checklist',
    name: 'YouTube Video SEO Pre-Publish Checklist',
    shortName: 'Video SEO Checklist',
    category: 'creator-productivity',
    categoryName: 'Creator Productivity Tools',
    filterCategories: ['youtube-seo', 'content-productivity', 'creator-tools'],
    toolType: 'tracker',
    contentTypes: ['long-form', 'shorts', 'live-streams'],
    countries: 'all',
    inputFormats: ['Checkboxes'],
    outputFormats: ['Progress %', 'Exportable Summary'],
    description:
      'Run through an interactive pre-publish checklist saved in your browser covering titles, thumbnails, chapters, captions, and cards.',
    seoTitle: 'YouTube Video SEO Checklist — Interactive Pre-Publish Tracker',
    seoDescription:
      'Use a persistent browser checklist to double-check every video’s SEO metadata, thumbnail readability, end screens, captions, and monetization before publishing.',
    iconName: 'CheckSquare',
    accent: 'amber',
    popular: false,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['seo checklist', 'upload checklist', 'pre publish checklist', 'youtube workflow'],
    tasks: ['verify video before publishing', 'track upload workflow steps', 'audit video metadata'],
    relatedIds: ['title-generator', 'chapter-generator', 'srt-validator'],
  },
  {
    id: 'video-script-outline',
    slug: 'video-script-outline-generator',
    path: '/tools/video-script-outline-generator',
    name: 'Video Script Outline & Pacing Generator',
    shortName: 'Script Outline Builder',
    category: 'content-planning',
    categoryName: 'Content Planning Tools',
    filterCategories: ['video-planning', 'content-productivity'],
    toolType: 'planner',
    contentTypes: ['long-form'],
    countries: 'all',
    inputFormats: ['Topic', 'Minutes', 'WPM'],
    outputFormats: ['Timed Outline', 'TXT Download'],
    description:
      'Turn any topic and target length into a timed Tutorial, Review, Story, or Listicle script outline with word count budgets.',
    seoTitle: 'YouTube Script Outline Generator — Timed Beats & Word Counts',
    seoDescription:
      'Create timed YouTube video script outlines with estimated word counts per section based on your speaking pace (WPM).',
    iconName: 'FileText',
    accent: 'blue',
    popular: false,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['script outline', 'video pacing', 'word count', 'youtube script template'],
    tasks: ['outline youtube video script', 'calculate speaking word budget', 'time tutorial sections'],
    relatedIds: ['upload-schedule', 'shorts-planner', 'chapter-generator'],
  },
  {
    id: 'keyword-planner',
    slug: 'youtube-keyword-planner',
    path: '/tools/youtube-keyword-planner',
    name: 'YouTube Keyword Modifier Planner',
    shortName: 'Keyword Planner',
    category: 'youtube-research',
    categoryName: 'YouTube Research Tools',
    filterCategories: ['youtube-seo', 'hashtag-tag', 'content-productivity'],
    toolType: 'generator',
    contentTypes: ['long-form', 'shorts'],
    countries: 'all',
    inputFormats: ['Seed Topic', 'Audience', 'Year'],
    outputFormats: ['Keyword Matrix', 'TXT/CSV Download'],
    description:
      'Expand a seed topic into clean, practical long-tail keyword angles for tutorials, comparisons, reviews, and beginner guides.',
    seoTitle: 'YouTube Keyword Planner — Long-Tail Topic & Modifier Matrix',
    seoDescription:
      'Generate practical long-tail YouTube keyword phrases from your seed topic and audience without fabricated search volumes.',
    iconName: 'Compass',
    accent: 'cyan',
    popular: true,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['keyword planner', 'long tail keywords', 'youtube research', 'topic modifiers'],
    tasks: ['expand seed youtube keyword', 'find long tail tutorial ideas', 'export keyword list'],
    relatedIds: ['tag-generator', 'title-generator', 'video-idea-generator'],
  },
  {
    id: 'shorts-aspect-checker',
    slug: 'shorts-aspect-ratio-checker',
    path: '/tools/shorts-aspect-ratio-checker',
    name: 'YouTube Shorts Aspect & Duration Checker',
    shortName: 'Shorts Spec Checker',
    category: 'youtube-shorts',
    categoryName: 'YouTube Shorts Tools',
    filterCategories: ['shorts-tools', 'video-utilities', 'creator-tools'],
    toolType: 'checker',
    contentTypes: ['shorts'],
    countries: 'all',
    inputFormats: ['Width', 'Height', 'Seconds'],
    outputFormats: ['Eligibility Report'],
    description:
      'Verify whether your video dimensions (vertical 9:16 or square 1:1) and length (up to 180s) meet YouTube Shorts formatting rules.',
    seoTitle: 'YouTube Shorts Aspect Ratio & Duration Checker (9:16 & 180s)',
    seoDescription:
      'Check if your video resolution and duration qualify cleanly as a YouTube Short (vertical or square, up to 3 minutes).',
    iconName: 'Smartphone',
    accent: 'red',
    popular: false,
    status: 'published',
    addedDate: '2026-12-21',
    keywords: ['shorts checker', '9:16', '1080x1920', '180 seconds', 'shorts specs'],
    tasks: ['verify shorts aspect ratio', 'check shorts max duration', 'confirm 1080x1920 export'],
    relatedIds: ['shorts-planner', 'aspect-ratio', 'hashtag-generator'],
  },
];

/**
 * Only published tools are exposed publicly in search, listings, and sitemap.
 */
export const TOOLS: ToolItem[] = ALL_TOOLS_CATALOG.filter((tool) => tool.status === 'published');

export function getToolById(id: string): ToolItem | undefined {
  return TOOLS.find((t) => t.id === id);
}

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsInCategory(categoryId: CategoryId): ToolItem[] {
  return TOOLS.filter((t) => t.category === categoryId);
}

export function getRelatedTools(tool: ToolItem): ToolItem[] {
  return tool.relatedIds
    .map((id) => getToolById(id))
    .filter((item): item is ToolItem => Boolean(item));
}

export function getFeaturedTools(): ToolItem[] {
  return FEATURED_TOOL_IDS.map((id) => getToolById(id)).filter((t): t is ToolItem => Boolean(t));
}

export function getRecentlyAddedTools(limit = 6): ToolItem[] {
  return [...TOOLS]
    .sort((a, b) => b.addedDate.localeCompare(a.addedDate))
    .slice(0, limit);
}

export function isToolAvailableInCountry(tool: ToolItem, countrySlug: string): boolean {
  if (countrySlug === 'all' || tool.countries === 'all') return true;
  return tool.countries.includes(countrySlug);
}

export function getToolsForCountry(countrySlug: string): ToolItem[] {
  return TOOLS.filter((t) => isToolAvailableInCountry(t, countrySlug));
}

export interface AdvancedFilterParams {
  query?: string;
  country?: string; // 'all' or country slug
  primaryCategory?: CategoryId | 'all';
  filterCategory?: FilterCategory;
  toolType?: ToolType | 'all';
  contentType?: ContentType | 'all';
  sort?: SortOption;
}

export function filterAndSortTools(params: AdvancedFilterParams): ToolItem[] {
  const {
    query = '',
    country = 'all',
    primaryCategory = 'all',
    filterCategory = 'all',
    toolType = 'all',
    contentType = 'all',
    sort = 'relevant',
  } = params;

  const normalized = query.trim().toLowerCase();
  const countryObj = country !== 'all' ? COUNTRIES.find((c) => c.slug === country) : undefined;

  const scored: Array<{ tool: ToolItem; score: number }> = [];

  for (const tool of TOOLS) {
    if (!isToolAvailableInCountry(tool, country)) continue;
    if (primaryCategory !== 'all' && tool.category !== primaryCategory) continue;
    if (filterCategory !== 'all' && !tool.filterCategories.includes(filterCategory)) continue;
    if (toolType !== 'all' && tool.toolType !== toolType) continue;
    if (contentType !== 'all' && !tool.contentTypes.includes(contentType)) continue;

    if (!normalized) {
      scored.push({ tool, score: (tool.featured ? 20 : 0) + (tool.popular ? 10 : 0) });
      continue;
    }

    const countryText =
      tool.countries === 'all'
        ? COUNTRIES.map((c) => `${c.name} ${c.shortName} ${c.currency}`).join(' ')
        : tool.countries.join(' ');

    const haystack = [
      tool.name,
      tool.shortName,
      tool.categoryName,
      tool.description,
      tool.toolType,
      ...tool.filterCategories.map((c) => c.replace(/-/g, ' ')),
      ...tool.contentTypes.map((c) => c.replace(/-/g, ' ')),
      ...tool.inputFormats,
      ...tool.outputFormats,
      ...tool.keywords,
      ...tool.tasks,
      countryObj ? `${countryObj.name} ${countryObj.currency}` : countryText,
    ]
      .join(' ')
      .toLowerCase();

    const words = normalized.split(/\s+/).filter(Boolean);
    if (!words.every((w) => haystack.includes(w))) {
      continue;
    }

    let score = 0;
    const lowerName = tool.name.toLowerCase();
    if (lowerName === normalized) score += 100;
    else if (lowerName.includes(normalized)) score += 60;
    if (tool.shortName.toLowerCase().includes(normalized)) score += 35;
    if (tool.keywords.some((k) => k.includes(normalized))) score += 25;
    if (tool.featured) score += 5;
    scored.push({ tool, score });
  }

  scored.sort((a, b) => {
    if (sort === 'alphabetical') {
      return a.tool.name.localeCompare(b.tool.name);
    }
    if (sort === 'recent') {
      const dateCmp = b.tool.addedDate.localeCompare(a.tool.addedDate);
      return dateCmp !== 0 ? dateCmp : a.tool.name.localeCompare(b.tool.name);
    }
    if (b.score !== a.score) return b.score - a.score;
    return a.tool.name.localeCompare(b.tool.name);
  });

  return scored.map((item) => item.tool);
}

export function searchTools(query: string, categoryFilter: CategoryId | 'all' = 'all'): ToolItem[] {
  return filterAndSortTools({ query, primaryCategory: categoryFilter });
}

export function getSearchSuggestions(query: string, limit = 6): string[] {
  const normalized = query.trim().toLowerCase();
  const baseSuggestions = [
    'Earnings Calculator',
    'Views Calculator',
    'Tags Generator',
    'Hashtag Generator',
    'Thumbnail Preview',
    'CTR Calculator',
    'Channel Name Generator',
    'SRT Validator',
    'Keyword Planner',
    'Bitrate Calculator',
  ];

  if (!normalized) return baseSuggestions.slice(0, limit);

  const matches = new Set<string>();
  for (const tool of TOOLS) {
    if (tool.name.toLowerCase().includes(normalized)) matches.add(tool.name);
    for (const kw of tool.keywords) {
      if (kw.toLowerCase().includes(normalized) && matches.size < limit * 2) {
        matches.add(kw.charAt(0).toUpperCase() + kw.slice(1));
      }
    }
  }
  return Array.from(matches).slice(0, limit);
}

export const HOMEPAGE_FAQS = [
  {
    question: 'Are YouTube earnings and revenue calculators exact?',
    answer:
      'No. Earnings, RPM/CPM, and revenue goal calculations are mathematical estimates based on the numbers you enter. Actual YouTube creator revenue fluctuates by audience geography, niche, seasonality, watch time, ad formats, YouTube Premium share, and viewer ad-blocking.',
  },
  {
    question: 'Do all tools work worldwide across the 10 listed countries?',
    answer:
      'Yes. YouTube creator tools work globally. Country pages localize currency formatting (INR, USD, GBP, CAD, AUD, EUR, AED, SGD, JPY), time zone labels, and regional language notes without inventing artificial country-specific differences.',
  },
  {
    question: 'Do thumbnail, banner, and SRT checker tools upload my files to a server?',
    answer:
      'No. All image checkers (thumbnail size, preview, safe area, banner/PFP crop) and SRT validators run entirely inside your browser using local JavaScript APIs. Your files never leave your device.',
  },
  {
    question: 'Are AI or live YouTube Data API calls used by the generators?',
    answer:
      'No. Title, description, tag, hashtag, chapter, channel name, script outline, keyword matrix, and video idea generators use practical local templates and rule-based formatting so they work immediately without fabricating live YouTube views, CTR scores, or search volume.',
  },
  {
    question: 'Why does RajYouTubeBox.online focus on tools only?',
    answer:
      'RajYouTubeBox.online is strictly a tools-only utility platform built for fast calculations, generation, and workflow planning. Detailed guides and educational articles belong separately on RajYouTubeBox.info.',
  },
  {
    question: 'Is RajYouTubeBox officially affiliated with YouTube or Google?',
    answer:
      'No. RajYouTubeBox is an independent creator tools platform built as part of the RajToolBox Network and is not affiliated with, endorsed by, or operated by YouTube or Google.',
  },
];
