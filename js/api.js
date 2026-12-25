// api.js: ONE job, bring the data in (Day 3: fetch + async/await)

export async function fetchJobs() {
  try {
    const response = await fetch("data/jobs.json");
    //Real API in the future:
    // const response = await fetch("https://api.example.com/jobs");

    if (!response.ok) {
      throw new Error(`Could not load jobs (status ${response.status})`);
    }

    const jobs = await response.json();
    return jobs;
  } catch (error) {
    console.error("fetchJobs failed:", error.message);
    throw error; // let main.js decide what to show
  }
}
