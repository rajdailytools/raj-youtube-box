import React, { useState } from 'react';
import { AlertCircle, Calculator, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  calculateVideoDurations,
  formatNumber,
  type DurationEntry,
  type VideoDurationResult,
} from '../utils/calculators';

const INITIAL_ENTRIES: DurationEntry[] = [
  { id: 'v1', label: 'Episode 1', hours: 0, minutes: 12, seconds: 35 },
  { id: 'v2', label: 'Episode 2', hours: 0, minutes: 18, seconds: 20 },
  { id: 'v3', label: 'Episode 3', hours: 0, minutes: 9, seconds: 45 },
];

export const VideoDurationCalculatorPage: React.FC = () => {
  const tool = getToolById('video-duration')!;
  const [entries, setEntries] = useState<DurationEntry[]>(INITIAL_ENTRIES);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VideoDurationResult | null>(
    () => calculateVideoDurations(INITIAL_ENTRIES).result || null
  );

  // Quick standalone time unit converter
  const [convertValue, setConvertValue] = useState('3600');
  const [convertFrom, setConvertFrom] = useState<'seconds' | 'minutes' | 'hours'>('seconds');

  const updateEntry = (
    id: string,
    field: keyof Omit<DurationEntry, 'id'>,
    value: string
  ) => {
    setEntries((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (field === 'label') return { ...item, label: value };
        const num = value === '' ? 0 : Number(value);
        return { ...item, [field]: num };
      })
    );
  };

  const addEntry = () => {
    const nextIdx = entries.length + 1;
    setEntries((prev) => [
      ...prev,
      { id: `v-${Date.now()}-${nextIdx}`, label: `Video ${nextIdx}`, hours: 0, minutes: 10, seconds: 0 },
    ]);
  };

  const removeEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const out = calculateVideoDurations(entries);
    if (out.error) {
      setError(out.error);
      setResult(null);
    } else {
      setError(null);
      setResult(out.result || null);
    }
  };

  const handleReset = () => {
    setEntries(INITIAL_ENTRIES);
    setError(null);
    setResult(calculateVideoDurations(INITIAL_ENTRIES).result || null);
  };

  // Converter math
  const numericConvert = Math.max(0, Number(convertValue) || 0);
  const convertedSeconds =
    convertFrom === 'seconds'
      ? numericConvert
      : convertFrom === 'minutes'
        ? numericConvert * 60
        : numericConvert * 3600;
  const convertedMinutes = convertedSeconds / 60;
  const convertedHours = convertedSeconds / 3600;

  const copySummary = result
    ? [
        'YouTube Video Duration Summary',
        `Videos Counted: ${result.count}`,
        `Total Duration: ${result.formattedTotal}`,
        `Average Duration: ${result.formattedAverage}`,
        `Total Seconds: ${formatNumber(result.totalSeconds, 0)} s`,
        `Total Minutes: ${formatNumber(result.totalMinutes, 2)} min`,
        `Total Hours: ${formatNumber(result.totalHours, 2)} hrs`,
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Duration Summation & Unit Conversion"
      formulaExpression="Total Seconds = Σ (Hours × 3600 + Minutes × 60 + Seconds)  |  Average = Total ÷ Count"
      formulaExplanation="Each video entry is normalized into exact seconds so values over 59 seconds or 59 minutes carry over accurately. Total seconds are then converted cleanly into hours, minutes, and average duration per video."
      exampleCalculation={{
        inputs: ['Episode 1 = 12m 35s', 'Episode 2 = 18m 20s', 'Episode 3 = 9m 45s'],
        steps: [
          'Convert to seconds: 755s + 1,100s + 585s = 2,440 seconds',
          'Total Duration = 2,440s = 40m 40s (40.67 minutes / 0.68 hours)',
          'Average Duration = 2,440s ÷ 3 = 813.3s = 13m 33s',
        ],
        outcome: 'Total 0h 40m 40s · Average 0h 13m 33s',
      }}
      howToUse={[
        'Enter hours, minutes, and seconds for each video in your playlist, course, or batch upload.',
        'Click Add Video to add more rows, or remove rows with the trash button.',
        'Click Calculate Duration to view the total runtime, average length, shortest/longest video, and unit totals.',
        'Use the quick unit converter below to convert any duration instantly between seconds, minutes, and hours.',
      ]}
      faqs={[
        {
          question: 'Can I use this to calculate the total length of a YouTube course or playlist?',
          answer:
            'Yes. Add one row per lesson or episode to immediately find the complete playlist runtime and average lesson length.',
        },
        {
          question: 'What happens if I type 90 in the minutes or seconds field?',
          answer:
            'The calculator normalizes every row into total seconds first, so typing 90 seconds automatically carries over to 1 minute and 30 seconds in the total.',
        },
        {
          question: 'How do I convert decimal hours like 1.5 hours into minutes?',
          answer:
            'In the Unit Converter panel, choose Hours, type 1.5, and it instantly shows 90 minutes and 5,400 seconds.',
        },
      ]}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Multi-Video Input Form */}
          <form
            onSubmit={handleCalculate}
            className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 space-y-5"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                Video List ({entries.length})
              </h2>
              <button
                type="button"
                onClick={addEntry}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] text-[#E62117] dark:text-[#FF7770] text-xs font-semibold hover:bg-[#FFE6E2] dark:hover:bg-[#3A1E21] transition-colors whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Video</span>
              </button>
            </div>

            <div className="space-y-3">
              {entries.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="grid grid-cols-12 gap-2.5 items-end p-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]"
                >
                  <div className="col-span-12 sm:col-span-4">
                    <label
                      htmlFor={`dur-label-${entry.id}`}
                      className="block text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0] mb-1"
                    >
                      Video {idx + 1} Label
                    </label>
                    <input
                      id={`dur-label-${entry.id}`}
                      type="text"
                      value={entry.label}
                      onChange={(e) => updateEntry(entry.id, 'label', e.target.value)}
                      placeholder={`Video ${idx + 1}`}
                      className="w-full h-10 px-3 rounded-lg bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] text-xs text-[#20242B] dark:text-[#F3F5F8]"
                    />
                  </div>
                  <div className="col-span-3 sm:col-span-2">
                    <label
                      htmlFor={`dur-h-${entry.id}`}
                      className="block text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0] mb-1"
                    >
                      Hrs
                    </label>
                    <input
                      id={`dur-h-${entry.id}`}
                      type="number"
                      min="0"
                      value={entry.hours}
                      onChange={(e) => updateEntry(entry.id, 'hours', e.target.value)}
                      className="w-full h-10 px-2.5 rounded-lg bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-xs text-[#20242B] dark:text-[#F3F5F8]"
                    />
                  </div>
                  <div className="col-span-3 sm:col-span-2">
                    <label
                      htmlFor={`dur-m-${entry.id}`}
                      className="block text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0] mb-1"
                    >
                      Min
                    </label>
                    <input
                      id={`dur-m-${entry.id}`}
                      type="number"
                      min="0"
                      value={entry.minutes}
                      onChange={(e) => updateEntry(entry.id, 'minutes', e.target.value)}
                      className="w-full h-10 px-2.5 rounded-lg bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-xs text-[#20242B] dark:text-[#F3F5F8]"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-3">
                    <label
                      htmlFor={`dur-s-${entry.id}`}
                      className="block text-[11px] font-medium text-[#69717C] dark:text-[#9BA3B0] mb-1"
                    >
                      Sec
                    </label>
                    <input
                      id={`dur-s-${entry.id}`}
                      type="number"
                      min="0"
                      value={entry.seconds}
                      onChange={(e) => updateEntry(entry.id, 'seconds', e.target.value)}
                      className="w-full h-10 px-2.5 rounded-lg bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-xs text-[#20242B] dark:text-[#F3F5F8]"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => removeEntry(entry.id)}
                      disabled={entries.length <= 1}
                      aria-label={`Remove ${entry.label || `Video ${idx + 1}`}`}
                      className="h-10 w-10 inline-flex items-center justify-center rounded-lg text-[#69717C] hover:text-[#E62117] hover:bg-[#FFF4F2] dark:hover:bg-[#2B1719] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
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
                <span>Calculate Duration</span>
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

          {/* Results Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E9EAEE] dark:border-[#242A36]">
              <div>
                <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                  Total &amp; Average Runtime
                </h2>
                <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                  Combined series length and unit totals
                </p>
              </div>
              {result && <CopyButton text={copySummary} />}
            </div>

            {result ? (
              <div className="mt-6 space-y-4">
                <div className="p-4 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] border border-[#FF7770]/40">
                  <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770]">
                    Total Duration ({result.count} Videos)
                  </p>
                  <p className="mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums text-[#E62117] dark:text-[#FF7770]">
                    {result.formattedTotal}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                  <p className="text-xs font-medium text-[#69717C] dark:text-[#9BA3B0]">
                    Average Video Duration
                  </p>
                  <p className="mt-1 text-xl font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                    {result.formattedAverage}
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#69717C] dark:text-[#9BA3B0]">
                    Shortest: {result.formattedShortest} · Longest: {result.formattedLongest}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                    <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">Seconds</p>
                    <p className="mt-1 text-sm font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                      {formatNumber(result.totalSeconds, 0)}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                    <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">Minutes</p>
                    <p className="mt-1 text-sm font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                      {formatNumber(result.totalMinutes, 2)}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36]">
                    <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">Hours</p>
                    <p className="mt-1 text-sm font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                      {formatNumber(result.totalHours, 2)}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-sm text-[#69717C] dark:text-[#9BA3B0]">
                Add at least one video duration and click Calculate Duration.
              </div>
            )}
          </div>
        </div>

        {/* Standalone Seconds / Minutes / Hours Converter */}
        <div className="rounded-2xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36] p-6">
          <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8] mb-4">
            Quick Time Unit Converter (Seconds · Minutes · Hours)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-3">
              <label
                htmlFor="conv-val"
                className="block text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-1.5"
              >
                Value
              </label>
              <input
                id="conv-val"
                type="number"
                min="0"
                step="any"
                value={convertValue}
                onChange={(e) => setConvertValue(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8]"
              />
            </div>
            <div className="md:col-span-3">
              <label
                htmlFor="conv-unit"
                className="block text-xs font-semibold text-[#69717C] dark:text-[#9BA3B0] mb-1.5"
              >
                Input Unit
              </label>
              <select
                id="conv-unit"
                value={convertFrom}
                onChange={(e) =>
                  setConvertFrom(e.target.value as 'seconds' | 'minutes' | 'hours')
                }
                className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8]"
              >
                <option value="seconds">Seconds</option>
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
              </select>
            </div>
            <div className="md:col-span-6 grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36]">
                <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">Seconds</p>
                <p className="mt-0.5 text-sm font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                  {formatNumber(convertedSeconds, 2)}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36]">
                <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">Minutes</p>
                <p className="mt-0.5 text-sm font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                  {formatNumber(convertedMinutes, 2)}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36]">
                <p className="text-[11px] text-[#69717C] dark:text-[#9BA3B0]">Hours</p>
                <p className="mt-0.5 text-sm font-bold font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8]">
                  {formatNumber(convertedHours, 4)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  );
};
