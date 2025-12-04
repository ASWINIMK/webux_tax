import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreateTask } from "../api/taskApi";

function CreateTask({ tasks, setTasks }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("pending");
  const [description, setDescription] = useState("");

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    let temp = {};

    if (!title.trim()) temp.title = "Title is required";
    if (!status.trim()) temp.status = "Status is required";
    if (!description.trim()) temp.description = "Description is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const newTask = {
      id_no: Date.now(),   
      title,
      status,
      description,
    };

    await CreateTask(newTask); 

    navigate("/");     
  };

  return (
    <div className="min-h-screen bg-gray-500 flex justify-center items-start py-16 px-4">
      <div className="w-full max-w-3xl bg-white p-10 rounded-2xl shadow-xl border border-[#334155]">

        <h2 className="text-3xl font-bold text-gray-700 mb-10">Add Task</h2>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Title */}
          <div className="grid grid-cols-3 gap-4">
            <label className="text-gray-700 font-semibold text-lg">Task Title</label>

            <div className="col-span-2">
              <input
                type="text"
                className="w-full bg-gray-200 border border-[#334155] px-4 py-3 rounded-lg"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setErrors((prev) => ({ ...prev, title: "" }));
                }}
              />
              {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
            </div>
          </div>

          {/* Status */}
          <div className="grid grid-cols-3 gap-4">
            <label className="text-gray-700 font-semibold text-lg">Status</label>

            <div className="col-span-2">
              <select
                className="w-full bg-gray-200 border border-[#334155] px-4 py-3 rounded-lg"
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setErrors((prev) => ({ ...prev, status: "" }));
                }}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

              {errors.status && <p className="text-red-600 text-sm mt-1">{errors.status}</p>}
            </div>
          </div>

          {/* Description */}
          <div className="grid grid-cols-3 gap-4">
            <label className="text-gray-700 font-semibold text-lg">Description</label>

            <div className="col-span-2">
              <textarea
                className="w-full bg-gray-200 border border-[#334155] px-4 py-3 rounded-lg h-28"
                placeholder="Enter description"
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  setErrors((prev) => ({ ...prev, description: "" }));
                }}
              />

              {errors.description && (
                <p className="text-red-600 text-sm mt-1">{errors.description}</p>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-10">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Add Task
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

export default CreateTask;
