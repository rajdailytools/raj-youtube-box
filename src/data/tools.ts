import { COUNTRIES } from './countries';

export type CategoryId =
  | 'youtube-analytics'
  | 'video-planning'
  | 'thumbnail-design'
  | 'channel-growth'
  | 'creator-utilities';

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
  | 'Lightbulb';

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
    id: 'youtube-analytics',
    name: 'YouTube Analytics',
    description: 'Estimate revenue, RPM/CPM, watch time, engagement rates, and view targets with clear formulas.',
    iconName: 'BarChart3',
  },
  {
    id: 'video-planning',
    name: 'Video Planning',
    description: 'Build upload schedules, Shorts pacing plans, video ideas, chapters, and playlist durations.',
    iconName: 'CalendarClock',
  },
  {
    id: 'thumbnail-design',
    name: 'Thumbnail & Design',
    description: 'Inspect dimensions, preview feed layouts, and calculate aspect ratios directly in your browser.',
    iconName: 'Image',
  },
  {
    id: 'channel-growth',
    name: 'Channel Growth',
    description: 'Optimize titles, descriptions, tags, hashtags, subscriber milestones, and monetization progress.',
    iconName: 'TrendingUp',
  },
  {
    id: 'creator-utilities',
    name: 'Creator Utilities',
    description: 'Estimate rendered video file sizes, upload durations, and technical export requirements.',
    iconName: 'Wrench',
  },
];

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
  /* ===================== EXISTING 10 CORE TOOLS (PRESERVED) ===================== */
  {
    id: 'earnings',
    slug: 'youtube-earnings-calculator',
    path: '/tools/youtube-earnings-calculator',
    name: 'YouTube Earnings Calculator',
    shortName: 'Earnings Calculator',
    category: 'youtube-analytics',
    categoryName: 'YouTube Analytics',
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
    category: 'youtube-analytics',
    categoryName: 'YouTube Analytics',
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
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-05',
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
    categoryName: 'Thumbnail & Design',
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
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['thumbnail', '1280x720', 'aspect ratio', '16:9', 'image size', '2mb', 'checker'],
    tasks: ['verify thumbnail dimensions', 'check thumbnail aspect ratio', 'inspect thumbnail file size'],
    relatedIds: ['thumbnail-preview', 'aspect-ratio', 'file-size'],
  },
  {
    id: 'video-duration',
    slug: 'video-duration-calculator',
    path: '/tools/video-duration-calculator',
    name: 'YouTube Video Duration Calculator',
    shortName: 'Video Duration Calculator',
    category: 'video-planning',
    categoryName: 'Video Planning',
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
    popular: true,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['duration', 'length', 'playlist length', 'time calculator', 'hours minutes seconds'],
    tasks: ['add video durations', 'calculate playlist total time', 'convert video time units'],
    relatedIds: ['watch-time', 'shorts-planner', 'file-size'],
  },
  {
    id: 'upload-schedule',
    slug: 'youtube-upload-schedule-planner',
    path: '/tools/youtube-upload-schedule-planner',
    name: 'YouTube Upload Schedule Planner',
    shortName: 'Upload Schedule Planner',
    category: 'video-planning',
    categoryName: 'Video Planning',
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
    popular: true,
    featured: true,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['schedule', 'calendar', 'upload planner', 'content calendar', 'posting frequency', 'batching'],
    tasks: ['plan youtube upload dates', 'create posting calendar', 'organize weekly video schedule'],
    relatedIds: ['video-idea-generator', 'shorts-planner', 'chapter-generator'],
  },
  {
    id: 'engagement',
    slug: 'youtube-engagement-calculator',
    path: '/tools/youtube-engagement-calculator',
    name: 'YouTube Engagement Rate Calculator',
    shortName: 'Engagement Rate Calculator',
    category: 'youtube-analytics',
    categoryName: 'YouTube Analytics',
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
    popular: false,
    status: 'published',
    addedDate: '2026-12-05',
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
    popular: false,
    status: 'published',
    addedDate: '2026-12-05',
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
    popular: false,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['file size', 'bitrate', 'mbps', 'kbps', 'export size', '4k', '1080p', 'storage'],
    tasks: ['estimate video export file size', 'calculate bitrate storage', 'check upload bandwidth size'],
    relatedIds: ['upload-time', 'aspect-ratio', 'video-duration'],
  },
  {
    id: 'revenue-goal',
    slug: 'youtube-revenue-goal-calculator',
    path: '/tools/youtube-revenue-goal-calculator',
    name: 'YouTube Revenue Goal Calculator',
    shortName: 'Revenue Goal Calculator',
    category: 'youtube-analytics',
    categoryName: 'YouTube Analytics',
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
    popular: false,
    status: 'published',
    addedDate: '2026-12-05',
    keywords: ['revenue goal', 'target income', 'views needed', 'rpm calculator', 'income goal'],
    tasks: ['calculate views needed for income goal', 'plan revenue targets', 'estimate required monthly views'],
    relatedIds: ['earnings', 'rpm-cpm', 'subscriber-growth'],
  },

  /* ===================== 12 NEW INTERNATIONAL CREATOR TOOLS ===================== */
  {
    id: 'title-generator',
    slug: 'youtube-title-generator',
    path: '/tools/youtube-title-generator',
    name: 'YouTube Title Generator',
    shortName: 'Title Generator',
    category: 'channel-growth',
    categoryName: 'Channel Growth',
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
    category: 'channel-growth',
    categoryName: 'Channel Growth',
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
    category: 'channel-growth',
    categoryName: 'Channel Growth',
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
    popular: true,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['tag generator', 'youtube tags', 'video tags', 'seo tags', 'keywords', '500 characters'],
    tasks: ['generate youtube tags', 'check 500 char tag limit', 'export comma separated video tags'],
    relatedIds: ['hashtag-generator', 'title-generator', 'description-generator'],
  },
  {
    id: 'hashtag-generator',
    slug: 'youtube-hashtag-generator',
    path: '/tools/youtube-hashtag-generator',
    name: 'YouTube Hashtag Generator',
    shortName: 'Hashtag Generator',
    category: 'channel-growth',
    categoryName: 'Channel Growth',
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
    popular: false,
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
    category: 'video-planning',
    categoryName: 'Video Planning',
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
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['chapters', 'timestamps', '00:00', 'chapter generator', 'video chapters', 'description'],
    tasks: ['generate youtube chapters', 'validate video timestamps', 'sort timestamps ascending'],
    relatedIds: ['description-generator', 'video-duration', 'upload-schedule'],
  },
  {
    id: 'thumbnail-preview',
    slug: 'youtube-thumbnail-preview-tool',
    path: '/tools/youtube-thumbnail-preview-tool',
    name: 'YouTube Thumbnail Preview Tool',
    shortName: 'Thumbnail Preview',
    category: 'thumbnail-design',
    categoryName: 'Thumbnail & Design',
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
    popular: true,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['thumbnail preview', 'feed preview', 'youtube mockup', 'mobile thumbnail test', 'dark mode preview'],
    tasks: ['preview youtube thumbnail', 'test thumbnail readability', 'check title wrapping on mobile'],
    relatedIds: ['thumbnail-checker', 'ab-title-comparison', 'aspect-ratio'],
  },
  {
    id: 'aspect-ratio',
    slug: 'youtube-aspect-ratio-calculator',
    path: '/tools/youtube-aspect-ratio-calculator',
    name: 'YouTube Aspect Ratio Calculator',
    shortName: 'Aspect Ratio Calculator',
    category: 'thumbnail-design',
    categoryName: 'Thumbnail & Design',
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
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['aspect ratio', '16:9', '9:16', 'resolution scaler', '1920x1080', '1080x1920'],
    tasks: ['calculate aspect ratio', 'scale video dimensions', 'convert 16:9 to 9:16 resolution'],
    relatedIds: ['thumbnail-checker', 'thumbnail-preview', 'file-size'],
  },
  {
    id: 'upload-time',
    slug: 'video-upload-time-calculator',
    path: '/tools/video-upload-time-calculator',
    name: 'Video Upload Time Calculator',
    shortName: 'Upload Time Calculator',
    category: 'creator-utilities',
    categoryName: 'Creator Utilities',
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
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['upload time', 'bandwidth', 'mbps', 'gb upload', 'youtube upload speed'],
    tasks: ['estimate video upload time', 'calculate 4k upload duration', 'plan publish lead time'],
    relatedIds: ['file-size', 'upload-schedule', 'video-duration'],
  },
  {
    id: 'rpm-cpm',
    slug: 'youtube-rpm-cpm-calculator',
    path: '/tools/youtube-rpm-cpm-calculator',
    name: 'YouTube RPM & CPM Calculator',
    shortName: 'RPM & CPM Calculator',
    category: 'youtube-analytics',
    categoryName: 'YouTube Analytics',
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
    category: 'video-planning',
    categoryName: 'Video Planning',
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
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['shorts planner', 'word count', 'script timing', 'wpm', '60 second short', '180s shorts'],
    tasks: ['plan youtube shorts script', 'estimate speaking words per minute', 'time hook and cta'],
    relatedIds: ['hashtag-generator', 'title-generator', 'aspect-ratio'],
  },
  {
    id: 'ab-title-comparison',
    slug: 'youtube-ab-title-comparison-tool',
    path: '/tools/youtube-ab-title-comparison-tool',
    name: 'YouTube A/B Title Comparison Tool',
    shortName: 'A/B Title Compare',
    category: 'channel-growth',
    categoryName: 'Channel Growth',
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
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['ab title test', 'compare titles', 'title truncation', 'mobile preview', 'title checker'],
    tasks: ['compare youtube titles', 'check mobile title cutoff', 'pick clearer headline'],
    relatedIds: ['title-generator', 'thumbnail-preview', 'description-generator'],
  },
  {
    id: 'video-idea-generator',
    slug: 'youtube-video-idea-generator',
    path: '/tools/youtube-video-idea-generator',
    name: 'YouTube Video Idea Generator',
    shortName: 'Video Idea Generator',
    category: 'video-planning',
    categoryName: 'Video Planning',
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
    popular: false,
    status: 'published',
    addedDate: '2026-12-18',
    keywords: ['video ideas', 'content ideas', 'topic generator', 'youtube brainstorming', 'shorts ideas'],
    tasks: ['brainstorm youtube video ideas', 'plan weekly video topics', 'find tutorial or review ideas'],
    relatedIds: ['upload-schedule', 'title-generator', 'shorts-planner'],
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

export function getRelatedTools(tool: ToolItem): ToolItem[] {
  return tool.relatedIds
    .map((id) => getToolById(id))
    .filter((item): item is ToolItem => Boolean(item));
}

export function getFeaturedTools(): ToolItem[] {
  return TOOLS.filter((t) => t.featured);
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
    // 'relevant'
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
    'YouTube Title Generator',
    'Earnings Calculator',
    'Thumbnail Preview',
    'Tag Generator',
    'Watch Time Calculator',
    'Shorts Duration Planner',
    'Upload Schedule Planner',
    'Chapter Generator',
    'RPM & CPM Calculator',
    'Video File Size',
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
    question: 'Do thumbnail checker and preview tools upload my images to a server?',
    answer:
      'No. Your thumbnail file is inspected and previewed entirely inside your browser using local JavaScript APIs. Your image never leaves your device.',
  },
  {
    question: 'Are AI or live YouTube Data API calls used by the generators?',
    answer:
      'No. Title, description, tag, hashtag, chapter, and video idea generators use practical local templates and rule-based formatting so they work immediately without fabricating live YouTube views, search volume, or trending scores.',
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
