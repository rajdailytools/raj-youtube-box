export interface CurrencyOption {
  code: string;
  symbol: string;
  name: string;
  locale: string;
}

export const CURRENCIES: CurrencyOption[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar', locale: 'en-US' },
  { code: 'EUR', symbol: '€', name: 'Euro', locale: 'de-DE' },
  { code: 'GBP', symbol: '£', name: 'British Pound', locale: 'en-GB' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', locale: 'en-IN' },
  { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', locale: 'en-CA' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', locale: 'en-AU' },
  { code: 'AED', symbol: 'AED ', name: 'UAE Dirham', locale: 'en-AE' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', locale: 'en-SG' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', locale: 'ja-JP' },
];

export function formatCurrency(amount: number, currencyCode: string): string {
  const currency = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
  try {
    return new Intl.NumberFormat(currency.locale, {
      style: 'currency',
      currency: currency.code,
      maximumFractionDigits: currency.code === 'JPY' ? 0 : 2,
      minimumFractionDigits: currency.code === 'JPY' ? 0 : 2,
    }).format(amount);
  } catch {
    return `${currency.symbol}${amount.toFixed(2)}`;
  }
}

export function formatNumber(value: number, maxFractionDigits = 2): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: maxFractionDigits,
  }).format(value);
}

/* ============================================================================
 * TOOL 1: YouTube Earnings Calculator
 * Formula: Revenue = (Views / 1000) * RPM
 * ============================================================================ */
export interface EarningsResult {
  daily: number;
  weekly: number;
  monthly: number;
  yearly: number;
  dailyViews: number;
  monthlyViews: number;
  yearlyViews: number;
  rpm: number;
}

export function calculateEarnings(
  dailyViews: number,
  rpm: number
): { result?: EarningsResult; error?: string } {
  if (!Number.isFinite(dailyViews) || dailyViews < 0) {
    return { error: 'Daily views must be zero or a positive number.' };
  }
  if (!Number.isFinite(rpm) || rpm < 0) {
    return { error: 'Estimated RPM must be zero or a positive number.' };
  }
  const daily = (dailyViews / 1000) * rpm;
  return {
    result: {
      daily,
      weekly: daily * 7,
      monthly: daily * 30,
      yearly: daily * 365,
      dailyViews,
      monthlyViews: dailyViews * 30,
      yearlyViews: dailyViews * 365,
      rpm,
    },
  };
}

/* ============================================================================
 * TOOL 2: YouTube Watch Time Calculator
 * ============================================================================ */
export type DurationUnit = 'seconds' | 'minutes' | 'hours';

export interface WatchTimeResult {
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  totalDays: number;
  formattedHMS: string;
}

