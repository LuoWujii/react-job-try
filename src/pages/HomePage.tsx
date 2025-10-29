import { AppHero } from "../components/AppHero";
import HomePageCard from "../components/HomePageCard";
import JobListings from "../components/JobListings";

export const HomePage = () => {
  return (
    <div className="pt-18">
      <AppHero
        title="Welcome to React Job Portal"
        subtitle="Become the future react developer"
      />
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 px-4 place-content-center">
        <HomePageCard />

        <JobListings limit={3} />
        <a
          href="/jobs"
          className=" col-span-2 bg-black/80 text-white text-center my-10 py-2 rounded w-full max-w-[480px] mx-auto block  cursor-pointer "
        >
          View More
        </a>
      </div>
    </div>
  );
};
