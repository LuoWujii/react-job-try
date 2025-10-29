import reactSvg from "../assets/react.svg";
import { NavLink } from "react-router-dom";

export const AppNavbar = () => {
  return (
    <>
      <div className=" bg-blue-500 flex justify-between items-center px-10 border-b border-gray-400 py-4 z-50 absolute w-full">
        <div className="flex gap-4">
          <img src={reactSvg} alt="react" />

          <h1 className="text-white text-2xl ml hidden md:flex ">React Job</h1>
        </div>
        <div className="flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-white px-4 py-2 bg-blue-700 cursor-pointer"
                : "text-white px-4 py-2 hover:bg-blue-700 cursor-pointer"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/jobs"
            className={({ isActive }) =>
              isActive
                ? "text-white px-4 py-2 bg-blue-700 cursor-pointer"
                : "text-white px-4 py-2 hover:bg-blue-700 cursor-pointer"
            }
          >
            Jobs
          </NavLink>
          <NavLink
            to="addJob"
            className={({ isActive }) =>
              isActive
                ? "text-white px-4 py-2 bg-blue-700 cursor-pointer"
                : "text-white px-4 py-2 hover:bg-blue-700 cursor-pointer"
            }
          >
            Add Job
          </NavLink>
        </div>
      </div>
    </>
  );
};
export default AppNavbar;
