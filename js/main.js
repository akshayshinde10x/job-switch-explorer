// main.js: the conductor. Imports from the other modules and connects them (Day 4: modules)

import { fetchJobs } from "./api.js";
import {
  searchJobs,
  filterByStack,
  filterRemote,
  sortBySalary,
  averageSalary,
  getAllStacks,
} from "./utils.js";
import { renderJobs, renderSummary, renderSkillOptions, renderError } from "./ui.js";

const searchInput = document.getElementById("search");
const skillSelect = document.getElementById("skill");
const sortSelect = document.getElementById("sort");
const remoteCheckbox = document.getElementById("remote");

let allJobs = [];

// Every time something changes: take ALL jobs, apply each step, redraw
const updatePage = () => {
  let jobs = searchJobs(allJobs, searchInput.value);
  jobs = filterByStack(jobs, skillSelect.value);
  jobs = filterRemote(jobs, remoteCheckbox.checked);
  jobs = sortBySalary(jobs, sortSelect.value);

  renderJobs(jobs);
  renderSummary(jobs.length, averageSalary(jobs));
};

const start = async () => {
  try {
    allJobs = await fetchJobs();
    renderSkillOptions(getAllStacks(allJobs));
    updatePage();
  } catch (error) {
    renderError(error.message);
  }
};

searchInput.addEventListener("input", updatePage);
skillSelect.addEventListener("change", updatePage);
sortSelect.addEventListener("change", updatePage);
remoteCheckbox.addEventListener("change", updatePage);

start();
