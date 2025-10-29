import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import MainLayout from "./assets/layouts/MainLayout";
import { JobsPage } from "./pages/JobsPage";
import { JobPage } from "./pages/JobPage";
import { jobFetcher } from "./composable/useJob";
import { AddJobPage } from "./pages/AddJobPage";
import type { Job } from "./types/jobs";
import { EditJobPage } from "./pages/EditJobPage";

const App = () => {
  const addJob = async (newJob: Job) => {
    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newJob),
    });
    const data = await res.json();
    return data;
  };
  const editJob = async (newJob: Job, id: string) => {
    const res = await fetch(`/api/jobs/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newJob),
    });
    const data = await res.json();
    return data;
  };

  const deleteJob = async (id: string) => {
    const res = await fetch(`/api/jobs/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    return data;
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route
          path="/job/:id"
          element={<JobPage deleteJob={deleteJob} />}
          loader={jobFetcher}
        />
        <Route
          path="/job/edit/:id"
          element={<EditJobPage EditJobSubmit={editJob} />}
          loader={jobFetcher}
        />
        <Route path="/addJob" element={<AddJobPage AddJobSubmit={addJob} />} />
      </Route>
    )
  );
  return <RouterProvider router={router} />;
};

export default App;
