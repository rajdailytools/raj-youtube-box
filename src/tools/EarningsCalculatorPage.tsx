import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Calculator, Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  CURRENCIES,
  calculateEarnings,
  formatCurrency,
  formatNumber,
  type EarningsResult,
} from '../utils/calculators';

const DEFAULT_DAILY_VIEWS = '10000';
const DEFAULT_RPM = '3.50';
const DEFAULT_CURRENCY = 'USD';

function getValidCurrency(param: string | null): string {
  if (!param) return DEFAULT_CURRENCY;
  const upper = param.toUpperCase();
  return CURRENCIES.some((c) => c.code === upper) ? upper : DEFAULT_CURRENCY;
}

export const EarningsCalculatorPage: React.FC = () => {
  const tool = getToolById('earnings')!;
  const [searchParams] = useSearchParams();
  const initialCurrency = getValidCurrency(searchParams.get('currency'));
  const [dailyViews, setDailyViews] = useState(DEFAULT_DAILY_VIEWS);
  const [rpm, setRpm] = useState(DEFAULT_RPM);
  const [currency, setCurrency] = useState(initialCurrency);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EarningsResult | null>(
    () => calculateEarnings(Number(DEFAULT_DAILY_VIEWS), Number(DEFAULT_RPM)).result || null
  );

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (dailyViews.trim() === '' || rpm.trim() === '') {
      setError('Please enter both daily views and estimated RPM.');
      setResult(null);
      return;
    }
    const output = calculateEarnings(Number(dailyViews), Number(rpm));
    if (output.error) {
      setError(output.error);
      setResult(null);
    } else {
      setError(null);
      setResult(output.result || null);
    }
  };

  const handleReset = () => {
    setDailyViews(DEFAULT_DAILY_VIEWS);
    setRpm(DEFAULT_RPM);
    setCurrency(DEFAULT_CURRENCY);
    setError(null);
    setResult(calculateEarnings(Number(DEFAULT_DAILY_VIEWS), Number(DEFAULT_RPM)).result || null);
  };

  const copySummary = result
    ? [
        `YouTube Earnings Estimate (${currency})`,
        `Daily Views: ${formatNumber(result.dailyViews, 0)}`,
        `Estimated RPM: ${formatCurrency(result.rpm, currency)}`,
        `Daily Revenue: ${formatCurrency(result.daily, currency)}`,
        `Weekly Revenue: ${formatCurrency(result.weekly, currency)}`,
        `Monthly Revenue (30d): ${formatCurrency(result.monthly, currency)}`,
        `Yearly Revenue (365d): ${formatCurrency(result.yearly, currency)}`,
        `Note: Estimates only. Actual YouTube creator earnings vary.`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Earnings Estimation Formula"
      formulaExpression="Revenue = (Views ÷ 1,000) × RPM"
      formulaExplanation="RPM stands for Revenue Per Mille — the estimated net amount a creator earns per 1,000 total video views after YouTube's revenue share. Weekly, monthly, and yearly projections multiply daily revenue by 7, 30, and 365 days respectively."
      exampleCalculation={{
        inputs: ['Daily Views = 10,000', 'Estimated RPM = $3.50 (USD)'],
        steps: [
          'Daily Revenue = (10,000 ÷ 1,000) × $3.50 = $35.00',
          'Weekly Revenue = $35.00 × 7 = $245.00',
          'Monthly Revenue = $35.00 × 30 = $1,050.00',
          'Yearly Revenue = $35.00 × 365 = $12,775.00',
        ],
        outcome: '$1,050.00 / month ($12,775.00 / year estimated)',
      }}
      howToUse={[
        'Enter your average or projected daily YouTube views.',
        'Input an estimated RPM figure based on your niche and audience region (you can check your historical RPM in YouTube Studio).',
        'Choose your preferred display currency from the dropdown.',
        'Click Calculate Earnings to review daily, weekly, monthly, and yearly estimates, then copy the summary if needed.',
      ]}
      faqs={[
        {
          question: 'What is the difference between CPM and RPM on YouTube?',
          answer:
            'CPM (Cost Per Mille) is what advertisers pay per 1,000 monetized ad impressions before YouTube takes its platform share. RPM (Revenue Per Mille) is what the creator actually earns per 1,000 total views across all revenue sources shown in YouTube Studio.',
        },
        {
          question: 'Why do actual YouTube earnings differ from estimates?',
          answer:
            'RPM changes constantly depending on viewer country, content category, video length, ad inventory seasonality (Q4 is typically higher than Q1), viewer ad-blocker usage, and the mix of Shorts vs. long-form views.',
        },
        {
          question: 'Does currency selection convert exchange rates?',
          answer:
            'Currency selection formats your entered RPM and revenue outputs in your chosen currency symbol and locale. Enter your RPM value directly in the currency you selected.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Input Form Card */}
        <form
          onSubmit={handleCalculate}
          className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 space-y-5"
        >
          <div>
            <label
              htmlFor="daily-views"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Daily Views
            </label>
            <input
              id="daily-views"
              type="number"
              min="0"
              step="1"
              value={dailyViews}
              onChange={(e) => setDailyViews(e.target.value)}
              placeholder="e.g. 10000"
              className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:bg-white dark:focus:bg-[#1F2532] focus:border-[#E62117] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="estimated-rpm"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Estimated RPM (per 1,000 views)
            </label>
            <input
              id="estimated-rpm"
              type="number"
              min="0"
              step="0.01"
              value={rpm}
              onChange={(e) => setRpm(e.target.value)}
              placeholder="e.g. 3.50"
              className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:bg-white dark:focus:bg-[#1F2532] focus:border-[#E62117] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="currency-select"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Currency
            </label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] focus:bg-white dark:focus:bg-[#1F2532] focus:border-[#E62117] focus:outline-none"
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
              <span>Calculate Earnings</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] bg-white dark:bg-[#141820] text-[#20242B] dark:text-[#F3F5F8] hover:border-[#D0D4DD] dark:hover:border-[#3A4356] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </form>

        {/* Result Panel */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E9EAEE] dark:border-[#242A36]">
            <div>
              <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                Estimated Revenue Breakdown
              </h2>
              <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                Projected earnings based on your daily views and RPM
              </p>
            </div>
            {result && <CopyButton text={copySummary} />}
          </div>

          {result ? (
            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                    Estimated Daily Revenue
                  </p>
                  <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatCurrency(result.daily, currency)}
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#69717C] dark:text-[#9BA3B0]">
                    {formatNumber(result.dailyViews, 0)} views / day
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                    Estimated Weekly Revenue
                  </p>
                  <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatCurrency(result.weekly, currency)}
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#69717C] dark:text-[#9BA3B0]">
                    {formatNumber(result.dailyViews * 7, 0)} views / 7 days
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] border border-[#FF7770]/40">
                  <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770]">
                    Estimated Monthly Revenue (30 Days)
                  </p>
                  <p className="mt-1.5 text-3xl font-bold font-mono tabular-nums text-[#E62117] dark:text-[#FF7770]">
                    {formatCurrency(result.monthly, currency)}
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#69717C] dark:text-[#9BA3B0]">
                    {formatNumber(result.monthlyViews, 0)} views / 30 days
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                    Estimated Yearly Revenue (365 Days)
                  </p>
                  <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatCurrency(result.yearly, currency)}
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#69717C] dark:text-[#9BA3B0]">
                    {formatNumber(result.yearlyViews, 0)} views / year
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36] text-xs text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
                <Info className="w-4 h-4 text-[#E62117] dark:text-[#FF7770] shrink-0 mt-0.5" />
                <p>
                  <strong className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                    Estimate Notice:
                  </strong>{' '}
                  RPM and revenue outputs are mathematical estimates for planning purposes only.
                  Actual YouTube creator earnings vary significantly based on audience location,
                  niche, ad formats, viewer retention, and seasonal advertiser demand.
                </p>
              </div>
            </div>
          ) : (
            <div className="py-14 text-center text-sm text-[#69717C] dark:text-[#9BA3B0]">
              Enter valid daily views and RPM values, then select Calculate Earnings.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
