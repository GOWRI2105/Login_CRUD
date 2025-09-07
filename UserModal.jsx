import React from "react";
import { Modal, Button } from "react-bootstrap";
import FullForm from "./FullForm";

const UserModal = ({ show, handleClose, handleSave, user }) => {
  const onSubmitForm = (formData) => {
    // If editing, keep user ID
    const finalData = user ? { ...formData, id: user.id } : formData;
    handleSave(finalData);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{user ? "Edit User" : "Add User"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <FullForm onSubmitForm={onSubmitForm} />
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default UserModal;
