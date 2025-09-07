import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../api/api";

// ✅ Validation schema
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "At least 6 characters")
    .when("isEdit", {
      is: false,
      then: (schema) => schema.required("Password is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
});

const UserForm = ({ user, onSuccess }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: user || { name: "", email: "", password: "" },
  });

  // ✅ Reset form when editing a user
  useEffect(() => {
    reset(user || { name: "", email: "", password: "" });
  }, [user, reset]);

  const onSubmit = async (data) => {
    try {
      if (user) {
        // Update
        await api.put(`/users/${user.id}`, data);
        alert("User updated successfully!");
      } else {
        // Create
        await api.post("/users", data);
        alert("User created successfully!");
      }
      onSuccess(); // refresh user list
      reset();
    } catch (err) {
      alert(err.response?.data?.message || "Operation failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: "20px" }}>
      <div>
        <label>Name:</label>
        <input {...register("name")} />
        <p style={{ color: "red" }}>{errors.name?.message}</p>
      </div>

      <div>
        <label>Email:</label>
        <input {...register("email")} />
        <p style={{ color: "red" }}>{errors.email?.message}</p>
      </div>

      {!user && (
        <div>
          <label>Password:</label>
          <input type="password" {...register("password")} />
          <p style={{ color: "red" }}>{errors.password?.message}</p>
        </div>
      )}

      <button type="submit">{user ? "Update User" : "Create User"}</button>
    </form>
  );
};

export default UserForm;
