import React from "react";
import Header from "../Other/Header";
import CreateTask from "../Other/CreateTask";
import AllTask from "../Other/AllTask";
const AdminDashboard = () => {
  return (
    <div className=" p-10  bg-[#1C1C1C] w-full flex flex-col gap-5">
      <Header />

      <CreateTask />
      <AllTask/>
    </div>
  );
};

export default AdminDashboard;
