import { BrowserRouter, Routes, Route }
from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Roles from "./pages/Roles";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";

import "./index.css";

function App() {

  return (

    <BrowserRouter>

      <div className="layout">

        <Sidebar />

        <div className="main">

          <Navbar />

          <div className="content">

            <Routes>

              <Route
                path="/"
                element={<Dashboard />}
              />

              <Route
                path="/users"
                element={<Users />}
              />

              <Route
                path="/roles"
                element={<Roles />}
              />

              <Route
                path="/projects"
                element={<Projects />}
              />

              <Route
                path="/tasks"
                element={<Tasks />}
              />

            </Routes>

          </div>

        </div>

      </div>

    </BrowserRouter>

  );
}

export default App;