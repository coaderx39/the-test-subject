import React, { useMemo, useRef, useState } from "react";
import { Bug, CalendarClock, FlaskConical, RotateCcw, WandSparkles, X } from "lucide-react";

type Props = {
  todayStr: string;
  setTodayStr: (value: string) => void;
  setSelectedDate: (value: string) => void;
  calYear: number;
  calMonth: number;
  setCalYear: (value: number) => void;
  setCalMonth: (value: number) => void;
  trackerData: Record<string, any>;
  setTrackerData: React.Dispatch<React.SetStateAction<any>>;
  tasks: any[];
};

const DEV_BACKUP_KEY = "apex_dev_tracker_backup_v1";

const realToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const dateKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const shiftDate = (value: string, amount: number) => {
  const [y, m, d] = value.split("-").map(Number);
  return dateKey(new Date(y, m - 1, d + amount));
};

export default function DevModePanel(props: Props) {
  // Enable automatically on the dedicated beta Vercel project domains.
  // Do not rely on a query parameter: Android installed/PWA launches may drop it.
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const isBetaDeployment =
    hostname === "prateektest39-coaderx39-1950.vercel.app" ||
    hostname === "prateektest-coaderx39-1950.vercel.app" ||
    (hostname.startsWith("prateektest39-") && hostname.endsWith(".vercel.app")) ||
    (hostname.startsWith("prateektest-") && hostname.endsWith(".vercel.app"));
  const enabled = typeof window !== "undefined" &&
    (hostname === "localhost" || hostname === "127.0.0.1" || isBetaDeployment);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const originalData = useRef<Record<string, any> | null>(null);
  const monthLabel = useMemo(() => new Date(props.calYear, props.calMonth, 1).toLocaleDateString(undefined, { month: "long", year: "numeric" }), [props.calYear, props.calMonth]);

  if (!enabled) return null;

  const setSimulatedDate = (value: string) => {
    props.setTodayStr(value);
    props.setSelectedDate(value);
    const [year, month] = value.split("-").map(Number);
    props.setCalYear(year);
    props.setCalMonth(month - 1);
  };

  const makeMonth = (mode: "mixed" | "perfect" | "empty") => {
    // Keep one durable snapshot of the real tracker before any test data is generated.
    // Reuse it across reloads so repeated test runs never replace the original backup.
    try {
      const savedBackup = localStorage.getItem(DEV_BACKUP_KEY);
      if (savedBackup) {
        originalData.current = JSON.parse(savedBackup);
      } else {
        const backup = JSON.parse(JSON.stringify(props.trackerData || {}));
        localStorage.setItem(DEV_BACKUP_KEY, JSON.stringify(backup));
        originalData.current = backup;
      }
    } catch (error) {
      console.error("Could not preserve tracker backup for Dev Mode:", error);
      setStatus("Backup could not be saved. No test data was generated.");
      return;
    }
    setStatus("");
    setBusy(true);
    window.setTimeout(() => {
      const lastDay = new Date(props.calYear, props.calMonth + 1, 0).getDate();
      const next = { ...props.trackerData };
      for (let day = 1; day <= lastDay; day++) {
        const key = dateKey(new Date(props.calYear, props.calMonth, day));
        if (mode === "empty") {
          if (next[key]?._devGenerated) delete next[key];
          continue;
        }
        const tasks: Record<string, string> = {};
        props.tasks.forEach((task, index) => {
          if (mode === "perfect") tasks[task.id] = "X";
          else {
            const pattern = (day * 7 + index * 11) % 13;
            if (pattern < 2) return;
            tasks[task.id] = pattern < 9 ? "X" : "O";
          }
        });
        next[key] = {
          ...(next[key] || {}),
          tasks,
          taskSnapshot: props.tasks,
          reasonForO: "Generated sample data for testing.",
          summary: "Dev Mode sample entry.",
          star: mode === "perfect",
          shieldChecked: true,
          _devGenerated: true
        };
      }
      props.setTrackerData(next);
      try { localStorage.setItem("apex_tracker_v5", JSON.stringify(next)); } catch {}
      setBusy(false);
      setStatus(mode === "empty" ? "Generated test entries cleared for this month." : "Test month generated. Your original tracker backup is saved on this device.");
    }, 0);
  };

  const restore = () => {
    let backup = originalData.current;
    if (backup === null) {
      try {
        const savedBackup = localStorage.getItem(DEV_BACKUP_KEY);
        if (savedBackup) backup = JSON.parse(savedBackup);
      } catch (error) {
        console.error("Could not read Dev Mode tracker backup:", error);
        setStatus("Backup could not be read. Your current data was left unchanged.");
        return;
      }
    }

    if (backup && typeof backup === "object" && !Array.isArray(backup)) {
      try {
        localStorage.setItem("apex_tracker_v5", JSON.stringify(backup));
        props.setTrackerData(backup);
        localStorage.removeItem(DEV_BACKUP_KEY);
        originalData.current = null;
        setStatus("Original tracker data restored.");
      } catch (error) {
        console.error("Could not restore Dev Mode tracker backup:", error);
        setStatus("Restore failed. Your backup has been kept; please try again.");
        return;
      }
    } else {
      const cleaned = Object.fromEntries(Object.entries(props.trackerData).filter(([, value]: [string, any]) => !value?._devGenerated));
      props.setTrackerData(cleaned);
      try { localStorage.setItem("apex_tracker_v5", JSON.stringify(cleaned)); } catch {}
      setStatus("No saved backup was found. Generated entries were removed; overwritten original entries cannot be recovered.");
    }
    setSimulatedDate(realToday());
  };

  const buttonClass = "w-full rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-left text-xs font-semibold text-slate-100 transition hover:bg-white/10 disabled:opacity-50";
  return (
    <>
      <button onClick={() => setOpen(v => !v)} aria-label="Open developer testing tools" className="fixed bottom-[calc(6rem+env(safe-area-inset-bottom))] right-3 sm:right-4 z-[9999] flex items-center gap-2 rounded-full border border-cyan-300/30 bg-slate-950/95 px-4 py-3 text-xs font-black tracking-wide text-cyan-200 shadow-2xl shadow-cyan-950/50 backdrop-blur-xl">
        <Bug size={15} /> DEV
      </button>
      {open && (
        <div className="fixed bottom-[calc(10.5rem+env(safe-area-inset-bottom))] right-3 sm:right-4 z-[9999] max-h-[min(68dvh,680px)] w-[min(360px,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl border border-cyan-300/20 bg-slate-950/95 p-4 text-slate-100 shadow-2xl shadow-black/60 backdrop-blur-2xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2"><FlaskConical size={17} className="text-cyan-300" /><div><div className="text-sm font-black">Developer Mode</div><div className="text-[10px] text-slate-400">Local testing tools · no cloud upload</div></div></div>
            <button onClick={() => setOpen(false)} aria-label="Close developer tools" className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10"><X size={17} /></button>
          </div>
          <section className="space-y-2">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-cyan-200"><CalendarClock size={14} /> Date simulator</div>
            <div className="rounded-xl bg-white/[0.05] p-3">
              <div className="mb-2 text-xs text-slate-300">Simulated today: <strong className="text-white">{props.todayStr}</strong></div>
              <div className="grid grid-cols-4 gap-2">
                {[-30, -7, -1, 1, 7, 30].map(n => <button key={n} onClick={() => setSimulatedDate(shiftDate(props.todayStr, n))} className="rounded-lg bg-white/10 px-2 py-2 text-[11px] font-bold hover:bg-cyan-400/20">{n > 0 ? "+" : ""}{n}d</button>)}
                <button onClick={() => setSimulatedDate(realToday())} className="col-span-2 rounded-lg bg-cyan-400/15 px-2 py-2 text-[11px] font-bold text-cyan-200 hover:bg-cyan-400/25">Real today</button>
              </div>
            </div>
          </section>
          <section className="mt-4 space-y-2">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-cyan-200"><WandSparkles size={14} /> Habit data generator</div>
            <div className="rounded-xl bg-white/[0.05] p-3">
              <div className="mb-2 text-xs font-semibold text-slate-200">{monthLabel}</div>
              <div className="space-y-2">
                <button disabled={busy || props.tasks.length === 0} onClick={() => makeMonth("mixed")} className={buttonClass}>Generate uneven full month <span className="float-right text-cyan-300">Mixed</span></button>
                <button disabled={busy || props.tasks.length === 0} onClick={() => makeMonth("perfect")} className={buttonClass}>Generate perfect month <span className="float-right text-emerald-300">All wins</span></button>
                <button disabled={busy} onClick={() => makeMonth("empty")} className={buttonClass}>Clear generated entries in month <span className="float-right text-amber-300">Empty</span></button>
              </div>
              <p className="mt-2 text-[10px] leading-relaxed text-slate-400">Generated records stay on this device. Your original tracker is backed up before generation, and the backup survives app reloads.</p>
            </div>
          </section>
          {status && <p role="status" className="mt-3 rounded-lg bg-white/[0.06] px-3 py-2 text-[10px] leading-relaxed text-cyan-100">{status}</p>}
          <button onClick={restore} disabled={busy} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-rose-300/20 bg-rose-400/10 px-3 py-2.5 text-xs font-bold text-rose-200 hover:bg-rose-400/20 disabled:opacity-50"><RotateCcw size={14} /> Restore data before test / remove generated data</button>
          {busy && <div className="mt-2 text-center text-[10px] text-cyan-200">Preparing test data…</div>}
        </div>
      )}
    </>
  );
}
