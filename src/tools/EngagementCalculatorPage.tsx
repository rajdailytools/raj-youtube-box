import React, { useState } from 'react';
import { AlertCircle, Calculator, Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  calculateEngagementRate,
  formatNumber,
  type EngagementMethod,
  type EngagementResult,
} from '../utils/calculators';

const DEFAULT_VIEWS = '50000';
const DEFAULT_LIKES = '2650';
const DEFAULT_COMMENTS = '310';
const DEFAULT_SHARES = '140';

export const EngagementCalculatorPage: React.FC = () => {
  const tool = getToolById('engagement')!;
  const [views, setViews] = useState(DEFAULT_VIEWS);
  const [likes, setLikes] = useState(DEFAULT_LIKES);
  const [comments, setComments] = useState(DEFAULT_COMMENTS);
  const [shares, setShares] = useState(DEFAULT_SHARES);
  const [method, setMethod] = useState<EngagementMethod>('all-interactions');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EngagementResult | null>(
    () =>
      calculateEngagementRate(
        Number(DEFAULT_VIEWS),
        Number(DEFAULT_LIKES),
        Number(DEFAULT_COMMENTS),
        Number(DEFAULT_SHARES),
        'all-interactions'
      ).result || null
  );

  const runCalc = (nextMethod = method) => {
    if (views.trim() === '') {
      setError('Please enter the number of video views.');
      setResult(null);
      return;
    }
    const out = calculateEngagementRate(
      Number(views),
      likes.trim() === '' ? 0 : Number(likes),
      comments.trim() === '' ? 0 : Number(comments),
      shares.trim() === '' ? 0 : Number(shares),
      nextMethod
    );
    if (out.error) {
      setError(out.error);
      setResult(null);
    } else {
      setError(null);
      setResult(out.result || null);
    }
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    runCalc();
  };

  const handleReset = () => {
    setViews(DEFAULT_VIEWS);
    setLikes(DEFAULT_LIKES);
    setComments(DEFAULT_COMMENTS);
    setShares(DEFAULT_SHARES);
    setMethod('all-interactions');
    setError(null);
    setResult(
      calculateEngagementRate(50000, 2650, 310, 140, 'all-interactions').result || null
    );
  };

  const copySummary = result
    ? [
        'YouTube Engagement Rate Calculation',
        `Formula Used: ${result.formulaLabel}`,
        `Engagement Rate: ${result.engagementRate.toFixed(2)}%`,
        `Total Counted Interactions: ${formatNumber(result.totalInteractions, 0)}`,
        `Interactions per 1,000 Views: ${formatNumber(result.interactionsPer1k, 1)}`,
        `Like Rate: ${result.likeRate.toFixed(2)}% | Comment Rate: ${result.commentRate.toFixed(2)}% | Share Rate: ${result.shareRate.toFixed(2)}%`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Engagement Rate Formulas"
      formulaExpression="Engagement Rate (%) = (Counted Interactions ÷ Views) × 100"
      formulaExplanation="Different analytics platforms and sponsor agencies define YouTube engagement differently. Some include likes, comments, and shares, while public-data benchmarks often use likes and comments only because share counts are private inside YouTube Studio."
      exampleCalculation={{
        inputs: [
          'Views = 50,000',
          'Likes = 2,650 · Comments = 310 · Shares = 140',
          'Method = Likes + Comments + Shares',
        ],
        steps: [
          'Total Interactions = 2,650 + 310 + 140 = 3,100',
          'Engagement Rate = (3,100 ÷ 50,000) × 100 = 6.20%',
          'Interactions per 1,000 Views = 62.0',
        ],
        outcome: '6.20% engagement rate (62 interactions per 1,000 views)',
      }}
      howToUse={[
        'Enter your video views, likes, and comments (plus shares from YouTube Studio if available).',
        'Select your preferred calculation method depending on whether you want to include shares or measure likes only.',
        'Click Calculate Engagement to inspect the overall percentage and individual like, comment, and share rates.',
        'Copy the breakdown when comparing video formats or preparing media kits.',
      ]}
      faqs={[
        {
          question: 'Why do different tools report different YouTube engagement rates?',
          answer:
            'Some platforms divide interactions by views, while others divide by subscriber count. Similarly, some include shares and saves while public tools only count visible likes and comments. Selecting the method here keeps your comparison consistent.',
        },
        {
          question: 'Can I leave the Shares field empty or set it to 0?',
          answer:
            'Yes. Share counts are only visible to the channel owner inside YouTube Studio. Leave Shares blank or switch to the Likes + Comments method when evaluating public metrics.',
        },
        {
          question: 'Does a higher engagement rate automatically increase watch time?',
          answer:
            'Not automatically, though active discussions and strong viewer reactions often correlate with higher audience interest and return viewership.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleCalculate}
          className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 space-y-5"
        >
          <div>
            <label
              htmlFor="eng-method"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Calculation Method
            </label>
            <select
              id="eng-method"
              value={method}
              onChange={(e) => {
                const next = e.target.value as EngagementMethod;
                setMethod(next);
                runCalc(next);
              }}
              className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
            >
              <option value="all-interactions">Likes + Comments + Shares (Standard)</option>
              <option value="likes-comments">Likes + Comments Only (Public Metrics)</option>
              <option value="likes-only">Likes Only (Like-to-View Ratio)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="eng-views"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Total Views
            </label>
            <input
              id="eng-views"
              type="number"
              min="1"
              value={views}
              onChange={(e) => setViews(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label
                htmlFor="eng-likes"
                className="block text-xs font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-1.5"
              >
                Likes
              </label>
              <input
                id="eng-likes"
                type="number"
                min="0"
                value={likes}
                onChange={(e) => setLikes(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="eng-comments"
                className="block text-xs font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-1.5"
              >
                Comments
              </label>
              <input
                id="eng-comments"
                type="number"
                min="0"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                disabled={method === 'likes-only'}
                className="w-full h-11 px-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] disabled:opacity-50 focus:border-[#E62117] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="eng-shares"
                className="block text-xs font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-1.5"
              >
                Shares (Optional)
              </label>
              <input
                id="eng-shares"
                type="number"
                min="0"
                value={shares}
                onChange={(e) => setShares(e.target.value)}
                disabled={method !== 'all-interactions'}
                className="w-full h-11 px-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] disabled:opacity-50 focus:border-[#E62117] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FFF4F2] dark:bg-[#2E1618] border border-[#E62117]/30 text-xs text-[#C81910] dark:text-[#FF8A84]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Calculator className="w-4 h-4" />
              <span>Calculate Engagement</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] bg-white dark:bg-[#141820] text-[#20242B] dark:text-[#F3F5F8] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </form>

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E9EAEE] dark:border-[#242A36]">
            <div>
              <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                Engagement Rate Breakdown
              </h2>
              <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                Computed using your selected formula method
              </p>
            </div>
            {result && <CopyButton text={copySummary} />}
          </div>

          {result ? (
            <div className="mt-6 space-y-5">
              <div className="p-5 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] border border-[#FF7770]/40 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770]">
                    Calculated Engagement Rate
                  </p>
                  <p className="mt-1 text-4xl font-bold font-mono tabular-nums text-[#E62117] dark:text-[#FF7770]">
                    {result.engagementRate.toFixed(2)}%
                  </p>
                </div>
                <p className="text-xs font-mono text-[#69717C] dark:text-[#9BA3B0]">
                  {result.formulaLabel}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">
                    Counted Interactions
                  </p>
                  <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(result.totalInteractions, 0)}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">Like Rate</p>
                  <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {result.likeRate.toFixed(2)}%
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">Comment Rate</p>
                  <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {result.commentRate.toFixed(2)}%
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">
                    Per 1,000 Views
                  </p>
                  <p className="mt-1 text-base font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(result.interactionsPer1k, 1)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36] text-xs text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
                <Info className="w-4 h-4 text-[#E62117] dark:text-[#FF7770] shrink-0 mt-0.5" />
                <p>
                  Different analytics tools define engagement rate using different denominators
                  (views vs. subscribers) and interaction sets. Always note which formula was used
                  when comparing across reports.
                </p>
              </div>
            </div>
          ) : (
            <div className="py-14 text-center text-sm text-[#69717C] dark:text-[#9BA3B0]">
              Enter valid views and interaction numbers to calculate engagement rate.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
