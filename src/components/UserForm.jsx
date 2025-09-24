import { useState, useEffect } from "react";
import "../pages/Dashboard.css";

const UserForm = ({ selectedUser, onSave, onClose }) => {
  const [user, setUser] = useState({ firstName: "", lastName: "", email: "", department: "" });

  useEffect(() => {
    if (selectedUser) {
      setUser({
        id: selectedUser.id,
        firstName: selectedUser.firstName,
        lastName: selectedUser.lastName,
        email: selectedUser.email,
        department: selectedUser.department
      });
    } else {
      setUser({ firstName: "", lastName: "", email: "", department: "" });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user.firstName || !user.lastName || !user.email || !user.department) {
      alert("Please fill all fields");
      return;
    }
    onSave(user);
  };

  return (
    <div className="user-form-container" onClick={onClose}>
      <div className="user-form slide-in" onClick={(e) => e.stopPropagation()}>
        <h3>{selectedUser ? "Edit User" : "Add User"}</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" name="firstName" placeholder="First Name" value={user.firstName} onChange={handleChange} />
          <input type="text" name="lastName" placeholder="Last Name" value={user.lastName} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" value={user.email} onChange={handleChange} />
          <input type="text" name="department" placeholder="Department" value={user.department} onChange={handleChange} />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button type="submit" className="edit-btn">{selectedUser ? "Update" : "Add"}</button>
            <button type="button" className="delete-btn" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;



