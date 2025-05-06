import React from "react";
import UserTable from "./user-table";

const UsersPage = () => {
  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <h1 className="text-3xl">Users List</h1>
      <UserTable />
    </div>
  );
};

export default UsersPage;
