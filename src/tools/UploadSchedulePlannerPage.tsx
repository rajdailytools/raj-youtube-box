import React, { useState } from 'react';
import { AlertCircle, CalendarDays, RotateCcw } from 'lucide-react';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { CopyButton } from '../components/CopyButton';
import { getToolById } from '../data/tools';
import {
  generateUploadSchedule,
  type PublishingFrequency,
  type ScheduleItem,
} from '../utils/calculators';

const DAY_BUTTONS = [
  { id: 1, short: 'Mon' },
  { id: 2, short: 'Tue' },
  { id: 3, short: 'Wed' },
  { id: 4, short: 'Thu' },
  { id: 5, short: 'Fri' },
  { id: 6, short: 'Sat' },
  { id: 0, short: 'Sun' },
];

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const UploadSchedulePlannerPage: React.FC = () => {
  const tool = getToolById('upload-schedule')!;
  const defaultDate = getTodayISO();

  const [startDate, setStartDate] = useState(defaultDate);
  const [frequency, setFrequency] = useState<PublishingFrequency>('custom-days');
  const [preferredDays, setPreferredDays] = useState<number[]>([2, 5]); // Tue, Fri
  const [totalUploads, setTotalUploads] = useState('12');
  const [publishTime, setPublishTime] = useState('16:00');
  const [titlePrefix, setTitlePrefix] = useState('YouTube Video');
  const [error, setError] = useState<string | null>(null);
  const [schedule, setSchedule] = useState<ScheduleItem[] | null>(
    () =>
      generateUploadSchedule({
        startDate: defaultDate,
        frequency: 'custom-days',
        preferredDays: [2, 5],
        totalUploads: 12,
        publishTime: '16:00',
        titlePrefix: 'YouTube Video',
      }).result || null
  );

  const toggleDay = (dayId: number) => {
    setPreferredDays((prev) =>
      prev.includes(dayId) ? prev.filter((d) => d !== dayId) : [...prev, dayId]
    );
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const out = generateUploadSchedule({
      startDate,
      frequency,
      preferredDays,
      totalUploads: Number(totalUploads),
      publishTime,
      titlePrefix,
    });
    if (out.error) {
      setError(out.error);
      setSchedule(null);
    } else {
      setError(null);
      setSchedule(out.result || null);
    }
  };

  const handleReset = () => {
    const today = getTodayISO();
    setStartDate(today);
    setFrequency('custom-days');
    setPreferredDays([2, 5]);
    setTotalUploads('12');
    setPublishTime('16:00');
    setTitlePrefix('YouTube Video');
    setError(null);
    setSchedule(
      generateUploadSchedule({
        startDate: today,
        frequency: 'custom-days',
        preferredDays: [2, 5],
        totalUploads: 12,
        publishTime: '16:00',
        titlePrefix: 'YouTube Video',
      }).result || null
    );
  };

  const showDayPicker =
    frequency === 'custom-days' || frequency === 'weekly' || frequency === 'bi-weekly';

  const copyPlainText = schedule
    ? [
        'YouTube Upload Schedule',
        ...schedule.map(
          (item) =>
            `${String(item.index).padStart(2, '0')}. ${item.formattedDate} (${item.weekday}) at ${item.publishTime} — ${item.label}`
        ),
      ].join('\n')
    : '';

  const copyCsvText = schedule
    ? [
        'Upload #,Date,Weekday,Publish Time,Label',
        ...schedule.map(
          (item) =>
            `${item.index},${item.dateISO},${item.weekday},${item.publishTime},"${item.label.replace(/"/g, '""')}"`
        ),
      ].join('\n')
    : '';

  return (
    <ToolPageLayout
      tool={tool}
      formulaTitle="Upload Cadence Generation Logic"
      formulaExpression="Schedule Dates = Start Date + Frequency Interval ∩ Selected Publishing Weekdays"
      formulaExplanation="Starting from your selected launch date, the planner generates up to 52 consecutive upload dates matching your chosen cadence (Daily, Every 2 Days, Weekly, Bi-Weekly, or Custom Days of the Week) so you can batch script, film, edit, and schedule ahead."
      exampleCalculation={{
        inputs: [
          'Start Date = Monday (Week 1)',
          'Frequency = Custom Preferred Days (Tuesday & Friday)',
          'Total Uploads = 8 videos',
        ],
        steps: [
          'Week 1: Tuesday (#1), Friday (#2)',
          'Week 2: Tuesday (#3), Friday (#4)',
          'Weeks 3–4: Continues Tuesday & Friday through Upload #8',
        ],
        outcome: '4-week consistent upload calendar ready to copy into Notion, Sheets, or docs',
      }}
      howToUse={[
        'Choose your calendar start date and publishing frequency (such as Weekly, Bi-Weekly, Daily, or Custom Days).',
        'Select your preferred publishing days of the week when using Weekly, Bi-Weekly, or Custom Days.',
        'Set how many upcoming uploads you want to plan (between 1 and 52), plus your target publish time and label prefix.',
        'Click Generate Schedule, then use Copy Schedule or Copy CSV to paste directly into your workflow tracker.',
      ]}
      faqs={[
        {
          question: 'How many uploads per week is best for YouTube growth?',
          answer:
            'Consistency matters more than volume. Choose a publishing frequency you can maintain without sacrificing video quality—whether that is once a week, twice a week, or bi-weekly.',
        },
        {
          question: 'Can I paste the copied schedule into Google Sheets or Excel?',
          answer:
            'Yes. Click the Copy CSV button in the schedule header and paste directly into a spreadsheet, or use Copy Schedule for plain-text notes and Notion pages.',
        },
        {
          question: 'Does this tool connect to my YouTube account?',
          answer:
            'No. This planner runs completely offline in your browser and never requests YouTube account permissions.',
        },
      ]}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Form */}
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="sched-start"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Start Date
              </label>
              <input
                id="sched-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sched-time"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Publish Time
              </label>
              <input
                id="sched-time"
                type="time"
                value={publishTime}
                onChange={(e) => setPublishTime(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="sched-freq"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Publishing Frequency
            </label>
            <select
              id="sched-freq"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value as PublishingFrequency)}
              className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
            >
              <option value="custom-days">Custom Days of the Week</option>
              <option value="weekly">Weekly (Selected Days)</option>
              <option value="bi-weekly">Bi-Weekly (Every 2 Weeks)</option>
              <option value="daily">Daily</option>
              <option value="every-2-days">Every 2 Days</option>
            </select>
          </div>

          {showDayPicker && (
            <div>
              <span className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2">
                Preferred Publishing Days
              </span>
              <div className="grid grid-cols-7 gap-1.5">
                {DAY_BUTTONS.map((day) => {
                  const selected = preferredDays.includes(day.id);
                  return (
                    <button
                      key={day.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleDay(day.id)}
                      className={`h-10 rounded-lg text-xs font-semibold transition-colors ${
                        selected
                          ? 'bg-[#E62117] text-white'
                          : 'bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-[#69717C] dark:text-[#9BA3B0] hover:text-[#20242B] dark:hover:text-[#F3F5F8]'
                      }`}
                    >
                      {day.short}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="sched-count"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Number of Uploads
              </label>
              <input
                id="sched-count"
                type="number"
                min="1"
                max="52"
                value={totalUploads}
                onChange={(e) => setTotalUploads(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] font-mono text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sched-prefix"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Series / Label Prefix
              </label>
              <input
                id="sched-prefix"
                type="text"
                value={titlePrefix}
                onChange={(e) => setTitlePrefix(e.target.value)}
                placeholder="YouTube Video"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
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
              <CalendarDays className="w-4 h-4" />
              <span>Generate Schedule</span>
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

        {/* Generated Calendar Table */}
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E9EAEE] dark:border-[#242A36]">
            <div>
              <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
                Generated Upload Calendar
              </h2>
              <p className="text-xs text-[#69717C] dark:text-[#9BA3B0] mt-0.5">
                {schedule
                  ? `${schedule.length} scheduled uploads from ${schedule[0]?.formattedDate} to ${schedule[schedule.length - 1]?.formattedDate}`
                  : 'Configure your cadence and generate a schedule'}
              </p>
            </div>
            {schedule && schedule.length > 0 && (
              <div className="flex items-center gap-2">
                <CopyButton text={copyPlainText} label="Copy Schedule" />
                <CopyButton text={copyCsvText} label="Copy CSV" />
              </div>
            )}
          </div>

          {schedule && schedule.length > 0 ? (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E9EAEE] dark:border-[#242A36] text-[11px] font-semibold text-[#69717C] dark:text-[#9BA3B0]">
                    <th className="py-2.5 pr-3">#</th>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Day</th>
                    <th className="py-2.5 px-3">Time</th>
                    <th className="py-2.5 pl-3">Slot Label</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9EAEE]/70 dark:divide-[#242A36] text-xs sm:text-sm">
                  {schedule.map((item) => (
                    <tr
                      key={`${item.index}-${item.dateISO}`}
                      className="hover:bg-[#F8F9FB] dark:hover:bg-[#141820] transition-colors"
                    >
                      <td className="py-3 pr-3 font-mono font-semibold text-[#E62117] dark:text-[#FF7770] tabular-nums">
                        {String(item.index).padStart(2, '0')}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-[#20242B] dark:text-[#F3F5F8] whitespace-nowrap">
                        {item.formattedDate}
                      </td>
                      <td className="py-3 px-3 text-[#69717C] dark:text-[#9BA3B0] whitespace-nowrap">
                        {item.weekday}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-[#69717C] dark:text-[#9BA3B0] whitespace-nowrap">
                        {item.publishTime}
                      </td>
                      <td className="py-3 pl-3 font-medium text-[#20242B] dark:text-[#F3F5F8]">
                        {item.label}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-14 text-center text-sm text-[#69717C] dark:text-[#9BA3B0]">
              Choose your start date and preferred days, then select Generate Schedule.
            </div>
          )}
        </div>
      </div>
    </ToolPageLayout>
  );
};
