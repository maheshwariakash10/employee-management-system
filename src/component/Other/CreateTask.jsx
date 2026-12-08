import React from "react";

const CreateTask = () => {
  return (
    <div className="bg-[#2C2C2C] px-3 py-1">
      <form className="w-full  bg--300">
        <h1 className="text-2xl"> Create Task</h1>
        <br />
        <div className=" flex justify-between items-center  gap-2 ">
          <div className=" ">
            <label htmlFor="tittle"> Task tittle</label>
            <br />
            <input
              type="text"
              id="tittle"
              placeholder="enter the task tittle"
              className="w-full px-3 py-2 rounded-lg border border-zinc-600 bg-transparent"
            />
            <br />
            <br />
            <label htmlFor="date"> Date</label>
            <br />
            <input type="date" id="date" className="w-full px-3 py-2 rounded-lg border border-zinc-600 bg-transparent" />
            <br />
            <br />

            <label htmlFor="assignTo"> Assign to </label>
            <br />
            <input
              type="text"
              id="assignTo"
              placeholder="empolyee name"
              className="w-full px-3 py-2 rounded-lg border border-zinc-600 bg-transparent"
            />
            <br />
            <br />

            <label htmlFor="category"> category </label>
            <br />
            <input
              type="text"
              id="category"
              placeholder="design, dev, report, etc"
              className="w-full px-3 py-2 rounded-lg border border-zinc-600 bg-transparent"
            />
            <br />
            <br />
          </div>

          <div className="">
            <label htmlFor="Description"> Description</label>
            <br />
            <textarea
              id="Description"
              placeholder="Describe your task"
              maxLength={500}
              className="w-full h-60 px-3 py-2 rounded-lg border border-zinc-600 bg-transparent"
            />
            <br />
            <br />

            <button className="w-70 bg-green-500 hover:bg-green-800 text-white py-2 rounded-lg">

              Create Task
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