export function formatSecondsToHMS(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return `${hours.toLocaleString('en-US')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
}

export function calculateWatchTime(
  views: number,
  avgDuration: number,
  unit: DurationUnit
): { result?: WatchTimeResult; error?: string } {
  if (!Number.isFinite(views) || views < 0) {
    return { error: 'Number of views must be zero or greater.' };
  }
  if (!Number.isFinite(avgDuration) || avgDuration < 0) {
    return { error: 'Average view duration must be zero or greater.' };
  }
  let durationInSeconds = avgDuration;
  if (unit === 'minutes') durationInSeconds = avgDuration * 60;
  if (unit === 'hours') durationInSeconds = avgDuration * 3600;

  const totalSeconds = views * durationInSeconds;
  const totalMinutes = totalSeconds / 60;
  const totalHours = totalSeconds / 3600;
  const totalDays = totalHours / 24;

  return {
    result: {
      totalSeconds,
      totalMinutes,
      totalHours,
      totalDays,
      formattedHMS: formatSecondsToHMS(totalSeconds),
    },
  };
}

/* ============================================================================
 * TOOL 3: YouTube Monetization Calculator (Configurable Criteria)
 * ============================================================================ */
export type MonetizationPath = 'watch-hours' | 'shorts-views';

export interface MonetizationCriteria {
  targetSubscribers: number;
  targetWatchHours: number;
  targetShortsViews: number;
  activePath: MonetizationPath;
}

export interface MonetizationResult {
  subscriberPercent: number;
  subscribersRemaining: number;
  watchHoursPercent: number;
  watchHoursRemaining: number;
  shortsPercent: number;
  shortsRemaining: number;
  overallProgress: number;
  meetsSelectedCriteria: boolean;
}

export function calculateMonetizationProgress(
  subscribers: number,
  watchHours: number,
  shortsViews: number,
  criteria: MonetizationCriteria
): { result?: MonetizationResult; error?: string } {
  if (
    !Number.isFinite(subscribers) ||
    subscribers < 0 ||
    !Number.isFinite(watchHours) ||
    watchHours < 0 ||
    !Number.isFinite(shortsViews) ||
    shortsViews < 0
  ) {
    return { error: 'Channel metrics must be zero or positive numbers.' };
  }
  if (
    !Number.isFinite(criteria.targetSubscribers) ||
    criteria.targetSubscribers <= 0 ||
    !Number.isFinite(criteria.targetWatchHours) ||
    criteria.targetWatchHours <= 0 ||
    !Number.isFinite(criteria.targetShortsViews) ||
    criteria.targetShortsViews <= 0
  ) {
    return { error: 'Configured threshold targets must be greater than zero.' };
  }

  const subscriberPercent = Math.min(100, (subscribers / criteria.targetSubscribers) * 100);
  const watchHoursPercent = Math.min(100, (watchHours / criteria.targetWatchHours) * 100);
  const shortsPercent = Math.min(100, (shortsViews / criteria.targetShortsViews) * 100);

  const secondaryPercent =
    criteria.activePath === 'watch-hours' ? watchHoursPercent : shortsPercent;
  const overallProgress = (subscriberPercent + secondaryPercent) / 2;

  const meetsSelectedCriteria =
    subscribers >= criteria.targetSubscribers &&
    (criteria.activePath === 'watch-hours'
      ? watchHours >= criteria.targetWatchHours
      : shortsViews >= criteria.targetShortsViews);

  return {
    result: {
      subscriberPercent,
      subscribersRemaining: Math.max(0, criteria.targetSubscribers - subscribers),
      watchHoursPercent,
      watchHoursRemaining: Math.max(0, criteria.targetWatchHours - watchHours),
      shortsPercent,
      shortsRemaining: Math.max(0, criteria.targetShortsViews - shortsViews),
      overallProgress,
      meetsSelectedCriteria,
    },
  };
}

/* ============================================================================
 * TOOL 4: YouTube Thumbnail Size Checker Helpers
 * ============================================================================ */
export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return x || 1;
}

export interface ThumbnailCheckConfig {
  minWidth: number;
  minHeight: number;
  targetRatioWidth: number;
  targetRatioHeight: number;
  maxFileSizeMB: number;
  allowedFormats: string[];
}

export interface ThumbnailInspection {
  fileName: string;
  width: number;
  height: number;
  fileSizeBytes: number;
  fileSizeKB: number;
  fileSizeMB: number;
  mimeType: string;
  formatLabel: string;
  simplifiedRatio: string;
  decimalRatio: number;
  targetDecimalRatio: number;
  checks: {
    dimensionsPass: boolean;
    aspectRatioPass: boolean;
    fileSizePass: boolean;
    formatPass: boolean;
    allPass: boolean;
  };
}

export function inspectThumbnailMetrics(
  fileName: string,
  width: number,
  height: number,
  fileSizeBytes: number,
  mimeType: string,
  config: ThumbnailCheckConfig
): ThumbnailInspection {
  const divisor = gcd(width, height);
  const simpW = Math.round(width / divisor);
  const simpH = Math.round(height / divisor);
  const decimalRatio = height > 0 ? width / height : 0;
  const targetDecimalRatio =
    config.targetRatioHeight > 0 ? config.targetRatioWidth / config.targetRatioHeight : 16 / 9;

  const formatMap: Record<string, string> = {
    'image/jpeg': 'JPG / JPEG',
    'image/png': 'PNG',
    'image/webp': 'WebP',
    'image/gif': 'GIF',
    'image/bmp': 'BMP',
  };
  const formatLabel = formatMap[mimeType] || mimeType.replace('image/', '').toUpperCase() || 'Unknown';

  const fileSizeKB = fileSizeBytes / 1024;
  const fileSizeMB = fileSizeBytes / (1024 * 1024);

  const dimensionsPass = width >= config.minWidth && height >= config.minHeight;
  const aspectRatioPass = Math.abs(decimalRatio - targetDecimalRatio) <= 0.03;
  const fileSizePass = fileSizeMB <= config.maxFileSizeMB;
  const formatPass =
    config.allowedFormats.length === 0 || config.allowedFormats.includes(mimeType.toLowerCase());

  return {
    fileName,
    width,
    height,
    fileSizeBytes,
    fileSizeKB,
    fileSizeMB,
    mimeType,
    formatLabel,
    simplifiedRatio: `${simpW}:${simpH}`,
    decimalRatio,
    targetDecimalRatio,
    checks: {
      dimensionsPass,
      aspectRatioPass,
      fileSizePass,
      formatPass,
      allPass: dimensionsPass && aspectRatioPass && fileSizePass && formatPass,
    },
  };
}

/* ============================================================================
 * TOOL 5: YouTube Video Duration Calculator
 * ============================================================================ */
export interface DurationEntry {
  id: string;
  label: string;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface VideoDurationResult {
  count: number;
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  averageSeconds: number;
  shortestSeconds: number;
  longestSeconds: number;
  formattedTotal: string;
  formattedAverage: string;
  formattedShortest: string;
  formattedLongest: string;
}

export function calculateVideoDurations(
  entries: DurationEntry[]
): { result?: VideoDurationResult; error?: string } {
  if (entries.length === 0) {
    return { error: 'Add at least one video duration to calculate.' };
  }

  const perVideoSeconds: number[] = [];
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (
      !Number.isFinite(e.hours) ||
      !Number.isFinite(e.minutes) ||
      !Number.isFinite(e.seconds) ||
      e.hours < 0 ||
      e.minutes < 0 ||
      e.seconds < 0
    ) {
      return { error: `Row ${i + 1} has a negative or invalid duration value.` };
    }
    const secs = e.hours * 3600 + e.minutes * 60 + e.seconds;
    perVideoSeconds.push(secs);
  }

  const totalSeconds = perVideoSeconds.reduce((sum, s) => sum + s, 0);
  const averageSeconds = totalSeconds / perVideoSeconds.length;
  const shortestSeconds = Math.min(...perVideoSeconds);
  const longestSeconds = Math.max(...perVideoSeconds);

  return {
    result: {
      count: entries.length,
      totalSeconds,
      totalMinutes: totalSeconds / 60,
      totalHours: totalSeconds / 3600,
      averageSeconds,
      shortestSeconds,
      longestSeconds,
      formattedTotal: formatSecondsToHMS(totalSeconds),
      formattedAverage: formatSecondsToHMS(averageSeconds),
      formattedShortest: formatSecondsToHMS(shortestSeconds),
      formattedLongest: formatSecondsToHMS(longestSeconds),
    },
  };
}

/* ============================================================================
 * TOOL 6: YouTube Upload Schedule Planner
 * ============================================================================ */
export type PublishingFrequency = 'daily' | 'every-2-days' | 'weekly' | 'bi-weekly' | 'custom-days';

export interface ScheduleItem {
  index: number;
  dateISO: string;
  formattedDate: string;
  weekday: string;
  publishTime: string;
  label: string;
}

const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export function generateUploadSchedule(params: {
  startDate: string;
  frequency: PublishingFrequency;
  preferredDays: number[]; // 0=Sun..6=Sat
  totalUploads: number;
  publishTime: string;
  titlePrefix: string;
}): { result?: ScheduleItem[]; error?: string } {
  const { startDate, frequency, preferredDays, totalUploads, publishTime, titlePrefix } = params;

  if (!startDate) {
    return { error: 'Please select a valid start date.' };
  }
  const parts = startDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return { error: 'Start date format is invalid.' };
  }
  if (!Number.isInteger(totalUploads) || totalUploads < 1 || totalUploads > 52) {
    return { error: 'Number of scheduled uploads must be between 1 and 52.' };
  }

  const cursor = new Date(parts[0], parts[1] - 1, parts[2]);
  if (Number.isNaN(cursor.getTime())) {
    return { error: 'Please enter a valid calendar start date.' };
  }

  const items: ScheduleItem[] = [];
  const prefix = titlePrefix.trim() || 'Video Upload';

  const formatEntry = (d: Date, idx: number): ScheduleItem => {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return {
      index: idx,
      dateISO: `${yyyy}-${mm}-${dd}`,
      formattedDate: d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      weekday: WEEKDAY_NAMES[d.getDay()],
      publishTime: publishTime || '16:00',
      label: `${prefix} #${idx}`,
    };
  };

  if (frequency === 'daily' || frequency === 'every-2-days') {
    const stepDays = frequency === 'daily' ? 1 : 2;
    for (let i = 0; i < totalUploads; i++) {
      const d = new Date(cursor.getTime());
      d.setDate(cursor.getDate() + i * stepDays);
      items.push(formatEntry(d, i + 1));
    }
    return { result: items };
  }

  if (frequency === 'weekly' || frequency === 'bi-weekly') {
    const stepWeeks = frequency === 'weekly' ? 1 : 2;
    const selectedDays =
      preferredDays.length > 0 ? [...new Set(preferredDays)].sort((a, b) => a - b) : [cursor.getDay()];

    // Start from the week of startDate and iterate day-by-day on matching week intervals
    const startOfWeek = new Date(cursor.getTime());
    startOfWeek.setDate(cursor.getDate() - cursor.getDay());

    let weekOffset = 0;
    let guard = 0;
    while (items.length < totalUploads && guard < 400) {
      guard++;
      for (const dayOfWeek of selectedDays) {
        const candidate = new Date(startOfWeek.getTime());
        candidate.setDate(startOfWeek.getDate() + weekOffset * 7 + dayOfWeek);
        if (candidate >= cursor && items.length < totalUploads) {
          items.push(formatEntry(candidate, items.length + 1));
        }
      }
      weekOffset += stepWeeks;
    }
    return { result: items };
  }

  // custom-days
  if (preferredDays.length === 0) {
    return { error: 'Select at least one preferred publishing day for a custom schedule.' };
  }
  const allowedSet = new Set(preferredDays);
  const probe = new Date(cursor.getTime());
  let guard = 0;
  while (items.length < totalUploads && guard < 730) {
    guard++;
    if (allowedSet.has(probe.getDay())) {
      items.push(formatEntry(new Date(probe.getTime()), items.length + 1));
    }
    probe.setDate(probe.getDate() + 1);
  }
  return { result: items };
}

