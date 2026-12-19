import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Calculator, Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  CURRENCIES,
  calculateRevenueGoal,
  formatCurrency,
  formatNumber,
  type RevenueGoalResult,
} from '../utils/calculators';

const DEFAULT_TARGET = '1000';
const DEFAULT_RPM = '4.00';
const DEFAULT_CURRENCY = 'USD';

function getValidCurrency(param: string | null): string {
  if (!param) return DEFAULT_CURRENCY;
  const upper = param.toUpperCase();
  return CURRENCIES.some((c) => c.code === upper) ? upper : DEFAULT_CURRENCY;
}

export const RevenueGoalCalculatorPage: React.FC = () => {
  const tool = getToolById('revenue-goal')!;
  const [searchParams] = useSearchParams();
  const initialCurrency = getValidCurrency(searchParams.get('currency'));
  const [targetRevenue, setTargetRevenue] = useState(DEFAULT_TARGET);
  const [rpm, setRpm] = useState(DEFAULT_RPM);
  const [currency, setCurrency] = useState(initialCurrency);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RevenueGoalResult | null>(
    () => calculateRevenueGoal(Number(DEFAULT_TARGET), Number(DEFAULT_RPM)).result || null
  );

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (targetRevenue.trim() === '' || rpm.trim() === '') {
      setError('Please enter both your target revenue and estimated RPM.');
      setResult(null);
      return;
    }
    const out = calculateRevenueGoal(Number(targetRevenue), Number(rpm));
    if (out.error) {
      setError(out.error);
      setResult(null);
    } else {
      setError(null);
      setResult(out.result || null);
    }
  };

  const handleReset = () => {
    setTargetRevenue(DEFAULT_TARGET);
    setRpm(DEFAULT_RPM);
    setCurrency(DEFAULT_CURRENCY);
    setError(null);
    setResult(calculateRevenueGoal(Number(DEFAULT_TARGET), Number(DEFAULT_RPM)).result || null);
  };

  const copySummary = result
    ? [
        `YouTube Revenue Goal Estimate (${currency})`,
        `Target Revenue: ${formatCurrency(result.targetRevenue, currency)}`,
        `Estimated RPM: ${formatCurrency(result.rpm, currency)}`,
        `Estimated Required Views: ${formatNumber(Math.ceil(result.requiredViews), 0)} views`,
        `If Monthly Goal (30d): ~${formatNumber(Math.ceil(result.dailyViewsForMonth), 0)} views/day`,
        `If Yearly Goal (365d): ~${formatNumber(Math.ceil(result.dailyViewsForYear), 0)} views/day`,
        `Note: Estimates only. Actual YouTube creator earnings vary.`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Required Views Formula"
      formulaExpression="Required Views = (Target Revenue ÷ Estimated RPM) × 1,000"
      formulaExplanation="To reverse-engineer a revenue goal into required view volume, divide your target earnings by your expected RPM (Revenue Per 1,000 Views) and multiply by 1,000. Both target revenue and RPM must be greater than zero."
      exampleCalculation={{
        inputs: ['Target Revenue = $1,000 (USD)', 'Estimated RPM = $4.00 (USD)'],
        steps: [
          'Required Views = ($1,000 ÷ $4.00) × 1,000 = 250,000 views',
          'If targeting $1,000 per month (30 days): 250,000 ÷ 30 ≈ 8,334 views/day',
          'If targeting $1,000 per year (365 days): 250,000 ÷ 365 ≈ 685 views/day',
        ],
        outcome: '250,000 estimated views (~8,334 views/day for a monthly target)',
      }}
      howToUse={[
        'Enter your target YouTube ad revenue goal (for a single campaign, month, or year).',
        'Enter a realistic estimated RPM in the same currency based on your channel niche and audience.',
        'Select your currency format and click Calculate Required Views.',
        'Review total required views alongside daily and weekly pacing equivalents.',
      ]}
      faqs={[
        {
          question: 'Why cannot Estimated RPM be zero?',
          answer:
            'Dividing a revenue target by an RPM of 0 is mathematically undefined (division by zero). You need a positive estimated RPM to calculate how many views are required.',
        },
        {
          question: 'Can I reach my revenue goal with fewer views?',
          answer:
            'Yes—if your effective RPM increases (for example through higher-RPM niches, longer watch time, audience geography, or diversified revenue like memberships and sponsorships), fewer views are required for the same income target.',
        },
        {
          question: 'Are these view requirements exact?',
          answer:
            'No. Because real YouTube RPM varies by video, season, and audience region, treat these numbers as directional planning estimates.',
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
              htmlFor="rg-target"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Target Revenue
            </label>
            <input
              id="rg-target"
              type="number"
              min="0.01"
              step="any"
              value={targetRevenue}
              onChange={(e) => setTargetRevenue(e.target.value)}
              placeholder="e.g. 1000"
              className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rg-rpm"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Estimated RPM (per 1,000 views)
            </label>
            <input
              id="rg-rpm"
              type="number"
              min="0.01"
              step="0.01"
              value={rpm}
              onChange={(e) => setRpm(e.target.value)}
              placeholder="e.g. 4.00"
              className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="rg-currency"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Currency
            </label>
            <select
              id="rg-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.symbol}) — {c.name}
                </option>
              ))}
            </select>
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
              <span>Calculate Required Views</span>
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
                Estimated Views Required
              </h2>
              <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                Total view volume and daily pacing to hit {formatCurrency(Number(targetRevenue) || 0, currency)}
              </p>
            </div>
            {result && <CopyButton text={copySummary} />}
          </div>

          {result ? (
            <div className="mt-6 space-y-5">
              <div className="p-5 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] border border-[#FF7770]/40">
                <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770]">
                  Total Estimated Views Required
                </p>
                <p className="mt-1.5 text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#E62117] dark:text-[#FF7770]">
                  {formatNumber(Math.ceil(result.requiredViews), 0)} views
                </p>
                <p className="mt-1.5 text-xs font-mono text-[#69717C] dark:text-[#9BA3B0]">
                  Target {formatCurrency(result.targetRevenue, currency)} at{' '}
                  {formatCurrency(result.rpm, currency)} RPM
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs text-[#69717C] dark:text-[#9BA3B0]">
                    If Monthly Goal (Daily)
                  </p>
                  <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(Math.ceil(result.dailyViewsForMonth), 0)}/day
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs text-[#69717C] dark:text-[#9BA3B0]">
                    If Monthly Goal (Weekly)
                  </p>
                  <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(Math.ceil(result.weeklyViewsForMonth), 0)}/wk
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs text-[#69717C] dark:text-[#9BA3B0]">
                    If Yearly Goal (Daily)
                  </p>
                  <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(Math.ceil(result.dailyViewsForYear), 0)}/day
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36] text-xs text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
                <Info className="w-4 h-4 text-[#E62117] dark:text-[#FF7770] shrink-0 mt-0.5" />
                <p>
                  <strong className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                    Estimate Notice:
                  </strong>{' '}
                  Required views are calculated mathematically from your entered RPM. Real-world
                  YouTube earnings vary continuously by niche, viewer geography, watch time, and ad
                  demand.
                </p>
              </div>
            </div>
          ) : (
            <div className="py-14 text-center text-sm text-[#69717C] dark:text-[#9BA3B0]">
              Enter a positive target revenue and positive RPM to compute required views.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
