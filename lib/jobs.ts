import jobsData from "@/jobs.json";
import type { Job } from "./types";

const jobs = jobsData as Job[];

export function getAllJobs(): Job[] {
  return jobs;
}

export function getJobById(id: string): Job | undefined {
  return jobs.find((job) => job.id === id);
}

export function getJobTagHighlights(job: Job): string[] {
  return Object.entries(job.tags)
    .filter(([, weight]) => typeof weight === "number" && weight > 0)
    .sort((a, b) => (b[1] as number) - (a[1] as number))
    .slice(0, 3)
    .map(([tag]) => tag);
}

export function getRandomFeaturedJob(): Job {
  const randomIndex = Math.floor(Math.random() * jobs.length);
  return jobs[randomIndex];
}
