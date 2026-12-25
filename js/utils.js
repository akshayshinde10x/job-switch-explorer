// utils.js: ONE job, work on the data (Day 1 + Day 2: arrow functions, filter, sort, reduce)
// These are pure functions: same input, same output, they never touch the page.

// Search by title, company, stack or skill (filter + includes)
export const searchJobs = (jobs, text) => {
  const query = text.trim().toLowerCase();
  if (!query) return jobs;
  return jobs.filter(({ title, company, stack, skills }) =>
    `${title} ${company} ${stack} ${skills.join(" ")}`.toLowerCase().includes(query)
  );
};

// Keep only jobs of the selected tech stack (filter)
export const filterByStack = (jobs, stack) =>
  stack === "all" ? jobs : jobs.filter((job) => job.stack === stack);

// Keep only remote jobs when the box is ticked (filter)
export const filterRemote = (jobs, remoteOnly) =>
  remoteOnly ? jobs.filter((job) => job.remote) : jobs;

// Sort by salary on a COPY, so the original list never changes (spread + sort)
export const sortBySalary = (jobs, order) => {
  if (order === "none") return jobs;
  const copy = [...jobs];
  return order === "high"
    ? copy.sort((a, b) => b.salary - a.salary)
    : copy.sort((a, b) => a.salary - b.salary);
};

// Average salary of the visible jobs (reduce)
export const averageSalary = (jobs) => {
  if (jobs.length === 0) return 0;
  const total = jobs.reduce((sum, job) => sum + job.salary, 0);
  return (total / jobs.length).toFixed(1);
};

// Unique list of tech stacks for the dropdown (map + Set + spread)
export const getAllStacks = (jobs) =>
  [...new Set(jobs.map((job) => job.stack))].sort();
