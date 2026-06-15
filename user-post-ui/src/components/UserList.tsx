import { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  async function handleDelete(id: number) {
    const response = await fetch(
      `http://localhost:3001/users/${id}`,
      {
        method: "DELETE",
      }
    );

    const data = await response.json();

    console.log(data);

    await loadUsers();
  }
    
  async function loadUsers() {
  const response = await fetch("http://localhost:3001/users");

  const data = await response.json();

  setUsers(data);
}

  return (
    <>
      {users.map(user => (
        <div key={user.id}>
          <p>{user.name}</p>
          <button onClick={() => {handleDelete(user.id)}}>Delete</button>
        </div>
      ))}
    </>
  )
}

export default UserList

