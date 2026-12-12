'use client';

import { useRef, useState } from 'react';

const goals = {
  story: { label: 'Main story', min: 150, max: 180, hint: 'Follow the objectives together. Allow extra time if either of you gets stuck.' },
  explore: { label: 'Explore at your own pace', min: 180, max: 240, hint: 'Leave room to read messages, look around and talk through puzzles.' },
  achievements: { label: 'All achievements', min: 240, max: null, hint: 'This includes the story. Replaying a missed objective can push you past four hours.' },
};

type Goal = keyof typeof goals;

function clock(minutes: number) {
  const hour = Math.floor(minutes / 60) % 24;
  const minute = String(minutes % 60).padStart(2, '0');
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? 'AM' : 'PM'}${minutes >= 1440 ? ' next day' : ''}`;
}

export function SessionPlanner() {
  const [start, setStart] = useState(20 * 60);
  const [goal, setGoal] = useState<Goal>('story');
  const tracked = useRef(false);
  const plan = goals[goal];
  const finish = plan.max === null
    ? `${clock(start + plan.min)} or later`
    : `${clock(start + plan.min)} – ${clock(start + plan.max)}`;

  function recordUse() {
    if (tracked.current) return;
    const { gtag } = window as Window & { gtag?: (command: 'event', name: string) => void };
    if (typeof gtag === 'function') {
      tracked.current = true;
      gtag('event', 'scratch_session_plan');
    }
  }

  const field = 'mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-base font-medium text-midnight-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600';

  return (
    <section aria-labelledby="session-title" className="mt-6 rounded-2xl border border-slate-200 bg-mist p-4 sm:p-6">
      <h2 id="session-title" className="text-xl font-bold tracking-tight">When will we finish?</h2>
      <p className="mt-1 text-sm leading-6 text-charcoal-plum">Pick the time you’ll both be ready to play. Use the same time zone.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-[2fr_3fr]">
        <label className="min-w-0 text-sm font-semibold">Start time
          <select className={field} value={start} onChange={(event) => {
            setStart(Number(event.target.value));
            recordUse();
          }}>
            {Array.from({ length: 48 }, (_, i) => (
              <option key={i} value={i * 30}>{clock(i * 30)}</option>
            ))}
          </select>
        </label>
        <label className="min-w-0 text-sm font-semibold">Your goal
          <select className={field} value={goal} onChange={(event) => {
            setGoal(event.target.value as Goal);
            recordUse();
          }}>
            {Object.entries(goals).map(([key, item]) => (
              <option key={key} value={key}>{item.label}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4 rounded-xl bg-midnight-ink px-5 py-4 text-white" role="status" aria-atomic="true">
        <p className="text-sm font-semibold text-pink-200">Estimated finish</p>
        <p className="mt-1 text-xl font-bold leading-snug tracking-tight tabular-nums sm:text-2xl">{finish}</p>
        <p className="mt-2 text-sm leading-6 text-slate-200">{plan.hint}</p>
      </div>
    </section>
  );
}