/* ============================================================================
 * TOOL 7: YouTube Engagement Rate Calculator
 * ============================================================================ */
export type EngagementMethod = 'all-interactions' | 'likes-comments' | 'likes-only';

export interface EngagementResult {
  engagementRate: number;
  totalInteractions: number;
  likeRate: number;
  commentRate: number;
  shareRate: number;
  interactionsPer1k: number;
  formulaLabel: string;
}

export function calculateEngagementRate(
  views: number,
  likes: number,
  comments: number,
  shares: number,
  method: EngagementMethod
): { result?: EngagementResult; error?: string } {
  if (!Number.isFinite(views) || views <= 0) {
    return { error: 'Views must be greater than zero to compute an engagement rate.' };
  }
  if (
    !Number.isFinite(likes) ||
    likes < 0 ||
    !Number.isFinite(comments) ||
    comments < 0 ||
    !Number.isFinite(shares) ||
    shares < 0
  ) {
    return { error: 'Likes, comments, and shares must be zero or positive numbers.' };
  }

  let totalInteractions = likes + comments + shares;
  let formulaLabel = '(Likes + Comments + Shares) / Views × 100';

  if (method === 'likes-comments') {
    totalInteractions = likes + comments;
    formulaLabel = '(Likes + Comments) / Views × 100';
  } else if (method === 'likes-only') {
    totalInteractions = likes;
    formulaLabel = 'Likes / Views × 100';
  }

  const engagementRate = (totalInteractions / views) * 100;
  return {
    result: {
      engagementRate,
      totalInteractions,
      likeRate: (likes / views) * 100,
      commentRate: (comments / views) * 100,
      shareRate: (shares / views) * 100,
      interactionsPer1k: (totalInteractions / views) * 1000,
      formulaLabel,
    },
  };
}

