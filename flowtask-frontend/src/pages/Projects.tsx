import { useEffect, useState } from "react";
import api from "../services/api";

type Project = {
  id?: string;
  projectName: string;
  description: string;
  managerId: string;
  managerName: string;
  status: string;
  priority: string;
  progress: number;
  startDate: string;
  endDate: string;
  createdAt: string;
};

function Projects() {

  const [projects, setProjects] =
    useState<Project[]>([]);

  useEffect(() => {

    const loadProjects = async () => {

      try {

        const response =
          await api.get("/api/projects");

        setProjects(response.data);

      } catch (error) {

        console.error(error);

      }

    };

    loadProjects();

  }, []);

  return (

    <div>

      <h1>Projects</h1>
      <div className="table-container">

      <table border={1} cellPadding={10}>

    <thead>

        <tr>
            <th>ID</th>
            <th>Project Name</th>
            <th>Description</th>
            <th>Manager ID</th>
            <th>Manager Name</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Progress</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Created At</th>
        </tr>

    </thead>

    <tbody>

        {projects.map((project) => (

            <tr key={project.id}>

                <td>{project.id}</td>

                <td>{project.projectName}</td>

                <td>{project.description}</td>

                <td>{project.managerId}</td>

                <td>{project.managerName}</td>

                <td>{project.status}</td>

                <td>{project.priority}</td>

                <td>{project.progress}%</td>

                <td>{project.startDate}</td>

                <td>{project.endDate}</td>

                <td>{project.createdAt}</td>

            </tr>

        ))}

    </tbody>

</table>

      </div>
    </div>

  );
}

export default Projects;