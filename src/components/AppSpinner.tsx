import { ClipLoader } from "react-spinners";

export const AppSpinner = ({ loading }: { loading: boolean }) => {
  return (
    <div className="flex justify-center items-center my-10 w-full h-full">
      <ClipLoader color="#000000" loading={loading} size={50} />
    </div>
  );
};
export default AppSpinner;
