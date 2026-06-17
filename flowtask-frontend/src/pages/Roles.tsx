import { useEffect, useState } from "react";
import api from "../services/api";

type Role = {
  id?: string;
  roleName: string;
  description: string;
  permissions: string[];
  createdAt: string;
};

function Roles() {

  const [roles, setRoles] = useState<Role[]>([]);

  useEffect(() => {

    const loadRoles = async () => {

      try {

        const response =
          await api.get("/api/roles");

        setRoles(response.data);

      } catch (error) {

        console.error(error);

      }

    };

    loadRoles();

  }, []);

  return (

    <div>

      <h1>Roles</h1>
      <div className="table-container">

      <table border={1} cellPadding={10}>

    <thead>
        <tr>
            <th>ID</th>
            <th>Role Name</th>
            <th>Description</th>
            <th>Permissions</th>
            <th>Created At</th>
        </tr>
    </thead>

    <tbody>

        {roles.map((role) => (

            <tr key={role.id}>

                <td>{role.id}</td>

                <td>{role.roleName}</td>

                <td>{role.description}</td>

                <td>
                    {role.permissions?.join(", ")}
                </td>

                <td>{role.createdAt}</td>

            </tr>

        ))}

    </tbody>

</table>

      </div>
    </div>

  );
}

export default Roles;