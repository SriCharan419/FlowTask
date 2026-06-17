import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div className="sidebar">

      <h2>🚀 FlowTask</h2>

      <Link to="/">Dashboard</Link>

      <Link to="/users">Users</Link>

      <Link to="/roles">Roles</Link>

      <Link to="/projects">Projects</Link>

      <Link to="/tasks">Tasks</Link>

    </div>

  );
}

export default Sidebar;