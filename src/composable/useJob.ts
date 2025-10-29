import type { LoaderFunctionArgs } from "react-router-dom";

export const jobFetcher = async ({ params }: LoaderFunctionArgs) => {
  const id = params.id;
  if (!id) throw new Error("Job ID is missing");

  const apiUrl = `/api/jobs/${id}`;
  const response = await fetch(apiUrl);

  if (!response.ok) throw new Error("Failed to fetch job");
  return response.json();
};
