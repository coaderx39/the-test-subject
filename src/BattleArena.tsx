import React, { useMemo, useState } from "react";
import { Swords, Trophy, ShieldCheck, Flame, Target, Sparkles, CheckCircle2, Lock, CalendarDays, Zap, ArrowLeft } from "lucide-react";

type BattleArenaProps = {
  profile: any;
  trackerData: Record<string, any>;
  todayStr: string;
  theme: any;
  onUpdateProfile: (updates: any) => Promise<void>;
  onBack: () => void;
};

const shiftDate = (dateStr: string, offset: number) => {
  const date = new Date(dateStr + "T12:00:00");
  date.setDate(date.getDate() + offset);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
};

const completedHabits = (record: any) =>
  Object.values(record?.tasks || {}).filter((value) => value === "X").length;

const totalHabits = (record: any, fallback: number) =>
  Math.max(0, (Array.isArray(record?.taskSnapshot) ? record.taskSnapshot.length : fallback) || 0);

export default function BattleArena({ profile, trackerData, todayStr, theme: t, onUpdateProfile, onBack }: BattleArenaProps) {
  const [claiming, setClaiming] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const arenaData = profile?.battleArena || {};
  const claimed = arenaData.claimed || {};
  const fallbackTasks = Array.isArray(profile?.customTasks) ? profile.customTasks.length : 7;
  const todayRecord = trackerData?.[todayStr] || {};
  const todayDone = completedHabits(todayRecord);
  const todayTotal = totalHabits(todayRecord, fallbackTasks);
  const weeklyDays = useMemo(() => Array.from({ length: 7 }, (_, index) => {
    const date = shiftDate(todayStr, index - 6);
    const record = trackerData?.[date] || {};
    return { date, done: completedHabits(record), total: totalHabits(record, fallbackTasks) };
  }), [todayStr, trackerData, fallbackTasks]);
  const strongDays = weeklyDays.filter((day) => day.done >= Math.min(3, Math.max(1, day.total))).length;

  const missions = [
    {
      id: "momentum",
      title: "Momentum Run",
      subtitle: "Complete any 3 habits today.",
      icon: Flame,
      current: Math.min(todayDone, 3),
      target: 3,
      rewardXp: 20,
      rewardStars: 2,
      accent: "from-amber-400 to-orange-500",
      detail: "Build momentum with three honest check-ins."
    },
    {
      id: "perfect-day",
      title: "Full Clear",
      subtitle: "Complete every habit in today's list.",
      icon: Target,
      current: todayTotal > 0 && todayDone >= todayTotal ? todayTotal : Math.min(todayDone, todayTotal),
      target: Math.max(1, todayTotal),
      rewardXp: 30,
      rewardStars: 3,
      accent: "from-cyan-400 to-blue-500",
      detail: todayTotal > 0 ? "Finish the full list you set for today." : "Add your habit list in Tracker to unlock this trial."
    },
    {
      id: "weekly-consistency",
      title: "Consistency Circuit",
      subtitle: "Have 4 solid days in the last 7 days.",
      icon: CalendarDays,
      current: Math.min(strongDays, 4),
      target: 4,
      rewardXp: 40,
      rewardStars: 4,
      accent: "from-violet-400 to-fuchsia-500",
      detail: "A solid day means at least three completed habits (or all, if you have fewer)."
    }
  ];

  const claimedCount = missions.filter((mission) => !!claimed[todayStr + ":" + mission.id]).length;
  const earnedToday = missions.reduce((sum, mission) => sum + (claimed[todayStr + ":" + mission.id] ? mission.rewardXp : 0), 0);
  const totalAvailable = missions.reduce((sum, mission) => sum + mission.rewardXp, 0);

  const claimReward = async (mission: typeof missions[number]) => {
    const claimKey = todayStr + ":" + mission.id;
    if (mission.current < mission.target || claimed[claimKey] || claiming) return;
    setClaiming(mission.id);
    setNotice("");
    try {
      const nextArena = {
        ...arenaData,
        claimed: { ...claimed, [claimKey]: { claimedAt: Date.now(), xp: mission.rewardXp, stars: mission.rewardStars } },
        totalWins: (Number(arenaData.totalWins) || 0) + 1,
        totalXpEarned: (Number(arenaData.totalXpEarned) || 0) + mission.rewardXp
      };
      await onUpdateProfile({
        xp: (Number(profile?.xp) || 0) + mission.rewardXp,
        stars: (Number(profile?.stars) || 0) + mission.rewardStars,
        battleArena: nextArena
      });
      setNotice(mission.title + " cleared — rewards added to your profile.");
    } catch (error) {
      console.error("Arena reward claim failed:", error);
      setNotice("Could not save this reward. Please try again.");
    } finally {
      setClaiming(null);
    }
  };

  const rank = Math.max(1, Math.floor((Number(arenaData.totalWins) || 0) / 5) + 1);

  return (
    <section className="apex-screen apex-screen--battle space-y-5 sm:space-y-6 max-w-5xl mx-auto pb-24">
      <button type="button" onClick={onBack} className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-[9px] font-black uppercase tracking-wider transition-all ${t.cardInner} ${t.textMuted} ${t.borderAccent}`}><ArrowLeft size={14} /> Back to Hub</button>
      <div className="relative overflow-hidden rounded-[28px] border border-indigo-400/25 bg-gradient-to-br from-[#111a36] via-[#10172b] to-[#19102f] p-5 sm:p-7 shadow-2xl">
        <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="relative z-10 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-300/25 bg-indigo-300/10 px-3 py-1 text-[9px] font-black uppercase tracking-[.18em] text-indigo-200">
                <Swords size={12} /> Apex Discipline League
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">Battle Arena</h1>
              <p className="mt-2 max-w-xl text-xs sm:text-sm leading-relaxed text-slate-300">
                Compete against your own consistency. Clear real-life habit trials, collect rewards and build a stronger streak.
              </p>
            </div>
            <div className="hidden sm:flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-300/20 bg-white/5 text-indigo-200 shadow-lg">
              <ShieldCheck size={34} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-3 sm:p-4">
              <Trophy className="mb-2 text-amber-300" size={18} />
              <div className="text-xl sm:text-2xl font-black text-white tabular-nums">{Number(arenaData.totalWins) || 0}</div>
              <div className="text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">Trials cleared</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-3 sm:p-4">
              <Zap className="mb-2 text-cyan-300" size={18} />
              <div className="text-xl sm:text-2xl font-black text-white tabular-nums">{Number(arenaData.totalXpEarned) || 0}</div>
              <div className="text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">Arena XP earned</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-3 sm:p-4">
              <Sparkles className="mb-2 text-fuchsia-300" size={18} />
              <div className="text-xl sm:text-2xl font-black text-white tabular-nums">#{rank}</div>
              <div className="text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">League tier</div>
            </div>
          </div>
        </div>
      </div>

      <div className={`rounded-3xl border p-4 sm:p-5 ${t.card} ${t.borderAccent}`}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className={`text-[9px] font-black uppercase tracking-[.16em] ${t.textAccent}`}>Today's arena score</div>
            <div className={`mt-1 text-2xl font-black ${t.textMain}`}>{todayDone}<span className={`text-sm font-bold ${t.textMuted}`}> / {todayTotal} habits</span></div>
          </div>
          <div className="text-right">
            <div className={`text-xl font-black ${t.textMain}`}>{claimedCount}/3</div>
            <div className={`text-[8px] font-black uppercase tracking-wider ${t.textMuted}`}>Rewards claimed</div>
          </div>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/20">
          <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-500" style={{ width: (todayTotal ? Math.min(100, todayDone / todayTotal * 100) : 0) + "%" }} />
        </div>
        <p className={`mt-2 text-[10px] leading-relaxed ${t.textMuted}`}>Today's rewards claimed: {earnedToday} / {totalAvailable} XP. Complete habits in Tracker; Arena progress updates automatically.</p>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <div className={`text-[9px] font-black uppercase tracking-[.18em] ${t.textAccent}`}>Live missions</div>
          <h2 className={`mt-1 text-lg sm:text-2xl font-black ${t.textMain} ${t.fontHeading}`}>Choose your trials</h2>
        </div>
        <div className={`rounded-full px-3 py-1.5 text-[8px] font-black uppercase tracking-wider ${t.badge}`}>Resets with your day</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {missions.map((mission) => {
          const Icon = mission.icon;
          const isClaimed = !!claimed[todayStr + ":" + mission.id];
          const isComplete = mission.current >= mission.target;
          const percent = Math.min(100, mission.current / mission.target * 100);
          return (
            <article key={mission.id} className={`relative overflow-hidden rounded-3xl border p-4 sm:p-5 ${t.card} ${t.borderAccent}`}>
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${mission.accent}`} />
              <div className="flex items-start justify-between gap-3">
                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${mission.accent} text-slate-950 shadow-lg`}><Icon size={21} /></div>
                {isClaimed ? <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[8px] font-black uppercase text-emerald-300"><CheckCircle2 size={12} /> Claimed</span> : isComplete ? <span className="rounded-full bg-amber-400/15 px-2.5 py-1 text-[8px] font-black uppercase text-amber-300">Complete</span> : <span className={`rounded-full px-2.5 py-1 text-[8px] font-black uppercase ${t.badge}`}>In progress</span>}
              </div>
              <h3 className={`mt-4 text-base font-black ${t.textMain}`}>{mission.title}</h3>
              <p className={`mt-1 text-[11px] ${t.textMuted}`}>{mission.subtitle}</p>
              <div className="mt-4 flex items-center justify-between text-[10px] font-bold">
                <span className={t.textMuted}>Progress</span>
                <span className={t.textMain}>{mission.current} / {mission.target}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/20">
                <div className={`h-full rounded-full bg-gradient-to-r ${mission.accent} transition-all duration-500`} style={{ width: percent + "%" }} />
              </div>
              <p className={`mt-3 min-h-[30px] text-[9px] leading-relaxed ${t.textMuted}`}>{mission.detail}</p>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                <div className="flex flex-wrap gap-2 text-[9px] font-black">
                  <span className="rounded-lg bg-amber-400/10 px-2 py-1 text-amber-300">+{mission.rewardXp} XP</span>
                  <span className="rounded-lg bg-yellow-400/10 px-2 py-1 text-yellow-300">+{mission.rewardStars} ⭐</span>
                </div>
                <button
                  type="button"
                  disabled={!isComplete || isClaimed || !!claiming}
                  onClick={() => claimReward(mission)}
                  className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-[9px] font-black uppercase tracking-wider transition-all disabled:cursor-not-allowed disabled:opacity-40 ${isClaimed ? "bg-emerald-500/15 text-emerald-300" : isComplete ? "bg-gradient-to-r from-amber-300 to-yellow-500 text-slate-950 shadow-lg hover:brightness-110" : "bg-white/5 text-slate-400"}`}
                >
                  {claiming === mission.id ? "Saving…" : isClaimed ? <><CheckCircle2 size={13} /> Collected</> : isComplete ? <><Trophy size={13} /> Claim</> : <><Lock size={12} /> Locked</>}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className={`rounded-3xl border p-4 sm:p-5 ${t.cardInner} ${t.borderAccent}`}>
        <div className="flex items-center gap-2">
          <CalendarDays className={t.textAccent} size={18} />
          <h3 className={`text-xs sm:text-sm font-black uppercase tracking-wider ${t.textMain}`}>7-day consistency circuit</h3>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1.5 sm:gap-2">
          {weeklyDays.map((day) => {
            const solid = day.done >= Math.min(3, Math.max(1, day.total)) && day.total > 0;
            return <div key={day.date} className={`rounded-xl border p-2 text-center ${solid ? "border-emerald-400/40 bg-emerald-500/15" : "border-white/10 bg-black/10"}`}>
              <div className="text-[8px] font-bold text-slate-400">{new Date(day.date + "T12:00:00").toLocaleDateString(undefined, { weekday: "short" })}</div>
              <div className={`mt-1 text-sm font-black ${solid ? "text-emerald-300" : t.textMuted}`}>{solid ? "✓" : day.done}</div>
            </div>;
          })}
        </div>
        <p className={`mt-3 text-[9px] ${t.textMuted}`}>{strongDays} solid {strongDays === 1 ? "day" : "days"} recorded this week. Your history is read from the habit tracker.</p>
      </div>

      {notice && <div role="status" className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-3 text-[10px] font-semibold text-emerald-200">{notice}</div>}

      <div className="rounded-2xl border border-indigo-300/15 bg-indigo-500/5 p-4">
        <div className="flex items-center gap-2 text-indigo-200"><ShieldCheck size={16} /><span className="text-[9px] font-black uppercase tracking-wider">Fair-play rules</span></div>
        <p className="mt-2 text-[10px] leading-relaxed text-slate-400">This is a solo-first discipline arena: missions use your actual saved habit logs, rewards can be claimed only once per mission per day, and no fake online opponents or matchmaking are shown.</p>
      </div>
    </section>
  );
}
