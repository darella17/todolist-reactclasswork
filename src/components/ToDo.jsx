import react, { useState } from "react";
import { useForm } from "react-hook-form";

const ToDo = ({ lists, setLists, deleteTaskHandler, addTaskHandler }) => {
  const { register, handleSubmit } = useForm();

  const formPostHandler = (data) => {
    setLists[
      addTaskHandler({
        id: lists.length + 1,
        name: data.listsName,
      })
    ];
  };

  return (
    <div>
      <div className="ml-[30%] mt-10 ">
        <h2 className="text-2xl font-bold ml-[100px]">Lists Of Tasks</h2>

        {/* // the form */}
        <form
          onSubmit={handleSubmit(formPostHandler)}
          className="flex items-center gap-2 mt-4"
        >
          <div>
            <label className="label">
              <p className="text-2xl">Add New Task</p>
            </label>
            <input {...register("listsName")} className="input" type="text" />
          </div>
          <button type="submit" className="btn btn-primary mt-8">
            Add
          </button>
          <h2 className="text-2xl font-thin my-2"></h2>
        </form>

        {/* The list */}
        <div className="mt-7">
          <ul className="w-[40%] flex flex-col gap-4">
            {lists.map((item, index) => (
              <li key={index} className="flex gap-4 justify-between">
                <p>{item.name}</p>
                <button
                  onClick={() => deleteTaskHandler(item.id)}
                  className="btn btn-sm btn-error text-white"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ToDo;
