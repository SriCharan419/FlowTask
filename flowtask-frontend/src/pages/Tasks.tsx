import { useEffect, useState } from "react";
import api from "../services/api";

type Task = {
  id?: string;
  taskName: string;
  description: string;
  projectId: string;
  projectName: string;
  assignedToId: string;
  assignedToName: string;
  assignedBy: string;
  status: string;
  priority: string;
  progress: number;
  dueDate: string;
  createdAt: string;
};

function Tasks() {

  const [tasks, setTasks] =
    useState<Task[]>([]);

  useEffect(() => {

    const loadTasks = async () => {

      try {

        const response =
          await api.get("/api/tasks");

        setTasks(response.data);

      } catch (error) {

        console.error(error);

      }

    };

    loadTasks();

  }, []);

  return (

    <div>

      <h1>Tasks</h1>
<div className="table-container">

      <table border={1} cellPadding={10}>

  <thead>
    <tr>
      <th>ID</th>
      <th>Task Name</th>
      <th>Description</th>
      <th>Project ID</th>
      <th>Project Name</th>
      <th>Assigned To ID</th>
      <th>Assigned To Name</th>
      <th>Assigned By</th>
      <th>Status</th>
      <th>Priority</th>
      <th>Progress</th>
      <th>Due Date</th>
      <th>Created At</th>
    </tr>
  </thead>

  <tbody>

    {tasks.map((task) => (

      <tr key={task.id}>

        <td>{task.id}</td>

        <td>{task.taskName}</td>

        <td>{task.description}</td>

        <td>{task.projectId}</td>

        <td>{task.projectName}</td>

        <td>{task.assignedToId}</td>

        <td>{task.assignedToName}</td>

        <td>{task.assignedBy}</td>

        <td>{task.status}</td>

        <td>{task.priority}</td>

        <td>{task.progress}%</td>

        <td>{task.dueDate}</td>

        <td>{task.createdAt}</td>

      </tr>

    ))}

  </tbody>

</table>
</div>

    </div>

  );
}

export default Tasks;