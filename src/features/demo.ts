export const date = "Fri, Dec 11, 2026";
export const staff = [
  ["Maya Chen", "Product", "Designer", "08:46", "Present"],
  ["Ethan Brooks", "Engineering", "Developer", "09:12", "Late"],
  ["Sofia Patel", "People", "HR partner", "08:54", "Present"],
  ["Noah Kim", "Finance", "Analyst", "—", "On leave"],
  ["Aria Morgan", "Marketing", "Content lead", "08:57", "Present"],
  ["Leo Reyes", "Engineering", "QA engineer", "—", "Absent"],
  ["Zoe Park", "Product", "Product manager", "08:50", "Present"],
  ["Sam Taylor", "Finance", "Accountant", "08:58", "Present"],
];
export const tasks = [
  [
    "Review onboarding checklist",
    "Sofia Patel",
    "Dec 11",
    "High",
    "In progress",
  ],
  ["Finalize Q4 budget", "Sam Taylor", "Dec 14", "High", "Pending"],
  ["Update brand guidelines", "Maya Chen", "Dec 15", "Medium", "In progress"],
  ["Prepare campaign brief", "Aria Morgan", "Dec 16", "Low", "Pending"],
  ["Audit API documentation", "Ethan Brooks", "Dec 11", "Medium", "Completed"],
  ["Publish product roadmap", "Zoe Park", "Dec 10", "High", "Completed"],
];
export const activity = [
  ["Ethan Brooks", "completed Audit API documentation", "10:42 AM"],
  ["Sofia Patel", "updated the onboarding checklist", "10:25 AM"],
  ["Maya Chen", "shared a design review", "09:55 AM"],
  ["Aria Morgan", "checked in", "08:57 AM"],
  ["Zoe Park", "checked in", "08:50 AM"],
];
export const report = [
  ["Total employees", 128],
  ["Present (including late)", 120],
  ["Absent", 5],
  ["On leave", 3],
  ["Completed tasks", 96],
  ["In progress", 24],
  ["Pending tasks", 8],
] as const;
