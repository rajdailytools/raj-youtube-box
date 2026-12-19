import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Info, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import { CURRENCIES, formatCurrency, formatNumber } from '../utils/calculators';
import { calculateRpmCpm } from '../utils/generators';

function getValidCurrency(param: string | null): string {
  if (!param) return 'USD';
  const upper = param.toUpperCase();
  return CURRENCIES.some((c) => c.code === upper) ? upper : 'USD';
}

export const RpmCpmCalculatorPage: React.FC = () => {
  const tool = getToolById('rpm-cpm')!;
  const [searchParams] = useSearchParams();
  const initialCurrency = getValidCurrency(searchParams.get('currency'));

  const [currency, setCurrency] = useState(initialCurrency);
  const [totalViews, setTotalViews] = useState('100000');
  const [monetizedPlaybacks, setMonetizedPlaybacks] = useState('65000');
  const [grossAdRevenue, setGrossAdRevenue] = useState('650');
  const [creatorShare, setCreatorShare] = useState('55');

  const calc = useMemo(
    () =>
      calculateRpmCpm({
        totalViews: Number(totalViews),
        monetizedPlaybacks: Number(monetizedPlaybacks),
        grossAdRevenue: Number(grossAdRevenue),
        creatorSharePercent: Number(creatorShare),
      }),
    [totalViews, monetizedPlaybacks, grossAdRevenue, creatorShare]
  );

  const handleReset = () => {
    setCurrency(initialCurrency);
    setTotalViews('100000');
    setMonetizedPlaybacks('65000');
    setGrossAdRevenue('650');
    setCreatorShare('55');
  };

  const summary = calc.result
    ? [
        `YouTube RPM & CPM Estimate (${currency})`,
        `Total Views: ${formatNumber(Number(totalViews), 0)}`,
        `Monetized Playbacks: ${formatNumber(Number(monetizedPlaybacks), 0)} (${calc.result.monetizedRate.toFixed(1)}%)`,
        `CPM (Gross per 1k playbacks): ${formatCurrency(calc.result.cpm, currency)}`,
        `RPM (Net Creator per 1k views): ${formatCurrency(calc.result.rpm, currency)}`,
        `Estimated Net Creator Revenue (${creatorShare}%): ${formatCurrency(calc.result.netCreatorRevenue, currency)}`,
        `Note: Estimates only. Check YouTube Studio for official analytics.`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="CPM vs RPM Formulas"
      formulaExpression="CPM = (Gross Ad Revenue ÷ Monetized Playbacks) × 1,000   ·   RPM = (Net Creator Revenue ÷ Total Views) × 1,000"
      formulaExplanation="CPM reflects advertiser spend per 1,000 monetized playbacks before YouTube’s revenue share. RPM reflects what the creator actually earns per 1,000 total video views after YouTube’s share (commonly 55% to creators for long-form Watch Page ads and 45% for Shorts ad revenue sharing)."
      exampleCalculation={{
        inputs: [
          'Total Views = 100,000',
          'Monetized Playbacks = 65,000',
          'Gross Ad Revenue = $650',
          'Creator Share = 55%',
        ],
        steps: [
          'CPM = ($650 ÷ 65,000) × 1,000 = $10.00',
          'Net Creator Revenue = $650 × 0.55 = $357.50',
          'RPM = ($357.50 ÷ 100,000) × 1,000 = $3.58',
        ],
        outcome: '$10.00 CPM vs $3.58 net creator RPM (estimated)',
      }}
      howToUse={[
        'Select your display currency (pre-selected automatically when launched from a country page).',
        'Enter total video views and estimated monetized playbacks.',
        'Input gross advertiser revenue and your revenue share percentage (55% typical long-form, 45% typical Shorts).',
        'Compare CPM, net RPM, and creator vs platform revenue share estimates.',
      ]}
      faqs={[
        {
          question: 'Why is RPM almost always lower than CPM?',
          answer:
            'Two reasons: YouTube shares ad revenue with the creator (so gross revenue is reduced before calculating RPM), and not every video view receives a monetized ad playback.',
        },
        {
          question: 'Are these numbers official YouTube earnings guarantees?',
          answer:
            'No. These are transparent mathematical estimates using the exact figures you enter. Always verify real RPM and payouts inside YouTube Studio.',
        },
        {
          question: 'Does changing the currency convert exchange rates?',
          answer:
            'No. Changing currency updates symbol and locale formatting only—enter amounts directly in the selected currency.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rc-curr" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Currency
              </label>
              <select
                id="rc-curr"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] text-sm font-semibold focus:border-[#FF0033] outline-none"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.symbol.trim()}) — {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="rc-share" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Creator Share (%)
              </label>
              <input
                id="rc-share"
                type="number"
                min={1}
                max={100}
                value={creatorShare}
                onChange={(e) => setCreatorShare(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rc-views" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Total Video Views
              </label>
              <input
                id="rc-views"
                type="number"
                min={1}
                value={totalViews}
                onChange={(e) => setTotalViews(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
            <div>
              <label htmlFor="rc-mono" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
                Monetized Playbacks
              </label>
              <input
                id="rc-mono"
                type="number"
                min={1}
                value={monetizedPlaybacks}
                onChange={(e) => setMonetizedPlaybacks(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="rc-gross" className="block text-sm font-semibold text-[#171717] dark:text-[#F5F5F5] mb-1.5">
              Gross Ad Revenue ({currency})
            </label>
            <input
              id="rc-gross"
              type="number"
              step="any"
              min={0}
              value={grossAdRevenue}
              onChange={(e) => setGrossAdRevenue(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-[#262626] bg-[#F5F5F5]/60 dark:bg-[#0B0B0F] text-[#171717] dark:text-[#F5F5F5] font-mono text-sm tabular-nums focus:border-[#FF0033] outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => setCreatorShare('55')}
              className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#262626] text-xs font-medium text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]"
            >
              55% Long-Form Preset
            </button>
            <button
              type="button"
              onClick={() => setCreatorShare('45')}
              className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#262626] text-xs font-medium text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]"
            >
              45% Shorts Preset
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E7EB] dark:border-[#262626] text-xs font-semibold text-[#171717] dark:text-[#F5F5F5] hover:border-[#FF0033]/50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl bg-[#F5F5F5] dark:bg-[#141418] border border-[#E5E7EB] dark:border-[#262626] p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#171717] dark:text-[#F5F5F5]">RPM & CPM Breakdown</h2>
            <CopyButton text={summary} label="Copy Summary" />
          </div>

          {calc.error ? (
            <p className="text-sm text-[#B91C1C] dark:text-[#FF4D6A] font-medium">{calc.error}</p>
          ) : calc.result ? (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4">
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Estimated RPM (Net)</p>
                  <p className="mt-1 text-2xl font-extrabold font-mono text-[#FF0033] tabular-nums">
                    {formatCurrency(calc.result.rpm, currency)}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] p-4">
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Estimated CPM (Gross)</p>
                  <p className="mt-1 text-2xl font-extrabold font-mono text-[#171717] dark:text-[#F5F5F5] tabular-nums">
                    {formatCurrency(calc.result.cpm, currency)}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-white dark:bg-[#171717] border border-[#E5E7EB] dark:border-[#262626] divide-y divide-[#E5E7EB] dark:divide-[#262626] text-sm">
                <div className="flex justify-between p-3.5">
                  <span className="text-[#6B7280] dark:text-[#9CA3AF]">Net Creator Revenue ({creatorShare}%)</span>
                  <span className="font-mono font-bold text-[#171717] dark:text-[#F5F5F5] tabular-nums">
                    {formatCurrency(calc.result.netCreatorRevenue, currency)}
                  </span>
                </div>
                <div className="flex justify-between p-3.5">
                  <span className="text-[#6B7280] dark:text-[#9CA3AF]">Platform Share</span>
                  <span className="font-mono font-semibold text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                    {formatCurrency(calc.result.platformShare, currency)}
                  </span>
                </div>
                <div className="flex justify-between p-3.5">
                  <span className="text-[#6B7280] dark:text-[#9CA3AF]">Monetized Playback Ratio</span>
                  <span className="font-mono font-semibold text-[#171717] dark:text-[#F5F5F5] tabular-nums">
                    {calc.result.monetizedRate.toFixed(1)}%
                  </span>
                </div>
              </div>
            </>
          ) : null}

          <div className="flex items-start gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#FF0033]" />
            <p>Estimates only. Actual earnings depend on viewer country, ad demand, watch behavior, and YouTube Studio policies.</p>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
