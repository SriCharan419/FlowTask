import { useEffect, useState } from "react";
import api from "../services/api";

type User = {
    id?: string;
    name: string;
    email: string;
    password?: string;
    role: string;
    department: string;
    avatar: string;
};

function Users() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {

    const fetchUsers = async () => {

      try {

        const response =
          await api.get("/api/users");

        setUsers(response.data);

      } catch (error) {

        console.error("Error loading users:", error);

      }

    };

    fetchUsers();

  }, []);

  return (
    <div>
      <h1>Users</h1>
<div className="table-container">

<table border={1} cellPadding={10}>

    <thead>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Department</th>
            <th>Avatar</th>
        </tr>
    </thead>

    <tbody>

        {users.map((user) => (

            <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.department}</td>
                <td>{user.avatar || "N/A"}</td>
            </tr>

        ))}

    </tbody>

</table>
</div>
    </div>
  );
}

export default Users;