/* ============================================================================
 * TOOL 8: YouTube Subscriber Growth Calculator
 * ============================================================================ */
export type GrowthModel = 'linear' | 'percentage';

export interface SubscriberGrowthResult {
  subscribersNeeded: number;
  estimatedDays: number;
  estimatedWeeks: number;
  estimatedMonths: number;
  projectedDate: string;
  milestones: Array<{ label: string; day: number; subscribers: number }>;
}

export function calculateSubscriberGrowth(params: {
  currentSubscribers: number;
  targetSubscribers: number;
  model: GrowthModel;
  dailyNewSubscribers: number;
  dailyPercentGrowth: number;
}): { result?: SubscriberGrowthResult; error?: string } {
  const { currentSubscribers, targetSubscribers, model, dailyNewSubscribers, dailyPercentGrowth } = params;

  if (!Number.isFinite(currentSubscribers) || currentSubscribers < 0) {
    return { error: 'Current subscribers must be zero or greater.' };
  }
  if (!Number.isFinite(targetSubscribers) || targetSubscribers <= 0) {
    return { error: 'Target subscribers must be greater than zero.' };
  }
  if (targetSubscribers <= currentSubscribers) {
    return { error: 'Target subscribers must be greater than your current subscriber count.' };
  }

  const subscribersNeeded = targetSubscribers - currentSubscribers;
  let estimatedDays = 0;

  if (model === 'linear') {
    if (!Number.isFinite(dailyNewSubscribers) || dailyNewSubscribers <= 0) {
      return { error: 'Average new subscribers per day must be greater than zero.' };
    }
    estimatedDays = Math.ceil(subscribersNeeded / dailyNewSubscribers);
  } else {
    if (currentSubscribers <= 0) {
      return {
        error: 'Percentage growth requires at least 1 current subscriber (use linear mode if starting at 0).',
      };
    }
    if (!Number.isFinite(dailyPercentGrowth) || dailyPercentGrowth <= 0) {
      return { error: 'Daily growth percentage must be greater than zero.' };
    }
    const rate = dailyPercentGrowth / 100;
    estimatedDays = Math.ceil(Math.log(targetSubscribers / currentSubscribers) / Math.log(1 + rate));
  }

  if (!Number.isFinite(estimatedDays) || estimatedDays > 36500) {
    return {
      error: 'Projected timeline exceeds 100 years at this growth rate. Try adjusting your rate or target.',
    };
  }

  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + estimatedDays);
  const projectedDate = targetDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const checkpoints = [0.25, 0.5, 0.75, 1];
  const milestones = checkpoints.map((fraction) => {
    const day = Math.max(1, Math.round(estimatedDays * fraction));
    const projectedSubs =
      model === 'linear'
        ? Math.min(targetSubscribers, Math.round(currentSubscribers + dailyNewSubscribers * day))
        : Math.min(
            targetSubscribers,
            Math.round(currentSubscribers * Math.pow(1 + dailyPercentGrowth / 100, day))
          );
    return {
      label: `${Math.round(fraction * 100)}% of Timeline`,
      day,
      subscribers: projectedSubs,
    };
  });

  return {
    result: {
      subscribersNeeded,
      estimatedDays,
      estimatedWeeks: estimatedDays / 7,
      estimatedMonths: estimatedDays / 30.4375,
      projectedDate,
      milestones,
    },
  };
}

