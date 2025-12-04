import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { updateTask } from "../api/taskApi";

function EditTask({ tasks, setTasks }) {
  const { id } = useParams(); // this is MongoDB _id
  const navigate = useNavigate();

  // Find task using MongoDB _id
  const existingTask = tasks.find((t) => t._id === id);

  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({});

  // Load existing task values
  useEffect(() => {
    if (existingTask) {
      setTitle(existingTask.title);
      setStatus(existingTask.status);
      setDescription(existingTask.description);
    }
  }, [existingTask]);

  // Validation
  const validate = () => {
    let temp = {};

    if (!title.trim()) temp.title = "Title is required";
    if (!status.trim()) temp.status = "Status is required";
    if (!description.trim()) temp.description = "Description is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // Update logic - BACKEND CONNECTED
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const updatedTask = {
      id_no: existingTask.id_no, // backend requires id_no
      title,
      status,
      description,
    };

    await updateTask(id, updatedTask);

    // UI refresh (TaskList will fetch fresh DB data)
    navigate("/");
  };

  // If task not found
  if (!existingTask) {
    return (
      <div className="min-h-screen text-white text-center text-2xl p-10">
        Task Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-500 flex justify-center items-start py-16 px-4">
      <div className="w-full max-w-3xl bg-[#1E293B] p-10 rounded-2xl shadow-xl border">

        <h2 className="text-3xl font-bold text-[#CBD5E1] mb-10">Edit Task</h2>

        <form onSubmit={handleUpdate} className="space-y-8">

          {/* Title */}
          <div className="grid grid-cols-3 gap-4">
            <label className="text-[#CBD5E1] font-semibold text-lg">Task Title</label>

            <div className="col-span-2">
              <input
                type="text"
                className="w-full bg-[#CBD5E1] border border-[#334155] px-4 py-3 rounded-lg"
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
            <label className="text-[#CBD5E1] font-semibold text-lg">Status</label>

            <div className="col-span-2">
              <select
                className="w-full bg-[#CBD5E1] border border-[#334155] px-4 py-3 rounded-lg"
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
            <label className="text-[#CBD5E1] font-semibold text-lg">Description</label>

            <div className="col-span-2">
              <textarea
                className="w-full bg-[#CBD5E1] border border-[#334155] px-4 py-3 rounded-lg h-28"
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
              className="bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-yellow-500 text-white px-10 py-3 rounded-lg hover:bg-yellow-600"
            >
              Update Task
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default EditTask;
