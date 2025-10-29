import { Outlet } from "react-router-dom";
import AppNavbar from "../../components/AppNavbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const MainLayout = () => {
  return (
    <>
      <AppNavbar />
      <Outlet />
      <ToastContainer />
    </>
  );
};
export default MainLayout;
