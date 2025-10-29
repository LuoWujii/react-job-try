import { useLoaderData, useNavigate } from "react-router-dom";
import type { Job } from "../types/jobs";
import { toast } from "react-toastify";

interface JobPageProps {
  deleteJob: (id: string) => Promise<any>;
}

export const JobPage = ({ deleteJob }: JobPageProps) => {
  const job = useLoaderData() as Job;
  const navigate = useNavigate();

  const onDeleteClick = async () => {
    if (!job?.id) return;
    await deleteJob(job.id);
    toast.success("Job deleted successfully");
    navigate("/jobs");
  };

  const navigateToEditPage = () => {
    if (!job?.id) return;
    navigate(`/job/edit/${job.id}`);
  };

  return (
    <>
      <div className="bg-indigo-200 h-screen absolute w-full gap-4 top-0 pt-30 lg:px-30 grid grid-cols-4  px-2 z-10">
        <div className="col-span-3">
          <div className="bg-white w-full shadow rounded p-6">
            <p className="font-semibold">{job?.type}</p>
            <h1 className="font-semibold text-2xl">{job?.title}</h1>

            <p className="font-semibold text-red-500">{job?.location}</p>
          </div>
          <div className="bg-white w-full shadow rounded p-6 mt-4">
            <h1 className="text-indigo-300 text-xl font-semibold">
              Job Description
            </h1>
            <p>{job?.description}</p>
            <h1 className="text-indigo-300 text-lg font-semibold mt-2">
              Salary
            </h1>
            <p>{job?.salary}</p>
          </div>
        </div>
        <div className="flex flex-col gap-4 col-span-1">
          <div className="bg-white w-full shadow rounded h-fit p-6">
            <h1 className="text-xl">Company Info</h1>

            <h1 className="my-4">{job?.company.name}</h1>
            <h1 className="mt-4">{job?.company.description}</h1>

            <div className="border-t border-gray-300">
              <h1 className="text-lg font-semibold">Contact Email:</h1>
              <span className="text-blue-500  bg-black/20 px-2">
                {job?.company.contactEmail}
              </span>
              <h1 className="text-lg font-semibold">Contact Phone:</h1>
              <span className="text-blue-500  bg-black/20 px-2">
                {job?.company.contactPhone}
              </span>
            </div>
          </div>
          <div className="bg-white w-full shadow rounded h-fit p-6">
            <h1 className="text-xl">Manage Job</h1>

            <button
              onClick={navigateToEditPage}
              className=" bg-indigo-400 text-white cursor-pointer  rounded-xl p-2 w-full"
            >
              Edit Job
            </button>
            <button
              onClick={onDeleteClick}
              className=" bg-red-500 text-white cursor-pointer rounded-xl p-2 w-full mt-2"
            >
              Delete Job
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
