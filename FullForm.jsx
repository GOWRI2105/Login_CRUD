import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";

const CREATE_API = "http://localhost:5000/api/submit-form";
const UPDATE_API = "http://localhost:5000/api/users";

const FullForm = ({ existingUser }) => {
  const [fileName, setFileName] = useState("");

  // ✅ Conditional schema (different rules for create vs update)
  const schema = yup.object().shape({
    name: yup.string().required("Name required"),
    email: yup
      .string()
      .required("Email required")
      .matches(/^[^\s@]+@[^\s@]+\.(com|in|org|net|edu|gov)$/, "Invalid email"),
    phone: yup.string().required().matches(/^[0-9]{10}$/, "Must be 10 digits"),
    password: existingUser
      ? yup.string().notRequired()
      : yup.string().min(6, "Min 6 chars").required("Password required"),
    gender: yup.string().required(),
    role: yup.string().required(),
    dob: yup.date().required("DOB required"),
    terms: existingUser
      ? yup.boolean()
      : yup.boolean().oneOf([true], "Accept terms"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // ✅ Prefill fields if editing
  useEffect(() => {
    if (existingUser) {
      console.log("Editing user:", existingUser);
      reset({
        ...existingUser,
        password: "", // don't display password
        terms: existingUser.terms ? true : false,
      });
      setFileName(existingUser.profileName || "");
    } else {
      reset({});
      setFileName("");
    }
  }, [existingUser, reset]);

  // ✅ Submit handler
  const onSubmit = async (data) => {
    try {
      console.log("Form data before submit:", data);

      if (existingUser) {
        console.log("Updating user:", existingUser);
        const userId = existingUser.id || existingUser._id; // handle both formats
        await axios.put(`${UPDATE_API}/${userId}`, data);
        alert("User updated successfully");
      } else {
        console.log("Registering new user:", data);
        await axios.post(CREATE_API, data);
        alert("User registered successfully");
      }
    } catch (err) {
      console.error("Form submission error:", err);
      alert("Error submitting form");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h4>{existingUser ? "Edit User" : "Register New User"}</h4>

      <div className="mb-3">
        <label>Name:</label>
        <input className="form-control" {...register("name")} />
        <p className="text-danger">{errors.name?.message}</p>
      </div>

      <div className="mb-3">
        <label>Email:</label>
        <input
          className="form-control"
          {...register("email")}
          disabled={!!existingUser}
        />
        <p className="text-danger">{errors.email?.message}</p>
      </div>

      <div className="mb-3">
        <label>Phone:</label>
        <input className="form-control" {...register("phone")} />
        <p className="text-danger">{errors.phone?.message}</p>
      </div>

      {!existingUser && (
        <div className="mb-3">
          <label>Password:</label>
          <input
            type="password"
            className="form-control"
            {...register("password")}
          />
          <p className="text-danger">{errors.password?.message}</p>
        </div>
      )}

      <div className="mb-3">
        <label>Gender:</label>
        <select className="form-control" {...register("gender")}>
          <option value="">Select</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <p className="text-danger">{errors.gender?.message}</p>
      </div>

      <div className="mb-3">
        <label>Role:</label>
        <select className="form-control" {...register("role")}>
          <option value="">Select</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
        <p className="text-danger">{errors.role?.message}</p>
      </div>

      <div className="mb-3">
        <label>DOB:</label>
        <input type="date" className="form-control" {...register("dob")} />
        <p className="text-danger">{errors.dob?.message}</p>
      </div>

      {/* ✅ Terms only required for new users */}
      {!existingUser && (
        <div className="mb-3 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            {...register("terms")}
          />
          <label className="form-check-label">Accept terms</label>
          <p className="text-danger">{errors.terms?.message}</p>
        </div>
      )}

      <button type="submit" className="btn btn-primary">
        {existingUser ? "Update User" : "Register"}
      </button>
    </form>
  );
};

export default FullForm;
