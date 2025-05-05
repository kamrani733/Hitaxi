import React from "react";
import UserTable from "./user-table";

const UsersPage = () => {
  return (
    <div className="container mx-auto py-10 flex flex-col gap-10">
      <h1 className="text-3xl">Users List</h1>
      <UserTable />
    </div>
  );
};

export default UsersPage;
