import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardCard from "../components/DashboardCard";

function Dashboard() {

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0
  });

  useEffect(() => {

    const loadDashboard = async () => {

      try {

        const response =
          await api.get("/api/dashboard/overview");

        setStats(response.data);

      } catch (error) {

        console.error(error);

      }

    };

    loadDashboard();

  }, []);

  return (

    <div>

      <h1>Dashboard</h1>

      <div className="cards-container">

        <DashboardCard
          title="Total Users"
          value={stats.totalUsers}
        />

        <DashboardCard
          title="Projects"
          value={stats.totalProjects}
        />

        <DashboardCard
          title="Tasks"
          value={stats.totalTasks}
        />

        <DashboardCard
          title="Completed"
          value={stats.completedTasks}
        />

      </div>

    </div>

  );
}

export default Dashboard;