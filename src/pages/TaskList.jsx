import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "../api/taskApi";

function TaskList({ tasks, setTasks }) {

  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [showPopup, setShowPopup] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Load tasks from backend
  useEffect(() => {
    async function load() {
      const res = await getTasks();
      setTasks(res.tasks);  // { message, tasks }
    }
    load();
  }, []);

  // Filter convert: Backend uses lowercase: pending, in-progress, completed
  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((t) => t.status === filter.toLowerCase());

  const formatDate = (date) => new Date(date).toLocaleString();

  const openDeletePopup = (id) => {
    setDeleteId(id);
    setShowPopup(true);
  };

  const confirmDelete = async () => {
    await deleteTask(deleteId);
    setTasks(tasks.filter((t) => t._id !== deleteId));
    setShowPopup(false);
  };

  return (
    <div className="min-h-screen bg-gray-600 p-40">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-md border">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-700">Task Manager</h1>

          <button
            onClick={() => navigate("/create")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow"
          >
            + Add Task
          </button>
        </div>

        {/* Filter */}
        <div className="flex justify-end mb-4">
          <select
            className="border bg-gray-200 px-4 py-2 rounded-lg shadow-sm"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700 text-left">
                <th className="p-3 font-semibold">Title</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Description</th>
                <th className="p-3 font-semibold">Created At</th>
                <th className="p-3 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-5 text-gray-500">
                    No Tasks Found
                  </td>
                </tr>
              ) : (
                filteredTasks.map((task) => (
                  <tr key={task._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{task.title}</td>

                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm 
                        ${
                          task.status === "pending"
                            ? "bg-yellow-200 text-yellow-800"
                            : task.status === "in-progress"
                            ? "bg-blue-200 text-blue-800"
                            : "bg-green-200 text-green-800"
                        }`}
                      >
                        {task.status}
                      </span>
                    </td>

                    <td className="p-3">{task.description}</td>

                    <td className="p-3">{formatDate(task.createdAt)}</td>

                    <td className="p-3 space-x-2">
                      <button
                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                        onClick={() => navigate(`/edit/${task._id}`)}
                      >
                        Edit
                      </button>

                      <button
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                        onClick={() => openDeletePopup(task._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Delete Popup */}
          {showPopup && (
            <div className="fixed inset-0 bg-gray-700 bg-opacity-50 flex justify-center items-center z-50">
              <div className="bg-white p-8 rounded-xl shadow-xl w-80 text-center">

                <h2 className="text-xl font-semibold mb-6 text-gray-800">
                  Delete this task?
                </h2>

                <div className="flex justify-between">
                  <button
                    onClick={() => setShowPopup(false)}
                    className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600"
                  >
                    No
                  </button>

                  <button
                    onClick={confirmDelete}
                    className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
                  >
                    Yes
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default TaskList;
