import React, { useState } from "react";
import UserTable from "../components/UserTable";
import UserModal from "../components/UserModal";
import { Button } from "react-bootstrap";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const handleSaveUser = (user) => {
    if (user.id) {
      // Update existing
      setUsers(users.map((u) => (u.id === user.id ? user : u)));
    } else {
      // Add new
      user.id = Date.now();
      setUsers([...users, user]);
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowModal(true);
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>
      <Button
        variant="primary"
        className="mb-3"
        onClick={() => {
          setEditingUser(null);
          setShowModal(true);
        }}
      >
        Add User
      </Button>

      <UserTable users={users} onEdit={handleEditUser} onDelete={handleDeleteUser} />

      <UserModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSave={handleSaveUser}
        user={editingUser}
      />
    </div>
  );
};

export default Dashboard;