/* ============================================================================
 * TOOL 9: YouTube Video File Size Estimator
 * Formula: File Size (MB) = Total Bitrate (Mbps) * Duration (Seconds) / 8
 * ============================================================================ */
export type BitrateUnit = 'mbps' | 'kbps';

export interface FileSizeResult {
  durationSeconds: number;
  videoBitrateMbps: number;
  audioBitrateMbps: number;
  totalBitrateMbps: number;
  videoSizeMB: number;
  audioSizeMB: number;
  totalSizeMB: number;
  totalSizeGB: number; // Decimal GB (1000 MB)
  totalSizeGiB: number; // Binary GiB (1024 MiB)
}

export function calculateVideoFileSize(params: {
  hours: number;
  minutes: number;
  seconds: number;
  videoBitrate: number;
  videoUnit: BitrateUnit;
  audioBitrate: number;
  audioUnit: BitrateUnit;
}): { result?: FileSizeResult; error?: string } {
  const { hours, minutes, seconds, videoBitrate, videoUnit, audioBitrate, audioUnit } = params;

  if (
    !Number.isFinite(hours) ||
    !Number.isFinite(minutes) ||
    !Number.isFinite(seconds) ||
    hours < 0 ||
    minutes < 0 ||
    seconds < 0
  ) {
    return { error: 'Duration fields must be zero or positive numbers.' };
  }
  const durationSeconds = hours * 3600 + minutes * 60 + seconds;
  if (durationSeconds <= 0) {
    return { error: 'Total video duration must be greater than zero seconds.' };
  }
  if (!Number.isFinite(videoBitrate) || videoBitrate < 0) {
    return { error: 'Video bitrate must be zero or greater.' };
  }
  if (!Number.isFinite(audioBitrate) || audioBitrate < 0) {
    return { error: 'Audio bitrate must be zero or greater.' };
  }
  if (videoBitrate === 0 && audioBitrate === 0) {
    return { error: 'Enter a video or audio bitrate greater than zero.' };
  }

  const videoBitrateMbps = videoUnit === 'mbps' ? videoBitrate : videoBitrate / 1000;
  const audioBitrateMbps = audioUnit === 'mbps' ? audioBitrate : audioBitrate / 1000;
  const totalBitrateMbps = videoBitrateMbps + audioBitrateMbps;

  // Formula: MB (decimal megabytes, 1 MB = 8 megabits) = Mbps * Seconds / 8
  const videoSizeMB = (videoBitrateMbps * durationSeconds) / 8;
  const audioSizeMB = (audioBitrateMbps * durationSeconds) / 8;
  const totalSizeMB = (totalBitrateMbps * durationSeconds) / 8;
  const totalSizeGB = totalSizeMB / 1000;
  const totalBytes = totalSizeMB * 1_000_000;
  const totalSizeGiB = totalBytes / (1024 * 1024 * 1024);

  return {
    result: {
      durationSeconds,
      videoBitrateMbps,
      audioBitrateMbps,
      totalBitrateMbps,
      videoSizeMB,
      audioSizeMB,
      totalSizeMB,
      totalSizeGB,
      totalSizeGiB,
    },
  };
}

/* ============================================================================
 * TOOL 10: YouTube Revenue Goal Calculator
 * Formula: Required Views = (Target Revenue / RPM) * 1000
 * ============================================================================ */
export interface RevenueGoalResult {
  requiredViews: number;
  dailyViewsForMonth: number;
  dailyViewsForYear: number;
  weeklyViewsForMonth: number;
  targetRevenue: number;
  rpm: number;
}

export function calculateRevenueGoal(
  targetRevenue: number,
  rpm: number
): { result?: RevenueGoalResult; error?: string } {
  if (!Number.isFinite(targetRevenue) || targetRevenue <= 0) {
    return { error: 'Target revenue must be greater than zero.' };
  }
  if (!Number.isFinite(rpm) || rpm <= 0) {
    return { error: 'Estimated RPM must be greater than zero to avoid division by zero.' };
  }

  const requiredViews = (targetRevenue / rpm) * 1000;
  return {
    result: {
      requiredViews,
      dailyViewsForMonth: requiredViews / 30,
      dailyViewsForYear: requiredViews / 365,
      weeklyViewsForMonth: requiredViews / 4.2857,
      targetRevenue,
      rpm,
    },
  };
}
