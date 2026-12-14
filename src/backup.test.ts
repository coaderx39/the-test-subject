import { validateHabitOsBackup } from "./backup";

const validBackup = () => ({
  format: "habit-os-backup",
  schemaVersion: 1,
  appId: "habit-tracker-pro-v1",
  exportedAt: "2026-12-14T12:00:00.000Z",
  data: {
    profile: { name: "Test" },
    secondBrain: {},
    myKrishna: { conversations: [] },
    habitTrackerByDate: {},
    focusSessionHistory: [],
    notificationDispatchState: {},
  },
});

describe("validateHabitOsBackup", () => {
  it("accepts a complete version 1 backup", () => {
    expect(validateHabitOsBackup(validBackup()).valid).toBe(true);
  });

  it("rejects a different format", () => {
    expect(validateHabitOsBackup({ ...validBackup(), format: "other" }).valid).toBe(false);
  });

  it("rejects unsupported schema versions", () => {
    expect(validateHabitOsBackup({ ...validBackup(), schemaVersion: 2 }).valid).toBe(false);
  });

  it("rejects incomplete data", () => {
    const backup = validBackup();
    delete (backup.data as any).secondBrain;
    expect(validateHabitOsBackup(backup).valid).toBe(false);
  });

  it("rejects an invalid focus history", () => {
    const backup = validBackup();
    (backup.data as any).focusSessionHistory = {};
    expect(validateHabitOsBackup(backup).valid).toBe(false);
  });

  it("rejects invalid export timestamps", () => {
    expect(validateHabitOsBackup({ ...validBackup(), exportedAt: "not-a-date" }).valid).toBe(false);
  });
});
