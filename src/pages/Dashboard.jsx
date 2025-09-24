import { useState, useEffect } from "react";
import "./Dashboard.css";
import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(10);

  // Fetch users once
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        // format API response -> split name
        const formatted = data.map((u) => {
          const parts = u.name.split(" ");
          return {
            id: u.id,
            firstName: parts[0],
            lastName: parts.slice(1).join(" "),
            email: u.email,
            department: u.company?.name || ""
          };
        });
        setUsers(formatted);
      } catch {
        alert("Failed to fetch users");
      }
    };
    fetchUsers();
  }, []);

  // Add/Edit
  const handleAddEdit = (user) => {
    if (user.id) {
      setUsers(users.map((u) => (u.id === user.id ? user : u)));
    } else {
      const newId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
      setUsers([...users, { ...user, id: newId }]);
    }
    setShowForm(false);
    setSelectedUser(null);
  };

  // Delete + reindex
  const handleDelete = (id) => {
    if (!window.confirm("Delete user?")) return;
    const updated = users
      .filter((u) => u.id !== id)
      .map((u, idx) => ({ ...u, id: idx + 1 }));
    setUsers(updated);
  };

  // Filtered users for search
  const filteredUsers = users.filter(
    (u) =>
      u.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="dashboard-container">
      <h1>User Management Dashboard</h1>
      <button
        className="add-btn"
        onClick={() => {
          setShowForm(true);
          setSelectedUser(null);
        }}
      >
        Add User
      </button>

      <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />

      <UserTable
        users={currentUsers}
        onEdit={(user) => {
          setSelectedUser(user);
          setShowForm(true);
        }}
        onDelete={handleDelete}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        usersPerPage={usersPerPage}
        onUsersPerPageChange={setUsersPerPage}
      />

      {showForm && (
        <UserForm
          selectedUser={selectedUser}
          onSave={handleAddEdit}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;

