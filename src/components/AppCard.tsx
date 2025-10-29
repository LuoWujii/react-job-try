import React from "react";

export const AppCard = ({
  children,
  bg = "bg-gray-100",
}: {
  bg?: string;
  children?: React.ReactNode;
}) => {
  return (
    <>
      <div className={`p-4 rounded w-full ${bg} shadow `}>{children}</div>
    </>
  );
};
export default AppCard;
