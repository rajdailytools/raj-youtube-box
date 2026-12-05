import React, { useState } from 'react';
import { AlertCircle, Calculator, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  calculateWatchTime,
  formatNumber,
  type DurationUnit,
  type WatchTimeResult,
} from '../utils/calculators';

const DEFAULT_VIEWS = '25000';
const DEFAULT_AVG_DURATION = '4.5';
const DEFAULT_UNIT: DurationUnit = 'minutes';

export const WatchTimeCalculatorPage: React.FC = () => {
  const tool = getToolById('watch-time')!;
  const [views, setViews] = useState(DEFAULT_VIEWS);
  const [avgDuration, setAvgDuration] = useState(DEFAULT_AVG_DURATION);
  const [unit, setUnit] = useState<DurationUnit>(DEFAULT_UNIT);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<WatchTimeResult | null>(
    () =>
      calculateWatchTime(Number(DEFAULT_VIEWS), Number(DEFAULT_AVG_DURATION), DEFAULT_UNIT)
        .result || null
  );

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (views.trim() === '' || avgDuration.trim() === '') {
      setError('Please enter both number of views and average view duration.');
      setResult(null);
      return;
    }
    const output = calculateWatchTime(Number(views), Number(avgDuration), unit);
    if (output.error) {
      setError(output.error);
      setResult(null);
    } else {
      setError(null);
      setResult(output.result || null);
    }
  };

  const handleReset = () => {
    setViews(DEFAULT_VIEWS);
    setAvgDuration(DEFAULT_AVG_DURATION);
    setUnit(DEFAULT_UNIT);
    setError(null);
    setResult(
      calculateWatchTime(Number(DEFAULT_VIEWS), Number(DEFAULT_AVG_DURATION), DEFAULT_UNIT)
        .result || null
    );
  };

  const copySummary = result
    ? [
        'YouTube Watch Time Calculation',
        `Views: ${formatNumber(Number(views), 0)}`,
        `Average View Duration: ${avgDuration} ${unit}`,
        `Total Watch Hours: ${formatNumber(result.totalHours, 2)} hours`,
        `Total Watch Minutes: ${formatNumber(result.totalMinutes, 2)} minutes`,
        `Formatted Time: ${result.formattedHMS}`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Watch Time Conversion Formula"
      formulaExpression="Total Watch Hours = (Views × Average View Duration in Minutes) ÷ 60"
      formulaExplanation="Watch time represents the cumulative amount of time viewers spend watching your video or channel. Converting your average view duration into seconds or minutes first lets you multiply by total views and divide accurately into watch hours."
      exampleCalculation={{
        inputs: ['Views = 25,000', 'Average View Duration = 4.5 minutes'],
        steps: [
          'Total Watch Minutes = 25,000 × 4.5 = 112,500 minutes',
          'Total Watch Hours = 112,500 ÷ 60 = 1,875 hours',
          'Equivalent Watch Days = 1,875 ÷ 24 = 78.13 days',
        ],
        outcome: '1,875 watch hours (112,500 watch minutes)',
      }}
      howToUse={[
        'Enter the total number of views for a video, playlist, or monthly channel projection.',
        'Type your average view duration (AVD) from YouTube Studio or your retention target.',
        'Select whether your duration input is measured in Seconds, Minutes, or Hours.',
        'Click Calculate Watch Time to view total watch hours, total watch minutes, and formatted HH:MM:SS output.',
      ]}
      faqs={[
        {
          question: 'How do I enter an average view duration like 4 minutes and 30 seconds?',
          answer:
            'You can enter 4.5 with Minutes selected, or enter 270 with Seconds selected. Both produce the exact same total watch hours.',
        },
        {
          question: 'Do YouTube Shorts views count toward public long-form watch hours?',
          answer:
            'YouTube evaluates Shorts views separately from valid public long-form watch hours in Partner Program eligibility criteria. Always check official YouTube Help documentation for current valid watch hour definitions.',
        },
        {
          question: 'How many views are needed for 4,000 watch hours?',
          answer:
            'It depends entirely on your average view duration. At 4 minutes average view duration, 4,000 watch hours (240,000 minutes) requires 60,000 views. At 8 minutes average view duration, it requires 30,000 views.',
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
              htmlFor="wt-views"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Number of Views
            </label>
            <input
              id="wt-views"
              type="number"
              min="0"
              step="1"
              value={views}
              onChange={(e) => setViews(e.target.value)}
              placeholder="e.g. 25000"
              className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:bg-white dark:focus:bg-[#1F2532] focus:border-[#E62117] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="wt-duration"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Average View Duration
              </label>
              <input
                id="wt-duration"
                type="number"
                min="0"
                step="0.01"
                value={avgDuration}
                onChange={(e) => setAvgDuration(e.target.value)}
                placeholder="e.g. 4.5"
                className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:bg-white dark:focus:bg-[#1F2532] focus:border-[#E62117] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="wt-unit"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Duration Unit
              </label>
              <select
                id="wt-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as DurationUnit)}
                className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] focus:bg-white dark:focus:bg-[#1F2532] focus:border-[#E62117] focus:outline-none"
              >
                <option value="seconds">Seconds</option>
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
              </select>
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
              <span>Calculate Watch Time</span>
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

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E9EAEE] dark:border-[#242A36]">
            <div>
              <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                Calculated Watch Time
              </h2>
              <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                Total viewer watch hours, minutes, and exact duration breakdown
              </p>
            </div>
            {result && <CopyButton text={copySummary} />}
          </div>

          {result ? (
            <div className="mt-6 space-y-5">
              <div className="p-5 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] border border-[#FF7770]/40">
                <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770]">
                  Total Watch Hours
                </p>
                <p className="mt-1.5 text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#E62117] dark:text-[#FF7770]">
                  {formatNumber(result.totalHours, 2)} hrs
                </p>
                <p className="mt-1.5 text-xs font-mono text-[#69717C] dark:text-[#9BA3B0]">
                  Exact clock time: {result.formattedHMS}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                    Total Watch Minutes
                  </p>
                  <p className="mt-1.5 text-xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(result.totalMinutes, 2)}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                    Total Watch Seconds
                  </p>
                  <p className="mt-1.5 text-xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(result.totalSeconds, 0)}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                    Equivalent Days
                  </p>
                  <p className="mt-1.5 text-xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {formatNumber(result.totalDays, 2)} d
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-14 text-center text-sm text-[#69717C] dark:text-[#9BA3B0]">
              Enter valid views and average duration, then click Calculate Watch Time.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
