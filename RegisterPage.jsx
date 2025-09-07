import React from "react";
import { useLocation } from "react-router-dom";
import FullForm from "../components/FullForm";

const RegisterPage = () => {
  const location = useLocation();
  const userToEdit = location.state?.user || null;

  return (
    <div className="container mt-4">
      <FullForm existingUser={userToEdit} />
    </div>
  );
};

export default RegisterPage;
