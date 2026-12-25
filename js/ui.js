// ui.js: ONE job, show things on the page (Day 1 + Day 2: template literals, destructuring, map)

const jobsContainer = document.getElementById("jobs");
const summaryText = document.getElementById("summary");
const skillSelect = document.getElementById("skill");

// One job object -> one HTML card (destructuring + template literal)
const createCard = ({ title, company, skills, experience, salary, remote }) => `
  <article class="card">
    <h3>${title}</h3>
    <p class="company">${company}</p>
    <div class="meta">
      <span>${experience}+ yrs</span>
      <span class="salary">${salary} LPA</span>
      <span class="badge">${remote ? "Remote" : "Office"}</span>
    </div>
    <div class="tags">
      ${skills.map((skill) => `<span class="tag">${skill}</span>`).join("")}
    </div>
  </article>
`;

// Array of jobs -> all cards on the page (map + join)
export const renderJobs = (jobs) => {
  if (jobs.length === 0) {
    jobsContainer.innerHTML = `<p class="empty">No jobs match. Try another search.</p>`;
    return;
  }
  jobsContainer.innerHTML = jobs.map(createCard).join("");
};

export const renderSummary = (count, average) => {
  summaryText.textContent = `${count} jobs found | Average salary: ${average} LPA`;
};

export const renderSkillOptions = (skills) => {
  skillSelect.innerHTML += skills
    .map((skill) => `<option value="${skill}">${skill}</option>`)
    .join("");
};

export const renderError = (message) => {
  summaryText.textContent = "";
  jobsContainer.innerHTML = `<p class="error">Something went wrong: ${message}</p>`;
};
