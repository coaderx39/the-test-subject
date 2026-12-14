export type HabitOsBackupData = {
  profile: Record<string, unknown>;
  secondBrain: Record<string, unknown>;
  myKrishna: Record<string, unknown>;
  habitTrackerByDate: Record<string, unknown>;
  focusSessionHistory: unknown[];
  notificationDispatchState: Record<string, unknown>;
};

export type HabitOsBackupValidation =
  | { valid: true; data: HabitOsBackupData; exportedAt: string }
  | { valid: false; error: string };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);

const hasSafeKeys = (value: unknown, depth = 0): boolean => {
  if (depth > 40) return false;
  if (Array.isArray(value)) return value.length <= 100000 && value.every((item) => hasSafeKeys(item, depth + 1));
  if (!isRecord(value)) return true;
  const keys = Object.keys(value);
  if (keys.length > 10000) return false;
  return keys.every((key) =>
    key !== "__proto__" && key !== "prototype" && key !== "constructor" &&
    hasSafeKeys(value[key], depth + 1)
  );
};

export const validateHabitOsBackup = (input: unknown): HabitOsBackupValidation => {
  if (!isRecord(input)) return { valid: false, error: "This file is not a valid Habit OS backup." };
  if (input.format !== "habit-os-backup") return { valid: false, error: "This file was not created by Habit OS." };
  if (input.schemaVersion !== 1) return { valid: false, error: "This backup version is not supported by this app." };
  if (input.appId !== "habit-tracker-pro-v1") return { valid: false, error: "This backup belongs to a different app." };
  if (typeof input.exportedAt !== "string" || Number.isNaN(Date.parse(input.exportedAt))) {
    return { valid: false, error: "The backup date is missing or invalid." };
  }
  if (!isRecord(input.data)) return { valid: false, error: "The backup data section is missing." };

  const data = input.data;
  const requiredObjects = ["profile", "secondBrain", "myKrishna", "habitTrackerByDate", "notificationDispatchState"];
  for (const key of requiredObjects) {
    if (!isRecord(data[key])) return { valid: false, error: `The backup is incomplete: ${key} is missing or invalid.` };
  }
  if (!Array.isArray(data.focusSessionHistory)) {
    return { valid: false, error: "The backup is incomplete: focus session history is invalid." };
  }
  if (!hasSafeKeys(data)) return { valid: false, error: "The backup contains an unsafe or excessively complex data structure." };

  return {
    valid: true,
    exportedAt: input.exportedAt,
    data: {
      profile: data.profile as Record<string, unknown>,
      secondBrain: data.secondBrain as Record<string, unknown>,
      myKrishna: data.myKrishna as Record<string, unknown>,
      habitTrackerByDate: data.habitTrackerByDate as Record<string, unknown>,
      focusSessionHistory: data.focusSessionHistory,
      notificationDispatchState: data.notificationDispatchState as Record<string, unknown>,
    },
  };
};
