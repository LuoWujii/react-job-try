import { useState } from "react";
import AppCard from "./AppCard";
import type { Job } from "../types/jobs";

export const JobListCard = ({ job }: { job: Job }) => {
  const [seeMore, setSeeMore] = useState(false);

  const description = !seeMore
    ? job?.description?.substring(0, 100) + "..."
    : job.description;
  return (
    <>
      <AppCard>
        <div className="h-full flex flex-col justify-between">
          <p className="text-sm font-semibold">{job.type}</p>
          <h1 className="text-xl font-semibold">{job.title}</h1>
          <p className="mt-4">{description}</p>
          <button
            className="text-indigo-400 text-left cursor-pointer hover:underline"
            onClick={() => setSeeMore((prvState) => !prvState)}
          >
            {seeMore ? "See Less" : "See More"}
          </button>

          <p className="text-indigo-300 my-4">{job.salary}</p>
          <div className="border-t border-gray-400">
            <p className="text-red-400 my-4 ">{job.location}</p>

            <a
              href={`job/${job.id}`}
              className=" bg-indigo-500 py-2 rounded px-2 text-white w-full text-center hover:bg-indigo-400 cursor-pointer block transition-all duration-200"
            >
              Read More
            </a>
          </div>
        </div>
      </AppCard>
    </>
  );
};
