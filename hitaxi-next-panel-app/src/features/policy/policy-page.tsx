import React from "react";
import PolicyTable from "./policy-table";

const PolicyPage = () => {
  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Policy List</h1>
      <PolicyTable />
    </div>
  );
};

export default PolicyPage;
