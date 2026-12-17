// Shared programme figures for project cards and impact counters.
export const impact = {
  studentsEducated: 376,
  haideryStudents: 134,
  jogipuraCourseCompletions: 120,
  baqariyaCourseCompletions: 50,
  edulightEnrolled: 72,
  sewingStudents: 85,
  super20Enrolled: 10,
  super20Capacity: 20,
} as const;

export const super20Remaining = impact.super20Capacity - impact.super20Enrolled;
export const super20Progress = (impact.super20Enrolled / impact.super20Capacity) * 100;
