const BASE_URL = "http://localhost:3000/api/task";

// GET ALL TASKS
export async function getTasks() {
  const res = await fetch(`${BASE_URL}/get`);
  return res.json();
}

// CREATE TASK
export async function createTask(task) {
  const res = await fetch(`${BASE_URL}/addtask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return res.json();
}

// UPDATE TASK
export async function updateTask(id, task) {
  const res = await fetch(`${BASE_URL}/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return res.json();
}

// DELETE TASK
export async function deleteTask(id) {
  const res = await fetch(`${BASE_URL}/delete/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

// FILTER BY STATUS
export async function getTasksByStatus(status) {
  const res = await fetch(`${BASE_URL}/status/${status}`);
  return res.json();
}
