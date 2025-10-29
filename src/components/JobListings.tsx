import { useEffect, useState } from "react";
import { JobListCard } from "./JobListCard";
import AppSpinner from "./AppSpinner";
import type { Job } from "../types/jobs";

export const JobListings = ({ limit }: { limit?: number }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      const apiUrl = `/api/jobs${limit ? `?_limit=${limit}` : ""}`;
      try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        setJobs(data);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <>
      <div className=" col-span-1 md:col-span-2 pt-20">
        <h1>Browse Jobs</h1>

        {loading ? (
          <AppSpinner loading={loading} />
        ) : (
          <>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {jobs.map((job: Job) => (
                <JobListCard key={job.id} job={job} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default JobListings;
